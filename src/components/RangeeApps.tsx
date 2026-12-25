import React from 'react';
import Link from 'next/link';
import { apps } from '@/content/apps';

/**
 * Les icônes en éventail : la preuve, avant même la première phrase.
 *
 * Chaque tuile est un lien réel vers son étude de cas. La rotation est
 * purement décorative et se désactive sous prefers-reduced-motion.
 *
 * C'est une vraie liste : un <li> qui contient un <a>. Porter role="listitem"
 * directement sur le lien écraserait son rôle de lien, et les tuiles
 * sortiraient de la liste des liens des lecteurs d'écran.
 */
export default function RangeeApps({ langue = 'fr' }: { langue?: 'fr' | 'en' }) {
  // Les intitulés de cette rangée sont invisibles à l'écran mais lus par les
  // lecteurs d'écran : ils doivent suivre la langue de la page.
  const en = langue === 'en';
  return (
    <>
      <ul className="rangee-apps" aria-label={en ? 'My apps' : 'Mes applications'}>
        {apps.map((app, i) => (
          <li key={app.slug} className="tuile-app" style={{ ['--i' as string]: i }}>
            <Link
              prefetch={false}
              href={en ? '/en/apps' : `/realisations/${app.slug}`}
              aria-label={
                en
                  ? `${app.nomCourt}, ${app.categoryEn}: see the app`
                  : `${app.nomCourt}, ${app.categorie} : voir l’étude de cas`
              }
            >
              <img
                src={app.icone}
                alt=""
                aria-hidden
                width={72}
                height={72}
                loading="eager"
                decoding="async"
              />
            </Link>
          </li>
        ))}
      </ul>

      <style>{`
        .rangee-apps {
          --espace-tuiles: 10px;
          list-style: none;
          margin: 0;
          padding: 14px 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--espace-tuiles);
          flex-wrap: nowrap;
          width: 100%;
        }
        .tuile-app {
          flex: none;
          /* Toutes les tuiles et leurs espaces doivent tenir dans la largeur utile :
             on borne par le calcul, qui suit le nombre d'applications. */
          width: min(calc((100% - ${apps.length - 1} * var(--espace-tuiles)) / ${apps.length}), 68px);
          aspect-ratio: 1;
          border-radius: clamp(9px, 2.2vw, 16px);
          overflow: hidden;
          border: 1px solid var(--trait);
          background: var(--bg-2);
          transform: rotate(var(--r, 0deg)) translateY(var(--y, 0)) scale(var(--s, 1));
          transition: transform var(--t-apparition);
        }
        .tuile-app a { display: block; width: 100%; height: 100%; }
        .tuile-app img { width: 100%; height: 100%; border-radius: inherit; }
        .tuile-app:nth-child(1) { --r: -11deg; --y: 15px; }
        .tuile-app:nth-child(2) { --r: -9deg; --y: 10px; }
        .tuile-app:nth-child(3) { --r: -7deg; --y: 6px; }
        .tuile-app:nth-child(4) { --r: -4deg; --y: 2px; }
        .tuile-app:nth-child(5) { --r: -2deg; --y: -1px; --s: 1.05; }
        .tuile-app:nth-child(6) { --r: 0deg; --y: -3px; --s: 1.05; }
        .tuile-app:nth-child(7) { --r: 2deg; --y: -1px; --s: 1.05; }
        .tuile-app:nth-child(8) { --r: 4deg; --y: 2px; }
        .tuile-app:nth-child(9) { --r: 7deg; --y: 6px; }
        .tuile-app:nth-child(10) { --r: 9deg; --y: 10px; }
        .tuile-app:nth-child(11) { --r: 11deg; --y: 15px; }
        .tuile-app:hover,
        .tuile-app:focus-within {
          transform: rotate(0deg) translateY(-6px) scale(1.12);
          z-index: 2;
          box-shadow: var(--ombre-flottant);
        }
        /* Sur téléphone, deux rangées centrées, six puis cinq : sur une seule
           ligne, les tuiles deviendraient trop petites pour le doigt. */
        @media (max-width: 560px) {
          .rangee-apps {
            --espace-tuiles: 10px;
            flex-wrap: wrap;
            max-width: 372px;
            margin-inline: auto;
          }
          .tuile-app { width: calc((100% - 5 * var(--espace-tuiles)) / 6 - 0.1px); --y: 0px !important; --s: 1 !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tuile-app,
          .tuile-app:hover,
          .tuile-app:focus-within { transform: none; box-shadow: none; }
        }
      `}</style>
    </>
  );
}
