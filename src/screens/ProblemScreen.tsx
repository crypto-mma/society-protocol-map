import { useState } from 'react'
import { PrimaryButton } from '../components/Frame'
import { ArrowRight } from '../components/Icons'
import { RecordDiagram, type RecordMode } from '../components/RecordDiagram'
import { DEFINITION, PROBLEM } from '../content'

const MODES: RecordMode[] = ['scattered', 'shared']

export function ProblemScreen({ onNext }: { onNext: () => void }) {
  const [mode, setMode] = useState<RecordMode>('scattered')
  const copy = PROBLEM[mode]

  return (
    <>
      <h1 tabIndex={-1} className="text-[24px] leading-[1.22] font-bold tracking-[-0.015em] md:text-[32px] md:text-wrap">
        {DEFINITION.lead} <span className="text-soft">{DEFINITION.tail}</span>
      </h1>
      <p className="mt-3 text-[16px] leading-6 text-soft md:text-[18px] md:leading-7">{PROBLEM.sub}</p>

      <section
        aria-label="Compare two ways to keep records"
        className="mt-4 rounded-card border border-line bg-card p-3 md:mt-6 md:grid md:grid-cols-[1.12fr_1fr] md:items-center md:gap-8 md:p-7"
      >
        <div className="grid grid-cols-2 gap-2 md:order-2 md:grid-cols-1 md:gap-3">
          {MODES.map((m) => {
            const [who, what] = PROBLEM[m].button
            const active = m === mode
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(m)}
                className={`min-h-[56px] rounded-xl border-2 px-2.5 py-2 text-left leading-snug md:px-4 md:py-3 ${
                  active ? 'border-ink bg-paper' : 'border-[#cfccc2] bg-card hover:border-ink'
                }`}
              >
                <span className="block text-[13px] text-soft md:text-[15px]">{who}</span>
                <span className="block text-[14px] font-bold whitespace-nowrap md:text-[19px]">{what}</span>
              </button>
            )
          })}
          <div className="col-span-2 hidden min-h-[120px] pt-2 md:col-span-1 md:block">
            <Caption copy={copy} />
          </div>
        </div>
        <RecordDiagram mode={mode} className="mx-auto mt-3 w-full md:order-1 md:mt-0 md:max-w-none" />
        <div className="mt-2 px-1 pb-1 md:hidden">
          <Caption copy={copy} />
        </div>
      </section>

      <PrimaryButton onClick={onNext} className="mx-auto mt-5 max-md:hidden">
        {PROBLEM.cta} <ArrowRight />
      </PrimaryButton>
    </>
  )
}

function Caption({ copy }: { copy: { caption: string; note: string } }) {
  return (
    <div aria-live="polite">
      <p className="text-[16px] leading-6 font-semibold md:text-[18px] md:leading-7">{copy.caption}</p>
      <p className="mt-1 text-[15px] leading-6 text-soft md:mt-2 md:text-[16px]">{copy.note}</p>
    </div>
  )
}
