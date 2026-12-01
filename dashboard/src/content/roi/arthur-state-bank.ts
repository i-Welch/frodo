import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'arthur-state-bank',
  name: 'Arthur State Bank',
  shortName: 'Arthur State',
  articleSlug: 'arthur-state-bank-upstate-bet',
  articleTitle: 'The Bank That Depression Built',
  fdicCert: 15085,
  auditDate: 'May 2026',
  stats: [
    { label: 'Total assets', value: '$814M' },
    { label: 'Branches', value: '18 across SC' },
    { label: 'ROA', value: '1.17%' },
    { label: '2024 HMDA originations', value: '208' },
  ],
  volumes: {
    mortgage: { count: 208, source: '2024 HMDA Modified LAR', estimated: false },
    commercial: { count: 150, source: 'FDIC call report loan mix, 5 assessment areas', estimated: true },
    consumer: { count: 100, source: 'Estimated from 18-branch footprint', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1500,
    source: 'Upstate SC in-migration across 5 assessment areas, Census county estimates',
  },
  intro:
    'Eighteen branches across five CRA assessment areas means five loan-officer pools, each verifying borrowers with whatever workflow accumulated locally. One verification stack changes the math on every file, in every market, at once.',
  strategic: [
    {
      title: 'Five assessment areas, one audit trail',
      body: 'Each branch today verifies with its own accumulated workflow. A single 5-minute borrower flow with an examiner-ready audit trail simplifies the next CRA exam across all five assessment areas at once.',
    },
    {
      title: 'Mortgage is half the loan book',
      body: 'With ~50% of the portfolio in 1-4 family residential and 208 conventional originations in 2024, mortgage is the engine, and it is the product fintechs have automated most aggressively.',
    },
    {
      title: 'ROA protected by capacity, not headcount',
      body: 'A 1.17% ROA, top half of SC community banks, does not survive adding underwriting headcount to chase growth. Recovered verification labor is origination capacity that does not show up on the expense line.',
    },
  ],
  sources:
    'FDIC BankFind (Cert #15085); Arthur State Bank CRA Public File (rev. March 2024); 2024 HMDA Modified LAR via FFIEC; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
