import { ImageResponse } from 'next/og'

// A plain route handler (not the opengraph-image file convention) so the image
// is only attached where lib/metadata.ts asks for it.
export const dynamic = 'force-static'

const size = { width: 1200, height: 630 }

const J_LEFT = 'M5 27c3.6 5.6 6.6 8.6 10.2 8.6 5.2 0 7.9-6.2 12.3-29.6'
const J_RIGHT = 'M24 27c3.6 5.6 6.6 8.6 10.2 8.6 5.2 0 7.9-6.2 12.3-29.6'

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0b1f3a',
          color: '#ffffff',
          backgroundImage:
            'linear-gradient(to right, rgba(143,180,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(143,180,255,0.08) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="86" height="70" viewBox="0 0 52 42" fill="none">
            <path d={J_LEFT} stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d={J_RIGHT} stroke="#6f9bff" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: 'flex', fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
            JX2 <span style={{ color: '#9db0cf', fontWeight: 500, marginLeft: 12 }}>Tech</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, maxWidth: 1000 }}>
            Data and analytics for NetSuite companies that move physical goods.
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, color: '#8fb4ff' }}>
            Warehouse · NetSuite analytics · Dashboards · Custom tools
          </div>
        </div>
      </div>
    ),
    size,
  )
}
