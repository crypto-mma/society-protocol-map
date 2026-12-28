import { MEMBER_NAMES } from '../content'
import { MEMBERS, totalOf, type Member, type Shares } from '../lib/energy'

/** One slate ramp, because slate means "planned" everywhere in this project. */
export const MEMBER_COLOR: Record<Member, string> = {
  maya: '#0F172A',
  sam: '#475569',
  lee: '#94A3B8',
}

const RADIUS = 78
const GAP = 0.7

/** Slides are read small on a phone, so they pass a larger initial. */
export function EnergyRing({
  shares,
  className,
  initialSize = 16,
}: {
  shares: Shares
  className?: string
  initialSize?: number
}) {
  let start = 0
  const arcs = MEMBERS.map((member) => {
    const arc = { member, start, share: shares[member] }
    start += arc.share
    return arc
  })

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`Energy shares: ${MEMBERS.map((m) => `${MEMBER_NAMES[m]} ${shares[m]}%`).join(', ')}. Total ${totalOf(shares)}%.`}
    >
      <g transform="rotate(-90 100 100)" fill="none" strokeWidth={34}>
        {arcs.map(({ member, start, share }) => {
          const length = share === 100 ? 100 : Math.max(0, share - GAP)
          return (
            <circle
              key={member}
              className="ring-arc"
              cx={100}
              cy={100}
              r={RADIUS}
              pathLength={100}
              stroke={MEMBER_COLOR[member]}
              strokeDasharray={`${length} ${100 - length}`}
              strokeDashoffset={-(start + GAP / 2)}
            />
          )
        })}
      </g>
      {arcs.map(({ member, start, share }) => {
        const angle = (start + share / 2) * 3.6
        return (
          <g
            key={member}
            className="ring-initial"
            style={{
              transform: `translate(100px, 100px) rotate(${angle}deg) translateY(${-RADIUS}px) rotate(${-angle}deg)`,
              opacity: share >= 7 ? 1 : 0,
            }}
          >
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={initialSize}
              fontWeight={750}
              fill={member === 'lee' ? '#14161A' : '#fff'}
            >
              {MEMBER_NAMES[member][0]}
            </text>
          </g>
        )
      })}
      <g textAnchor="middle" fill="#14161A">
        <text x={100} y={86} fontSize={13} fontWeight={650} letterSpacing={1} fill="#525A65">
          TOTAL
        </text>
        <text
          x={100}
          y={118}
          fontSize={32}
          fontWeight={750}
          data-testid="total"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {totalOf(shares)}%
        </text>
      </g>
    </svg>
  )
}
