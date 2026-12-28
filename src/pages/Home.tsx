import { PickACard } from '../components/features/PickACard'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Section } from '../components/ui/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { giftIdeas, languages, useCases } from '../data/content'

export default function Home() {
  return (
    <>
      <div className="overflow-hidden bg-linear-to-br from-brand-50 via-white to-brand-100">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">make your world more positive</p>
            <h1 className="mt-3 text-5xl font-bold leading-tight sm:text-6xl">
              Inspiration &amp; encouragement at your <span className="text-brand-500">fingertips</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-ink-muted">
              Heart Cards remind us of our loving true nature. They lighten your workplace, create a more sharing
              environment, and are appreciated everywhere. Who doesn’t enjoy constant positive feedback?
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/products" size="lg">Shop Heart Cards</Button>
              <Button to="#pick" variant="secondary" size="lg" onClick={(e) => { e.preventDefault(); document.getElementById('pick')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Pick a card
              </Button>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[247px]">
            <img
              src="/images/hero.jpg"
              alt="Michèle Ducharme and Mario Biasio, creators of The Heart Cards"
              className="w-full rounded-card shadow-lift ring-4 ring-white"
            />
            <figcaption className="mt-3 text-center text-sm text-ink-muted">
              Michèle Ducharme &amp; Mario Biasio, creators of The Heart Cards (1995)
            </figcaption>
          </figure>
        </div>
      </div>

      <Section id="pick" tone="muted">
        <SectionHeading eyebrow="Try it" title="Pick a Heart Card" description="Heart Cards place inspiration at your fingertips. Pick one to make your day!" />
        <div className="mt-10"><PickACard /></div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Ways to use them" title="Positively contagious" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {useCases.map((u) => (
            <Card key={u.title}>
              <span className="text-3xl" aria-hidden="true">{u.icon}</span>
              <h3 className="mt-3 text-xl font-bold">{u.title}</h3>
              <p className="mt-2 text-ink-muted">{u.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Available in 5 languages" title="Pick your language" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {languages.map((l) => (
            <li key={l.code}>
              <Card className="h-full text-center">
                <p className="font-display text-lg font-bold text-brand-700">{l.label}</p>
                <p className="mt-1 text-sm text-ink-muted">{l.native}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="brand">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Gift ideas</h2>
            <p className="mt-3 text-lg text-white/90">An ideal present for any occasion — a wonderful way to show how much you care.</p>
            <Button to="/products" variant="secondary" size="lg" className="mt-8">Browse products</Button>
          </div>
          <ul className="space-y-3">
            {giftIdeas.map((g) => (
              <li key={g} className="flex items-center gap-3 rounded-xl bg-white/15 px-5 py-4 backdrop-blur">
                <span aria-hidden="true">♥</span> {g}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  )
}
