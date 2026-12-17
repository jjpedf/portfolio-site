import type { CSSProperties, ElementType, ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Delay in ms, for simple staggers. */
  delay?: number
  as?: ElementType
  className?: string
  id?: string
}

/**
 * Marks a block to fade in when it enters the viewport.
 * It renders plain HTML: the hiding and showing is done in CSS (globals.css)
 * and by <RevealObserver/>, so the content is never invisible without JS.
 */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className, id }: Props) {
  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined
  return (
    <Tag data-reveal="" className={className} style={style} id={id}>
      {children}
    </Tag>
  )
}
