export function Arrow({ angle = -45 }: { angle?: number }) {
  return (
    <svg aria-hidden="true" className="arrow" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        transform={`rotate(${angle} 12 12)`}
        d="M3 12H21M13 4L21 12L13 20"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </svg>
  );
}
export function Mark() {
  return (
    <svg aria-hidden="true" width="66" height="36" viewBox="0 0 72 36" fill="currentColor">
      <path d="M38 2H17L6 12.5v7H23l-5 5H5l-5 9h22L33 23v-7H16l5-5h12z" />
      <path d="M69 2H48L37 12.5v7h17l-5 5H36l-5 9h22L64 23v-7H47l5-5h12z" />
      <circle cx="67.5" cy="29" r="4.5" fill="#FF572E" />
    </svg>
  );
}

export function FrameStep({ previous = false }: { previous?: boolean }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        transform={previous ? "rotate(180 12 12)" : undefined}
        d="M5 5.25v13.5L16 12zM17 5h2v14h-2z"
      />
    </svg>
  );
}
