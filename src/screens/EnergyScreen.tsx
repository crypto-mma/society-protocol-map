import { useReducer } from 'react'
import { EnergyRing, MEMBER_COLOR } from '../components/EnergyRing'
import { ArrowOut, Check, Pause, Swap, Undo } from '../components/Icons'
import { ACTION_COPY, ENERGY, MEMBER_NAMES, PRIMARY_SOURCES } from '../content'
import { ACTIONS, INITIAL_DEMO, MEMBERS, demoReducer, type DemoState } from '../lib/energy'

const ACTION_ICON = { work: Check, trade: Swap, inactive: Pause }

function resultLine({ last, change }: DemoState): string {
  if (!last) return ENERGY.start
  const moved = MEMBERS.some((m) => change[m] !== 0)
  return moved ? ACTION_COPY[last].result : ACTION_COPY[last].empty
}

export function EnergyScreen() {
  const [demo, dispatch] = useReducer(demoReducer, INITIAL_DEMO)

  return (
    <>
      <p className="inline-block rounded-md border-[1.5px] border-dashed border-next bg-next-tint px-2 py-1 text-[12px] font-bold tracking-[0.03em] text-next md:text-[13px]">
        {ENERGY.tag}
      </p>
      <h1
        tabIndex={-1}
        className="mt-2.5 text-[22px] leading-[1.2] font-bold tracking-[-0.015em] md:mt-3 md:text-[33px]"
      >
        {ENERGY.title}
      </h1>
      <p className="mt-2 text-[15px] leading-[1.45] text-soft md:mt-3 md:text-[18px] md:leading-7">{ENERGY.sub}</p>

      <section
        aria-label="Energy demo"
        className="mt-2 rounded-card border border-line bg-card p-3 md:mt-5 md:grid md:grid-cols-2 md:items-center md:gap-10 md:p-7"
      >
        <div className="flex items-center gap-4 md:gap-6">
          <EnergyRing shares={demo.shares} className="w-[148px] shrink-0 md:w-[232px]" />
          <dl className="flex-1 divide-y divide-line">
            {MEMBERS.map((member) => (
              <div key={member} className="py-1 md:py-2.5">
                <dt className="flex items-center gap-2 text-[15px] text-soft">
                  <span className="size-3 rounded-[3px]" style={{ background: MEMBER_COLOR[member] }} />
                  {MEMBER_NAMES[member]}
                </dt>
                <dd className="flex items-baseline gap-2 font-bold tabular-nums">
                  <span data-testid={`share-${member}`} className="text-[22px] leading-7 md:text-[30px] md:leading-9">
                    {demo.shares[member]}%
                  </span>
                  <span data-testid={`change-${member}`} className="text-[15px] text-soft">
                    {formatChange(demo.change[member])}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-2 md:mt-0">
          <div className="grid gap-2">
            {ACTIONS.map((action) => {
              const Icon = ACTION_ICON[action]
              const active = demo.last === action
              return (
                <button
                  key={action}
                  type="button"
                  onClick={() => dispatch(action)}
                  className={`flex min-h-12 items-center gap-3 rounded-xl border-2 px-3 text-left text-[16px] font-semibold active:bg-next-tint md:min-h-[54px] md:px-4 md:text-[17px] ${
                    active ? 'border-ink bg-paper' : 'border-[#cfccc2] bg-card hover:border-ink'
                  }`}
                >
                  <Icon className="size-5 shrink-0" />
                  {ACTION_COPY[action].button}
                </button>
              )
            })}
          </div>
          <p
            aria-live="polite"
            data-testid="result"
            className="mt-2.5 min-h-[44px] text-[15px] leading-[1.45] md:mt-4 md:min-h-[48px] md:text-[16px]"
          >
            {resultLine(demo)}
          </p>
          <button
            type="button"
            onClick={() => dispatch('reset')}
            className="mt-0.5 flex h-12 items-center gap-2 text-[15px] font-semibold text-soft underline decoration-line decoration-2 underline-offset-4 hover:text-ink"
          >
            <Undo className="size-4" /> Reset to 34 / 33 / 33
          </button>
          <p className="text-[14px] leading-5 text-soft">{ENERGY.madeUp}</p>
        </div>
      </section>

      <div className="mt-4 md:mt-5">
        <p className="text-[16px] leading-6 font-semibold">
          {ENERGY.stage} {ENERGY.invite}
        </p>
        <ul className="mt-1 grid grid-cols-2 md:flex md:gap-8">
          {PRIMARY_SOURCES.map(([name, url]) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center gap-1 text-[15px] font-semibold underline decoration-[#b9b6ab] decoration-2 underline-offset-4 hover:decoration-ink"
              >
                {name} <ArrowOut className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

function formatChange(change: number): string {
  if (change === 0) return ''
  return change > 0 ? `+${change}` : `-${-change}`
}
