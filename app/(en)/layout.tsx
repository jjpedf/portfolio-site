import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../globals.css'
import SiteShell from '@/components/layout/SiteShell'
import { site } from '@/lib/site'

export const metadata: Metadata = { metadataBase: new URL(site.url) }

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>
}
