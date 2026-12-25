import { AtAbout } from '@/components/at/about'
import { AtContact } from '@/components/at/contact'
import { AtEngine } from '@/components/at/engine'
import { AtFloatingPill } from '@/components/at/floating-pill'
import { AtHero } from '@/components/at/hero'
import { AtImpact } from '@/components/at/impact'
import { AtJourney } from '@/components/at/journey'
import { AtMarquee } from '@/components/at/marquee'
import { AtNav } from '@/components/at/nav'
import { AtServices } from '@/components/at/services'
import { AtStory } from '@/components/at/story'
import { certifications, education, languages, site } from '@/lib/content'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  description:
    'Talent Acquisition professional with 3+ years of experience in full-cycle recruitment, strategic sourcing, stakeholder management, recruitment operations, and employee onboarding.',
  email: site.email,
  telephone: site.phoneHref.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Nellore',
    addressRegion: 'Andhra Pradesh',
    addressCountry: 'IN',
  },
  sameAs: [site.linkedinUrl],
  alumniOf: education.map((item) => ({
    '@type': 'CollegeOrUniversity',
    name: item.institution,
  })),
  hasCredential: certifications.map((name) => ({
    '@type': 'EducationalOccupationalCredential',
    name,
  })),
  knowsLanguage: languages,
  knowsAbout: [
    'Talent Acquisition',
    'Full-Cycle Recruitment',
    'Recruitment Operations',
    'Strategic Sourcing',
    'Candidate Engagement',
    'Employee Onboarding',
    'Recruitment Analytics',
    'MIS Reporting',
  ],
}

export default function Page() {
  return (
    <div className="min-h-svh bg-void font-at text-smoke">
      <AtNav />
      <main id="main">
        <AtHero />
        <AtAbout />
        <AtMarquee />
        <AtStory />
        <AtServices />
        <AtEngine />
        <AtImpact />
        <AtJourney />
      </main>
      <AtContact />
      <AtFloatingPill />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
      />
    </div>
  )
}
