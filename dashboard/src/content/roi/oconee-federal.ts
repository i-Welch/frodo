import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'oconee-federal',
  name: 'Oconee Federal Savings & Loan',
  shortName: 'Oconee Federal',
  articleSlug: 'oconee-federal-quiet-comeback',
  articleTitle: 'The Quiet Comeback at Oconee Federal',
  fdicCert: 30111,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '$668M (Q3 2026)' },
    { label: 'Branches', value: '9 across SC & GA' },
    { label: 'Loan book in 1-4 family residential', value: '81%' },
    { label: 'Mortgage run-rate (HMDA)', value: '~150/yr' },
  ],
  volumes: {
    mortgage: { count: 150, source: 'OCC CRA Performance Evaluation, post-rate-shock run-rate', estimated: false },
    commercial: { count: 10, source: 'FDIC call report loan mix', estimated: true },
    consumer: { count: 40, source: 'HELOC estimate from footprint', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 550,
    source: 'Oconee County population +1.44%/yr (~1,200 people), Census estimates',
  },
  intro:
    'A 102-year-old thrift with 81% of its loan book in residential mortgages is, structurally, a verification business. Every file Oconee Federal originates runs the same document chase: identity, income, employment, assets, property. This is what that chase costs today, and what a single verification link changes.',
  strategic: [
    {
      title: 'The mortgage book is the bank',
      body: 'With $397M of $488M in net loans in 1-4 family residential, verification speed is not a back-office detail. It is the production line. Every hour saved per file compounds across essentially the whole book.',
    },
    {
      title: 'Lake Keowee borrowers arrive with fintech expectations',
      body: 'South Carolina leads the nation in 65+ net migration, and relocating retirees closed their last mortgage with a digital-first lender. Matching that experience locally is how a deposit-dominant franchise keeps the loan too.',
    },
    {
      title: 'Margin recovery is finite; capacity is not',
      body: 'The NIM climb from 2.19% to 2.94% came from repricing, and that lever runs out as the back book catches up. The next leg of growth has to come from volume, which makes per-file capacity the binding constraint.',
    },
  ],
  sources:
    'FDIC BankFind (Cert #30111); OCC CRA Performance Evaluation (3/4/2024); HMDA Modified LAR via FFIEC; company quarterly releases; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
