import { EcwidStore } from '../components/features/EcwidStore'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'

export default function Products() {
  return (
    <>
      <PageHero title="Products" description="101 messages in a pocket-sized box. Available in English, French, German, Italian and Spanish." />
      <Section>
        <EcwidStore />
      </Section>
    </>
  )
}
