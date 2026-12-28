const LIVE = '#0F766E'
const NEXT = '#475569'
const DASH = '6 5'

/** Today: three things you can use, resting on Ethereum. */
export function OutpostDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 132"
      className={className}
      role="img"
      aria-label="Accounts, badges, and groups running on Ethereum."
    >
      <g fill="#fff" stroke={LIVE} strokeWidth={2.5}>
        <rect x={2} y={2} width={112} height={84} rx={10} />
        <rect x={124} y={2} width={112} height={84} rx={10} />
        <rect x={246} y={2} width={112} height={84} rx={10} />
      </g>
      <rect x={1} y={94} width={358} height={36} rx={9} fill={LIVE} />
      <g fill={LIVE}>
        <circle cx={58} cy={22} r={8} />
        <path d="M43 49c0-10 6-16 15-16s15 6 15 16z" />
        <circle cx={180} cy={27} r={12} />
        <path d="M172 36l-4 14 12-5 12 5-4-14z" />
        <circle cx={286} cy={25} r={6} />
        <circle cx={318} cy={25} r={6} />
        <circle cx={302} cy={20} r={7} />
        <path d="M275 47c0-8 4-13 11-13 3 0 5 1 7 3-2 3-3 6-3 10zM329 47c0-8-4-13-11-13-3 0-5 1-7 3 2 3 3 6 3 10z" />
        <path d="M292 49c0-11 4-17 10-17s10 6 10 17z" />
      </g>
      <path
        d="M175 27l3.5 3.5 6-7"
        fill="none"
        stroke="#fff"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fontSize={16} fontWeight={650} textAnchor="middle" fill={LIVE}>
        <text x={58} y={73}>Account</text>
        <text x={180} y={73}>Badge</text>
        <text x={302} y={73}>Group</text>
        <text x={180} y={118} fill="#fff">Ethereum</text>
      </g>
    </svg>
  )
}

/** Later: nine rule modules and Energy, on a network of its own. */
export function StateDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 132"
      className={className}
      role="img"
      aria-label="Planned: nine Value Functions and Energy running on a new Layer-1 network."
    >
      <g fill="#fff" stroke={NEXT} strokeWidth={2} strokeDasharray={DASH}>
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={2 + i * 40.5} y={2} width={32} height={22} rx={6} />
        ))}
        <rect x={2} y={55} width={356} height={33} rx={9} />
        <rect x={2} y={97} width={356} height={33} rx={9} />
      </g>
      <g fontSize={16} fontWeight={650} textAnchor="middle" fill={NEXT}>
        <text x={180} y={42}>9 Value Functions</text>
        <text x={180} y={77}>Energy, fixed at 100%</text>
        <text x={180} y={119}>Its own Layer-1 network</text>
      </g>
    </svg>
  )
}
