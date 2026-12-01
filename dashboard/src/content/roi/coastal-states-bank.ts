import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'coastal-states-bank',
  name: 'Coastal States Bank',
  shortName: 'Coastal States',
  articleSlug: 'coastal-states-bank-boat-bank',
  articleTitle: 'The Boat Bank of Beaufort County',
  fdicCert: 57756,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '$2.42B (Q3 2026)' },
    { label: 'Beaufort County deposit share', value: '#1 (17.9%)' },
    { label: 'Loan book in marine vessels', value: '18.9%' },
    { label: '2024 HMDA originations', value: '42' },
  ],
  volumes: {
    mortgage: { count: 42, source: '2024 HMDA data (CFPB browser, LEI 549300EPUJMYHHCZPS30)', estimated: false },
    commercial: { count: 400, source: 'CRE/C&I/SBA/senior housing mix from call report, estimated', estimated: true },
    consumer: { count: 500, source: 'Marine lending channel (~19% of loans), estimated', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 2500,
    source: 'Beaufort County in-migration plus Jasper County (fastest-growing US county, 2025), Census estimates',
  },
  intro:
    'Coastal States runs two businesses: the #1 deposit franchise in Beaufort County, and a national specialty lender in marine, senior housing, and SBA. The specialty side lives on verification: vessel ownership, business financials, guarantor identity. The local side sits in one of the fastest-growing retiree markets in America. Both sides have a verification number attached.',
  strategic: [
    {
      title: 'Specialty files are the slowest files',
      body: 'Marine, senior housing, and SBA lending carry the heaviest verification loads in banking: collateral ownership, business financials, beneficial ownership, guarantors. These are the highest hours-per-file categories in this model.',
    },
    {
      title: 'The migration wave is unbanked on arrival',
      body: 'Roughly 2,500 households move into the Beaufort-Jasper footprint each year, and about 30% of movers pick a new bank. With 42 HMDA originations in 2024, nearly all of that lending relationship flow currently lands elsewhere.',
    },
    {
      title: 'Growth mode raises the cost of slow',
      body: 'A new Charleston team, a fresh NYSE listing, and an efficiency ratio eight points off its best mean every recovered verification hour lands directly on the metric public investors watch.',
    },
  ],
  sources:
    'FDIC BankFind and call reports (Cert #57756); FDIC Summary of Deposits (June 2025); CoastalSouth Bancshares Q1 2026 earnings release and SEC filings; 2024 HMDA data via CFPB; Zillow; Census county estimates; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
