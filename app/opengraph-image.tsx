import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'M. Sai Kumar — Senior Talent Acquisition Specialist'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  let portrait: string | null = null

  try {
    const file = await readFile(
      path.join(process.cwd(), 'public/images/sai-kumar-portrait-og.jpg'),
    )
    portrait = `data:image/jpeg;base64,${file.toString('base64')}`
  } catch {
    portrait = null
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#080808',
          color: '#f5f5f5',
          padding: '56px 66px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: '#c8ff2e',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -80,
            top: 60,
            width: 520,
            height: 520,
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                background: '#141414',
                color: '#f5f5f5',
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              M
            </div>
            <span style={{ fontSize: 23, fontWeight: 800, letterSpacing: 2 }}>
              SAI<span style={{ color: '#c8ff2e' }}>.</span>
            </span>
          </div>
          <span style={{ fontSize: 16, letterSpacing: 4, color: '#8c8c8c' }}>PORTFOLIO — 2026</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 54 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <span style={{ fontSize: 16, letterSpacing: 5, color: '#c8ff2e' }}>
              TALENT ACQUISITION SPECIALIST
            </span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: 14,
                fontSize: 92,
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: -4,
              }}
            >
              <span>M. SAI</span>
              <span>
                KUMAR<span style={{ color: '#c8ff2e' }}>.</span>
              </span>
            </div>
            <span style={{ fontSize: 23, fontWeight: 600, color: 'rgba(245,245,245,0.82)', marginTop: 22 }}>
              Building stronger teams through thoughtful talent acquisition.
            </span>
            <span style={{ fontSize: 19, color: '#8c8c8c', marginTop: 12 }}>
              Full-cycle recruitment · Strategic sourcing · Recruitment operations
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 252,
              height: 306,
              flexShrink: 0,
              borderRadius: 34,
              overflow: 'hidden',
              border: '2px solid rgba(200,255,46,0.62)',
              background: 'linear-gradient(160deg, #2c2c2c 0%, #101010 60%, #080808 100%)',
              color: '#f5f5f5',
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: -4,
            }}
          >
            {portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={portrait}
                alt="M. Sai Kumar"
                width={252}
                height={306}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }}
              />
            ) : (
              <span>
                MSK<span style={{ color: '#c8ff2e' }}>.</span>
              </span>
            )}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 20,
            fontSize: 17,
            fontWeight: 600,
            color: '#8c8c8c',
          }}
        >
          <span>150+ POSITIONS CLOSED</span>
          <span style={{ color: '#c8ff2e' }}>·</span>
          <span>500+ PROFILES SOURCED MONTHLY</span>
          <span style={{ color: '#c8ff2e' }}>·</span>
          <span>95% SLA ADHERENCE</span>
        </div>
      </div>
    ),
    size,
  )
}
