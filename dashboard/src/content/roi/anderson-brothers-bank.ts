import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'anderson-brothers-bank',
  name: 'Anderson Brothers Bank',
  shortName: 'Anderson Brothers',
  articleSlug: 'anderson-brothers-bank-myrtle-beach-bet',
  articleTitle: 'The Myrtle Beach Bet',
  fdicCert: 9923,
  auditDate: 'May 2026',
  stats: [
    { label: 'Total assets', value: '$2.28B (Q1 2026)' },
    { label: 'ROA', value: '1.38% (FY2025); 1.48% annualized Q1 2026' },
    { label: 'Branches', value: '25+ across coastal SC' },
    { label: 'Mortgage originations', value: '~250/yr' },
  ],
  volumes: {
    mortgage: { count: 250, source: 'HMDA / CRA Performance Evaluation (10/2024)', estimated: false },
    commercial: { count: 300, source: 'FDIC call report loan mix', estimated: true },
    consumer: { count: 350, source: 'High-volume personal loan channel, estimated', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 4000,
    source: 'Horry County among fastest-growing US metros (~3%/yr on ~390K), Census estimates',
  },
  intro:
    'Anderson Brothers runs one of the highest-velocity lending operations among SC community banks: a 1.38% ROA in 2025, a 25-branch coastal footprint, and a consumer loan channel that processes serious volume. Velocity is exactly where per-file verification time compounds fastest.',
  strategic: [
    {
      title: 'Volume is the multiplier',
      body: 'At roughly 900 verifications a year across mortgage, commercial, and a high-volume consumer channel, even the conservative scenario recovers thousands of staff hours annually.',
    },
    {
      title: 'The Grand Strand grows faster than headcount can',
      body: 'Horry County is one of the fastest-growing metros in the country. Growth at that pace either gets funded with new hires or with recovered capacity per file.',
    },
    {
      title: 'A 17.7% ROE has the most to protect',
      body: 'Best-in-class returns make expense discipline the whole game. Verification automation is one of the few levers that adds capacity while holding the efficiency ratio flat.',
    },
  ],
  sources:
    'FDIC BankFind (Cert #9923); Anderson Brothers Bank Q3 2024 call report; FDIC CRA Performance Evaluation (10/1/2024); MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
