import type { ReactNode } from 'react'
import { STEPS } from '../content'
import { ArrowLeft, ArrowRight } from './Icons'

export function Header({
  step,
  onStep,
  onSources,
}: {
  step: number
  onStep: (step: number) => void
  onSources: () => void
}) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <div className="mx-auto grid h-14 max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-2 px-4 md:grid-cols-[1fr_auto_1fr] md:px-6">
        <p className="text-[15px] font-bold whitespace-nowrap">
          Society Protocol
          <span className="hidden font-normal text-soft lg:inline"> · In 3 Minutes</span>
        </p>
        <nav aria-label="Steps" className="justify-self-center">
          <ol className="flex md:gap-2">
            {STEPS.map((label, i) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => onStep(i)}
                  aria-current={i === step ? 'step' : undefined}
                  aria-label={`${i + 1} ${label}`}
                  className={`flex h-14 min-w-11 items-center justify-center gap-1.5 border-b-[3px] px-2 pt-[3px] text-[15px] whitespace-nowrap md:px-3 ${
                    i === step
                      ? 'border-ink font-bold text-ink'
                      : 'border-transparent font-medium text-soft hover:text-ink'
                  }`}
                >
                  <span className="tabular-nums">{i + 1}</span>
                  <span className="hidden md:inline">{label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <button
          type="button"
          onClick={onSources}
          className="-mr-2 h-12 justify-self-end px-2 text-[15px] font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink"
        >
          Sources
        </button>
      </div>
    </header>
  )
}

/** The one filled button per screen. */
export function PrimaryButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-[52px] w-fit items-center justify-center gap-2 rounded-xl bg-ink px-4 text-[15px] font-semibold text-white hover:bg-[#2b2f36] md:px-6 md:text-[17px] ${className}`}
    >
      {children}
    </button>
  )
}

/**
 * On a desktop each screen has its own forward button, so this bar only goes back
 * or starts over. On a phone the screen's main button moves down here, so the
 * thumb finds one forward action.
 */
export function BottomBar({
  step,
  cta,
  onStep,
}: {
  step: number
  cta: string
  onStep: (step: number) => void
}) {
  const last = step === STEPS.length - 1
  const quiet =
    'flex h-12 items-center gap-2 rounded-xl border border-[#cfccc2] bg-card px-4 text-[15px] font-semibold hover:border-ink disabled:invisible'
  return (
    <nav aria-label="Move between screens" className="sticky bottom-0 z-10 border-t border-line bg-paper">
      <div className="mx-auto hidden max-w-[880px] grid-cols-[1fr_auto_1fr] items-center py-2.5 md:grid">
        <button type="button" className={`${quiet} justify-self-start`} disabled={step === 0} onClick={() => onStep(step - 1)}>
          <ArrowLeft /> Previous
        </button>
        <span className="text-[15px] text-soft tabular-nums">
          {step + 1} of {STEPS.length}
        </span>
        {last && (
          <button type="button" className={`${quiet} justify-self-end`} onClick={() => onStep(0)}>
            Start over
          </button>
        )}
      </div>
      <div className="flex gap-2 px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] md:hidden">
        {step > 0 && (
          <button
            type="button"
            aria-label="Previous"
            onClick={() => onStep(step - 1)}
            className="grid size-[52px] shrink-0 place-items-center rounded-xl border border-[#cfccc2] bg-card"
          >
            <ArrowLeft />
          </button>
        )}
        <PrimaryButton className="flex-1 max-md:gap-1.5 max-md:px-2.5" onClick={() => onStep(last ? 0 : step + 1)}>
          {cta}
          {!last && <ArrowRight className="size-5 shrink-0" />}
        </PrimaryButton>
      </div>
    </nav>
  )
}
