export default function Logo({ light = false }) {
  const disc = light ? '#FCFAF7' : '#0F291E';
  const k = light ? '#0F291E' : '#FCFAF7';
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="30" r="28" fill={disc} stroke="#D4AF37" strokeWidth="1.5" />
      <text x="15" y="40" fontFamily="Cormorant Garamond,serif" fontWeight="600" fontSize="28" fill={k}>K</text>
      <text x="30" y="40" fontFamily="Cormorant Garamond,serif" fontWeight="600" fontSize="28" fill="#D4AF37">N</text>
      <path d="M8 48Q30 38 52 12" stroke="#D4AF37" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
