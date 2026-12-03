import { ImageResponse } from 'next/og'

export const alt = 'The Asaphites Foundation - Visualizing Needs. Delivering Hope.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80,
        background: 'linear-gradient(135deg,#0F172A 0%,#1E293B 100%)', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: '#D4A017', display: 'flex' }} />
          <div style={{ fontSize: 34, letterSpacing: 6, color: '#D4A017', textTransform: 'uppercase' }}>Foundation</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 36, lineHeight: 1.05 }}>The Asaphites Foundation</div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#E8C855' }}>Visualizing Needs. Delivering Hope.</div>
        <div style={{ fontSize: 26, marginTop: 40, color: 'rgba(255,255,255,0.65)' }}>Documentary storytelling · Arusha, Tanzania</div>
      </div>
    ),
    size
  )
}
