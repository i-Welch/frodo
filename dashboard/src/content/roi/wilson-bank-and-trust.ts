import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'wilson-bank-and-trust',
  name: 'Wilson Bank and Trust',
  shortName: 'Wilson Bank',
  fdicCert: 26962,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$6.12B (Q3 2026)' },
    { label: 'Branches', value: '32, greater Nashville exurban ring, TN' },
    { label: 'ROA', value: '1.52%' },
    { label: 'Online lending channels', value: '5 of 6, on 3 different vendor portals' },
  ],
  volumes: {
    mortgage: { count: 1400, source: 'Estimated from the 32-branch, nine-county footprint', estimated: true },
    commercial: { count: 600, source: 'Estimated from FDIC call-report loan mix', estimated: true },
    consumer: { count: 300, source: 'Estimated from the 32-branch footprint', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 3000,
    source: 'Estimated from Census population growth across Wilson, Rutherford, Sumner, and Williamson counties, TN, among the fastest-growing counties in the Nashville MSA; not a bank-specific figure.',
  },
  intro:
    'Wilson Bank and Trust grew from a single 1987 de novo charter into a $6B, 32-branch bank across the counties ringing Nashville, largely through acquiring smaller local banks. Mortgage, auto, personal loans, HELOC, and deposit account opening all have real online applications today, but they run on three separate vendor portals (MortgageWebCenter, LoanWebCenter, and a dedicated openaccounts subdomain). Business lending has no online application at all.',
  strategic: [
    {
      title: 'Fragmentation, not absence, is the gap here',
      body: "Unlike most banks in this series, Wilson Bank already offers real self-serve applications across nearly every consumer lending line. The problem is that a borrower bounces between three different vendor portals, on three different domains, depending on which product they want. RAVEN's value here is consolidation into one verified flow, not adding capability that doesn't exist.",
    },
    {
      title: 'Business lending is the one channel with no digital path',
      body: 'Every other consumer lending line has an apply button. Business and commercial loans route only to a branch relationship manager. For a bank that grew by acquiring local community banks with strong commercial relationships, digitizing verification for that line is the one piece still missing.',
    },
    {
      title: 'A bank built by acquisition inherited a bank built by acquisition\'s verification habits',
      body: 'Each acquired community bank (DeKalb Community Bank, Community Bank of Smith County, among others) likely brought its own document-collection habits before consolidating onto the current three-portal setup. One standardized borrower session replaces that patchwork for good, across all 32 branches.',
    },
  ],
  sources:
    'wilsonbank.com (loans/home-loans, loans/vehicle, loans/personal, loans/home-equity-line-of-credit, loans/business-loans pages, reviewed August 2026); centralized-wilsonbanktn.mortgagewebcenter.com, wilsonbank.loanwebcenter.com, openaccounts.wilsonbank.com (application portal domains); treasury.jackhenry.com/wilsonbank (Treasury Management, indicating a Jack Henry relationship); FDIC BankFind cert #26962.',
};

export default bank;
