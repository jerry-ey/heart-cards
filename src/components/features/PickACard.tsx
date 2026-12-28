import { useState } from 'react'
import { messages } from '../../data/content'
import { Button } from '../ui/Button'

export function PickACard() {
  const [index, setIndex] = useState<number | null>(null)

  const pick = () =>
    setIndex((prev) => {
      let next = Math.floor(Math.random() * messages.length)
      if (next === prev) next = (next + 1) % messages.length
      return next
    })

  return (
    <div className="mx-auto max-w-xl text-center">
      <div
        aria-live="polite"
        className="relative flex min-h-44 items-center gap-5 rounded-xl bg-white p-6 text-left shadow-lift ring-1 ring-line"
      >
        <img src="/images/heart-icon.png" alt="" className="h-16 w-[5.5rem] shrink-0 object-cover object-left" />
        <p className="font-display text-xl leading-snug text-ink">
          {index === null ? 'Pick a Heart Card to make your day!' : messages[index]}
        </p>
      </div>
      <Button size="lg" className="mt-6" onClick={pick}>
        {index === null ? 'Pick a Heart Card' : 'Pick another'}
      </Button>
    </div>
  )
}
