import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Entete from '@/components/Entete';
import Pied from '@/components/Pied';
import Apparait from '@/components/Apparait';
import ExempleForgeMe from '@/components/ExempleForgeMe';
import CarteApp from '@/components/CarteApp';
import BoutonCv from '@/components/BoutonCv';
import { appParSlug } from '@/content/apps';
import { competences, disponibilite, experiences, formations, profil } from '@/content/profil';
import LienEvitement from '@/components/LienEvitement';

export const metadata: Metadata = {
  title: 'Recrutement & CDI · le dossier complet',
  description:
    'Tout ce qu’un recruteur veut vérifier : parcours, niveau d’autonomie, technologies, produits livrés, disponibilité, mobilité et CV.',
  alternates: { canonical: '/cdi' },
  openGraph: {
    title: 'Recrutement & CDI · Nadir Ben Salah',
    description: 'Parcours, produits livrés, technologies, disponibilité et CV. En une page.',
    url: '/cdi',
    images: ['/assets/images/og.png'],
  },
};

/** Les questions qu'un recruteur se pose vraiment, dans l'ordre où elles viennent. */
const questions = [
  {
    q: 'Pourquoi êtes-vous indépendant aujourd’hui ?',
    r: 'Parce que j’ai voulu vérifier que je savais mener un produit seul, du premier écran jusqu’à la revue Apple. Neuf applications plus tard, la réponse est documentée. Ce n’est pas une position de repli : c’est une période où j’ai appris ce qu’un poste salarié ne m’aurait pas appris aussi vite, notamment la publication, la maintenance et l’arbitrage de périmètre.',
  },
  {
    q: 'Pouvez-vous prendre les rênes d’un projet ?',
    r: 'C’est ce que je fais sur ForgeMe depuis 2025. Je recueille les besoins du dirigeant, je les transforme en spécifications, je chiffre, je planifie et j’arbitre le budget, puis je suis les livraisons jusqu’en production. Comme je développe aussi, je sais ce que coûte une demande avant de la promettre. Le travail à plusieurs sur une même base de code, je l’ai pratiqué deux ans chez Decayeux.',
  },
  {
    q: 'Avez-vous déjà travaillé en équipe et en entreprise ?',
    r: 'Oui, deux ans chez Decayeux à Abbeville, dans une équipe de cinq, sur l’application Android qui tourne sur les écrans tactiles posés dans les halls d’immeubles, à côté des boîtes aux lettres connectées du fabricant. On y consulte la météo et les informations de la résidence, on ouvre sa boîte, on dépose ou on récupère un colis. Mon principal apport a été la refonte : le produit fonctionnait mais était lent et daté, et un écran mural ne pardonne pas l’attente, personne ne patiente devant un hall. J’ai repris l’interface et la fluidité de bout en bout, puis assuré le suivi en production. C’est un exercice très différent de celui de mes propres applications, où je suis à la fois celui qui demande et celui qui décide.',
  },
  {
    q: 'Comment arrivez-vous dans une équipe déjà constituée ?',
    r: 'Avec trois habitudes. Je commence par comprendre l’historique de la base de code avant d’y toucher, parce que c’est la meilleure façon de ne rien casser. J’écris les décisions, parce qu’un arbitrage qui reste dans une conversation est un arbitrage qu’on refera dans six mois. Et je mets en place la revue de code dans les deux sens : relire le travail des autres, et faire relire le mien.',
  },
  {
    q: 'Êtes-vous disponible, et où ?',
    r: `Disponible immédiatement : je suis indépendant, il n’y a aucun préavis à purger. Basé à ${profil.ville}, ${disponibilite.distanceParis}, en présentiel, en hybride ou en télétravail.`,
  },
  {
    q: 'Pourquoi un CDI, après avoir monté votre propre structure ?',
    r: 'Parce que je veux piloter un produit plus gros que ce qu’une personne seule peut porter, avec une équipe autour. Travailler seul apprend beaucoup, mais personne ne me contredit et personne ne me montre une autre façon de faire. Ce que je cherche, c’est exactement ce qui me manque aujourd’hui : des arbitrages discutés, des métiers que je ne couvre pas, et une échelle d’utilisateurs que je n’atteins pas seul. Je souhaite conserver mes projets personnels, et définir clairement leur place avec mon futur employeur.',
  },
  {
    q: 'Comment utilisez-vous l’IA ?',
    r: 'Comme un multiplicateur d’exécution, pas comme un pilote automatique. Claude Code, Codex et des agents spécialisés prennent en charge une partie de l’implémentation, de l’analyse, des tests et de la documentation. Je fixe leur périmètre, leurs contraintes et leurs objectifs, puis je relis et je valide. Ce qui part en production passe les mêmes tests que le reste, et c’est moi qui en réponds.',
  },
  {
    q: 'Pilotez-vous, ou codez-vous ?',
    r: 'Les deux. Je pilote le périmètre, le budget et le planning, et je code tous les jours : les applications présentées ici, leur backend et leurs mises à jour, c’est moi qui les écris. La part de technique se règle ensuite selon ce que votre équipe a déjà.',
  },
];

export default function Cdi() {
  // Par slug, jamais par index : un index se décale dès qu'une application
  // est ajoutée au tableau, et la légende ci-dessous cesse d'être vraie.
  const troisApps = ['ticket', 'pilou', 'amiens-bus-velam']
    .map(appParSlug)
    .filter((a) => a !== undefined);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.r },
    })),
  };

  return (
    <>
      <LienEvitement />
      <Entete />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main id="contenu">
        <section style={{ paddingTop: 'clamp(40px, 7vw, 80px)', paddingBottom: 'var(--e-7)' }}>
          <div className="enveloppe">
            <nav
              aria-label="Fil d’ariane"
              className="t-petit t-3"
              style={{ marginBottom: 'var(--e-5)' }}
            >
              <Link href="/" className="lien-sobre">
                Accueil
              </Link>
              <span aria-hidden> › </span>
              <span>Recrutement</span>
            </nav>

            <div style={{ maxWidth: 740 }}>
              <p className="etiquette" style={{ marginBottom: 'var(--e-3)' }}>
                Pour un recruteur
              </p>
              <h1 className="t-h1">
                Vous avez sans doute d’autres CV ouverts. Celui-ci se vérifie en trois minutes.
              </h1>
              <p className="t-lead" style={{ marginTop: 'var(--e-4)' }}>
                Mes applications sont en ligne sur l’App&nbsp;Store. Vous pouvez les installer
                pendant que vous lisez cette page. C’est la forme de preuve la plus rapide que je
                connaisse.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--e-3)',
                  marginTop: 'var(--e-6)',
                }}
              >
                <BoutonCv depuis="cdi_heros" />
                <Link href="/realisations" className="btn btn-secondaire btn-large">
                  Voir les réalisations
                </Link>
                <a
                  href={profil.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-fantome btn-large"
                >
                  Le code sur GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="enveloppe">
          <div className="sections">
            {/* ── L'ESSENTIEL EN UN COUP D'ŒIL ─────────────────────────── */}
            <Apparait as="section" className="creux">
              <p className="etiquette" style={{ marginBottom: 'var(--e-4)' }}>
                L’essentiel
              </p>
              <dl
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 'var(--e-5)',
                  margin: 0,
                }}
              >
                {[
                  ['Poste', profil.titre],
                  [
                    'Périmètre',
                    'Pilotage technique et fonctionnel, applications web, iOS et Android',
                  ],
                  [
                    'Parcours',
                    'Premières missions en 2015, activité régulière depuis 2020, mobile React Native depuis 2022',
                  ],
                  ['Disponibilité', 'Immédiate, sans préavis'],
                  ['Localisation', `${profil.ville}, ${profil.region}`],
                  ['Mobilité', disponibilite.mobilite],
                  ['Ouvert à', 'CDI ou mission longue durée'],
                  ['Formation', 'Master MIAGE · UPJV Amiens'],
                  ['Jury', 'Jury professionnel pour deux titres du développement web et mobile'],
                  ['Réponse', `Sous ${disponibilite.delaiReponse}`],
                ].map(([cle, valeur]) => (
                  <div key={cle}>
                    <dt className="etiquette" style={{ marginBottom: 4 }}>
                      {cle}
                    </dt>
                    <dd
                      style={{ margin: 0, fontSize: 15.5, color: 'var(--texte)', fontWeight: 500 }}
                    >
                      {valeur}
                    </dd>
                  </div>
                ))}
              </dl>
            </Apparait>

            {/* ── L'EXEMPLE CONCRET ────────────────────────────────────── */}
            <ExempleForgeMe />

            {/* ── LA PREUVE ────────────────────────────────────────────── */}
            <section className="section" aria-labelledby="t-preuve">
              <div className="section-tete">
                <p className="etiquette">La preuve, d’abord</p>
                <h2 id="t-preuve" className="t-h2">
                  Trois applications qui montrent trois compétences différentes.
                </h2>
                <p className="t-lead" style={{ maxWidth: 640 }}>
                  Pas les plus jolies : les plus révélatrices. Chacune a exigé quelque chose que les
                  deux autres n’exigeaient pas.
                </p>
              </div>

              <div className="grille grille-3">
                {troisApps.map((app, i) => (
                  <Apparait key={app.slug} retard={(i % 3) as 0 | 1 | 2}>
                    <CarteApp app={app} prioritaire />
                  </Apparait>
                ))}
              </div>

              <div className="encadre encadre--astuce" style={{ maxWidth: 760 }}>
                <div>
                  <strong style={{ color: 'var(--texte)' }}>Comment lire ces trois-là.</strong>{' '}
                  Ticket et Pilou sont écrits entièrement en Swift : ils prouvent que je choisis la
                  pile au lieu de la subir, et Ticket tient en 3,3 Mo. Pilou prouve en plus que je
                  sais modéliser un domaine métier réel et générer des documents exploitables.
                  Amiens, lui, est en React Native avec une application Apple Watch en SwiftUI : il
                  prouve que je sais ingérer un jeu de données ouvert normalisé et le rendre
                  utilisable hors ligne.
                </div>
              </div>

              <div>
                <Link href="/realisations" className="btn btn-secondaire">
                  Toutes les études de cas
                </Link>
              </div>
            </section>

            {/* ── LES QUESTIONS ────────────────────────────────────────── */}
            <section className="section" aria-labelledby="t-questions">
              <div className="section-tete">
                <p className="etiquette">Les questions qui viennent</p>
                <h2 id="t-questions" className="t-h2">
                  Autant y répondre tout de suite.
                </h2>
                <p className="t-lead" style={{ maxWidth: 680 }}>
                  Ce que je cherche en équipe : un produit plus gros que ce qu’une personne seule
                  peut porter, et des arbitrages qu’on discute au lieu de les trancher tout seul.
                </p>
              </div>

              <div style={{ maxWidth: 780 }}>
                {questions.map((x, i) => (
                  <details key={x.q} className="acc" open={i === 0}>
                    <summary>
                      {x.q}
                      <svg
                        className="chevron"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </summary>
                    <div className="corps-acc">{x.r}</div>
                  </details>
                ))}
              </div>
            </section>

            {/* ── COMPÉTENCES ──────────────────────────────────────────── */}
            <section className="section" aria-labelledby="t-comp">
              <div className="section-tete">
                <p className="etiquette">Les compétences</p>
                <h2 id="t-comp" className="t-h2">
                  Ce que je sais faire, et ce que ça permet.
                </h2>
              </div>
              <div className="grille grille-2">
                {competences.map((g, i) => (
                  <Apparait key={g.titre} retard={(i % 2) as 0 | 1} className="carte">
                    <h3 className="t-h3" style={{ marginBottom: 'var(--e-2)' }}>
                      {g.titre}
                    </h3>
                    <p className="t-corps t-2" style={{ marginBottom: 'var(--e-4)' }}>
                      {g.ceQueCaPermet}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {g.outils.map((o) => (
                        <span key={o} className="pastille">
                          {o}
                        </span>
                      ))}
                    </div>
                  </Apparait>
                ))}
              </div>
            </section>

            {/* ── PARCOURS ─────────────────────────────────────────────── */}
            <section className="section" aria-labelledby="t-parcours">
              <div className="section-tete">
                <p className="etiquette">Le parcours</p>
                <h2 id="t-parcours" className="t-h2">
                  Expériences et formations
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {experiences.map((x, i) => (
                  <div
                    key={x.poste}
                    style={{
                      paddingBlock: 'var(--e-5)',
                      borderTop: i === 0 ? 'none' : '1px solid var(--trait)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--e-2)',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        marginBottom: 6,
                      }}
                    >
                      <h3 className="t-h3">{x.poste}</h3>
                      <span className="t-mono t-petit t-3 t-nb" style={{ whiteSpace: 'nowrap' }}>
                        {x.debut} – {x.fin}
                      </span>
                    </div>
                    <p
                      className="t-petit t-fort"
                      style={{ color: 'var(--action)', marginBottom: 'var(--e-3)' }}
                    >
                      {x.entreprise}
                      {x.lieu ? ` · ${x.lieu}` : ''}
                    </p>
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 7,
                      }}
                    >
                      {x.faits.map((f) => (
                        <li
                          key={f}
                          className="t-corps t-2"
                          style={{ position: 'relative', paddingLeft: 18, maxWidth: 720 }}
                        >
                          <span
                            aria-hidden
                            style={{
                              position: 'absolute',
                              left: 0,
                              top: '0.62em',
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              background: 'var(--texte-3)',
                            }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="cadre-tableau" style={{ marginTop: 'var(--e-4)' }}>
                <table>
                  <caption
                    className="etiquette"
                    style={{ textAlign: 'left', paddingBottom: 'var(--e-3)' }}
                  >
                    Formations
                  </caption>
                  <tbody>
                    {formations.map((f) => (
                      <tr key={f.diplome}>
                        <td style={{ color: 'var(--texte)', fontWeight: 500 }}>{f.diplome}</td>
                        <td>{f.ecole}</td>
                        <td className="t-mono t-nb" style={{ whiteSpace: 'nowrap' }}>
                          {f.periode}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── CONTACT ──────────────────────────────────────────────── */}
            <Apparait as="section" className="creux">
              <div style={{ maxWidth: 620 }}>
                <h2 className="t-h2" style={{ marginBottom: 'var(--e-4)' }}>
                  La suite vous appartient.
                </h2>
                <p className="t-lead" style={{ marginBottom: 'var(--e-5)' }}>
                  Un message, un appel, ou le CV en PDF si votre processus l’exige. Je réponds sous{' '}
                  {disponibilite.delaiReponse}.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--e-3)' }}>
                  <Link href="/contact" className="btn btn-principal btn-large">
                    Me contacter
                  </Link>
                  <BoutonCv depuis="cdi_bas" variante="secondaire" />
                </div>
              </div>
            </Apparait>
          </div>
        </div>
      </main>

      <Pied />
    </>
  );
}
