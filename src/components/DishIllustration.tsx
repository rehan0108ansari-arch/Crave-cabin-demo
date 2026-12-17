import type {DishArtType} from '../data/restaurant';

interface DishIllustrationProps {
  artType: DishArtType;
}

export function DishIllustration({artType}: DishIllustrationProps) {
  return (
    <div
      className="relative w-full h-full bg-gradient-to-br from-[#F4ECE1] via-[#EFE3D3] to-[#E7D6C1] flex items-center justify-center overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural tabletop arc */}
      <div className="absolute -bottom-10 w-56 h-24 rounded-full bg-[#2B211D]/[0.04]" />

      {artType === 'loaded-fries' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="112" rx="64" ry="14" fill="#2B211D" fillOpacity="0.1" />
          <path d="M44 76 H156 L140 112 C136 118 64 118 60 112 Z" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <rect x="66" y="40" width="9" height="40" rx="3" transform="rotate(-14 66 40)" fill="#D98A3C" stroke="#2B211D" strokeWidth="2" />
          <rect x="84" y="32" width="9" height="46" rx="3" transform="rotate(-5 84 32)" fill="#E4A04E" stroke="#2B211D" strokeWidth="2" />
          <rect x="102" y="30" width="9" height="48" rx="3" transform="rotate(4 102 30)" fill="#D98A3C" stroke="#2B211D" strokeWidth="2" />
          <rect x="120" y="36" width="9" height="44" rx="3" transform="rotate(14 120 36)" fill="#E4A04E" stroke="#2B211D" strokeWidth="2" />
          <path d="M58 72 Q80 56 100 70 Q122 58 142 74" fill="none" stroke="#C4541C" strokeWidth="5" strokeLinecap="round" />
          <circle cx="88" cy="58" r="3" fill="#2F5233" />
          <circle cx="114" cy="60" r="3" fill="#2F5233" />
          <circle cx="101" cy="52" r="2.5" fill="#2F5233" />
        </svg>
      )}

      {artType === 'crispy-paneer' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="112" rx="68" ry="15" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <rect x="58" y="64" width="28" height="28" rx="6" transform="rotate(-8 58 64)" fill="#C4541C" stroke="#2B211D" strokeWidth="2.2" />
          <rect x="86" y="50" width="30" height="30" rx="6" transform="rotate(6 86 50)" fill="#D86B2E" stroke="#2B211D" strokeWidth="2.2" />
          <rect x="112" y="66" width="28" height="28" rx="6" transform="rotate(10 112 66)" fill="#C4541C" stroke="#2B211D" strokeWidth="2.2" />
          <circle cx="144" cy="96" r="14" fill="#2F5233" stroke="#2B211D" strokeWidth="2" />
          <circle cx="144" cy="96" r="7" fill="#FAF6F0" fillOpacity="0.35" />
        </svg>
      )}

      {artType === 'peri-wings' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="108" rx="68" ry="16" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <path d="M56 88 C54 66 78 52 96 66 C106 74 104 94 86 98 Z" fill="#C4541C" stroke="#2B211D" strokeWidth="2.2" />
          <path d="M96 76 C100 52 128 48 140 66 C148 78 134 98 114 96 Z" fill="#A84414" stroke="#2B211D" strokeWidth="2.2" />
          <circle cx="62" cy="94" r="7" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2" />
          <path d="M138 92 Q148 80 154 94 Q146 104 138 92 Z" fill="#2F5233" />
        </svg>
      )}

      {artType === 'club-sandwich' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="112" rx="66" ry="14" fill="#2B211D" fillOpacity="0.08" />
          <path d="M48 96 L102 44 L154 96 Z" fill="#E8C79B" stroke="#2B211D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M54 88 L148 88" stroke="#2F5233" strokeWidth="5" strokeLinecap="round" />
          <path d="M62 78 L140 78" stroke="#C4541C" strokeWidth="5" strokeLinecap="round" />
          <path d="M72 68 L130 68" stroke="#FAF6F0" strokeWidth="4" strokeLinecap="round" />
          <line x1="102" y1="30" x2="102" y2="56" stroke="#2B211D" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="102" cy="28" r="4.5" fill="#C4541C" />
        </svg>
      )}

      {artType === 'veggie-burger' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="114" rx="62" ry="12" fill="#2B211D" fillOpacity="0.08" />
          <path d="M52 70 C52 40 148 40 148 70 Z" fill="#DC9A56" stroke="#2B211D" strokeWidth="2.5" />
          <path d="M46 76 Q62 84 78 76 Q94 68 110 76 Q128 84 154 76" fill="none" stroke="#2F5233" strokeWidth="6" strokeLinecap="round" />
          <rect x="48" y="82" width="104" height="14" rx="7" fill="#7D4927" stroke="#2B211D" strokeWidth="2.2" />
          <path d="M54 98 H146 C146 110 54 110 54 98 Z" fill="#DC9A56" stroke="#2B211D" strokeWidth="2.5" />
          <circle cx="84" cy="54" r="2" fill="#FAF6F0" />
          <circle cx="102" cy="49" r="2" fill="#FAF6F0" />
          <circle cx="118" cy="55" r="2" fill="#FAF6F0" />
        </svg>
      )}

      {artType === 'peri-wrap' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="112" rx="68" ry="14" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <g transform="rotate(-14 100 76)">
            <rect x="44" y="56" width="112" height="38" rx="18" fill="#E8C79B" stroke="#2B211D" strokeWidth="2.5" />
            <ellipse cx="144" cy="75" rx="10" ry="16" fill="#C4541C" stroke="#2B211D" strokeWidth="2" />
            <circle cx="142" cy="70" r="4" fill="#2F5233" />
            <circle cx="146" cy="80" r="3.5" fill="#FAF6F0" />
          </g>
        </svg>
      )}

      {artType === 'grill-platter' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <circle cx="100" cy="78" r="48" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <circle cx="100" cy="78" r="38" fill="none" stroke="#2B211D" strokeOpacity="0.15" strokeWidth="1.5" />
          <path d="M68 88 C68 62 104 62 104 88 Z" fill="#EFE0C6" stroke="#2B211D" strokeWidth="2" />
          <rect x="108" y="64" width="24" height="16" rx="4" fill="#C4541C" stroke="#2B211D" strokeWidth="2" />
          <circle cx="114" cy="94" r="9" fill="#2F5233" stroke="#2B211D" strokeWidth="2" />
        </svg>
      )}

      {artType === 'creamy-pasta' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <path d="M40 76 H160 C156 108 134 118 100 118 C66 118 44 108 40 76 Z" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <rect x="64" y="56" width="24" height="10" rx="5" transform="rotate(-20 64 56)" fill="#E4B86E" stroke="#2B211D" strokeWidth="2" />
          <rect x="94" y="50" width="24" height="10" rx="5" transform="rotate(14 94 50)" fill="#E4B86E" stroke="#2B211D" strokeWidth="2" />
          <rect x="114" y="60" width="24" height="10" rx="5" transform="rotate(-10 114 60)" fill="#E4B86E" stroke="#2B211D" strokeWidth="2" />
          <path d="M96 42 Q104 32 110 44 Q102 52 96 42 Z" fill="#2F5233" />
        </svg>
      )}

      {artType === 'masala-lemonade' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <path d="M74 44 H126 L118 116 H82 Z" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M78 62 H122 L116 112 H84 Z" fill="#E8B84B" fillOpacity="0.8" />
          <circle cx="126" cy="46" r="14" fill="#F2CE5B" stroke="#2B211D" strokeWidth="2.2" />
          <line x1="94" y1="26" x2="104" y2="96" stroke="#2F5233" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {artType === 'cold-coffee' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <path d="M76 46 H124 L118 116 H82 Z" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M79 66 H121 L116 112 H84 Z" fill="#7D4F35" />
          <path d="M77 52 C77 40 123 40 123 52 Z" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2" />
          <line x1="108" y1="24" x2="98" y2="88" stroke="#C4541C" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {artType === 'skillet-brownie' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <line x1="138" y1="86" x2="168" y2="86" stroke="#2B211D" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="96" cy="86" rx="46" ry="30" fill="#2B211D" />
          <ellipse cx="96" cy="84" rx="36" ry="22" fill="#5A3322" />
          <circle cx="96" cy="70" r="16" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2" />
          <path d="M84 66 Q96 76 108 64" fill="none" stroke="#3E2115" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {artType === 'caramel-custard' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <ellipse cx="100" cy="112" rx="64" ry="12" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <path d="M68 106 L78 58 H122 L132 106 Z" fill="#F4D392" stroke="#2B211D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M77 62 C88 52 112 52 123 62 L120 72 C110 66 90 66 80 72 Z" fill="#C4541C" />
        </svg>
      )}

      {artType === 'choco-sundae' && (
        <svg viewBox="0 0 200 150" className="w-44 h-36">
          <path d="M70 74 H130 L114 106 H86 Z" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.5" />
          <line x1="100" y1="106" x2="100" y2="120" stroke="#2B211D" strokeWidth="3" />
          <ellipse cx="100" cy="120" rx="22" ry="5" fill="#FAF6F0" stroke="#2B211D" strokeWidth="2.2" />
          <circle cx="88" cy="64" r="14" fill="#F7EAD7" stroke="#2B211D" strokeWidth="2.2" />
          <circle cx="112" cy="64" r="14" fill="#6F412C" stroke="#2B211D" strokeWidth="2.2" />
          <circle cx="100" cy="50" r="13" fill="#C4541C" stroke="#2B211D" strokeWidth="2.2" />
        </svg>
      )}
    </div>
  );
}
