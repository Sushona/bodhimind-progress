/**
 * PrayerFlagBunting - Small pennant strip echoing Hero.jsx's prayer
 * flag line. A restrained nod to the motif above the auth card
 * header — not the full row Hero uses, just a hint.
 * @module components/common/PrayerFlagBunting
 */

import React from 'react';

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];

const PrayerFlagBunting = () => (
  <div className="flex flex-col items-center mb-3">
    <div className="w-28 h-px bg-bodhi-gold/20 -mb-px" />
    <div className="flex gap-1.5">
      {COLORS.map((c, i) => (
        <span
          key={i}
          className="w-2.5 h-3.5 opacity-60"
          style={{
            backgroundColor: c,
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          }}
        />
      ))}
    </div>
  </div>
);

export default PrayerFlagBunting;
