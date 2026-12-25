import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Entete from '@/components/Entete';
import Pied from '@/components/Pied';
import Apparait from '@/components/Apparait';
import CarteApp from '@/components/CarteApp';
import BoutonCv from '@/components/BoutonCv';
import { appParSlug } from '@/content/apps';
import { disponibilite } from '@/content/profil';
import LienEvitement from '@/components/LienEvitement';

export const metadata: Metadata = {
  title: 'Avant de publier votre offre',
  description:
    'Vous allez recevoir des dizaines de candidatures à trier. Avant ça, soixante secondes : des applications publiées, vérifiables tout de suite.',
  alternates: { canonical: '/recruter-developpeur' },
  openGraph: {
    title: 'Avant de publier votre offre',
    description:
      'Soixante secondes, et des applications que vous pouvez installer pendant que vous lisez.',
    url: '/recruter-developpeur',
    images: ['/assets/images/og.png'],
  },
};

const coutsCaches = [
  [
    'Le tri',
    'Quelques dizaines à quelques centaines de CV, dont une partie hors sujet, à lire un par un.',
  ],
  [
    'Les entretiens',
    'Plusieurs créneaux mobilisés, souvent à deux ou trois personnes de votre équipe.',
  ],
  [
    'Le test technique',
    'À rédiger, à faire passer, puis à corriger. Et il mesure mal ce qui compte vraiment.',
  ],
  [
    'Le doute',
    'La vraie question, « est-ce qu’il sait finir ? », reste sans réponse jusqu’à la période d’essai.',
  ],
];

export default function RecruterDeveloppeur() {
  const troisApps = ['forgeme', 'dealou', 'cocomind'].map((s) => appParSlug(s)!);

  return (
    <>
      <LienEvitement />
      <Entete />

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
              <span>Avant de publier votre offre</span>
            </nav>

            <div style={{ maxWidth: 760 }}>
              <p className="etiquette" style={{ marginBottom: 'var(--e-3)' }}>
                Si vous êtes sur le point de recruter
              </p>
              <h1 className="t-h1">
                Vous alliez publier une offre. Accordez-moi soixante secondes d’abord.
              </h1>
              <p className="t-lead" style={{ marginTop: 'var(--e-4)' }}>
                Une offre de chef de projet ou de développeur, c’est des semaines de tri,
                d’entretiens et de tests, pour répondre à une question simple : est-ce que cette
                personne sait finir ce qu’elle commence ?
              </p>
              <p className="t-lead" style={{ marginTop: 'var(--e-3)' }}>
                Je propose de répondre à cette question tout de suite. Neuf applications sont en
                ligne sur l’App&nbsp;Store. Installez-en une pendant que vous lisez cette page.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--e-3)',
                  marginTop: 'var(--e-6)',
                }}
              >
                <Link href="/realisations" className="btn btn-principal btn-large">
                  Voir les réalisations
                </Link>
                <Link href="/cdi" className="btn btn-secondaire btn-large">
                  Le dossier complet
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="enveloppe">
          <div className="sections">
            {/* ── CE QUE COÛTE UN RECRUTEMENT ──────────────────────────── */}
            <section className="section" aria-labelledby="t-couts">
              <div className="section-tete">
                <p className="etiquette">Le calcul honnête</p>
                <h2 id="t-couts" className="t-h2">
                  Ce qu’une offre vous coûte avant même la première signature.
                </h2>
                <p className="t-lead" style={{ maxWidth: 640 }}>
                  Tout cela reste utile. Mais une partie des réponses est déjà en ligne, et vous
                  pouvez les vérifier avant même le premier entretien.
                </p>
              </div>

              <div className="grille grille-4">
                {coutsCaches.map(([titre, texte], i) => (
                  <Apparait key={titre} retard={(i % 4) as 0 | 1 | 2 | 3} className="carte-creuse">
                    <h3 className="t-h3" style={{ marginBottom: 'var(--e-2)', fontSize: 17 }}>
                      {titre}
                    </h3>
                    <p className="t-petit t-2">{texte}</p>
                  </Apparait>
                ))}
              </div>

              <div className="encadre encadre--attention" style={{ maxWidth: 760 }}>
                <div>
                  <strong style={{ color: 'var(--texte)' }}>Soyons clairs.</strong> Si vous
                  construisez une équipe sur plusieurs années, parlons d’un CDI. Si votre besoin est
                  un produit qui doit exister vite, parlons d’une mission longue. Je suis ouvert aux
                  deux, et je vous dirai laquelle me semble juste.
                </div>
              </div>
            </section>

            {/* ── LA PREUVE ────────────────────────────────────────────── */}
            <section className="section" aria-labelledby="t-preuve">
              <div className="section-tete">
                <p className="etiquette">Vérifiable maintenant</p>
                <h2 id="t-preuve" className="t-h2">
                  Trois applications, trois compétences différentes.
                </h2>
                <p className="t-lead" style={{ maxWidth: 640 }}>
                  Un test technique mesure ce que quelqu’un sait faire en une heure, sous pression,
                  sur un problème artificiel. Ceci mesure ce que je sais livrer, en production, à
                  des inconnus.
                </p>
              </div>

              <div className="grille grille-3">
                {troisApps.map((app, i) => (
                  <Apparait key={app.slug} retard={(i % 3) as 0 | 1 | 2}>
                    <CarteApp app={app} prioritaire />
                  </Apparait>
                ))}
              </div>
            </section>

            {/* ── CE QUE VOUS OBTENEZ ──────────────────────────────────── */}
            <section className="section" aria-labelledby="t-obtenez">
              <div className="section-tete">
                <p className="etiquette">Concrètement</p>
                <h2 id="t-obtenez" className="t-h2">
                  Ce que je peux prendre en charge.
                </h2>
              </div>
              <ul className="liste-marque" style={{ maxWidth: 720 }}>
                <li style={{ fontSize: 16.5 }}>
                  Le pilotage d’un projet web ou mobile : besoins, spécifications, chiffrage,
                  planning, budget et livraisons.
                </li>
                <li style={{ fontSize: 16.5 }}>
                  Une application existante à reprendre, stabiliser, ou faire passer la revue Apple.
                </li>
                <li style={{ fontSize: 16.5 }}>
                  Le renfort d’une équipe déjà en place, sur la partie mobile ou sur le backend qui
                  la sert.
                </li>
                <li style={{ fontSize: 16.5 }}>
                  Un audit technique avant de décider de recruter, pour savoir ce que le poste doit
                  réellement couvrir.
                </li>
                <li style={{ fontSize: 16.5 }}>
                  Un poste de chef de projet informatique ou de Product Engineer, en CDI.
                </li>
              </ul>
            </section>

            <Apparait as="section" className="creux">
              <div style={{ maxWidth: 620 }}>
                <h2 className="t-h2" style={{ marginBottom: 'var(--e-4)' }}>
                  Soixante secondes, c’était le marché.
                </h2>
                <p className="t-lead" style={{ marginBottom: 'var(--e-5)' }}>
                  Si vous voulez aller plus loin, le plus simple est de me décrire votre besoin en
                  trois lignes. Je réponds sous {disponibilite.delaiReponse}, et je dis quand ce
                  n’est pas pour moi.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--e-3)' }}>
                  <Link href="/contact" className="btn btn-principal btn-large">
                    Me décrire votre besoin
                  </Link>
                  <BoutonCv depuis="recruter_bas" variante="secondaire" />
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
