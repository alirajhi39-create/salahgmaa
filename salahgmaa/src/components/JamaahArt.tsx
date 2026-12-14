/** Cartoon illustration for «صلاة الجماعة»: mosque at Asr time, rows of worshippers, Khalid's ball left behind. */
export default function JamaahArt({ className = "" }: { className?: string }) {
  const stars = [[70, 60, 7], [150, 40, 5], [250, 70, 5], [700, 60, 7], [745, 120, 5]];
  // two rows of worshippers (front row bigger)
  const row = (y: number, n: number, x0: number, gap: number, s: number) =>
    Array.from({ length: n }, (_, i) => ({ x: x0 + i * gap, y, s }));
  const people = [...row(468, 9, 190, 52, 1), ...row(430, 8, 216, 52, 0.85)];
  return (
    <svg viewBox="0 0 800 560" className={className} role="img" aria-label="رسم توضيحي لمسجد والمصلون يصلون جماعة في صفوف مستوية" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="j-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fffdf7" /><stop offset="60%" stopColor="#fff1cf" /><stop offset="100%" stopColor="#e6f6f3" /></linearGradient>
        <linearGradient id="j-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffe082" /><stop offset="100%" stopColor="#c99312" /></linearGradient>
        <linearGradient id="j-dome" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2ca58d" /><stop offset="100%" stopColor="#0f766e" /></linearGradient>
        <linearGradient id="j-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#f1f5f9" /></linearGradient>
        <linearGradient id="j-carpet" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#b91c1c" /><stop offset="50%" stopColor="#dc2626" /><stop offset="100%" stopColor="#b91c1c" /></linearGradient>
      </defs>
      <rect width="800" height="560" rx="40" fill="url(#j-sky)" />
      {/* Asr sun */}
      <circle cx="640" cy="120" r="62" fill="#fde68a" opacity="0.5" />
      <circle cx="640" cy="120" r="40" fill="url(#j-gold)">
        <animate attributeName="r" values="38;42;38" dur="4s" repeatCount="indefinite" />
      </circle>
      {stars.map(([x, y, r], i) => (
        <path key={i} d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`} fill="#d4a017">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
        </path>
      ))}
      {/* adhan waves from minaret */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${172 - i * 14} ${92 - i * 4} q-${14 + i * 6} 14 0 ${28 + i * 8}`} stroke="#0f766e" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5">
          <animate attributeName="opacity" values="0;0.7;0" dur="2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
        </path>
      ))}
      {/* minarets */}
      {[180, 590].map((x) => (
        <g key={x}>
          <rect x={x} y="110" width="34" height="250" rx="7" fill="url(#j-wall)" stroke="#cbd5e1" strokeWidth="2" />
          <rect x={x - 5} y="170" width="44" height="12" rx="4" fill="url(#j-gold)" />
          <rect x={x - 5} y="250" width="44" height="12" rx="4" fill="url(#j-gold)" />
          <path d={`M${x - 2} 114 Q${x + 17} 66 ${x + 36} 114 Z`} fill="url(#j-dome)" />
          <line x1={x + 17} y1="58" x2={x + 17} y2="74" stroke="#b8860b" strokeWidth="3" />
          <path d={`M${x + 12} 58 a6 6 0 1 0 10 0 a4.5 4.5 0 1 1 -10 0z`} fill="#d4a017" />
          <rect x={x + 11} y="198" width="12" height="24" rx="6" fill="#fef3c7" />
        </g>
      ))}
      {/* main building + dome */}
      <rect x="250" y="250" width="300" height="130" rx="10" fill="url(#j-wall)" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M300 252 Q400 120 500 252 Z" fill="url(#j-dome)" />
      <path d="M330 252 Q400 165 470 252" fill="none" stroke="#5eead4" strokeWidth="4" opacity="0.6" />
      <line x1="400" y1="134" x2="400" y2="160" stroke="#b8860b" strokeWidth="4" />
      <path d="M393 124 a9 9 0 1 0 14 0 a7 7 0 1 1 -14 0z" fill="#d4a017" />
      {[275, 330, 440, 495].map((x) => <path key={x} d={`M${x} 360 V318 a15 15 0 0 1 30 0 V360 Z`} fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />)}
      <path d="M375 380 V320 a25 25 0 0 1 50 0 V380 Z" fill="#0f766e" />
      <path d="M380 380 V322 a20 20 0 0 1 40 0 V380 Z" fill="url(#j-gold)" opacity="0.85" />
      {/* courtyard carpet */}
      <path d="M120 400 L680 400 L740 500 L60 500 Z" fill="url(#j-carpet)" opacity="0.9" />
      {[0, 1, 2].map((i) => <line key={i} x1={100 - i * 10} y1={430 + i * 30} x2={700 + i * 10} y2={430 + i * 30} stroke="#fde68a" strokeWidth="2" strokeDasharray="10 8" opacity="0.6" />)}
      {/* worshippers standing in rows (back view) */}
      {people.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
          <path d="M-13 0 Q-15 -38 0 -42 Q15 -38 13 0 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <circle cx="0" cy="-50" r="9" fill={i % 3 === 0 ? "#ffffff" : "#f1c27d"} stroke={i % 3 === 0 ? "#e2e8f0" : "none"} />
          {i % 3 === 0 && <path d="M-10 -52 Q0 -64 10 -52 L10 -40 L-10 -40 Z" fill="#ef4444" opacity="0.85" />}
        </g>
      ))}
      {/* Khalid's ball left behind */}
      <g>
        <circle cx="110" cy="505" r="18" fill="#fff" stroke="#334155" strokeWidth="2" />
        <path d="M110 491 l8 6 -3 10 h-10 l-3 -10z" fill="#334155" />
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="1.6s" repeatCount="indefinite" />
      </g>
      <g transform="translate(700 470)">
        <rect x="-46" y="-20" width="92" height="40" rx="20" fill="#0f766e" />
        <text y="7" textAnchor="middle" fontFamily="Cairo, sans-serif" fontSize="17" fontWeight="900" fill="#fff">🕒 العصر</text>
      </g>
      <text x="400" y="540" textAnchor="middle" fontFamily="Amiri, serif" fontSize="28" fontWeight="700" fill="#0b4f3f">حَيَّ عَلَى الصَّلَاةِ</text>
    </svg>
  );
}
