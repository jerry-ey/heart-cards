import { Link } from 'react-router-dom'
import { contactEmail, navLinks } from '../../data/content'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-muted">
      <Container className="grid gap-8 py-12 md:grid-cols-3">
        <div>
          <Logo className="h-32" />
          <p className="mt-3 text-sm text-ink-muted">
            Created in 1995 by Michèle Ducharme &amp; Mario Biasio to bring positive energy into our world.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="text-ink-muted hover:text-brand-700">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-ink-muted">
          <p className="font-semibold text-ink">New World Concepts Ltd.</p>
          <a className="mt-2 block hover:text-brand-700" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <p className="mt-2">We welcome your Heart Card stories, feedback &amp; suggestions.</p>
        </div>
      </Container>
      <p className="border-t border-line py-4 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} New World Concepts Ltd. All rights reserved.
      </p>
    </footer>
  )
}
