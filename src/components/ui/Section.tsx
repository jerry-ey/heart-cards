import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn'
import { Container } from './Container'

type Props = ComponentProps<'section'> & { tone?: 'default' | 'muted' | 'brand' }

const tones = {
  default: 'bg-surface',
  muted: 'bg-surface-muted',
  brand: 'bg-linear-to-br from-brand-500 to-brand-700 text-white [&_h2]:text-white',
}

export function Section({ tone = 'default', className, children, ...props }: Props) {
  return (
    <section className={cn('py-16 sm:py-24', tones[tone], className)} {...props}>
      <Container>{children}</Container>
    </section>
  )
}
