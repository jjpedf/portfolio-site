import { CalendarClock } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import ContactBrief from './ContactBrief'
import { site } from '@/lib/site'
import type { Dictionary } from '@/lib/i18n'

export default function Contact({ t }: { t: Dictionary['contact'] }) {
  return (
    <section id="contact" className="grid-dark relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-blue/20 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-5">
          <SectionHeading tone="dark" label={t.label} title={t.title} sub={t.sub} />
          {site.bookingUrl && (
            <Reveal delay={120} className="mt-8">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line-dark px-5 py-3 text-sm font-bold text-white transition-colors hover:border-sky hover:text-sky"
              >
                <CalendarClock size={16} aria-hidden />
                {t.book}
              </a>
            </Reveal>
          )}
        </div>
        <Reveal delay={150} className="lg:col-span-7">
          <ContactBrief t={t} email={site.email} linkedin={site.linkedin} />
        </Reveal>
      </div>
    </section>
  )
}
