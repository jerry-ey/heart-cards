import { cn } from '../../lib/cn'

export function Logo({ className }: { className?: string }) {
  return <img src="/images/heart-icon.png" alt="The Heart Cards" className={cn('w-auto', className)} />
}
