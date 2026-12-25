export default function BirthdayCake() {
  return (
    <div className="relative mx-auto mt-8 h-[220px] w-[220px] sm:h-[250px] sm:w-[250px]" aria-hidden="true">
      <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-[0_18px_24px_rgba(166,77,104,0.18)]">
        <ellipse cx="120" cy="214" rx="78" ry="12" fill="#F8DDE5" />
        <rect x="48" y="148" width="144" height="58" rx="12" fill="#FCEEF2" stroke="#B76E79" strokeWidth="2" />
        <rect x="62" y="108" width="116" height="48" rx="12" fill="#FFF9F5" stroke="#B76E79" strokeWidth="2" />
        <rect x="78" y="74" width="84" height="40" rx="12" fill="#F8DDE5" stroke="#A64D68" strokeWidth="2" />
        <path d="M48 168c18 10 36-8 54 0s36-8 54 0 24-6 36 0" fill="none" stroke="#B76E79" strokeWidth="3" />
        <path d="M62 124c16 8 28-6 42 0s28-6 42 0 18-4 32 0" fill="none" stroke="#A64D68" strokeWidth="2.4" />
        {[96, 120, 144].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="48" width="6" height="28" rx="2" fill="#B76E79" />
            <ellipse className="candle-flame" cx={x} cy="40" rx="5" ry="9" fill="#F6C56B" />
            <ellipse className="candle-flame" cx={x} cy="42" rx="2.4" ry="5" fill="#FFF4D6" />
          </g>
        ))}
        <text
          x="120"
          y="138"
          textAnchor="middle"
          fill="#A64D68"
          fontFamily="Georgia, serif"
          fontSize="22"
          fontWeight="600"
        >
          19
        </text>
        <circle cx="78" cy="176" r="4" fill="#A64D68" />
        <circle cx="162" cy="176" r="4" fill="#A64D68" />
      </svg>
    </div>
  )
}
