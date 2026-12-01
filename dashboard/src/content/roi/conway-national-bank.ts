import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'conway-national-bank',
  name: 'The Conway National Bank',
  shortName: 'Conway National',
  articleSlug: 'conway-national-bank-grand-strand-dominance',
  articleTitle: "Conway National Bank's Quiet Dominance on the Grand Strand",
  fdicCert: 2102,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$2.00B' },
    { label: 'ROA', value: '1.23% (FY2025); 1.42% annualized (1H 2026)' },
    { label: 'NIM', value: '3.31% (1H 2026)' },
    { label: 'Branch count', value: '16 offices (FDIC)' },
  ],
  volumes: {
    mortgage: { count: 329, source: 'HMDA 2025 originations (FFIEC data browser, LEI 2549008EFPQHWHJ5MO60): 329 total, $82.1M. Breakdown: 161 purchase, 131 refi, 29 home improvement, 8 other. All conventional. 2024: 309, $77.5M.', estimated: false },
    commercial: { count: 195, source: 'HMDA 2025 (FFIEC): $82.1M mortgage origination volume. FDIC call report Q2 2026: 1-4 family book $259.0M, C&I $96.7M, consumer $58.6M, nonfarm CRE $296.3M, construction $125.1M.', estimated: true },
    consumer: { count: 2372, source: 'HMDA 2025 (FFIEC): $82.1M mortgage origination volume. FDIC call report Q2 2026: 1-4 family book $259.0M, C&I $96.7M, consumer $58.6M, nonfarm CRE $296.3M, construction $125.1M.', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1100,
    source: 'Horry County: 7,331 residential building permits issued in 2024 (Census/FRED BPPRIV045051). CNB holds 12.41% of Horry County deposits (FDIC Summary of Deposits, June 2026; #1 every year 2021-2026). Applying ~12.5% share to 7,331 permits yields ~916 net-new owner-occupied households in footprint. Adding the Georgetown County footprint (27 HMDA originations there in 2025, 41 in 2024) adds approximately 150-200 more. Total estimated ~1,100 new households per year in CNB\'s primary service area.',
  },
  intro: "CNB's primary market is Horry County, anchored by Myrtle Beach and Conway, which grew 17.8% from 2020 to 2024 (413,391 residents, Census Bureau) and issued permits for 7,331 new housing units in 2024 alone. In-migration is driven by retirees, remote workers, and families seeking coastal affordability. The Georgetown County footprint adds the Waccamaw Neck corridor (Pawleys Island, Murrells Inlet) - an affluent second-home and retirement market. The borrower base is all conventional, with purchase loans the largest share (161 of 329 HMDA originations in 2025) and meaningful refi and home-improvement volume from existing residents and retirees.",
  strategic: [
    {
      title: 'The In-Migration Borrower Problem: Verifying People Who Just Arrived',
      body: "Horry County issued permits for more than 7,300 new housing units in 2024, and much of the demand comes from buyers moving in from other states. These in-migrants often have complex income profiles: recent job changes, remote-work arrangements, multi-state pay stubs, or newly retired status with investment income replacing W-2 wages. Manual document collection for these borrowers is slow and error-prone, and branch-centric processes that work fine for long-tenured local residents create friction for buyers who may never set foot in a Conway branch. RAVEN's automated income, employment, and asset verification resolves the file within hours regardless of where the borrower is calling from, giving CNB a competitive edge in the market it dominates.",
    },
    {
      title: 'Efficiency Ratio Discipline Meets Loan Volume Growth',
      body: 'CNB runs one of the most efficient community banks in South Carolina, with a 47.9% efficiency ratio in 1H 2026 (57.0% in 2024) - a metric that requires relentless cost discipline as the loan book grows. The bank originated 329 mortgages in 2025 and holds an $856M net loan portfolio against only 16 offices and a lean noninterest expense base of $34.5M (FY2025). Scaling further without proportionally adding underwriting staff is the central operational challenge. RAVEN replaces the hours a loan processor spends chasing pay stubs, bank statements, and employer phone verifications with a single API-triggered workflow, compressing per-loan labor cost precisely where the efficiency-ratio math is most sensitive.',
    },
    {
      title: 'Winning the Waccamaw Neck: Digital Reach Into an Affluent Second-Home Market',
      body: "CNB's Georgetown County footprint covers Pawleys Island, Murrells Inlet, and the Waccamaw Neck corridor - a high-income coastal strip where the typical buyer may be a second-home purchaser or retiree from another state with complex asset structures (brokerage accounts, trust income, rental property cash flow). These borrowers expect the closing speed they associate with larger digital lenders, not a week of back-and-forth document requests. CNB made 27 HMDA originations in Georgetown County in 2025 at an average loan size of about $599K (41 at $352K in 2024), nearly three times its Horry County average, suggesting significant upside if turnaround times improve. RAVEN's asset and identity verification layers make it possible for CNB to compete for this higher-balance segment without adding specialized staff.",
    },
  ],
  sources: 'FDIC API (institutions, financials and locations, CERT:2102; Summary of Deposits, Horry County 2021-2026), FFIEC HMDA data browser 2024 and 2025 (LEI 2549008EFPQHWHJ5MO60), conwaynationalbank.com (re-checked 2026-10-21), Census QuickFacts Horry County SC (V2024), FRED BPPRIV045051 (Horry County building permits), SEC EDGAR CNB Corp. filings',
};

export default bank;
