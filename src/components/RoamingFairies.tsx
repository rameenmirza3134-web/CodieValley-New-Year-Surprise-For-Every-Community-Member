import type { CSSProperties } from "react";

interface FairyProps {
  idSuffix: string;
  bodyColor: string;
  wingLight: string;
  wingEdge: string;
  starColor: string;
  className?: string;
}

function FairySvg({
  idSuffix,
  bodyColor,
  wingLight,
  wingEdge,
  starColor,
  className,
}: FairyProps) {
  const wingGradId = `fairy-wing-${idSuffix}`;
  const glowGradId = `fairy-glow-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={wingGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={wingLight} stopOpacity="0.92" />
          <stop offset="65%" stopColor={wingEdge} stopOpacity="0.62" />
          <stop offset="100%" stopColor={wingLight} stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F8EBD4" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#CDA375" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#CDA375" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ambient stardust halo */}
      <circle cx="96" cy="24" r="16" fill={`url(#${glowGradId})`} />

      {/* Trailing stardust sparkles behind the fairy */}
      <circle
        cx="16"
        cy="62"
        r="2.4"
        fill={starColor}
        className="animate-dust-twinkle"
        style={
          {
            "--dust-duration": "1.3s",
            "--dust-delay": "0s",
          } as CSSProperties
        }
      />
      <circle
        cx="26"
        cy="54"
        r="1.8"
        fill="#CDA375"
        className="animate-dust-twinkle"
        style={
          {
            "--dust-duration": "1.6s",
            "--dust-delay": "0.35s",
          } as CSSProperties
        }
      />
      <path
        d="M11 45 L12.5 49 L16.5 50.5 L12.5 52 L11 56 L9.5 52 L5.5 50.5 L9.5 49 Z"
        fill="#CDA375"
        className="animate-dust-twinkle"
        style={
          {
            "--dust-duration": "1.5s",
            "--dust-delay": "0.6s",
          } as CSSProperties
        }
      />

      {/* Back fluttering wing */}
      <g className="animate-wing-flutter-back">
        <path
          d="M52 44 C36 22, 18 14, 18 28 C18 39, 34 46, 52 48 Z"
          fill={`url(#${wingGradId})`}
          stroke={wingEdge}
          strokeWidth="0.8"
        />
      </g>

      {/* Front upper & lower translucent fluttering wings */}
      <g className="animate-wing-flutter">
        <path
          d="M54 44 C46 14, 24 4, 20 19 C17 31, 35 42, 54 46 Z"
          fill={`url(#${wingGradId})`}
          stroke={wingEdge}
          strokeWidth="0.9"
        />
        <path
          d="M54 49 C38 48, 22 57, 26 67 C30 74, 46 62, 55 52 Z"
          fill={`url(#${wingGradId})`}
          stroke={wingEdge}
          strokeWidth="0.8"
        />
      </g>

      {/* Graceful fairy body & flowing fairytale gown */}
      <g fill={bodyColor}>
        {/* Head & delicate hair bun */}
        <circle cx="67" cy="27" r="6" />
        <circle cx="60" cy="23" r="3.4" />
        {/* Torso & arched fairytale dress */}
        <path d="M64 33 C60 39, 55 46, 48 56 C44 63, 41 68, 34 73 C44 74, 52 70, 58 62 C63 55, 66 47, 70 39 C71 35, 68 32, 64 33 Z" />
        {/* Extended graceful leg */}
        <path d="M51 64 C44 73, 38 80, 32 84 C34 86, 42 81, 49 72 Z" />
        {/* Extended wand arm */}
        <path d="M67 36 C74 34, 80 31, 86 28 C87 30, 81 34, 68 40 Z" />
      </g>

      {/* Delicate golden magic wand */}
      <line
        x1="84"
        y1="30"
        x2="96"
        y2="23"
        stroke="#CDA375"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Glowing 4-point wand star */}
      <path
        d="M96 15 L98 21 L104 23 L98 25 L96 31 L94 25 L88 23 L94 21 Z"
        fill={starColor}
        className="animate-dust-twinkle"
        style={
          {
            "--dust-duration": "1.1s",
            "--dust-delay": "0.15s",
          } as CSSProperties
        }
      />
    </svg>
  );
}

interface RoamingFairyConfig {
  id: string;
  animationClass: string;
  sizeClass: string;
  bodyColor: string;
  wingLight: string;
  wingEdge: string;
  starColor: string;
}

// All fairies colored strictly to match the Codie Valley logo palette
const ROAMING_FAIRIES: readonly RoamingFairyConfig[] = [
  {
    id: "fairy-1",
    animationClass: "animate-fairy-roam-a",
    sizeClass: "w-20 sm:w-24",
    bodyColor: "#323133",
    wingLight: "#F8EBD4",
    wingEdge: "#CDA375",
    starColor: "#F5E5CB",
  },
  {
    id: "fairy-2",
    animationClass: "animate-fairy-roam-b",
    sizeClass: "w-16 sm:w-22",
    bodyColor: "#7D5E36",
    wingLight: "#FFFFFF",
    wingEdge: "#DCC9B3",
    starColor: "#CDA375",
  },
  {
    id: "fairy-3",
    animationClass: "animate-fairy-roam-c",
    sizeClass: "w-16 sm:w-20",
    bodyColor: "#575558",
    wingLight: "#F8F6F4",
    wingEdge: "#CDA375",
    starColor: "#F5E5CB",
  },
  {
    id: "fairy-4",
    animationClass: "animate-fairy-roam-d",
    sizeClass: "w-18 sm:w-22",
    bodyColor: "#8F6C42",
    wingLight: "#F8EBD4",
    wingEdge: "#A58D76",
    starColor: "#FFFFFF",
  },
  {
    id: "fairy-5",
    animationClass: "animate-fairy-roam-e",
    sizeClass: "w-14 sm:w-18",
    bodyColor: "#323133",
    wingLight: "#FFFFFF",
    wingEdge: "#CDA375",
    starColor: "#CDA375",
  },
];

export function RoamingFairies() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {ROAMING_FAIRIES.map((fairy) => (
        <div
          key={fairy.id}
          className={`absolute left-0 top-0 drop-shadow-[0_6px_14px_rgba(205,163,117,0.42)] ${fairy.animationClass}`}
        >
          <FairySvg
            idSuffix={fairy.id}
            bodyColor={fairy.bodyColor}
            wingLight={fairy.wingLight}
            wingEdge={fairy.wingEdge}
            starColor={fairy.starColor}
            className={fairy.sizeClass}
          />
        </div>
      ))}
    </div>
  );
}
