/**
 * PilgrimPathBackground - Ambient stone-path backdrop for auth pages.
 * A lightweight SVG echo of Hero.jsx's 3D path: stones receding into
 * fog with a small glowing lantern walking the trail. No canvas/R3F —
 * this sits behind a static form, so a full 3D scene isn't worth the
 * mount cost here.
 * @module components/common/PilgrimPathBackground
 */

import React from 'react';

// Same rhythm as Hero.jsx's stones (color #8B7355, gold glow), just
// hand-placed in 2D with a slight sway, shrinking/fading toward the
// top the way Hero's fog swallows distant stones.
const STONES = [
  { x: 200, y: 580, r: 34, o: 0.5 },
  { x: 172, y: 518, r: 30, o: 0.45 },
  { x: 228, y: 458, r: 27, o: 0.4 },
  { x: 178, y: 398, r: 24, o: 0.35 },
  { x: 218, y: 338, r: 21, o: 0.3 },
  { x: 188, y: 280, r: 18, o: 0.25 },
  { x: 208, y: 222, r: 15, o: 0.2 },
  { x: 196, y: 164, r: 12, o: 0.15 },
];

const WALK_PATH = 'M200,580 C185,460 210,340 195,220 C185,160 200,120 198,80';

const PilgrimPathBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Soft ambient glow for depth — kept minimal, one accent not several */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-125 h-125 bg-bodhi-gold/5 rounded-full blur-3xl" />

    <svg
      className="absolute left-1/2 bottom-0 -translate-x-1/2 opacity-70"
      width="400"
      height="600"
      viewBox="0 0 400 600"
      fill="none"
    >
      {STONES.map((s, i) => (
        <ellipse
          key={i}
          cx={s.x}
          cy={s.y}
          rx={s.r}
          ry={s.r * 0.4}
          fill="#8B7355"
          opacity={s.o}
        />
      ))}
      {/* The lantern walking the trail — same idea as the loading screen,
          scaled down to an ambient touch rather than the main event. */}
      <circle r="4" fill="#E8C766" className="pilgrim-path-walker">
        <animateMotion dur="7s" repeatCount="indefinite" path={WALK_PATH} />
        <animate
          attributeName="opacity"
          values="0;0.9;0.9;0"
          keyTimes="0;0.15;0.85;1"
          dur="7s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  </div>
);

export default PilgrimPathBackground;
