// Animated student illustration for the student auth screens. Same line-art language,
// canvas and animation classes as TeacherCharacter (kt-char, kt-eyes, kt-arm, kt-float),
// so both portals move identically; only the character and accent color differ.
const INK = '#0F172A';
const ACCENT = '#7C3AED';
const ACCENT_SOFT = '#EDE9FE';
const ACCENT_MID = '#C4B5FD';

export default function StudentCharacter({ excited = false }) {
  return (
    <>
      {/* floating doodle bits: notebook, star, pencil */}
      <svg className="kt-float" style={{ position: 'absolute', top: '8%', left: '6%', width: '44px', height: '44px', animationDuration: '5s' }} viewBox="0 0 44 44" fill="none"><rect x="9" y="7" width="26" height="31" rx="3" stroke={INK} strokeWidth="2.4"></rect><path d="M9 14h-3M9 21h-3M9 28h-3" stroke={INK} strokeWidth="2.4" strokeLinecap="round"></path><path d="M16 16h12M16 23h12M16 30h7" stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round"></path></svg>
      <svg className="kt-float" style={{ position: 'absolute', top: '2%', right: '8%', width: '40px', height: '40px', animationDuration: '6.5s' }} viewBox="0 0 40 40" fill="none"><path d="M20 6l4.1 8.6 9.4 1.2-6.9 6.5 1.8 9.3L20 27.1l-8.4 4.5 1.8-9.3-6.9-6.5 9.4-1.2L20 6Z" stroke={INK} strokeWidth="2.4" strokeLinejoin="round"></path><circle cx="20" cy="19.5" r="2.6" fill="#F59E0B"></circle></svg>
      <svg className="kt-float" style={{ position: 'absolute', bottom: '20%', right: '2%', width: '38px', height: '38px', animationDuration: '7s' }} viewBox="0 0 38 38" fill="none"><path d="M9 29l3-9L26 6l6 6-14 14-9 3Z" stroke={INK} strokeWidth="2.4" strokeLinejoin="round"></path><path d="M22 10l6 6" stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round"></path></svg>

      <svg className="kt-char" width="230" height="300" viewBox="0 0 260 360" fill="none" style={{ overflow: 'visible' }} aria-hidden="true">
        {/* backpack behind the body */}
        <g data-part="backpack">
          <path d="M120,166 Q130,146 140,166" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none"></path>
          <rect x="78" y="166" width="104" height="96" rx="22" fill={ACCENT_MID} stroke={INK} strokeWidth="4.4"></rect>
        </g>
        {/* long hair, behind the head */}
        <path d="M84,100 Q76,44 130,42 Q184,44 176,100 Q182,134 172,158 L88,158 Q78,134 84,100 Z" fill="#fff" stroke={INK} strokeWidth="4.4" strokeLinejoin="round"></path>
        {/* legs */}
        <path d="M114,266 L110,330 M146,266 L150,330" stroke={INK} strokeWidth="4.4" strokeLinecap="round"></path>
        <path d="M100,332 h22 M140,332 h22" stroke={INK} strokeWidth="4.4" strokeLinecap="round"></path>
        {/* skirt */}
        <path d="M96,232 L164,232 L174,270 Q130,282 86,270 Z" fill={ACCENT_SOFT} stroke={INK} strokeWidth="4.4" strokeLinejoin="round"></path>
        {/* torso / sweater */}
        <path d="M94,236 L97,182 Q100,160 122,158 L138,158 Q160,160 163,182 L166,236 Q130,246 94,236 Z" fill="#fff" stroke={INK} strokeWidth="4.4" strokeLinejoin="round"></path>
        <path d="M118,159 Q130,172 142,159" stroke={INK} strokeWidth="3.4" strokeLinecap="round"></path>
        {/* backpack straps */}
        <path d="M108,162 Q104,196 108,230 M152,162 Q156,196 152,230" stroke={ACCENT} strokeWidth="4.4" strokeLinecap="round"></path>
        <rect x="102" y="196" width="10" height="8" rx="2" fill="#fff" stroke={INK} strokeWidth="2.6"></rect>
        <rect x="148" y="196" width="10" height="8" rx="2" fill="#fff" stroke={INK} strokeWidth="2.6"></rect>
        {/* arm holding an open book */}
        <path d="M97,184 Q78,206 80,232" stroke={INK} strokeWidth="4.4" strokeLinecap="round" fill="none"></path>
        <g data-part="book">
          <path d="M52,222 L78,228 L104,222 L104,254 L78,260 L52,254 Z" fill={ACCENT} stroke={INK} strokeWidth="4" strokeLinejoin="round"></path>
          <path d="M56,226 L78,231 L100,226 L100,250 L78,255 L56,250 Z" fill="#fff" stroke={INK} strokeWidth="2.6" strokeLinejoin="round"></path>
          <path d="M78,231 V255 M62,234 l10,2 M62,240 l10,2 M84,236 l10,-2 M84,242 l10,-2" stroke={INK} strokeWidth="2.2" strokeLinecap="round"></path>
        </g>
        <circle cx="80" cy="236" r="8" fill="#fff" stroke={INK} strokeWidth="4"></circle>
        {/* waving arm */}
        <g className={`kt-arm ${excited ? 'kt-wave-fast' : ''}`}>
          <path d="M162,182 Q190,158 198,120" stroke={INK} strokeWidth="4.4" strokeLinecap="round" fill="none"></path>
          <circle cx="200" cy="112" r="9" fill="#fff" stroke={INK} strokeWidth="4"></circle>
          <path d="M196,104 v-9 M203,104 v-11 M209,107 v-8" stroke={INK} strokeWidth="3.4" strokeLinecap="round"></path>
        </g>
        {/* head */}
        <circle cx="130" cy="96" r="48" fill="#fff" stroke={INK} strokeWidth="4.4"></circle>
        {/* bangs */}
        <path d="M84,94 Q86,52 130,48 Q172,50 176,92 Q160,72 138,70 Q132,80 118,82 Q104,84 84,94 Z" fill="#fff" stroke={INK} strokeWidth="4.4" strokeLinejoin="round"></path>
        {/* hair bow */}
        <path d="M150,52 l-12,-8 v16 Z M150,52 l12,-8 v16 Z" fill={ACCENT} stroke={INK} strokeWidth="3" strokeLinejoin="round"></path>
        <circle cx="150" cy="52" r="3.4" fill={INK}></circle>
        {/* cheeks */}
        <circle cx="104" cy="110" r="9" fill={ACCENT} opacity=".18"></circle>
        <circle cx="156" cy="110" r="9" fill={ACCENT} opacity=".18"></circle>
        {/* eyes (blink) with lashes */}
        <g className="kt-eyes">
          <circle cx="112" cy="94" r="5" fill={INK}></circle>
          <circle cx="148" cy="94" r="5" fill={INK}></circle>
          <path d="M104,88 l-4,-3 M156,88 l4,-3" stroke={INK} strokeWidth="3" strokeLinecap="round"></path>
        </g>
        {/* mouth */}
        <path className="kt-mouth" d={excited ? 'M112,118 Q130,136 148,118' : 'M116,120 Q130,130 144,120'} stroke={INK} strokeWidth="3.6" strokeLinecap="round" fill="none"></path>
      </svg>
    </>
  );
}

export function StudentMiniCharacter() {
  return (
    <svg width="96" height="96" viewBox="70 40 120 120" fill="none" style={{ overflow: 'visible' }} aria-hidden="true">
      <path d="M84,100 Q76,44 130,42 Q184,44 176,100 Q182,134 172,150 L88,150 Q78,134 84,100 Z" fill="#fff" stroke={INK} strokeWidth="4.4" strokeLinejoin="round"></path>
      <circle cx="130" cy="96" r="48" fill={ACCENT_SOFT} stroke={INK} strokeWidth="4.4"></circle>
      <path d="M84,94 Q86,52 130,48 Q172,50 176,92 Q160,72 138,70 Q132,80 118,82 Q104,84 84,94 Z" fill="#fff" stroke={INK} strokeWidth="4.4" strokeLinejoin="round"></path>
      <path d="M150,52 l-12,-8 v16 Z M150,52 l12,-8 v16 Z" fill={ACCENT} stroke={INK} strokeWidth="3" strokeLinejoin="round"></path>
      <circle cx="104" cy="110" r="9" fill={ACCENT} opacity=".2"></circle><circle cx="156" cy="110" r="9" fill={ACCENT} opacity=".2"></circle>
      <g className="kt-eyes"><circle cx="112" cy="94" r="5" fill={INK}></circle><circle cx="148" cy="94" r="5" fill={INK}></circle></g>
      <path d="M116,120 Q130,130 144,120" stroke={INK} strokeWidth="3.6" strokeLinecap="round" fill="none"></path>
    </svg>
  );
}
