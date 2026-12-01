import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'chesapeake-bank',
  name: 'Chesapeake Bank',
  shortName: 'Chesapeake',
  fdicCert: 6862,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$1.74B (Q3 2026)' },
    { label: 'Branches', value: '19, Northern Neck & Middle Peninsula, VA' },
    { label: 'ROA', value: '1.49%' },
    { label: 'Online lending channels', value: '1 of 5 (mortgage only)' },
  ],
  volumes: {
    mortgage: { count: 500, source: 'Estimated from the 19-branch Chesapeake Bay footprint', estimated: true },
    commercial: { count: 250, source: 'Estimated from FDIC call-report loan mix', estimated: true },
    consumer: { count: 150, source: 'Estimated; no dedicated auto loan product was found, and HELOC/personal are contact-only', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 600,
    source: 'Estimated from Census population trends in Virginia\'s Northern Neck and Middle Peninsula, a slower-growing, second-home-heavy market; not a bank-specific figure.',
  },
  intro:
    "Chesapeake Bank runs Chesapeake Payment Systems, a 30-year-old merchant-payments subsidiary that recently partnered with fintech Silverflow, real sophistication in financial infrastructure. That sophistication hasn't reached borrower-facing lending: only mortgage has a real online application. Personal loans and business lending are contact-only, no dedicated auto loan product was found on the site, and one of the bank's three checking products is branch-only while the other two open online.",
  strategic: [
    {
      title: 'A bank that already backs fintech partnerships understands this ROI case',
      body: "Chesapeake Payment Systems' Silverflow partnership shows this bank invests in modern financial infrastructure when the case is clear. Verification automation is the same logic, applied to the lending side of the house instead of the payments side.",
    },
    {
      title: 'Business lending routes through a generic form',
      body: "Business loan inquiries go to a Microsoft Forms link and a phone number, a plain front door for a bank that runs its own payments-processing subsidiary and clearly has the technical sophistication to do better.",
    },
    {
      title: 'The newest customers face the most friction',
      body: 'Two of three checking products (Essential and Prosper) open online through a Salesforce self-registration portal. The entry-level Pathway Checking product, the one a first-time or credit-building customer is most likely to choose, is branch-only.',
    },
  ],
  sources:
    'ches.bank (personal/lending/home-loans, personal/lending/personal-loans, business/business-lending/business-loans, personal/personal-checking pages, reviewed August 2026); chesbank2.mortgagewebcenter.com, chesapeakebank.my.site.com (application portal domains); FDIC BankFind cert #6862. Brand colors (#002D5B, #E16B43) pulled directly from live site CSS.',
};

export default bank;
