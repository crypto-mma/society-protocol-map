import { useEffect, useRef } from 'react'
import { DISCLAIMER, SOURCE_LIST } from '../content'
import { ArrowOut, Close } from './Icons'

export function SourcesDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="sources-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[440px] overflow-y-auto bg-card text-ink"
    >
      <div className="px-5 pt-3 pb-8 sm:px-7">
        <div className="flex items-center justify-between">
          <h2 id="sources-title" className="text-[22px] font-bold">
            Sources
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sources"
            className="-mr-3 grid size-12 place-items-center rounded-full hover:bg-paper"
          >
            <Close />
          </button>
        </div>
        <p className="mt-1 text-[15px] leading-6 text-soft">
          What this page says about Society Protocol comes from its own pages below, checked on 28 December 2026.
        </p>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {SOURCE_LIST.map(([name, backs, url]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer" className="group flex gap-3 py-3.5">
                <span className="flex-1">
                  <span className="block font-semibold group-hover:underline">{name}</span>
                  <span className="block text-[15px] leading-6 text-soft">{backs}</span>
                </span>
                <ArrowOut className="mt-0.5 size-5 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] leading-6 text-soft">{DISCLAIMER}</p>
      </div>
    </dialog>
  )
}
