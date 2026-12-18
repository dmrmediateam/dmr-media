/**
 * Copy for the /mls-integrations hub. Shared by the server page (metadata, FAQ schema) and the client content.
 *
 * Scope: this page is about WHICH MLSs we support and how the MLS connection works. The IDX website
 * service itself (what the site includes, examples, pricing, "what is an IDX website") belongs to
 * /services/agent-websites. Keep those topics and the "IDX website(s) for realtors" keywords off this
 * page so the two do not compete in search; link to the service page instead.
 */

export const HUB_PATH = '/mls-integrations'
export const SERVICE_PATH = '/services/agent-websites'
export const HUB_CTA = 'Get my IDX website'

/** Date the IDX Broker coverage list in data/idxBrokerMls.ts was pulled. Update it when the list is regenerated. */
export const COVERAGE_PULLED = 'October 6, 2026'

export const HUB_META = {
  title: 'MLS Integrations: Every MLS We Support | DMR Media',
  description:
    'The MLSs DMR Media connects through IDX Broker, listed by state. Search for your MLS and see how feed approval and broker sign-off work.',
} as const

export const HUB_STEPS = [
  {
    title: 'Confirm your MLS',
    body: 'We check your MLS against the list and confirm your membership. If you belong to more than one, we note each feed.',
  },
  {
    title: 'Broker sign-off',
    body: 'Most MLSs issue feeds through the broker of record, so your managing broker signs the IDX agreement. We prepare the paperwork.',
  },
  {
    title: 'Feed approval',
    body: 'We request your feed through IDX Broker. Your MLS sets the timeline, often a few business days to a couple of weeks.',
  },
  {
    title: 'Display rules and launch',
    body: 'Disclaimers, broker attribution, and logo placement are set to your MLS rules before the listings go live.',
  },
] as const

export function hubFaqs(mlsCount: number, stateCount: number) {
  return [
    {
      question: 'Which MLSs do you support?',
      answer: `We connect listings through IDX Broker. Its public coverage list had ${mlsCount} MLSs across ${stateCount} states and Washington DC when we pulled it on ${COVERAGE_PULLED}. Search the list on this page for yours.`,
    },
    {
      question: 'What if my MLS is not on the list?',
      answer:
        'Tell us which MLS you belong to. MLSs rebrand and merge, so yours may be listed under a newer name, and IDX Broker adds coverage over time. We will check it with IDX Broker and tell you what we find.',
    },
    {
      question: 'Do I need broker approval to connect my MLS?',
      answer:
        'Usually, yes. Most MLSs issue IDX feeds through the broker of record, so your managing broker signs the IDX agreement. We prepare the paperwork and handle the request with IDX Broker.',
    },
    {
      question: 'How long does MLS feed approval take?',
      answer:
        'Your MLS sets the timeline, often a few business days to a couple of weeks after your broker signs.',
    },
    {
      question: 'What if I belong to more than one MLS?',
      answer:
        'IDX Broker can combine feeds from more than one MLS on a single site, so buyers search every listing you are allowed to show in one place.',
    },
    {
      question: 'Does my MLS charge for an IDX feed?',
      answer:
        'Some do. IDX and MLS feeds carry their own licenses and fees, set by the MLS and by IDX Broker. We confirm them for your MLS before you start.',
    },
  ]
}
