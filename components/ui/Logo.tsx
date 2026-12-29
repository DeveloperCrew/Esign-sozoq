import { BRAND_NAME } from "@/lib/brand";

export function Logo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 1000 146.59"
      aria-hidden="true"
      height="20"
      width="136"
      className="site-wordmark"
    >
      <g>
        <path
          d="M120.96 28.2v90.19c0 15.55-12.65 28.2-28.2 28.2H28.2c-15.55 0-28.2-12.65-28.2-28.2V51.32h6.58c3.63 0 6.59 2.95 6.59 6.59v60.48c0 8.29 6.74 15.03 15.03 15.03h64.56c8.29 0 15.04-6.74 15.04-15.03V28.2c0-8.29-6.75-15.04-15.04-15.04H54.85c-3.64 0-6.59-2.95-6.59-6.58V0h44.5c15.55 0 28.2 12.65 28.2 28.2"
          className="logo_svg__cls-1"
        />
        <path
          d="M40.11 0v28.01c0 8.23-6.7 14.93-14.93 14.93H0v-1.75c-.01-7.18.11-7.52 4.14-12.06L26.37 4.45C30.06.35 32.51 0 39.11 0z"
          className="logo_svg__cls-1"
        />
        <path
          d="M82.25 81.45H39.08c-3.08 0-5.58-2.5-5.58-5.58s2.5-5.58 5.58-5.58h43.17c3.08 0 5.58 2.5 5.58 5.58s-2.5 5.58-5.58 5.58M65.1 101.62H39.08c-3.08 0-5.58-2.5-5.58-5.58s2.5-5.58 5.58-5.58H65.1c3.08 0 5.58 2.5 5.58 5.58s-2.5 5.58-5.58 5.58M82.25 61.28H56.23c-3.08 0-5.58-2.5-5.58-5.58s2.5-5.58 5.58-5.58h26.02c3.08 0 5.58 2.5 5.58 5.58s-2.5 5.58-5.58 5.58"
          className="logo_svg__cls-2"
        />
      </g>
      <text
        x="158"
        y="115"
        fill="#080a0b"
        fontFamily="Inter, sans-serif"
        fontSize="114"
        fontWeight="750"
        letterSpacing="-3"
        textLength="840"
        lengthAdjust="spacingAndGlyphs"
      >
        {BRAND_NAME}
      </text>
    </svg>
  );
}
