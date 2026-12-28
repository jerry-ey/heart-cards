import { Card } from '../components/ui/Card'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { Button } from '../components/ui/Button'
import { contactEmail } from '../data/content'
import { stories } from '../data/pages'

export default function Stories() {
  return (
    <>
      <PageHero title="Stories to inspire" description="Timeless tales with a message for the heart." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {stories.map((s) => (
            <Card key={s.title} className="p-8">
              <h2 className="text-3xl font-bold">{s.title}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-brand-600">{s.author}</p>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-muted">
                {s.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
              </div>
            </Card>
          ))}
          <div className="pt-4 text-center">
            <p className="text-ink-muted">We welcome your Heart Card stories, feedback &amp; suggestions.</p>
            <Button className="mt-4" onClick={() => (window.location.href = `mailto:${contactEmail}`)}>Share yours</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
