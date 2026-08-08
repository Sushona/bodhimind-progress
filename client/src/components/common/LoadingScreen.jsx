/**
 * LoadingScreen - "Walking the Path" preloader
 * Camera approaches along a stone path and the walk ENDS exactly on
 * Hero.jsx's resting camera pose, so when this fades out and Hero
 * mounts, there's no visible cut — you're just still standing there.
 *
 * Sync block below is read from Hero.jsx — if your senior changes
 * Hero's initial camera, fov, or stupa position, update these too.
 * @module components/common/LoadingScreen
 */

import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, useProgress } from '@react-three/drei';
import { FaWalking } from 'react-icons/fa';
import { gsap } from 'gsap';

// --- Synced with Hero.jsx --------------------------------------------
// Hero's camera at rest (progress=0, before any scroll):
//   camera.position.set(0, 3.5, 13); camera.lookAt(0, 0.5, -20); fov: 50
const HERO_START_POS = [0, 3.5, 13];
const HERO_LOOK_AT = [0, 0.5, -20];
const HERO_FOV = 50;
// Hero's <Stupa /> group position
const STUPA_POSITION = [0, -1.2, -28];
// Hero's <Path /> stone spacing (z = -i * 1.8, sway = sin(i * 0.5) * 0.5)
const STONE_SPACING = 1.8;
// -----------------------------------------------------------------------

const STEP_COUNT = 30;
// Stones recede AHEAD of the handoff point (z=13) back to a distant
// approach, ordered farthest-first so index order == walk order.
const FAR_Z = HERO_START_POS[2] + STEP_COUNT * STONE_SPACING; // ~67
const APPROACH_START = [0, 7, FAR_Z + 8];

/** Stone path the camera walks toward Hero's starting point. Doubles as the progress bar. */
const WalkingPath = ({ progressRef }) => {
  const stones = useMemo(() => [...Array(STEP_COUNT)].map((_, i) => {
    const z = FAR_Z - i * STONE_SPACING; // i=0 farthest -> i=last nearest (~16)
    const sway = Math.sin(i * 0.5) * 0.5; // same rhythm as Hero's path
    return { x: sway, z, scale: 1.05 - i * 0.01 };
  }), []);

  const materialRefs = useRef([]);

  useFrame(() => {
    const walked = progressRef.current * STEP_COUNT;
    materialRefs.current.forEach((mat, i) => {
      if (!mat) return;
      const target = i < walked ? 0.55 : 0.15;
      mat.emissiveIntensity += (target - mat.emissiveIntensity) * 0.08;
    });
  });

  return (
    <group>
      {stones.map((s, i) => (
        <mesh key={i} position={[s.x, -1.95, s.z]} rotation={[-Math.PI / 2, 0, 0]} scale={s.scale}>
          <circleGeometry args={[1.1, 12]} />
          <meshStandardMaterial
            ref={(el) => (materialRefs.current[i] = el)}
            color="#8B7355"
            emissive="#C9A227"
            emissiveIntensity={0.15}
            roughness={0.9}
          />
        </mesh>
      ))}
      <mesh position={[0, -2.1, HERO_START_POS[2] - (STEP_COUNT * STONE_SPACING) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, STEP_COUNT * STONE_SPACING + 20]} />
        <meshStandardMaterial color="#0D1B2A" roughness={1} />
      </mesh>
    </group>
  );
};

/** A faint glow at Hero's exact stupa position — just enough to read as
 *  "the same destination", not a fully-rendered stupa (Hero owns that reveal). */
const StupaGlow = () => (
  <mesh position={STUPA_POSITION}>
    <sphereGeometry args={[2.8, 24, 24]} />
    <meshStandardMaterial
      color="#C9A227"
      emissive="#C9A227"
      emissiveIntensity={0.35}
      transparent
      opacity={0.25}
    />
  </mesh>
);

/**
 * Camera walks from a distant approach down to Hero's EXACT resting
 * pose. lookAt target stays fixed the whole time (matches Hero's own
 * fixed-target tracking), so at progress=1 the camera state is
 * bit-for-bit what Hero.jsx starts with.
 */
const WalkingCamera = ({ progressRef }) => {
  useFrame(({ camera }) => {
    const p = progressRef.current;
    const eased = p * p * (3 - 2 * p);

    const x = Math.sin(p * 3) * 0.4 * (1 - eased); // wobble that settles to 0
    const y = APPROACH_START[1] + (HERO_START_POS[1] - APPROACH_START[1]) * eased;
    const z = APPROACH_START[2] + (HERO_START_POS[2] - APPROACH_START[2]) * eased;
    const bob = Math.sin(eased * 40) * 0.03 * (1 - eased); // footstep bob, settles too

    camera.position.set(x, y + bob, z);
    camera.lookAt(...HERO_LOOK_AT);
  });
  return null;
};

const LoadingScreen = ({ onComplete, minDurationMs = 2600 }) => {
  const { progress: assetsProgress } = useProgress();
  const progressRef = useRef(0);
  const [displayPct, setDisplayPct] = useState(0);
  const [exiting, setExiting] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    const start = performance.now();
    let raf;

    const tick = () => {
      const elapsed = performance.now() - start;
      const timeFraction = Math.min(1, elapsed / minDurationMs);
      const target = Math.min(assetsProgress / 100, timeFraction);
      progressRef.current += (target - progressRef.current) * 0.15;
      setDisplayPct(Math.round(progressRef.current * 100));

      if (target >= 0.999 && progressRef.current > 0.995) {
        progressRef.current = 1; // lock to the exact Hero handoff pose
        setDisplayPct(100);
        setExiting(true);
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.9,
          delay: 0.3,
          ease: 'power2.inOut',
          onComplete,
        });
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [assetsProgress, minDurationMs, onComplete]);

  const stepsWalked = Math.min(STEP_COUNT, Math.floor((displayPct / 100) * STEP_COUNT));

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-[#0D1B2A]"
      style={{ pointerEvents: exiting ? 'none' : 'auto' }}
    >
      <Canvas camera={{ position: APPROACH_START, fov: HERO_FOV }}>
        <fog attach="fog" args={['#0D1B2A', 10, 50]} />
        <ambientLight intensity={0.4} color="#C9A227" />
        <pointLight position={[0, 10, -20]} intensity={1.5} color="#E8C766" />
        <WalkingPath progressRef={progressRef} />
        <StupaGlow />
        <Sparkles count={120} scale={[18, 8, 60]} size={0.15} speed={0.15} color="#C9A227" opacity={0.4} />
        <WalkingCamera progressRef={progressRef} />
      </Canvas>

      <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 pointer-events-none">
        <FaWalking className="text-bodhi-gold mb-4 animate-bounce" size={22} />
        <p className="text-bodhi-gold/90 text-xs tracking-[0.3em] uppercase mb-2">
          Walking the path to Lumbini
        </p>
        <p className="text-white/50 text-sm font-serif">
          {stepsWalked} of {STEP_COUNT} steps &middot; {displayPct}%
        </p>
        <div className="w-48 h-[2px] bg-white/10 mt-4 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-bodhi-gold to-bodhi-gold-light rounded-full transition-all duration-150"
            style={{ width: `${displayPct}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
