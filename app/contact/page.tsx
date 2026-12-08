import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import SEOWrapper from '@/components/SEOWrapper';
import { metadataFromRegistry } from '@/lib/content-registry';

export const metadata = metadataFromRegistry('/contact');

/** What happens after someone reaches out (also gives the page enough real content for search). */
const NEXT_STEPS = [
  {
    title: 'We read every message',
    body: 'A member of our team reviews your note, your website, and your market before we reply. No auto-responders, no handoff to a call center.',
  },
  {
    title: 'We reply, usually the same business day',
    body: 'Expect a short, specific answer: what we would look at first and whether a call makes sense. If it does, we send times that work for you.',
  },
  {
    title: 'A strategy call with real numbers',
    body: 'On the call we look at your current marketing, from your website and Google Ads to portals and mailers, plus your CRM. Bring your volume and lead numbers so the plan fits your business.',
  },
] as const;

const SERVICES = [
  { label: 'Real estate website design', href: '/real-estate-website-design' },
  { label: 'IDX website development', href: '/services/agent-websites' },
  { label: 'Real estate SEO', href: '/seo-optimization' },
  { label: 'Google Ads management', href: '/google-ads-management' },
  { label: 'Seller lead generation', href: '/seller-lead-generation' },
] as const;

export default function ContactPage() {
  return (
    <SEOWrapper slug="/contact">
      <div className="min-h-screen bg-white">
        <h1 className="sr-only">Contact DMR Media</h1>
        {/* Contact Form Section */}
        <ContactForm />

        <section className="border-t border-[var(--color-ink-200)] bg-white py-20 md:py-28" aria-labelledby="contact-next-heading">
          <div className="container-max">
            <div className="max-w-3xl">
              <p className="font-serif text-xs uppercase tracking-[0.2em] text-[var(--color-ink-400)]">What happens next</p>
              <h2
                id="contact-next-heading"
                className="mt-4 font-serif text-3xl font-light leading-[1.1] tracking-tight text-[var(--color-off-black)] sm:text-4xl"
              >
                What to expect when you contact DMR Media
              </h2>
              <p className="mt-5 max-w-2xl font-serif text-[15px] leading-[1.65] text-[var(--color-ink-300)] md:text-base">
                DMR Media is a real estate marketing agency for agents, teams, brokerages, and developers. We build the
                website, the search presence, and the Google Ads that bring buyers and sellers to you, and we only work in
                real estate. Here is how a first conversation with our team works.
              </p>
            </div>

            <ol className="mt-12 grid list-none gap-5 p-0 md:grid-cols-3">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-[var(--color-ink-200)] bg-[var(--surface-base)] p-6">
                  <p className="font-serif text-xs uppercase tracking-[0.2em] text-[var(--color-ink-400)]">Step {i + 1}</p>
                  <h3 className="mt-2 font-serif text-xl font-light text-[var(--color-off-black)]">{step.title}</h3>
                  <p className="mt-3 font-serif text-[15px] leading-[1.6] text-[var(--color-ink-300)]">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-16 grid gap-10 border-t border-[var(--color-ink-200)] pt-12 md:grid-cols-3">
              <div>
                <h3 className="font-serif text-xl font-light text-[var(--color-off-black)]">Who we work with</h3>
                <p className="mt-3 font-serif text-[15px] leading-[1.6] text-[var(--color-ink-300)]">
                  Individual agents, teams, brokerages, and developers, from luxury markets to smaller towns. We have
                  worked in large markets from New York City to San Francisco and in rural Wisconsin, and every plan is
                  built around your market and your numbers.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-light text-[var(--color-off-black)]">How we can help</h3>
                <ul className="mt-3 list-none space-y-2 p-0">
                  {SERVICES.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="font-serif text-[15px] text-[var(--color-off-black)] underline decoration-[var(--color-ink-200)] underline-offset-4 transition-colors hover:decoration-[var(--color-off-black)]"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-xl font-light text-[var(--color-off-black)]">Office and hours</h3>
                <address className="mt-3 font-serif text-[15px] not-italic leading-[1.6] text-[var(--color-ink-300)]">
                  100 W College Ave, Office No. 326
                  <br />
                  Appleton, Wisconsin 54911
                </address>
                <p className="mt-3 font-serif text-[15px] leading-[1.6] text-[var(--color-ink-300)]">
                  Monday to Friday, 9:00 a.m. to 4:30 p.m. Central. We work with clients across the United States, so
                  most calls happen over video.
                </p>
                <p className="mt-3 font-serif text-[15px] leading-[1.6] text-[var(--color-ink-300)]">
                  Prefer to book directly?{' '}
                  <Link href="/calendar" className="text-[var(--color-off-black)] underline underline-offset-4 hover:opacity-70">
                    Schedule a strategy call
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SEOWrapper>
  );
}
