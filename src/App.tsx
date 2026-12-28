import { useCallback, useEffect, useRef, useState } from 'react'
import { BottomBar, Header } from './components/Frame'
import { SourcesDialog } from './components/SourcesDialog'
import { PROBLEM, SPLIT, STEPS } from './content'
import { EnergyScreen } from './screens/EnergyScreen'
import { ProblemScreen } from './screens/ProblemScreen'
import { SplitScreen } from './screens/SplitScreen'

const CTAS = [PROBLEM.cta, SPLIT.cta, 'Start over']

function stepFromHash(): number {
  const step = Number(/^#step-(\d)$/.exec(window.location.hash)?.[1] ?? 1) - 1
  return step >= 0 && step < STEPS.length ? step : 0
}

export function App() {
  const [step, setStep] = useState(stepFromHash)
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const shownStep = useRef(step)

  const goTo = useCallback(
    (next: number) => {
      if (next === step || next < 0 || next >= STEPS.length) return
      window.history.pushState(null, '', `#step-${next + 1}`)
      setStep(next)
    },
    [step],
  )

  useEffect(() => {
    const onHistory = () => setStep(stepFromHash())
    window.addEventListener('popstate', onHistory)
    return () => window.removeEventListener('popstate', onHistory)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (document.querySelector('dialog[open]')) return
      if (e.key === 'ArrowRight') goTo(step + 1)
      if (e.key === 'ArrowLeft') goTo(step - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, goTo])

  // Start each new screen at the top, and tell screen readers what it is.
  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    window.scrollTo(0, 0)
    main.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [step])

  return (
    <div className="flex min-h-dvh flex-col">
      <Header step={step} onStep={goTo} onSources={() => setSourcesOpen(true)} />
      <main
        ref={main}
        className="mx-auto flex w-full max-w-[880px] flex-1 flex-col justify-center px-4 py-3.5 max-md:justify-start md:px-0 md:py-5"
      >
        <div>
          {step === 0 && <ProblemScreen onNext={() => goTo(1)} />}
          {step === 1 && <SplitScreen onNext={() => goTo(2)} />}
          {step === 2 && <EnergyScreen />}
        </div>
      </main>
      <BottomBar step={step} cta={CTAS[step]!} onStep={goTo} />
      <SourcesDialog open={sourcesOpen} onClose={() => setSourcesOpen(false)} />
    </div>
  )
}
