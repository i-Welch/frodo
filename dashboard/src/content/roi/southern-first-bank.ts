import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'southern-first-bank',
  name: 'Southern First Bank',
  shortName: 'Southern First',
  articleSlug: 'southern-first-bank-upstate-sc-bet',
  articleTitle: 'The Upstate SC Bet',
  fdicCert: 35295,
  auditDate: 'May 2026',
  stats: [
    { label: 'Total assets', value: '$4.88B (Q3 2026)' },
    { label: 'Total loans', value: '$3.9B' },
    { label: '2024 HMDA originations', value: '1,119' },
    { label: 'Branches', value: '12 across SC, NC, GA' },
  ],
  volumes: {
    mortgage: { count: 1119, source: '2024 HMDA data', estimated: false },
    commercial: { count: 350, source: 'FDIC call report: 45.7% CRE, 10% C&I', estimated: true },
    consumer: { count: 150, source: 'HELOC / consumer estimate', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 5000,
    source: 'Greenville, Columbia, Charleston, and Triangle-adjacent metro in-migration, Census estimates (conservative footprint slice)',
  },
  intro:
    'Southern First originates more than 1,100 mortgages a year on top of a deep CRE and C&I book, with a growth plan that just expanded into Cary, NC. At this volume, verification is a capacity question: the labor in the expected scenario is roughly 3.5 full-time employees, recovered without hiring.',
  strategic: [
    {
      title: 'Growth capacity without the hires',
      body: 'Q1 2026 net income grew 88% YoY behind an expansion plan funded by a $65M equity raise. The verification layer decides whether closings keep pace with the growth plan, and the expected scenario equals about 3.5 FTEs of capacity.',
    },
    {
      title: 'Commercial verification is the slow lane',
      body: 'With 45.7% CRE and 10% C&I exposure, files carry beneficial ownership, guarantor identity, and business financials, the slowest verification work in the bank and the highest hours-per-file category in this model.',
    },
    {
      title: 'Compliance posture that scales',
      body: 'KYC, OFAC/PEP, and fraud screening on every file with a timestamped audit trail is examiner-visible risk reduction that grows with the bank rather than with the compliance headcount.',
    },
  ],
  sources:
    'FDIC call reports (12/31/2025); 2024 HMDA data; Southern First Bancshares 10-K (FY2025) and Q1 2026 earnings release; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
