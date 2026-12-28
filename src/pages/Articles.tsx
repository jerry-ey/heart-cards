import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { articles } from '../data/pages'

export default function Articles() {
  return (
    <>
      <PageHero title="Articles to inspire" description="Reflections to help you change from the inside out." />
      <Section>
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="Articles" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">In this section</p>
            <ul className="space-y-1">
              {articles.map((a) => (
                <li key={a.id}>
                  <a href={`#${a.id}`} className="block rounded-lg px-3 py-1.5 text-sm text-ink-muted hover:bg-brand-50 hover:text-brand-700">
                    {a.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {articles.map((a) => (
              <article key={a.id} id={a.id} className="scroll-mt-28">
                <h2 className="text-3xl font-bold">{a.title}</h2>
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-muted">
                  {a.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
