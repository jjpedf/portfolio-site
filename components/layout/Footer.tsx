import Link from 'next/link'
import Logo from '@/components/brand/Logo'
import { site } from '@/lib/site'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

export default function Footer({ lang, d }: { lang: Locale; d: Dictionary }) {
  const home = href(lang, '/')
  const year = new Date().getFullYear()
  const links = [
    { label: d.nav.offers, to: `${home}#offers` },
    { label: d.nav.work, to: href(lang, '/work') },
    { label: d.nav.about, to: `${home}#about` },
    { label: d.nav.contact, to: `${home}#contact` },
  ]
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Logo tone="dark" />
            <p className="mt-4 text-sm leading-relaxed text-muted-dark">{d.footer.bio}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            {links.map((l) => (
              <Link key={l.to} href={l.to} className="text-white/90 transition-colors hover:text-sky">
                {l.label}
              </Link>
            ))}
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 transition-colors hover:text-sky"
            >
              LinkedIn
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line-dark pt-6 text-xs leading-relaxed text-muted-dark md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl">{d.footer.disclaimer}</p>
          <p className="shrink-0 font-mono">
            © {year} {d.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
