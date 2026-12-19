import type { ReactNode } from 'react'
import { jetbrains, manrope } from '@/lib/fonts'
import { getDictionary, htmlLang, type Locale } from '@/lib/i18n'
import Header from './Header'
import Footer from './Footer'
import RevealObserver from '@/components/motion/RevealObserver'

// Runs before paint: enables scroll reveals only when JS is really there, and
// shows everything if the observer has not started a few seconds later.
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__revealReady)d.classList.add('reveal-all')},3500)})()`

export default function SiteShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  const d = getDictionary(lang)
  return (
    <html lang={htmlLang[lang]} className={`${manrope.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          {d.nav.skip}
        </a>
        <Header lang={lang} nav={d.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} d={d} />
        <RevealObserver />
      </body>
    </html>
  )
}
