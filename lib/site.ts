/**
 * Single place for everything that identifies the site.
 * Contact details come from environment variables so nothing fake ever ships:
 * when a value is missing, the matching button simply is not rendered.
 */
const env = (value: string | undefined) => (value ?? '').trim()

export const site = {
  name: 'JX2 Tech',
  founder: 'Jorge Peduti',
  /** Canonical origin, used for og:url, canonical links and the sitemap. */
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || 'https://jjpeduti.vercel.app').replace(/\/$/, ''),
  /** Public contact e-mail. Empty = no e-mail button. */
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Scheduling link (Calendly, Google Calendar...). Empty = no booking button. */
  bookingUrl: env(process.env.NEXT_PUBLIC_BOOKING_URL),
  linkedin: 'https://www.linkedin.com/in/jorge-peduti-b133881a6/',
} as const
