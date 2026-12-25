export default function FloralDecor({ className = '' }) {
  return (
    <svg
      className={`floral ${className}`}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M90 150c8-28 6-52-8-78"
        stroke="#B76E79"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M84 92c-18-6-30-4-40 8 16 4 28 2 40-8Z"
        fill="#F8DDE5"
        stroke="#B76E79"
        strokeWidth="1.1"
      />
      <path
        d="M88 78c16-10 30-10 42 0-14 8-28 8-42 0Z"
        fill="#FCEEF2"
        stroke="#B76E79"
        strokeWidth="1.1"
      />
      <circle cx="90" cy="58" r="16" fill="#F8DDE5" stroke="#A64D68" strokeWidth="1.2" />
      <circle cx="90" cy="58" r="6" fill="#B76E79" />
      <path
        d="M90 42c-4-12 2-22 12-26-2 12-4 20-12 26Z"
        fill="#F8DDE5"
        stroke="#B76E79"
      />
      <path
        d="M90 42c6-10 16-16 26-14-8 8-16 14-26 14Z"
        fill="#FCEEF2"
        stroke="#B76E79"
      />
    </svg>
  )
}
