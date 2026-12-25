import type { Metadata } from 'next'
import { About } from '@/components/about'
import { Achievements } from '@/components/achievements'
import { BackToTop } from '@/components/back-to-top'
import { Contact } from '@/components/contact'
import { DomainsMarquee } from '@/components/domains-marquee'
import { Education } from '@/components/education'
import { Experience } from '@/components/experience'
import { Expertise } from '@/components/expertise'
import { Hero } from '@/components/hero'
import { RecruitmentImpact } from '@/components/recruitment-impact'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { certifications, education, languages, site } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Classic Portfolio',
  description:
    'The classic yellow-and-charcoal portfolio of M. Sai Kumar, Senior Talent Acquisition Specialist.',
}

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
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <DomainsMarquee />
        <About />
        <Expertise />
        <Education />
        <Experience />
        <RecruitmentImpact />
        <Achievements />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
