/**
 * Provisional mark: two J-shaped curves drawn as two data series
 * (the "curva J" family of the logo study, smooth version). The final logo is
 * still being chosen; replace the two paths below (or swap this component for
 * the final SVG) and every place in the site follows.
 */
type Props = {
  className?: string
  /** 'dark' = for dark backgrounds (white + blue), 'light' = navy + blue. */
  tone?: 'dark' | 'light'
  withWordmark?: boolean
  title?: string
}

export const J_LEFT = 'M5 27c3.6 5.6 6.6 8.6 10.2 8.6 5.2 0 7.9-6.2 12.3-29.6'
export const J_RIGHT = 'M24 27c3.6 5.6 6.6 8.6 10.2 8.6 5.2 0 7.9-6.2 12.3-29.6'

export default function Logo({ className, tone = 'dark', withWordmark = true, title = 'JX2 Tech' }: Props) {
  const first = tone === 'dark' ? '#ffffff' : '#0b1f3a'
  const second = tone === 'dark' ? '#6f9bff' : '#2d6bff'
  const word = tone === 'dark' ? 'text-white' : 'text-ink'
  const sub = tone === 'dark' ? 'text-muted-dark' : 'text-muted'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <svg viewBox="0 0 52 42" width="34" height="28" role="img" aria-label={title} fill="none">
        <path d={J_LEFT} stroke={first} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={J_RIGHT} stroke={second} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {withWordmark && (
        <span className={`text-[1.05rem] font-extrabold tracking-tight ${word}`}>
          JX2 <span className={`font-medium ${sub}`}>Tech</span>
        </span>
      )}
    </span>
  )
}
