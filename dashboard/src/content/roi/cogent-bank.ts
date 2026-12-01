import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'cogent-bank',
  name: 'Cogent Bank',
  shortName: 'Cogent',
  fdicCert: 34908,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$2.45B' },
    { label: 'Branches', value: '10, Central & South Florida' },
    { label: 'ROE', value: '23.04%' },
    { label: 'Online lending channels', value: '0 of 5' },
  ],
  volumes: {
    mortgage: { count: 150, source: 'Estimated; Cogent is not primarily a retail mortgage lender', estimated: true },
    commercial: { count: 500, source: 'Estimated, weighted toward the Specialty Lending Group\'s deal flow', estimated: true },
    consumer: { count: 100, source: 'Estimated from the 10-branch Central/South Florida footprint', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1000,
    source: 'Estimated from Central Florida population growth trends; Cogent\'s footprint and business mix are commercial-lending-weighted, so this is a smaller retail-intake estimate than a comparably-sized retail bank.',
  },
  intro:
    "Cogent Bank runs a Specialty Lending Group that doubled loan commitments from $100M to $200M in a single year and holds SBA Preferred Lender status across three federal programs. None of it has an online application. Mortgage, specialty lending, SBA, personal, and business lending all end at a phone call or a named specialist's contact info, and the site's 'open an account' form is a scheduling request, not a self-serve application.",
  strategic: [
    {
      title: 'A fast-growing specialty lender with no fast digital front door',
      body: "The Specialty Lending Group's growth (asset-based lending, lender finance, recurring-revenue lending) depends on speed to compete for $1M-$15M deals. Every one of those deals starts with a phone call today. Automated identity, income, and asset verification lets underwriters spend their time on the specialty-credit analysis that actually differentiates the deal, instead of the document chase before it.",
    },
    {
      title: 'SBA Preferred Lender status rewards the lender who closes fastest',
      body: 'SBA brokers route deals to whichever Preferred Lender can close quickest. Cogent\'s SBA page lists four named specialists and a phone number; there is no application to start a file before that first call happens.',
    },
    {
      title: 'The account-opening form isn\'t actually an application',
      body: 'Cogent\'s "Open a New Personal Account" page collects contact info and an appointment preference, then promises a callback within one business day. There is no identity verification or funding step online, for either personal or business accounts.',
    },
  ],
  sources:
    'cogentbank.com (personal/, business/, sba-lending/, open-a-new-personal-account/ pages, reviewed August 2026); FDIC BankFind cert #34908. Digital banking login vendor observed at a white-label "Flex" domain; not positively identified as a named core provider.',
};

export default bank;
