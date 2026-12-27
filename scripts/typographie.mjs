/**
 * Le contrôle de la typographie française, et la langue des pages anglaises.
 *
 * Les espaces insécables sont posées à la compilation par
 * scripts/chargeur-typographie.cjs. Ici on ne corrige plus rien : on relit le
 * HTML exporté et on arrête le build si une espace ordinaire précède encore un
 * « : ; ? ! ». La corriger à ce stade ferait diverger le HTML et le code, et
 * React réafficherait toute la page.
 */

import { existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const racine = decodeURIComponent(new URL('..', import.meta.url).pathname);
const sortie = join(racine, 'out');

const INSECABLE = ' ';
const FINE = ' '; // espace fine insécable, pour ; ? !

function htmls(dossier) {
  const trouves = [];
  for (const e of readdirSync(dossier)) {
    if (e === '_next' || e === 'assets') continue;
    const complet = join(dossier, e);
    if (statSync(complet).isDirectory()) trouves.push(...htmls(complet));
    else if (e.endsWith('.html')) trouves.push(complet);
  }
  return trouves;
}

/** Applique les règles à un fragment de texte visible. */
function corriger(texte) {
  return (
    texte
      // Deux-points : espace insécable pleine.
      .replace(/ +:(\s|$)/g, `${INSECABLE}:$1`)
      // Point-virgule, point d'interrogation, point d'exclamation, pourcent :
      // espace fine insécable.
      .replace(/ +([;?!])/g, `${FINE}$1`)
      .replace(/(\d) +%/g, `$1${INSECABLE}%`)
      // Guillemets français : l'espace se colle au guillemet.
      .replace(/« +/g, `«${INSECABLE}`)
      .replace(/ +»/g, `${INSECABLE}»`)
  );
}

// Le gabarit des pages de prospection sert à écrire, pas à être lu : Next exige
// de le produire tant qu'aucune entreprise n'est déclarée, on le retire ici.
for (const reste of ['hello/exemple.html', 'hello/exemple.txt', 'hello/exemple'])
  if (existsSync(join(sortie, reste))) rmSync(join(sortie, reste), { recursive: true });

const oublis = [];
let langCorriges = 0;

for (const fichier of htmls(sortie)) {
  // Les regles ci-dessus sont francaises : en anglais on n'insere pas
  // d'espace avant les deux-points, et les guillemets ne sont pas les memes.
  const nom = relative(sortie, fichier);

  // Les pages anglaises : on corrige l'attribut lang du document, que le
  // layout racine fixe a « fr » pour tout le site. Googlebot lit le HTML
  // statique, donc le corriger en JavaScript ne suffirait pas.
  if (nom.startsWith('en/') || nom === 'en.html') {
    const html = readFileSync(fichier, 'utf8');
    if (html.includes('<html lang="fr"')) {
      writeFileSync(fichier, html.replace('<html lang="fr"', '<html lang="en"'), 'utf8');
      langCorriges++;
    }
    continue;
  }

  const original = readFileSync(fichier, 'utf8');

  // Découper sur les balises et les blocs qui ne sont pas du texte lu.
  const morceaux = original.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
  for (const m of morceaux) {
    if (!m || m.startsWith('<') || corriger(m) === m) continue;
    oublis.push(`${nom} : « ${m.trim().slice(0, 90)} »`);
  }
}

console.log(`Langue : ${langCorriges} page(s) anglaise(s) passée(s) en lang="en".`);
if (oublis.length) {
  console.error(`Typographie : ${oublis.length} espace(s) ordinaire(s) avant un signe :`);
  oublis.slice(0, 20).forEach((o) => console.error(`  ✕ ${o}`));
  process.exit(1);
}
console.log('Typographie : toutes les espaces insécables sont en place.');
