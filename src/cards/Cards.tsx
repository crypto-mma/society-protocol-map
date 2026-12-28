import type { ReactNode } from 'react'
import { EnergyRing } from '../components/EnergyRing'
import { RecordDiagram, type RecordMode } from '../components/RecordDiagram'
import { OutpostDiagram } from '../components/StackDiagram'
import {
  ACTION_COPY,
  DEFINITION,
  DISCLAIMER,
  ENERGY,
  MEMBER_NAMES,
  PRIMARY_SOURCES,
  PROBLEM,
  SOURCES_SLIDE,
  SPLIT,
} from '../content'
import { ACTIONS, MEMBERS, START, applyAction, changeBetween, type Action } from '../lib/energy'

const TOTAL_SLIDES = 6

/** Six 1200x1500 slides. scripts/capture.mjs saves each one as a PNG. */
export function Cards() {
  return (
    <main className="flex w-[1200px] flex-col">
      <Cover />
      <ProblemCard />
      <LiveCard />
      <PlannedCard />
      <EnergyCard />
      <SourcesCard />
    </main>
  )
}

function Slide({ n, className = 'bg-paper', children }: { n: number; className?: string; children: ReactNode }) {
  return (
    <section
      data-slide={n}
      className={`flex h-[1500px] w-[1200px] flex-col overflow-hidden px-[84px] pt-[84px] pb-[60px] ${className}`}
    >
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      <footer className="mt-8 flex justify-between text-[28px] font-medium text-soft">
        <span>Society Protocol, in 3 minutes</span>
        <span className="tabular-nums">
          {n} / {TOTAL_SLIDES}
        </span>
      </footer>
    </section>
  )
}

const TITLE = 'font-bold tracking-[-0.022em] leading-[1.08]'

function Cover() {
  return (
    <Slide n={1}>
      <h1 className={`${TITLE} text-[118px]`}>
        Society Protocol,
        <br />
        in plain words
      </h1>
      <p className="mt-10 text-[46px] leading-[1.3] font-medium">
        {DEFINITION.lead} <span className="text-soft">{DEFINITION.tail}</span>
      </p>
      <p className="mt-7 border-l-[6px] border-dashed border-next pl-6 text-[32px] leading-[1.35] font-semibold text-next">
        {DEFINITION.slideNote.split(/(?<=\.) /).map((sentence) => (
          <span key={sentence} className="block">
            {sentence}{' '}
          </span>
        ))}
      </p>
      <div className="mt-auto flex justify-center">
        <RecordDiagram mode="shared" className="w-[900px]" />
      </div>
    </Slide>
  )
}

function ProblemCard() {
  return (
    <Slide n={2}>
      <h2 className={`${TITLE} text-[78px]`}>Whoever holds the ledger controls the rules.</h2>
      <div className="mt-10 flex flex-1 flex-col gap-7">
        {(['scattered', 'shared'] as RecordMode[]).map((mode) => {
          const [who, what] = PROBLEM[mode].button
          return (
            <div
              key={mode}
              className="grid flex-1 grid-cols-[530px_1fr] items-center gap-8 rounded-[32px] border-2 border-line bg-card px-8"
            >
              <RecordDiagram mode={mode} />
              <div>
                <p className="text-[30px] text-soft">{who}</p>
                <p className="mt-1 text-[46px] leading-[1.1] font-bold tracking-[-0.015em]">{what}</p>
                <p className="mt-4 text-[30px] leading-[1.35]">{PROBLEM[mode].caption}</p>
                <p className="mt-2 text-[28px] leading-[1.35] text-soft">{PROBLEM[mode].note}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Slide>
  )
}

function LiveCard() {
  return (
    <Slide n={3} className="bg-live-tint">
      <p className="text-[34px] font-bold tracking-[0.04em] text-live">{SPLIT.live.label}</p>
      <h2 className={`${TITLE} mt-4 text-[92px]`}>You can use the Web3 Outpost now</h2>
      <OutpostDiagram className="mt-11 w-full" />
      <ul className="mt-auto divide-y-2 divide-[#b9e0d6] border-t-2 border-[#b9e0d6]">
        {SPLIT.live.items.map(([name, detail]) => (
          <li key={name} className="py-5">
            <p className="text-[42px] font-bold tracking-[-0.01em]">{name}</p>
            <p className="mt-1 text-[34px] leading-[1.3] text-soft">{detail}</p>
          </li>
        ))}
      </ul>
    </Slide>
  )
}

/** Dates and grouping follow the official roadmap page. An open end means "onward". */
const PLAN = [
  { from: 2027, to: 2030, name: 'Research on its own Layer-1 network' },
  { from: 2027, to: 2032, name: 'First codebase: Energy and 3 Value Functions' },
  { from: 2030, to: null, name: '6 more Value Functions' },
  { from: 2031, to: null, name: 'Small tests with real communities' },
  { from: 2034, to: null, name: 'Growth to larger scale' },
]
const FIRST_YEAR = 2027
const YEARS = 8

function PlannedCard() {
  return (
    <Slide n={4} className="bg-next-tint">
      <p className="text-[34px] font-bold tracking-[0.04em] text-next">{SPLIT.planned.label}</p>
      <h2 className={`${TITLE} mt-4 text-[92px]`}>Web4 is a plan, not a product yet</h2>
      <div className="mt-14 flex justify-between text-[30px] font-semibold text-next tabular-nums">
        {Array.from({ length: YEARS }, (_, i) => (
          <span key={i} className="w-0 flex-1">
            {FIRST_YEAR + i}
          </span>
        ))}
      </div>
      <ul className="mt-3 space-y-7 border-t-2 border-[#c5ced9] pt-7">
        {PLAN.map(({ from, to, name }) => {
          const left = ((from - FIRST_YEAR) / YEARS) * 100
          const width = (((to ?? FIRST_YEAR + YEARS - 1) - from + 1) / YEARS) * 100
          return (
            <li key={name}>
              <p className="text-[34px] font-semibold">
                {name}{' '}
                <span className="font-normal text-soft tabular-nums">{to ? `${from}-${to}` : `${from} onward`}</span>
              </p>
              <div
                className={`mt-2 h-[38px] border-[3px] border-dashed border-next bg-card ${
                  to ? 'rounded-[10px]' : 'rounded-l-[10px] border-r-0'
                }`}
                style={{ marginLeft: `${left}%`, width: `${width}%` }}
              />
            </li>
          )
        })}
      </ul>
      <div className="mt-auto border-t-2 border-[#c5ced9] pt-7 text-[34px] leading-[1.35]">
        <p className="font-bold">The 9 Value Functions are planned rule modules for communities.</p>
        <p className="mt-2 text-soft">
          First: Parenting, Hunting, Property. Later: Curation, Governance, Organizations, Communication, Farming,
          Portal.
        </p>
      </div>
    </Slide>
  )
}

function changeLine(action: Action): string {
  const change = changeBetween(START, applyAction(START, action))
  return MEMBERS.filter((m) => change[m] !== 0)
    .map((m) => `${MEMBER_NAMES[m]} ${change[m] > 0 ? '+' : ''}${change[m]}`)
    .join(', ')
}

function EnergyCard() {
  return (
    <Slide n={5}>
      <p className="text-[34px] font-bold tracking-[0.04em] text-next">PLANNED WEB4 CONCEPT</p>
      <h2 className={`${TITLE} mt-4 text-[74px]`}>{ENERGY.title}</h2>
      <p className="mt-5 text-[31px] leading-[1.35] text-balance text-soft">{ENERGY.slideMadeUp}</p>
      <ul className="mt-7 flex flex-1 flex-col gap-5">
        {ACTIONS.map((action) => (
          <li
            key={action}
            className="flex flex-1 items-center gap-11 rounded-[32px] border-2 border-line bg-card px-10"
          >
            <EnergyRing shares={applyAction(START, action)} className="w-[232px] shrink-0" initialSize={25} />
            <div>
              <p className="text-[42px] leading-[1.15] font-bold tracking-[-0.01em]">{ACTION_COPY[action].button}</p>
              <p className="mt-2 text-[34px] font-semibold text-next tabular-nums">{changeLine(action)}</p>
              <p className="mt-2 text-[30px] leading-[1.35] text-soft">{ACTION_COPY[action].result}</p>
            </div>
          </li>
        ))}
      </ul>
    </Slide>
  )
}

function SourcesCard() {
  return (
    <Slide n={6}>
      <h2 className={`${TITLE} text-[104px]`}>{SOURCES_SLIDE.title}</h2>
      <p className="mt-8 text-[42px] leading-[1.3] font-medium text-balance">{SOURCES_SLIDE.sub}</p>
      <ul className="mt-12 divide-y-2 divide-line border-y-2 border-line">
        {PRIMARY_SOURCES.map(([name, url]) => (
          <li key={url} className="py-7">
            <p className="text-[46px] font-bold tracking-[-0.01em]">{name}</p>
            <p className="text-[34px] text-soft">{url.replace('https://', '')}</p>
          </li>
        ))}
      </ul>
      <p className="mt-auto text-[34px] leading-[1.35] font-semibold">{ENERGY.stage}</p>
      <p className="mt-3 text-[28px] leading-[1.35] text-soft">{DISCLAIMER}</p>
    </Slide>
  )
}
