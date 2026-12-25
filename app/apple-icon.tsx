import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#080808',
          color: '#f5f5f5',
          fontSize: 104,
          fontWeight: 800,
          paddingBottom: 10,
          position: 'relative',
        }}
      >
        S
        <div
          style={{
            position: 'absolute',
            right: 40,
            bottom: 46,
            width: 18,
            height: 18,
            borderRadius: 999,
            background: '#c8ff2e',
            display: 'flex',
          }}
        />
      </div>
    ),
    size,
  )
}
