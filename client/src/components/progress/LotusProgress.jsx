import { useRef } from "react";

const STAGES = [
  { max: 0, name: "Seed" },
  { max: 3, name: "Bud" },
  { max: 7, name: "Opening" },
  { max: 14, name: "Blooming" },
  { max: 30, name: "Radiant" },
];

function getStageName(days) {
  let stage = STAGES[0];
  for (const s of STAGES) if (days >= s.max) stage = s;
  return stage.name;
}

function Petal({ angle, length, color, opacity, scale, delay }) {
  const rad = (angle * Math.PI) / 180;
  const tipX = Math.sin(rad) * length;
  const tipY = -Math.cos(rad) * length * 0.9;
  const cx1 = Math.sin(rad - 0.35) * length * 0.55;
  const cy1 = -Math.cos(rad - 0.35) * length * 0.55;
  const cx2 = Math.sin(rad + 0.35) * length * 0.55;
  const cy2 = -Math.cos(rad + 0.35) * length * 0.55;
  const d = `M0,0 Q${cx1},${cy1} ${tipX},${tipY} Q${cx2},${cy2} 0,0 Z`;

  return (
    <path
      d={d}
      fill={color}
      opacity={opacity}
      transform={`scale(${scale})`}
      style={{
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}s`,
      }}
    />
  );
}

function BuddhaSilhouette({ opacity }) {
  return (
    <g transform="translate(0,-108)" style={{ transition: "opacity 1s ease" }} opacity={opacity}>
      <circle cx="0" cy="0" r="20" fill="#BA7517" />
      <circle cx="0" cy="-24" r="4" fill="#BA7517" />
      <path d="M -36,32 Q -36,5 0,5 Q 36,5 36,32 L 36,48 Q 0,60 -36,48 Z" fill="#D4537E" />
      <path d="M -40,46 Q 0,36 40,46 L 36,58 Q 0,50 -36,58 Z" fill="#BA7517" />
    </g>
  );
}

function Sparkles({ count }) {
  const sparkles = useRef(
    Array.from({ length: 26 }).map(() => ({
      x: (Math.random() - 0.5) * 380,
      y: (Math.random() - 0.5) * 340,
      r: 1.5 + Math.random() * 2,
      delay: Math.random() * 3.5,
      duration: 2.8 + Math.random() * 2.5,
    }))
  ).current;

  return (
    <>
      {sparkles.slice(0, count).map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#FFD98A"
          style={{
            animation: `lotusFloatUp ${s.duration}s ease-in infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </>
  );
}

export default function LotusProgress({ streakDays = 0, maxDays = 30 }) {
  const growth = Math.min(streakDays / maxDays, 1);
  const outerScale = Math.min(growth * 2.2, 1);
  const innerScale = Math.max(0, Math.min((growth - 0.15) * 2.2, 1));
  const outerVisual = 0.3 + 0.7 * outerScale;
  const innerVisual = 0.3 + 0.7 * innerScale;
  const buddhaOpacity = streakDays >= 14 ? Math.min((streakDays - 14) / 6, 1) * 0.9 : 0;
  const sparkleCount = Math.round(growth * 22);

  const outerAngles = [0, 45, 90, 135, 180, 225, 270, 315];
  const innerAngles = [22, 67, 112, 157, 202, 247, 292, 337];

  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%", padding: "1.5rem 0" }}>
      <style>{`
        @keyframes lotusBreathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.12); } }
        @keyframes lotusSway {
          0%,100% { transform: translate(210px,280px) rotate(-1.5deg); }
          50% { transform: translate(210px,280px) rotate(1.5deg); }
        }
        @keyframes lotusFloatUp { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(-55px); opacity: 0; } }
        .lotus-flower-group {
          transform: translate(210px, 280px);
          animation: lotusSway 6s ease-in-out infinite;
          transform-origin: center;
        }
        .lotus-glow { animation: lotusBreathe 5s ease-in-out infinite; transform-origin: center; }
      `}</style>

      <div style={{ display: "grid", placeItems: "center" }}>
        <svg width="420" height="440" viewBox="0 0 420 440" role="img" aria-label="Practice growth visual" style={{ display: "block" }}>
          <defs>
            <radialGradient id="lotusGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F0997B" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#F0997B" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#F0997B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g transform="translate(210,280)">
            <Sparkles count={sparkleCount} />
          </g>

          <circle
            className="lotus-glow"
            cx="210"
            cy="280"
            r="190"
            fill="url(#lotusGlowGrad)"
            opacity={growth * 0.7}
            style={{ transition: "opacity 0.8s ease" }}
          />

          <g transform="translate(210,150)">
            <BuddhaSilhouette opacity={buddhaOpacity} />
          </g>

          <g className="lotus-flower-group">
            {outerAngles.map((a, i) => (
              <Petal key={`o-${a}`} angle={a} length={130} color="#D4537E" opacity={outerVisual} scale={outerVisual} delay={i * 0.05} />
            ))}
            {innerAngles.map((a, i) => (
              <Petal key={`i-${a}`} angle={a} length={92} color="#ED93B1" opacity={innerVisual} scale={innerVisual} delay={i * 0.05 + 0.15} />
            ))}
            <circle cx="0" cy="0" r="14" fill="#BA7517" />
          </g>
        </svg>

        <p style={{ fontSize: 18, fontWeight: 600, margin: "0.5rem 0 0", color: "#fff", textAlign: "center" }}>
          {getStageName(streakDays)}
        </p>
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: "2px 0 0", textAlign: "center" }}>
          Day {streakDays}
        </p>
      </div>
    </div>
  );
}