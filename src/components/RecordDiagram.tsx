const INK = '#14161A'
const SOFT = '#525A65'

export type RecordMode = 'scattered' | 'shared'

const CENTER = { x: 230, y: 150 }

/** Five members around the centre. In the scattered view each one holds their own copy. */
const MEMBERS = [
  { x: 230, y: 31, rows: [20, 14, 18] },
  { x: 402, y: 112, rows: [18, 20, 10] },
  { x: 340, y: 249, rows: [14, 20, 20] },
  { x: 120, y: 249, rows: [20, 10, 15] },
  { x: 58, y: 112, rows: [12, 18, 14] },
]
const LOCKED_OUT = 1
const CHANGED = 3

function Person() {
  return (
    <g fill={INK}>
      <circle cy={-10} r={9} />
      <path d="M-16 18c0-11 7-17 16-17s16 6 16 17z" />
    </g>
  )
}

function OwnCopy({ index, rows }: { index: number; rows: number[] }) {
  const locked = index === LOCKED_OUT
  return (
    <g>
      <rect
        x={-15}
        y={-21}
        width={30}
        height={40}
        rx={4}
        fill="#fff"
        stroke={INK}
        strokeWidth={2.5}
        strokeDasharray={locked ? '4 4' : undefined}
      />
      {!locked &&
        rows.map((width, row) => (
          <rect
            key={row}
            x={-10}
            y={-13 + row * 10}
            width={index === CHANGED && row === 1 ? 20 : width}
            height={index === CHANGED && row === 1 ? 7 : 3}
            rx={1}
            fill={index === CHANGED && row === 1 ? INK : SOFT}
          />
        ))}
      {locked && <path d="M-6 -7 6 5M6 -7-6 5" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
    </g>
  )
}

export function RecordDiagram({ mode, className }: { mode: RecordMode; className?: string }) {
  const shared = mode === 'shared'
  const show = (visible: boolean) => ({ opacity: visible ? 1 : 0 })

  return (
    <svg
      viewBox="0 0 460 302"
      className={className}
      role="img"
      aria-label={
        shared
          ? 'Five members all connected to one shared record of rules, work, and ownership.'
          : 'Five members each hold a different copy. All depend on one admin or platform. One copy was changed and one member is locked out.'
      }
    >
      {/* Links to the hub. The locked-out member's link is only a trace. */}
      <g className="fade" style={show(!shared)} stroke={INK} strokeWidth={2.5}>
        {MEMBERS.map((m, i) =>
          i === LOCKED_OUT ? (
            <path key={i} d={`M${CENTER.x} ${CENTER.y}L${m.x} ${m.y}`} stroke="#9A9FA8" strokeDasharray="5 6" />
          ) : (
            <path key={i} d={`M${CENTER.x} ${CENTER.y}L${m.x} ${m.y}`} />
          ),
        )}
      </g>
      {/* The same members joined to each other and to one record. */}
      <g className="fade" style={show(shared)} stroke={INK} strokeWidth={2.5} fill="none">
        <path d={`M${MEMBERS.map((m) => `${m.x} ${m.y}`).join('L')}Z`} stroke="#B9BDC4" strokeWidth={2} />
        {MEMBERS.map((m, i) => (
          <path key={i} d={`M${CENTER.x} ${CENTER.y}L${m.x} ${m.y}`} />
        ))}
      </g>

      <g className="fade" style={show(!shared)}>
        <rect x={168} y={104} width={124} height={92} rx={14} fill={INK} />
        <path d="M222 130v-5a8 8 0 0 1 16 0v5" fill="none" stroke="#fff" strokeWidth={3} />
        <rect x={218} y={129} width={24} height={17} rx={3} fill="#fff" />
        <text x={230} y={165} textAnchor="middle" fontSize={18} fontWeight={650} fill="#fff">
          One admin
        </text>
        <text x={230} y={184} textAnchor="middle" fontSize={18} fontWeight={650} fill="#fff">
          or platform
        </text>
      </g>

      <g className="fade" style={show(shared)}>
        <rect x={150} y={84} width={160} height={132} rx={12} fill="#fff" stroke={INK} strokeWidth={3} />
        {['Rules', 'Work', 'Ownership'].map((row, i) => (
          <g key={row} transform={`translate(0 ${113 + i * 37})`}>
            {i > 0 && <path d="M166 -18h128" stroke="#D9D7CF" strokeWidth={1.5} />}
            <path
              d="M166 1l4.5 4.5 8-10"
              fill="none"
              stroke={INK}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x={189} y={6} fontSize={19} fontWeight={650} fill={INK}>
              {row}
            </text>
          </g>
        ))}
      </g>

      {MEMBERS.map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${m.y})`}>
          <rect
            className="fade"
            style={show(!shared)}
            x={-40}
            y={-26}
            width={80}
            height={50}
            rx={10}
            fill="#fff"
          />
          <circle className="fade" style={show(shared)} r={29} fill="#fff" stroke={INK} strokeWidth={2.5} />
          <g className="glide" style={{ transform: `translateX(${shared ? 0 : -19}px)` }}>
            <Person />
          </g>
          <g className="fade" style={show(!shared)} transform="translate(19 0)">
            <OwnCopy index={i} rows={m.rows} />
          </g>
        </g>
      ))}

      <g className="fade" style={show(!shared)} fontSize={19} fontWeight={650} fill={INK} textAnchor="middle">
        <text x={402} y={160}>
          Locked out
        </text>
        <text x={120} y={296}>
          Rule changed
        </text>
      </g>
    </svg>
  )
}
