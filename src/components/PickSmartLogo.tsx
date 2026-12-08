interface PickSmartLogoProps {
  className?: string;
}

export function PickSmartLogo({ className = 'w-8 h-8' }: PickSmartLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Target / Magnifier outer precision ring in deep navy */}
      <circle
        cx="17.5"
        cy="17.5"
        r="12"
        stroke="#0B253A"
        strokeWidth="2.8"
      />
      {/* Subtle inner target reticle ticks */}
      <path
        d="M17.5 3.5V6.5M17.5 28.5V31.5M3.5 17.5H6.5M28.5 17.5H31.5"
        stroke="#0F3452"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Magnifier handle */}
      <path
        d="M26.5 26.5L35 35"
        stroke="#0B253A"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {/* Upward smart-pick trend arrow inside lens in emerald green */}
      <path
        d="M11.5 20.5L15.5 16.5L18.5 19L23.5 13.5"
        stroke="#059669"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 13.5H23.5V17"
        stroke="#059669"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
