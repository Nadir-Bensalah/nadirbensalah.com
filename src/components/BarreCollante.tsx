'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

/**
 * La barre d'appel à l'action du mobile.
 *
 * Elle n'apparaît qu'une fois le héros dépassé, pour ne jamais recouvrir la
 * première viewport. Les mêmes deux portes pour tout le monde : regarder, ou
 * écrire.
 */
export default function BarreCollante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const auDefilement = () => {
      // Visible une fois le héros dépassé, mais retirée à l'approche du pied
      // de page : sinon elle recouvre les liens du pied sur mobile.
      const y = window.scrollY;
      const restant = document.body.scrollHeight - (y + window.innerHeight);
      setVisible(y > 640 && restant > 320);
    };
    auDefilement();
    window.addEventListener('scroll', auDefilement, { passive: true });
    window.addEventListener('resize', auDefilement, { passive: true });
    return () => {
      window.removeEventListener('scroll', auDefilement);
      window.removeEventListener('resize', auDefilement);
    };
  }, []);

  return (
    <div
      className={`barre-collante ${visible ? 'visible' : ''}`}
      aria-hidden={!visible}
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--e-3)',
        padding: 'var(--e-3) var(--marge-mobile) calc(var(--e-3) + env(safe-area-inset-bottom))',
        background: 'var(--bg)',
        borderTop: '1px solid var(--trait)',
        transform: visible ? 'none' : 'translateY(110%)',
        transition: 'transform 240ms cubic-bezier(.2,.8,.2,1)',
        // Hors écran, la barre ne doit intercepter ni clic ni survol.
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <Link
        prefetch={false}
        href="/realisations"
        className="btn btn-secondaire"
        style={{ flex: 1 }}
        tabIndex={visible ? 0 : -1}
      >
        Réalisations
      </Link>
      <Link
        prefetch={false}
        href="/contact"
        className="btn btn-principal"
        style={{ flex: 1 }}
        tabIndex={visible ? 0 : -1}
      >
        Me contacter
      </Link>

      <style>{`
        @media (min-width: 860px) {
          .barre-collante { display: none !important; }
        }
      `}</style>
    </div>
  );
}
