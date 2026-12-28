import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98]'
const variants: Record<Variant, string> = {
  primary: 'bg-brand-500 text-white shadow-soft hover:bg-brand-600 hover:shadow-lift',
  secondary: 'bg-white text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-50',
  ghost: 'text-brand-700 hover:bg-brand-50',
}
const sizes: Record<Size, string> = { md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' }

type Props = { variant?: Variant; size?: Size } & (
  | ({ to: string } & Omit<ComponentProps<typeof Link>, 'to'>)
  | ({ to?: undefined } & ComponentProps<'button'>)
)

export function Button({ variant = 'primary', size = 'md', className, ...props }: Props) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if ('to' in props && props.to !== undefined) {
    return <Link {...(props as ComponentProps<typeof Link>)} className={classes} />
  }
  return <button type="button" {...(props as ComponentProps<'button'>)} className={classes} />
}
