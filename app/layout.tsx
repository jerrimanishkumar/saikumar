import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Great_Vibes, Instrument_Serif, Inter_Tight, Lexend } from 'next/font/google'
import { MotionProvider } from '@/components/motion-provider'
import './globals.css'
import './at.css'

const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000')

const title = 'M. Sai Kumar — Senior Talent Acquisition Specialist'
const description =
  'Portfolio of M. Sai Kumar, a Senior Talent Acquisition Specialist with 3+ years of full-cycle recruitment experience — 150+ positions closed, 500+ profiles sourced monthly, 25% fewer offer dropouts, and 95% SLA adherence.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | M. Sai Kumar',
  },
  description,
  applicationName: 'M. Sai Kumar — Portfolio',
  authors: [{ name: 'M. Sai Kumar' }],
  creator: 'M. Sai Kumar',
  keywords: [
    'M. Sai Kumar',
    'Talent Acquisition Specialist',
    'Full-Cycle Recruiter',
    'Recruitment Operations',
    'IT Recruiter',
    'HR Recruiter Portfolio',
    'Naukri',
    'LinkedIn Recruiter',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    locale: 'en_IN',
    siteName: 'M. Sai Kumar',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#202020',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${greatVibes.variable} ${interTight.variable} ${instrumentSerif.variable} bg-canvas`}
    >
      <body className="min-h-svh bg-canvas font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sun focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-black"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
