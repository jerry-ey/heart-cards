import { Container } from './Container'

export function PageHero({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-linear-to-b from-brand-50 to-white py-14 sm:py-20">
      <Container className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-ink-muted">{description}</p>
      </Container>
    </div>
  )
}
