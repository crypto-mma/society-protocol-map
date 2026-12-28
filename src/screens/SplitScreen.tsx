import { useState } from 'react'
import { PrimaryButton } from '../components/Frame'
import { ArrowOut, ArrowRight, ChevronDown } from '../components/Icons'
import { OutpostDiagram, StateDiagram } from '../components/StackDiagram'
import { SPLIT } from '../content'

type Side = 'live' | 'planned'

const LOOK = {
  live: {
    card: 'border-solid border-live bg-live-tint',
    text: 'text-live',
    link: 'border-solid border-live text-live hover:bg-live hover:text-white',
    Diagram: OutpostDiagram,
  },
  planned: {
    card: 'border-dashed border-next bg-next-tint',
    text: 'text-next',
    link: 'border-dashed border-next text-next hover:bg-next hover:text-white',
    Diagram: StateDiagram,
  },
} as const

export function SplitScreen({ onNext }: { onNext: () => void }) {
  // Only phones fold a card. Wider screens always show both in full.
  const [open, setOpen] = useState<Side>('live')

  return (
    <>
      <h1 tabIndex={-1} className="text-[24px] leading-[1.2] font-bold tracking-[-0.015em] md:text-[35px]">
        {SPLIT.title}
      </h1>
      <p className="mt-2 text-[15px] leading-[22px] text-soft md:text-[16px]">{SPLIT.sub}</p>

      <YearLine />

      <div className="mt-2.5 grid gap-2 md:mt-3 md:grid-cols-2 md:gap-6">
        <SideCard side="live" open={open === 'live'} onOpen={() => setOpen('live')} />
        <SideCard side="planned" open={open === 'planned'} onOpen={() => setOpen('planned')} />
      </div>

      <PrimaryButton onClick={onNext} className="mx-auto mt-4 max-md:hidden">
        {SPLIT.cta} <ArrowRight />
      </PrimaryButton>
    </>
  )
}

/** Solid up to now, dashed after. The break sits exactly between the two cards. */
function YearLine() {
  return (
    <div aria-hidden="true" className="mt-5 hidden grid-cols-2 text-[15px] font-semibold md:grid">
      <div className="relative border-t-[3px] border-live pt-2 text-live">
        <span className="absolute -top-[9px] -right-[8px] size-[15px] rounded-full bg-live" />
        <span className="block pr-5 text-right">You are here, 2026</span>
      </div>
      <div className="flex justify-between border-t-[3px] border-dashed border-next pt-2 pl-5 text-next tabular-nums">
        <span>2027</span>
        <span>2030</span>
        <span>2032</span>
        <span>2034 and later</span>
      </div>
    </div>
  )
}

function SideCard({ side, open, onOpen }: { side: Side; open: boolean; onOpen: () => void }) {
  const copy = SPLIT[side]
  const { card, text, link, Diagram } = LOOK[side]
  const heading = (
    <>
      <span className={`block text-[13px] font-bold tracking-[0.04em] ${text}`}>{copy.label}</span>
      <span className="mt-0.5 block text-[20px] font-bold tracking-[-0.01em] md:text-[23px]">{copy.title}</span>
    </>
  )

  return (
    <section
      aria-label={copy.label}
      data-side={side}
      className={`rounded-card border-2 px-3.5 py-3 md:flex md:flex-col md:p-5 ${card}`}
    >
      <h2 className="max-md:hidden">{heading}</h2>
      <h2 className="md:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${side}-details`}
          onClick={onOpen}
          className="relative w-full text-left"
        >
          {heading}
          {!open && (
            <span className={`absolute inset-y-0 right-0 flex flex-col items-end justify-between text-[13px] font-bold ${text}`}>
              Tap to open
              <ChevronDown className="size-6" />
            </span>
          )}
        </button>
      </h2>

      <div id={`${side}-details`} className={`${open ? '' : 'max-md:hidden'} md:flex md:flex-1 md:flex-col`}>
        <Diagram className="mt-2 w-full max-md:mx-auto max-md:max-w-[256px] md:mt-3" />
        <ul className="mt-2.5 space-y-1.5 md:mt-3.5 md:space-y-2">
          {copy.items.map(([name, detail]) => (
            <li key={name} className="text-[14px] leading-[1.38] md:text-[15px]">
              <span className="block font-bold">{name}</span>
              <span className="block text-soft">{detail}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex gap-2 md:mt-auto md:pt-4">
          {copy.links.map(([label, url]) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
              className={`flex min-h-12 flex-auto items-center justify-center gap-1 rounded-xl border-[1.5px] bg-card px-1.5 text-center text-[14px] leading-tight font-semibold whitespace-nowrap md:text-[15px] ${link}`}
            >
              {label}
              <ArrowOut className="size-4 shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
