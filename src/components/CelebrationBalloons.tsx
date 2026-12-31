import type { CSSProperties } from "react";

type BalloonTone = "gold" | "charcoal" | "pearl" | "bronze";

interface BalloonSvgProps {
  tone: BalloonTone;
  idSuffix: string;
  className?: string;
}

const BALLOON_PALETTES: Record<
  BalloonTone,
  { highlight: string; mid: string; shadow: string; stringColor: string; rim: string }
> = {
  gold: {
    highlight: "#F5E5CB",
    mid: "#CDA375",
    shadow: "#8F6C42",
    stringColor: "#A58D76",
    rim: "#FBF1DF",
  },
  charcoal: {
    highlight: "#6A686D",
    mid: "#3C3D43",
    shadow: "#232225",
    stringColor: "#887769",
    rim: "#B8A58E",
  },
  pearl: {
    highlight: "#FFFFFF",
    mid: "#E9E7E6",
    shadow: "#BEBDBD",
    stringColor: "#A58D76",
    rim: "#FFFFFF",
  },
  bronze: {
    highlight: "#E6D5C2",
    mid: "#A58D76",
    shadow: "#6E5A48",
    stringColor: "#887769",
    rim: "#F0E2D1",
  },
};

export function BalloonSvg({ tone, idSuffix, className }: BalloonSvgProps) {
  const palette = BALLOON_PALETTES[tone];
  const gradId = `balloon-grad-${tone}-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 80 148"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={gradId} cx="34%" cy="28%" r="68%">
          <stop offset="0%" stopColor={palette.highlight} />
          <stop offset="52%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.shadow} />
        </radialGradient>
      </defs>
      {/* Curved string */}
      <path
        d="M40 86 C35 104, 46 118, 39 144"
        stroke={palette.stringColor}
        strokeWidth="1.2"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      {/* Knot */}
      <path
        d="M36 81 L44 81 L41.5 87 L38.5 87 Z"
        fill={palette.shadow}
      />
      {/* Sculpted balloon body */}
      <path
        d="M40 6 C61 6, 72 24, 72 44 C72 64, 54 78, 40 82 C26 78, 8 64, 8 44 C8 24, 19 6, 40 6 Z"
        fill={`url(#${gradId})`}
        stroke={palette.rim}
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      {/* Soft specular sheen matching logo's 3D studio lighting */}
      <ellipse
        cx="28"
        cy="29"
        rx="7"
        ry="13"
        transform="rotate(24 28 29)"
        fill={palette.highlight}
        fillOpacity="0.44"
      />
    </svg>
  );
}

interface AmbientBalloonConfig {
  id: string;
  tone: BalloonTone;
  positionClass: string;
  sizeClass: string;
  duration: string;
  delay: string;
}

const AMBIENT_BALLOONS: readonly AmbientBalloonConfig[] = [
  // Left bouquet cluster
  {
    id: "amb-1",
    tone: "gold",
    positionClass: "left-1 top-[8%] sm:left-4 lg:left-[4%]",
    sizeClass: "w-11 sm:w-14 lg:w-16 opacity-90",
    duration: "6.4s",
    delay: "0s",
  },
  {
    id: "amb-2",
    tone: "pearl",
    positionClass: "left-8 top-[18%] sm:left-14 lg:left-[9%]",
    sizeClass: "w-9 sm:w-12 lg:w-14 opacity-85",
    duration: "7.6s",
    delay: "0.9s",
  },
  {
    id: "amb-3",
    tone: "charcoal",
    positionClass: "left-2 top-[34%] hidden sm:block lg:left-[3%]",
    sizeClass: "w-11 lg:w-14 opacity-80",
    duration: "7.2s",
    delay: "1.4s",
  },
  {
    id: "amb-4",
    tone: "bronze",
    positionClass: "left-1 top-[56%] sm:left-8 lg:left-[8%]",
    sizeClass: "w-9 sm:w-11 lg:w-13 opacity-80",
    duration: "8.1s",
    delay: "0.5s",
  },
  {
    id: "amb-5",
    tone: "gold",
    positionClass: "left-6 top-[72%] hidden md:block lg:left-[5%]",
    sizeClass: "w-12 lg:w-14 opacity-75",
    duration: "6.9s",
    delay: "1.9s",
  },
  {
    id: "amb-6",
    tone: "pearl",
    positionClass: "left-[16%] top-[6%] hidden lg:block",
    sizeClass: "w-10 opacity-75",
    duration: "8.4s",
    delay: "2.3s",
  },

  // Right bouquet cluster
  {
    id: "amb-7",
    tone: "charcoal",
    positionClass: "right-1 top-[9%] sm:right-5 lg:right-[4%]",
    sizeClass: "w-11 sm:w-14 lg:w-16 opacity-85",
    duration: "6.8s",
    delay: "0.4s",
  },
  {
    id: "amb-8",
    tone: "gold",
    positionClass: "right-9 top-[20%] sm:right-14 lg:right-[9%]",
    sizeClass: "w-9 sm:w-12 lg:w-14 opacity-85",
    duration: "7.9s",
    delay: "1.2s",
  },
  {
    id: "amb-9",
    tone: "pearl",
    positionClass: "right-2 top-[36%] hidden sm:block lg:right-[3%]",
    sizeClass: "w-11 lg:w-13 opacity-80",
    duration: "7.3s",
    delay: "2.1s",
  },
  {
    id: "amb-10",
    tone: "bronze",
    positionClass: "right-1 top-[58%] sm:right-8 lg:right-[8%]",
    sizeClass: "w-9 sm:w-11 lg:w-13 opacity-80",
    duration: "8.0s",
    delay: "0.8s",
  },
  {
    id: "amb-11",
    tone: "gold",
    positionClass: "right-6 top-[74%] hidden md:block lg:right-[5%]",
    sizeClass: "w-12 lg:w-14 opacity-75",
    duration: "6.7s",
    delay: "1.6s",
  },
  {
    id: "amb-12",
    tone: "charcoal",
    positionClass: "right-[16%] top-[6%] hidden lg:block",
    sizeClass: "w-10 opacity-70",
    duration: "8.6s",
    delay: "2.5s",
  },
];

export function AmbientBalloons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {AMBIENT_BALLOONS.map((b) => (
        <div
          key={b.id}
          className={`absolute animate-balloon-float ${b.positionClass}`}
          style={
            {
              "--float-duration": b.duration,
              "--float-delay": b.delay,
            } as CSSProperties
          }
        >
          <BalloonSvg tone={b.tone} idSuffix={b.id} className={b.sizeClass} />
        </div>
      ))}
    </div>
  );
}

interface BurstBalloonConfig {
  id: string;
  tone: BalloonTone;
  left: string;
  sizeClass: string;
  duration: string;
  delay: string;
  drift: string;
  tilt: string;
}

const BURST_BALLOONS: readonly BurstBalloonConfig[] = [
  { id: "b1", tone: "gold", left: "3%", sizeClass: "w-14 sm:w-18", duration: "5.2s", delay: "0s", drift: "24px", tilt: "-6deg" },
  { id: "b2", tone: "charcoal", left: "9%", sizeClass: "w-12 sm:w-16", duration: "5.8s", delay: "0.35s", drift: "-18px", tilt: "5deg" },
  { id: "b3", tone: "pearl", left: "15%", sizeClass: "w-13 sm:w-17", duration: "5.4s", delay: "0.15s", drift: "28px", tilt: "-4deg" },
  { id: "b4", tone: "bronze", left: "21%", sizeClass: "w-11 sm:w-14", duration: "6.0s", delay: "0.5s", drift: "-20px", tilt: "6deg" },
  { id: "b5", tone: "gold", left: "28%", sizeClass: "w-14 sm:w-18", duration: "5.5s", delay: "0.22s", drift: "18px", tilt: "-5deg" },
  { id: "b6", tone: "charcoal", left: "34%", sizeClass: "w-11 sm:w-15", duration: "6.1s", delay: "0.65s", drift: "-16px", tilt: "4deg" },
  { id: "b7", tone: "pearl", left: "41%", sizeClass: "w-13 sm:w-16", duration: "5.3s", delay: "0.08s", drift: "26px", tilt: "-6deg" },
  { id: "b8", tone: "bronze", left: "47%", sizeClass: "w-12 sm:w-15", duration: "5.9s", delay: "0.42s", drift: "-22px", tilt: "5deg" },
  { id: "b9", tone: "gold", left: "53%", sizeClass: "w-14 sm:w-18", duration: "5.4s", delay: "0.18s", drift: "20px", tilt: "-4deg" },
  { id: "b10", tone: "pearl", left: "59%", sizeClass: "w-11 sm:w-15", duration: "6.2s", delay: "0.58s", drift: "-24px", tilt: "6deg" },
  { id: "b11", tone: "charcoal", left: "66%", sizeClass: "w-14 sm:w-17", duration: "5.6s", delay: "0.28s", drift: "22px", tilt: "-5deg" },
  { id: "b12", tone: "bronze", left: "72%", sizeClass: "w-12 sm:w-15", duration: "5.8s", delay: "0.48s", drift: "-18px", tilt: "4deg" },
  { id: "b13", tone: "gold", left: "78%", sizeClass: "w-13 sm:w-17", duration: "5.1s", delay: "0.06s", drift: "25px", tilt: "-6deg" },
  { id: "b14", tone: "pearl", left: "84%", sizeClass: "w-12 sm:w-16", duration: "5.9s", delay: "0.38s", drift: "-20px", tilt: "5deg" },
  { id: "b15", tone: "charcoal", left: "90%", sizeClass: "w-13 sm:w-16", duration: "5.4s", delay: "0.16s", drift: "-26px", tilt: "-5deg" },
  { id: "b16", tone: "bronze", left: "95%", sizeClass: "w-11 sm:w-14", duration: "6.0s", delay: "0.52s", drift: "-18px", tilt: "4deg" },
  { id: "b17", tone: "gold", left: "24%", sizeClass: "w-12 sm:w-15", duration: "6.4s", delay: "0.85s", drift: "30px", tilt: "-4deg" },
  { id: "b18", tone: "pearl", left: "74%", sizeClass: "w-12 sm:w-15", duration: "6.3s", delay: "0.9s", drift: "-28px", tilt: "5deg" },
];

// Confetti strictly using exact logo colors
const CONFETTI_COLORS = [
  "#CDA375", // champagne gold
  "#DCC9B3", // soft pearl gold
  "#F5E5CB", // bright champagne shimmer
  "#323133", // deep charcoal
  "#A58D76", // bronze taupe
  "#C0BFC0", // silver pearl
  "#F8F6F4", // sculptural ivory
];

interface ConfettiPieceConfig {
  id: string;
  left: string;
  color: string;
  width: number;
  height: number;
  isRound: boolean;
  duration: string;
  delay: string;
  drift: string;
  spin: string;
}

const CONFETTI_PIECES: readonly ConfettiPieceConfig[] = Array.from(
  { length: 52 },
  (_, i) => {
    const isRound = i % 4 === 0;
    const leftPct = ((i * 29) % 96) + 2;
    return {
      id: `cf-${i}`,
      left: `${leftPct}%`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      width: isRound ? 8 : i % 3 === 0 ? 11 : 7,
      height: isRound ? 8 : i % 3 === 0 ? 5 : 13,
      isRound,
      duration: `${3.4 + (i % 6) * 0.4}s`,
      delay: `${(i % 9) * 0.14}s`,
      drift: `${i % 2 === 0 ? "" : "-"}${20 + (i % 5) * 14}px`,
      spin: `${i % 2 === 0 ? "" : "-"}${380 + (i % 5) * 120}deg`,
    };
  }
);

interface FireworkConfig {
  id: string;
  left: string;
  top: string;
  delay: string;
  duration: string;
  color: string;
  distance: string;
}

const FIREWORKS: readonly FireworkConfig[] = [
  { id: "fw-1", left: "20%", top: "22%", delay: "0.1s", duration: "1.9s", color: "#CDA375", distance: "-82px" },
  { id: "fw-2", left: "80%", top: "18%", delay: "0.45s", duration: "2.0s", color: "#E8D3B4", distance: "-88px" },
  { id: "fw-3", left: "50%", top: "14%", delay: "0.75s", duration: "1.8s", color: "#CDA375", distance: "-74px" },
  { id: "fw-4", left: "32%", top: "36%", delay: "1.1s", duration: "2.1s", color: "#8F6C42", distance: "-68px" },
  { id: "fw-5", left: "72%", top: "34%", delay: "1.4s", duration: "1.95s", color: "#323133", distance: "-72px" },
];

const SPARK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

interface CelebrationOverlayProps {
  burstKey: number;
}

export function CelebrationOverlay({ burstKey }: CelebrationOverlayProps) {
  if (burstKey <= 0) {
    return null;
  }

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Champagne & charcoal firework bursts */}
      {FIREWORKS.map((fw) => (
        <div
          key={`${burstKey}-${fw.id}`}
          className="absolute"
          style={{ left: fw.left, top: fw.top }}
        >
          <span
            className="absolute -left-10 -top-10 h-20 w-20 rounded-full border border-[#CDA375]/70 animate-firework-ring"
            style={
              {
                "--fw-duration": fw.duration,
                "--fw-delay": fw.delay,
              } as CSSProperties
            }
          />
          {SPARK_ANGLES.map((angle) => (
            <span
              key={angle}
              className="absolute left-0 top-0 h-3.5 w-[2.5px] -translate-x-1/2 -translate-y-1/2 rounded-full animate-firework-spark"
              style={
                {
                  backgroundColor: fw.color,
                  boxShadow: "0 0 6px rgba(205, 163, 117, 0.7)",
                  "--spark-angle": `${angle}deg`,
                  "--spark-dist": fw.distance,
                  "--fw-duration": fw.duration,
                  "--fw-delay": fw.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}

      {/* 18 rising logo-colored balloons */}
      {BURST_BALLOONS.map((b) => (
        <div
          key={`${burstKey}-${b.id}`}
          className="absolute bottom-[-160px] animate-balloon-burst"
          style={
            {
              left: b.left,
              "--burst-duration": b.duration,
              "--burst-delay": b.delay,
              "--balloon-drift": b.drift,
              "--balloon-tilt": b.tilt,
            } as CSSProperties
          }
        >
          <BalloonSvg
            tone={b.tone}
            idSuffix={`burst-${burstKey}-${b.id}`}
            className={b.sizeClass}
          />
        </div>
      ))}

      {/* 52 falling champagne, pearl, bronze & charcoal confetti ribbons */}
      {CONFETTI_PIECES.map((c) => (
        <span
          key={`${burstKey}-${c.id}`}
          className={`absolute top-0 animate-confetti-fall ${
            c.isRound ? "rounded-full" : "rounded-[1px]"
          }`}
          style={
            {
              left: c.left,
              width: `${c.width}px`,
              height: `${c.height}px`,
              backgroundColor: c.color,
              boxShadow:
                c.color === "#F8F6F4"
                  ? "0 0 0 1px rgba(165, 141, 118, 0.35)"
                  : undefined,
              "--confetti-duration": c.duration,
              "--confetti-delay": c.delay,
              "--confetti-drift": c.drift,
              "--confetti-spin": c.spin,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
