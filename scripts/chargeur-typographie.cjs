/**
 * Typographie française : les espaces insécables, posées pendant le build.
 *
 * Elles étaient ajoutées après coup dans le HTML exporté. React comparait
 * alors ce HTML au texte de son propre code, le trouvait différent (erreur
 * 418), et réaffichait toute la page avec des espaces ordinaires : le travail
 * était effacé sous les yeux du visiteur. En passant ici, le HTML et le code
 * portent le même texte.
 *
 * Les sources gardent des espaces ordinaires, plus sûres à relire. On passe
 * par l'arbre syntaxique, pas par une expression sur le fichier entier : un
 * « a ? b : c » est du code, pas une phrase.
 */
const ts = require('typescript');

const INSECABLE = '\u00a0';
const FINE = '\u202f'; // espace fine insécable, pour ; ? !

function corriger(texte) {
  return texte
    .replace(/[ \t]*\n\s*(?=[:;?!»])/g, ' ') // un signe renvoyé à la ligne par le formateur
    .replace(/ +:(?=\s|$)/g, `${INSECABLE}:`)
    .replace(/ +([;?!])/g, `${FINE}$1`)
    .replace(/(\d) +%/g, `$1${INSECABLE}%`)
    .replace(/«(?: +|[ \t]*\n\s*)/g, `«${INSECABLE}`)
    .replace(/ +»/g, `${INSECABLE}»`);
}

/** Les attributs lus par une personne. Les autres (class, href, d…) sont du code. */
const ATTRIBUTS_LISIBLES = new Set(['alt', 'title', 'aria-label', 'placeholder', 'libelle']);

module.exports = function (source) {
  const fichier = ts.createSourceFile(this.resourcePath, source, ts.ScriptTarget.Latest, true);
  const retouches = [];
  const retoucher = (debut, fin) => {
    const avant = source.slice(debut, fin);
    const apres = corriger(avant);
    if (apres !== avant) retouches.push([debut, fin, apres]);
  };

  const visite = (n) => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n) || ts.isTypeNode(n)) return;
    // Une feuille de style est du code, même écrite dans du JSX.
    if (ts.isJsxElement(n) && n.openingElement.tagName.getText() === 'style') return;
    if (ts.isJsxAttribute(n) && !ATTRIBUTS_LISIBLES.has(n.name.getText())) {
      // Un style ou un gestionnaire peut quand même contenir du texte plus bas.
      if (!n.initializer || ts.isStringLiteral(n.initializer)) return;
      if (['className', 'style', 'href', 'd'].includes(n.name.getText())) return;
    }
    if (ts.isJsxText(n)) retoucher(n.getFullStart(), n.getEnd());
    else if (
      ts.isStringLiteral(n) ||
      ts.isNoSubstitutionTemplateLiteral(n) ||
      ts.isTemplateHead(n) ||
      ts.isTemplateMiddleOrTemplateTail(n)
    )
      retoucher(n.getStart(), n.getEnd());
    ts.forEachChild(n, visite);
  };
  visite(fichier);

  let sortie = source;
  for (const [debut, fin, texte] of retouches.sort((a, b) => b[0] - a[0]))
    sortie = sortie.slice(0, debut) + texte + sortie.slice(fin);
  return sortie;
};
