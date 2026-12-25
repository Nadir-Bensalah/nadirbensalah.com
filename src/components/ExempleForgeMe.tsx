import React from 'react';
import Link from 'next/link';
import { exempleForgeMe } from '@/content/profil';

/** Le projet piloté de bout en bout, montré à l'accueil et aux recruteurs. */
export default function ExempleForgeMe() {
  const colonnes = [
    { titre: 'Ce que je pilote', points: exempleForgeMe.piloter },
    { titre: 'Ce que je construis', points: exempleForgeMe.construire },
  ];

  return (
    <section className="section" aria-labelledby="t-forgeme">
      <div className="section-tete">
        <p className="etiquette">Un exemple concret</p>
        <h2 id="t-forgeme" className="t-h2">
          ForgeMe, piloté du besoin à la production.
        </h2>
        <p className="t-lead" style={{ maxWidth: 680 }}>
          Depuis 2025, je pilote cette application de productivité disponible sur iOS, Android et le
          web, en six langues. Je suis l’interlocuteur direct du dirigeant sur les sujets
          techniques, fonctionnels et stratégiques.
        </p>
      </div>

      <div className="grille grille-2">
        {colonnes.map((c) => (
          <div key={c.titre}>
            <h3 className="t-h3" style={{ marginBottom: 'var(--e-3)' }}>
              {c.titre}
            </h3>
            <ul className="liste-marque">
              {c.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="t-corps t-2" style={{ maxWidth: 720 }}>
        {exempleForgeMe.tests}
      </p>

      <div>
        <Link prefetch={false} href="/realisations/forgeme" className="btn btn-secondaire">
          L’étude de cas ForgeMe
        </Link>
      </div>
    </section>
  );
}
