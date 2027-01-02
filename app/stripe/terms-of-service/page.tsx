import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Service Terms — Subscriptions & Agreements | DMR Media',
  description:
    'Service terms for DMR Media subscription programs, the website development waitlist, property marketing campaigns, and traditional SEO & Google Ads agreements, referenced from Stripe invoices.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

const LAST_UPDATED = 'January 2, 2027';

export default function StripeTermsOfServicePage() {
  return (
    <div className="min-h-screen bg-off-white">
      <section className="section-padding bg-white border-b border-gray-200">
        <div className="container-max">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-light text-off-black mb-4">
              Service Terms
            </h1>
            <p className="text-lg text-[var(--color-ink-300)] mb-4">
              Subscription Programs, Property Marketing &amp; Traditional SEO / Google Ads Agreements
            </p>
            <div className="w-24 h-px bg-off-black mb-8"></div>
            <p className="text-sm text-[var(--color-ink-300)] mb-12">Last updated: {LAST_UPDATED}</p>

            <div className="prose prose-lg max-w-none space-y-8 text-[var(--color-ink-300)]">
              <section>
                <h2 className="text-2xl font-serif font-light text-off-black mb-4">1. About These Terms</h2>
                <p>
                  These service terms (&ldquo;Service Terms&rdquo;) are provided by DMR Media Specialists, LLC, a
                  Wisconsin limited liability company (&ldquo;DMR Media,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
                  &ldquo;us&rdquo;), and are referenced from our Stripe invoices, checkout pages, and payment receipts.
                  They describe the specific commercial terms of the programs below and supplement our general{' '}
                  <Link href="/terms-of-service" className="text-[var(--color-trust)] hover:underline">Terms of Service</Link>{' '}
                  and{' '}
                  <Link href="/privacy-policy" className="text-[var(--color-trust)] hover:underline">Privacy Policy</Link>,
                  which are incorporated by reference and apply to every engagement.
                </p>
                <p className="mt-3">
                  By completing a Stripe checkout, paying an invoice, or otherwise purchasing one
                  of the programs described below, you agree to these Service Terms on behalf of yourself and, where
                  applicable, the company or team you represent. If you have signed a separate services agreement with
                  DMR Media, the signed agreement controls where it conflicts with this page.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-light text-off-black mb-4">
                  Part I — Google Ads / Lead Generation Program (Subscription)
                </h2>
                <p className="mb-3">
                  <strong>Who this program is for.</strong> The Online Lead System program is built for real estate
                  agents and teams whose average home price is <strong>above $500,000</strong>. The 14-Day Lead
                  Guarantee in Section 3 is offered on that basis.
                </p>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">2. What&apos;s Included</h3>
                <p className="mb-3">The program includes, for the duration of your subscription:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>The Online Lead System.</strong> Setup and ongoing management of Google Ads lead-generation
                    campaigns for your market, built to deliver qualified buyer and seller leads into your CRM.
                  </li>
                  <li>
                    <strong>Our exact follow-up scripts &amp; cadence.</strong> You receive our copy-and-paste
                    follow-up scripts and the follow-up cadence we use, for your team to run on every lead the system
                    generates.
                  </li>
                  <li>
                    <strong>Luxury Website (purchased at the tier on your invoice).</strong> DMR Media builds and
                    operates a website for your use at one of the tiers in Section 4. Every website we build connects
                    to the MLS via IDX.
                  </li>
                  <li>
                    <strong>Website ownership.</strong> The website is built and operated by DMR Media and licensed
                    for your use while your subscription is active and in good standing.{' '}
                    <strong>After six (6) months of active paid service, ownership of the website design
                    transfers to you.</strong> Before that transfer, DMR Media retains all rights to the design, code,
                    templates, and configuration, and may take the website offline if the subscription is cancelled or
                    lapses. Your brand assets, listings, photos, and content you supplied remain yours at all times,
                    and your domain name remains yours if registered in your name. Third-party services the site
                    depends on (such as IDX/MLS feeds and hosting) remain subject to their own licenses and fees. This
                    provision supersedes the deliverable-ownership language in our general Terms of Service for
                    websites provided under this program.
                  </li>
                  <li>
                    <strong>Monthly lead report.</strong> Each month we send a report of the leads generated through
                    your campaigns along with estimated earnings from those leads. Estimated earnings are good-faith
                    projections based on your market and lead volume — they are estimates for planning purposes, not a
                    guarantee of income.
                  </li>
                  <li>
                    <strong>Team email access.</strong> Direct access to the DMR Media team via email at{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>{' '}
                    for questions, requests, and support during business hours.
                  </li>
                </ul>
                <p className="mt-3">
                  Advertising spend is separate from the subscription fee and is <strong>billed through DMR Media</strong>{' '}
                  as described in Section 5. Your media budget is agreed with you before campaigns launch and is spent
                  on your behalf in the advertising platforms.
                </p>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">3. The 14-Day Lead Guarantee</h3>
                <p className="mb-3">
                  <strong>Our promise:</strong> we will build you an Online Lead System — including our exact follow-up
                  scripts and cadence — with a Luxury Website that gets qualified buyer and seller leads into your CRM
                  within <strong>fourteen (14) days</strong> of your campaigns going live (the &ldquo;Guarantee
                  Window&rdquo;). If we don&apos;t deliver on that promise, we will refund what you paid us for those
                  fourteen days, as follows:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>What the refund includes.</strong> Your management fee, your onboarding/website fee, and
                    the ad spend billed during the Guarantee Window (subject to the cap below).
                  </li>
                  <li>
                    <strong>Ad spend cap.</strong> Refunded ad spend is capped at <strong>$2,000</strong> across the
                    fourteen (14) days. Ad spend above that amount is not refundable.
                  </li>
                  <li>
                    <strong>Follow-up condition.</strong> The guarantee applies only if your team followed up on at
                    least <strong>90% of leads within one (1) hour during business hours</strong>, using the follow-up
                    scripts we provide. Lead delivery and follow-up timing are measured in your CRM.
                  </li>
                  <li>
                    <strong>Claiming the refund.</strong> Email{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>{' '}
                    within fourteen (14) days after the Guarantee Window ends. Once a qualifying refund is issued, the
                    engagement ends and the remaining commitment in Section 4 is waived.
                  </li>
                  <li>
                    <strong>One guarantee per client.</strong> The guarantee applies once, to your first fourteen days
                    on the program, and assumes you provided the access, budget, and approvals described in Section 7
                    on time.
                  </li>
                  <li>
                    <strong>Not included in the Website-Only Plan.</strong> The guarantee applies only to the full
                    program with live advertising campaigns. It does not apply to the Website-Only Plan in Section 4A.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">4. Fees, Billing and Commitment</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Website fee (one-time, per the tier on your invoice):</strong>{' '}
                    Custom Website — <strong>$8,500</strong>; Semi-Custom Website (custom home page, meet-the-team and
                    about pages) — <strong>$3,500</strong>; Fully-Templated Website — <strong>$2,500</strong>. Every
                    tier connects to the MLS via IDX.
                  </li>
                  <li>
                    <strong>Retainer:</strong> <strong>$650 per four (4) weeks</strong>, billed in advance,
                    automatically through Stripe, beginning on your first billing date.
                  </li>
                  <li>
                    <strong>Commitment term.</strong> You are committing to <strong>twenty-four (24) weeks of
                    service</strong> — six consecutive four-week billing periods — beginning on your first billing
                    date.
                  </li>
                  <li>
                    <strong>Cancellation — 30 days written notice.</strong> You may cancel by emailing{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>{' '}
                    with at least <strong>thirty (30) days written notice</strong>. Cancellation takes effect no
                    earlier than the end of the 24-week commitment — to end service exactly at the 24-week mark, send
                    your notice at least thirty days before the term ends.
                  </li>
                  <li>
                    <strong>Early cancellation.</strong> Because pricing reflects the 24-week commitment, the
                    commitment is not cancelable for convenience before it ends. If you stop payment or cancel during
                    the commitment term without DMR Media&apos;s uncured material breach, the remaining billing periods
                    of the commitment become due, except where we agree otherwise in writing. The only exception is a
                    qualifying refund under the 14-Day Lead Guarantee (Section 3), which ends the engagement and
                    waives the remaining commitment.
                  </li>
                  <li>
                    <strong>Renewal.</strong> After the 24-week commitment, the subscription continues on a rolling
                    four-week basis and either party may cancel at any time with the same thirty (30) days written
                    notice to{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>.
                  </li>
                  <li>
                    <strong>Failed payments</strong> may result in campaign pausing and suspension of service until the
                    account is brought current. Suspension does not extend or terminate the commitment term.
                  </li>
                  <li>
                    <strong>Refunds</strong> are not provided for billing periods that have begun, except where required
                    by law or expressly agreed in writing.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">4A. Website-Only Plan (No Advertising)</h3>
                <p className="mb-3">
                  The Website-Only Plan is for clients who want the website without the Online Lead System. If your
                  invoice shows the Website-Only Plan, this Section 4A applies in place of the retainer and commitment
                  in Section 4.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Website fee:</strong> the one-time website fee for the tier on your invoice, as listed in
                    Section 4.
                  </li>
                  <li>
                    <strong>Monthly fee:</strong> <strong>$250 per month</strong>, billed in advance, automatically
                    through Stripe, beginning on your first billing date.
                  </li>
                  <li>
                    <strong>What&apos;s included:</strong> the Luxury Website, hosting, the MLS/IDX connection, website
                    updates on request, and team email access as described in Section 2. Third-party fees (such as
                    IDX/MLS feeds) remain subject to their own terms.
                  </li>
                  <li>
                    <strong>What&apos;s not included:</strong> Google Ads or any other advertising, campaign management,
                    the follow-up scripts and cadence, and the monthly lead report.
                  </li>
                  <li>
                    <strong>No lead guarantee.</strong> The 14-Day Lead Guarantee in Section 3 does not apply to the
                    Website-Only Plan, and no refund of the website fee or monthly fee is available under it.
                  </li>
                  <li>
                    <strong>Commitment term.</strong> You are committing to <strong>six (6) months of service</strong>{' '}
                    beginning on your first billing date. The early cancellation, failed payment, and refund terms in
                    Section 4 apply to this commitment, without the Section 3 exception.
                  </li>
                  <li>
                    <strong>Ownership.</strong> The website ownership terms in Section 2 apply: after six (6) months of
                    active paid service, ownership of the website design transfers to you.
                  </li>
                  <li>
                    <strong>Cancellation and renewal.</strong> After the six-month commitment, the plan continues
                    month to month and either party may cancel with thirty (30) days written notice to{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>.
                    Section 6 (Price Changes) applies to the monthly fee after the commitment ends.
                  </li>
                  <li>
                    <strong>Adding advertising later.</strong> You may move to the full program at any time. The
                    Section 4 retainer and commitment then apply from your first billing date on the full program, and
                    the 14-Day Lead Guarantee covers your first fourteen days of live campaigns.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">4B. Website Development Waitlist</h3>
                <p className="mb-3">
                  The Website Development Waitlist reserves your place in our website build schedule. If you paid for
                  the Website Development Waitlist through Stripe, this Section 4B applies.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Waitlist fee:</strong> <strong>$250</strong>, paid once at checkout.
                  </li>
                  <li>
                    <strong>Non-refundable.</strong> The waitlist fee is <strong>non-refundable</strong>, including if
                    you decide not to start your website build, and is not covered by the 14-Day Lead Guarantee in
                    Section 3 or any other refund term on this page.
                  </li>
                  <li>
                    <strong>Credited toward your website.</strong> When your build starts, the $250 is credited toward
                    the one-time website fee for the tier on your invoice (Section 4).
                  </li>
                  <li>
                    <strong>What it is not.</strong> Joining the waitlist does not start a subscription, a commitment
                    term, or any monthly fee. Those begin only when you start a website plan (Section 4 or 4A) on your
                    first billing date.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">5. Ad Spend Billing &amp; Payment Surcharges</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Ad spend is billed through DMR Media.</strong> We invoice or charge your advertising budget
                    (in advance or as spent, as shown on your invoices) and fund the advertising platforms on your
                    behalf. Ad spend is separate from, and in addition to, your subscription or management fee.
                  </li>
                  <li>
                    <strong>Payment processing surcharge on ad spend.</strong> To cover payment processor costs, ad
                    spend payments carry a surcharge of <strong>3.1% when paid by credit card</strong> and{' '}
                    <strong>1% when paid by ACH bank transfer</strong>. The surcharge applies to ad spend payments
                    only, is itemized on your invoice, does not exceed our cost of payment acceptance, and is applied
                    where permitted by law. Paying by ACH is the cheaper option.
                  </li>
                  <li>
                    <strong>Unspent budget</strong> carries forward to the next period or is refunded at the end of the
                    engagement, less amounts already committed to the platforms.
                  </li>
                  <li>
                    <strong>Reporting.</strong> Your monthly lead report (Section 2) accompanies this billing so you
                    can see spend, leads generated, and estimated earnings side by side.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">6. Price Changes</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Your rate is <strong>locked for the duration of your 24-week commitment</strong>.
                  </li>
                  <li>
                    DMR Media may increase the subscription fee by <strong>up to fifty percent (50%)</strong> per
                    adjustment, effective at the start of a renewal period after your commitment ends, with at least
                    thirty (30) days written notice to your billing email.
                  </li>
                  <li>
                    If you do not accept an announced increase, you may cancel before it takes effect by emailing{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>;
                    continued use of the service after the effective date constitutes acceptance of the new rate.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">7. Your Responsibilities</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide administrator access to your Google Ads account (and website/CRM access where applicable).</li>
                  <li>Maintain your agreed advertising budget — billed through DMR Media per Section 5.</li>
                  <li>Provide timely feedback, approvals, and the information we need to launch and manage campaigns.</li>
                  <li>
                    Follow up on leads promptly — the program (and the Section 3 guarantee) is built around your team
                    following up on at least 90% of leads within one hour during business hours, using the scripts we
                    provide.
                  </li>
                  <li>Comply with all laws applicable to your profession, including fair housing and advertising rules.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-light text-off-black mb-4">
                  Part II — Traditional SEO &amp; Google Ads Agreements
                </h2>
                <p>
                  Clients on our traditional programs sign the DMR Media Specialists, LLC Services Agreement (Google
                  Ads &amp; SEO Packages). The summary below is provided for reference alongside Stripe invoices; the
                  signed Services Agreement is the governing document and controls if anything on this page differs
                  from it.
                </p>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">8. Packages and Fees</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Option A — Google Ads Management:</strong> $2,000.00 USD per month, plus ten percent (10%)
                    of monthly Ad Spend. Includes fully managed Google Ads campaigns (two new ad sets/groups per week,
                    conversion tracking, and ongoing optimization) and setup and management of Google Local Service
                    Ads.
                  </li>
                  <li>
                    <strong>Option B — Google Ads + SEO:</strong> $4,000.00 USD per month, plus ten percent (10%) of
                    monthly Ad Spend. Includes everything in Option A plus SEO and organic visibility services: Google
                    Business Profile management with 3&ndash;5 updates per week, an average of 50 citations per month,
                    three SEO-optimized blog posts per week, a custom SEO strategy revisited quarterly, a minimum of
                    two verified backlinks per month (including at least one DR&nbsp;30+ and one DR&nbsp;40+ source),
                    and additional SEO pages as strategy requires.
                  </li>
                  <li>
                    <strong>Option C — SEO:</strong> $2,000.00 USD per month. SEO only, with no Google Ads management
                    and no Ad Spend percentage. Includes Google Business Profile management with 3&ndash;5 updates per
                    week, an average of 50 citations per month, three SEO-optimized blog posts per week, a custom SEO
                    strategy revisited quarterly, a minimum of two verified backlinks per month (including at least
                    one DR&nbsp;30+ and one DR&nbsp;40+ source), and additional SEO pages as strategy requires.
                  </li>
                  <li>
                    <strong>Option D — SEO Plus:</strong> $3,500.00 USD per month. SEO only, with no Google Ads
                    management and no Ad Spend percentage. Includes everything in Option C, plus{' '}
                    <strong>two additional verified backlinks per month from DR&nbsp;30+ sources</strong> (a minimum
                    of four verified backlinks per month in total) and{' '}
                    <strong>50 more citations per month</strong> (an average of 100 citations per month in total).
                  </li>
                  <li>
                    <strong>SEO and AI SEO are the same service.</strong> Where an invoice, checkout page, or proposal
                    says &ldquo;SEO&rdquo; or &ldquo;AI SEO,&rdquo; both mean the SEO services described in Options B,
                    C, and D.
                  </li>
                  <li>
                    <strong>Ad Spend</strong> means the total actual spend across campaigns we manage for you
                    (including Google Ads and Local Service Ads). The 10% fee is paid to DMR Media and is invoiced
                    with the following monthly fee based on platform-reported spend. Where your agreement has DMR
                    Media billing ad spend on your behalf, the payment-processing surcharges in Section 5 (3.1%
                    credit card / 1% ACH) apply to those ad spend payments; otherwise Ad Spend is paid by you
                    directly to the advertising platform.
                  </li>
                  <li>
                    <strong>Monthly lead report.</strong> Clients whose ad spend is billed through DMR Media receive a
                    monthly report of leads generated and estimated earnings from those leads (estimates, not a
                    guarantee of income).
                  </li>
                  <li>
                    <strong>Reporting</strong> (bi-weekly Loom updates and end-of-month reports) is available upon
                    request during onboarding or in writing during the engagement.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">9. Minimum Commitment and Termination</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Every traditional SEO and Google Ads engagement carries a minimum initial term of three
                    (3) consecutive months.</strong>
                  </li>
                  <li>
                    The agreement may not be terminated during the initial term except for DMR Media&apos;s material
                    breach that remains uncured fourteen (14) days after written notice. If services or payment stop
                    during the initial term without such cause, the remaining monthly fees for the initial term become
                    immediately due.
                  </li>
                  <li>
                    After the initial term, the agreement renews month-to-month, and either party may terminate with
                    fourteen (14) days written notice to{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>.
                  </li>
                  <li>
                    Fees accrued through termination (including the Ad Spend percentage on spend through that date)
                    remain due. Amounts unpaid more than ten (10) days after the due date may result in suspension of
                    services until the account is current. Prepaid or multi-month payments are non-refundable once
                    services have begun.
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">10. Additional Agreement Terms</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Client responsibilities:</strong> Google Ads administrator access and a funded ad budget
                    paid directly to the platform (Options A and B), Google Business Profile and website access where
                    applicable, CRM access for lead and conversion tracking, and timely feedback and approvals.
                  </li>
                  <li>
                    <strong>Intellectual property:</strong> creative work, content, and SEO assets created under the
                    agreement become the Client&apos;s property upon full payment, excluding website source code and
                    proprietary frameworks unless separately purchased. DMR Media retains a license to reference the
                    Client in case studies and display anonymized results, and will not disclose the Client&apos;s
                    private contact information without written consent.
                  </li>
                  <li>
                    <strong>Referral program:</strong> Clients receive 10% of the first paid invoice from any new
                    client they directly refer, paid within 30 days of the referred client&apos;s first payment.
                  </li>
                  <li>
                    <strong>Non-solicitation:</strong> during the agreement and for twelve (12) months after, the
                    Client may not hire or contract DMR Media personnel who performed services under the agreement
                    without written consent.
                  </li>
                  <li>
                    <strong>No guaranteed results; limitation of liability:</strong> services are built around
                    measurable goals but no specific outcome (rankings, leads, conversions, or revenue) is guaranteed,
                    and DMR Media&apos;s total liability is capped at the amount paid in the most recent billing cycle.
                  </li>
                  <li>
                    <strong>Fee changes:</strong> fees under a signed Services Agreement change only as that agreement
                    provides (currently, by written agreement of both Parties). Where a signed agreement or renewal
                    permits repricing, any increase will not exceed fifty percent (50%) per adjustment and will take
                    effect only after the initial term, on at least thirty (30) days written notice.
                  </li>
                  <li>
                    <strong>Governing law:</strong> the State of Wisconsin.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-light text-off-black mb-4">
                  Part III. Property Marketing (Single-Property Campaigns)
                </h2>
                <p className="mb-3">
                  Property marketing promotes one listing or property with a dedicated campaign. If your invoice shows a
                  property marketing campaign, this Part III applies to it.
                </p>

                <h3 className="text-xl font-serif font-light text-off-black mb-3 mt-6">11. Property Marketing Fee, Term and Ad Spend</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Fee:</strong> the per-property fee shown on your invoice, paid in full in advance through
                    Stripe before work begins.
                  </li>
                  <li>
                    <strong>Campaign term:</strong> <strong>three (3) months</strong> from the date the campaign goes
                    live. The campaign does not renew automatically; any extension is billed on a new invoice.
                  </li>
                  <li>
                    <strong>What&apos;s included:</strong> DMR Media sets up and manages{' '}
                    <strong>Google Ads and Meta (Facebook and Instagram) ads</strong> for the property for the full
                    campaign term. <strong>The fee includes a starting amount of ad spend, shown on your invoice or
                    proposal</strong>; DMR Media places it across those platforms on your behalf. The rest of the fee
                    covers campaign setup, ad creative, and management, plus any deliverables listed on your invoice
                    or proposal.
                  </li>
                  <li>
                    <strong>Additional ad spend is billed only at your request.</strong> Any spend beyond the included
                    amount is added only when you request it, and it is billed to you separately. The
                    payment surcharges in Section 5 apply to those payments.
                  </li>
                  <li>
                    <strong>Ending early.</strong> If the property sells, goes under contract, or is withdrawn before
                    the term ends, tell us at{' '}
                    <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a>{' '}
                    and we stop the campaign. The setup, creative, and management portion of the fee is not refundable
                    once work has begun. Unspent included ad spend is handled as described for unspent budget in
                    Section 5.
                  </li>
                  <li>
                    <strong>No guarantee of sale.</strong> The 14-Day Lead Guarantee in Section 3 applies only to the
                    Part I program and does not apply to property marketing. Campaigns are built to generate interest
                    and inquiries for the property, but no specific outcome, including a showing, offer, or sale, is
                    guaranteed.
                  </li>
                  <li>
                    <strong>Your responsibilities.</strong> You confirm you are authorized to market the property and
                    that you have the rights to the images you send. You provide the property images used in the ad
                    content, plus the listing details and approvals we need, on time. Campaigns launch
                    once we have them. Advertising follows applicable fair housing and advertising rules.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-light text-off-black mb-4">12. Contact</h2>
                <p>Questions about an invoice, subscription, or these Service Terms:</p>
                <p className="mt-3">
                  <strong>DMR Media Specialists, LLC</strong><br />
                  100 W College Ave, Office No. 326<br />
                  Appleton, Wisconsin 54911<br />
                  <strong>Email:</strong>{' '}
                  <a href="mailto:team@dmrmedia.org" className="text-[var(--color-trust)] hover:underline">team@dmrmedia.org</a><br />
                  <strong>Phone:</strong> +1 920-249-5210
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
