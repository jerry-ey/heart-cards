import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { bestFriendSections } from '../data/pages'

export default function BestFriend() {
  return (
    <>
      <PageHero title="Be your best friend" description="Loving yourself is the key. Celebrate your uniqueness and the world will celebrate with you!" />
      <Section>
        <article className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed text-ink-muted">
          {bestFriendSections.map((s, i) => {
            switch (s.type) {
              case 'heading':
                return <h2 key={i} className="pt-6 text-2xl font-bold sm:text-3xl">{s.text}</h2>
              case 'emphasis':
                return <p key={i} className="font-display text-xl font-semibold text-brand-700">{s.text}</p>
              case 'verse':
                return (
                  <blockquote key={i} className="rounded-r-xl border-l-4 border-brand-300 bg-surface-muted py-4 pl-5 pr-4 italic text-ink">
                    {s.lines.map((l, j) => <p key={j}>{l}</p>)}
                  </blockquote>
                )
              default:
                return <p key={i}>{s.text}</p>
            }
          })}
        </article>
      </Section>
    </>
  )
}
