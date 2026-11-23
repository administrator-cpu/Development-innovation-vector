import InnerPage from '@/components/layout/InnerPage';
import PageHero from '@/components/ui/PageHero';
import Reveal from '@/components/motion/Reveal';
import ContactForm from '@/components/contact/ContactForm';
import BookingButton from '@/components/booking/BookingButton';
import EmailButton from '@/components/booking/EmailButton';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact DIV — Software Development Company, Noida',
  description: `Talk to a DIV engineer about your software project. Email ${siteConfig.email} or book a call — we reply within one business day.`,
  ogSub: siteConfig.email,
  path: '/contact',
});

// ProfessionalService schema — email is the only published contact channel.
const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteConfig.url}/#localbusiness`,
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}${siteConfig.ogImage}`,
  logo: `${siteConfig.url}${siteConfig.logo}`,
  email: siteConfig.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.country,
  },
  areaServed: { '@type': 'Country', name: 'India' },
  parentOrganization: { '@id': `${siteConfig.url}/#organization` },
  sameAs: siteConfig.sameAs,
};

const channels = [
  { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}`, note: 'Reply within one business day.' },
];

export default function ContactPage() {
  return (
    <InnerPage trail={[{ name: 'Contact', path: '/contact' }]} current="/contact">
      <JsonLd data={localBusiness} />
      <PageHero
        eyebrow="Contact"
        title="Talk to the people"
        accent="who'll build it."
        lead="No sales desk. Your message goes to an engineer, who replies with what we'd keep, what we'd build and roughly what it takes."
      >
        <BookingButton tone="dark" source="contact-page">
          Book a call
        </BookingButton>
        <EmailButton />
      </PageHero>

      <section className="mx-auto max-w-[1320px] px-5 pt-10 sm:px-10 sm:pt-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
          <Reveal>
            <h2 className="sr-only">Send us a message</h2>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-5">
            <div className="rounded-[22px] bg-navy p-7 text-white sm:p-9">
              <h2 className="font-mono text-[10.5px] tracking-[0.16em] text-white/70 uppercase">Who you&rsquo;ll talk to</h2>
              <p className="mt-4 text-[clamp(19px,1.8vw,24px)] leading-[1.35] font-medium tracking-[-0.02em]">
                {siteConfig.legalName}
              </p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-1.5 p-0 text-[14px] text-white/80">
                {siteConfig.founders.map((f) => (
                  <li key={f.name}>
                    {f.name} — {f.role}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="m-0 flex list-none flex-col rounded-[22px] border border-line bg-white p-0">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-line last:border-0">
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 px-6 py-5 sm:px-7"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">{c.label}</span>
                      <span className="mt-1 block truncate text-[16px] font-medium text-ink">{c.value}</span>
                      <span className="mt-0.5 block text-[12.5px] text-muted">{c.note}</span>
                    </span>
                    <span aria-hidden="true" className="text-muted transition-transform duration-500 group-hover:translate-x-1 group-hover:text-ink">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </InnerPage>
  );
}
