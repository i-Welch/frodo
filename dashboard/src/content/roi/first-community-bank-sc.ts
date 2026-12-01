import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'first-community-bank-sc',
  name: 'First Community Bank',
  shortName: 'First Community',
  articleSlug: 'first-community-bank-sc-cre-merger-growth',
  articleTitle: 'First Community Bank SC: A $2.4B Bank, a Georgia Deal and a New CEO',
  fdicCert: 34047,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$2.36B (Q3 2026, post-Signature Bank of Georgia acquisition)' },
    { label: 'ROA', value: '1.25% (1H 2026, bank level)' },
    { label: 'NIM', value: '3.51% (Q2 2026, tax equivalent); nine consecutive quarters of expansion' },
    { label: 'Branch count', value: '23' },
  ],
  volumes: {
    mortgage: { count: 800, source: 'Estimated from full-year 2025 mortgage production volume of $202.7M (per Q4 2025 earnings release) divided by estimated average loan size of $250K. Residential 1-4 family book at 12/31/25 was $322M (FDIC call report).', estimated: true },
    commercial: { count: 1100, source: 'Q4 2025 and full-year 2025 earnings press release (PRNewswire, First Community Corporation, Feb 2026); FDIC call report financials API cert 34047', estimated: true },
    consumer: { count: 760, source: 'Q4 2025 and full-year 2025 earnings press release (PRNewswire, First Community Corporation, Feb 2026); FDIC call report financials API cert 34047', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 3000,
    source: "Lexington County alone has ~122K households growing at 1.3% annually (~1,586 new households/yr per Census QuickFacts and USAFacts). Columbia MSA (which includes Richland, Kershaw, Newberry counties) is adding ~4,650 households/yr. Bank's 23-office footprint spans SC Midlands, Upstate Piedmont, Aiken/Augusta, and now 4 Atlanta-area offices; ~3,000 represents a conservative share of household formation across that territory.",
  },
  intro: "First Community Bank's primary market is the Columbia, SC MSA (Lexington and Richland counties), one of South Carolina's fastest-growing metros driven by state government employment, University of South Carolina, Fort Jackson military installation, and a steady in-migration from higher-cost Northeast and Midwest metros. Lexington County is the growth engine: population of ~317K growing at 1.3% annually with above-average homeownership rates (77.4%) and median household income of $77,408. The January 2026 Signature Bank acquisition extended the footprint into the Atlanta-Sandy Springs-Roswell MSA, adding exposure to one of the Southeast's most dynamic commercial real estate and small business markets. The bank's borrower base skews toward owner-operated businesses, real estate investors, and upwardly mobile professionals relocating to the Midlands.",
  strategic: [
    {
      title: 'Merger Integration Creates a Verification Backlog Window',
      body: "First Community completed its acquisition of Signature Bank of Georgia in January 2026 and finished systems conversion in March 2026, meaning it is currently operating across two merged loan portfolios and staff cultures simultaneously. Post-merger periods are notoriously high-friction for loan operations teams: loan officers from the acquired institution use different checklists, borrower relationships require re-documentation, and pipeline management becomes unwieldy. RAVEN can serve as a neutral, standardized verification layer that works across both legacy systems and new workflows, reducing the manual document collection burden that spikes during integration. Deploying a unified verification platform now helps First Community normalize the borrower experience across all 23 offices before the merged institution's habits calcify.",
    },
    {
      title: "Columbia's In-Migration Boom Means Thin Borrower Files",
      body: "Lexington County adds roughly 1,500-1,600 new households per year, heavily driven by domestic in-migrants from other states -- people relocating for Fort Jackson, the University of South Carolina, or lower cost of living. These borrowers often have non-traditional income profiles: recent job changes, multi-state employment histories, self-employment transitions, or assets spread across institutions they left behind. Manual document collection for these borrowers is slow and error-prone, leading to longer cycle times and higher fall-through rates. RAVEN's bank-permission-based income, employment, and asset verification resolves these thin-file challenges in hours rather than days, directly supporting First Community's ability to close purchase mortgages in the competitive Midlands market where the bank competes against larger regional lenders with more automated pipelines.",
    },
    {
      title: 'CRE-Heavy Book Means Manual Spreading Is a Bottleneck',
      body: "With nonfarm nonresidential CRE at $906M out of a $1.59B total loan book (57% of loans, Q2 2026), First Community's commercial underwriting team handles a disproportionate volume of small-business financials, rent rolls, and entity documentation. The FDIC classifies the bank as a \"Commercial Lending Specialization\" institution, and the Q4 2025 earnings showed $202.6M in full-year commercial loan production. At an average deal size around $700K-$1M, that represents 200-300 new commercial credits per year each requiring income verification, business cash flow analysis, and borrower identity confirmation. RAVEN's commercial verification workflows -- pulling bank-permissioned business account data, payroll records, and tax transcripts -- can cut the document-chasing phase of commercial underwriting by several weeks per deal, compressing turn times and allowing the commercial team to handle post-acquisition volume growth without proportional headcount increases.",
    },
  ],
  sources: 'FDIC Institutions API (cert 34047), FDIC Financials API (cert 34047), First Community Corporation Q4 2025 earnings press release (PRNewswire), First Community Corporation 2025 10-K overview (StockTitan/SEC), PRNewswire Signature Bank of Georgia acquisition announcement (July 2025 and January 2026), Columbia Business Monthly acquisition coverage, firstcommunitybankers.com (formerly firstcommunitysc.com) website, reviewed October 2026; First Community Corporation Q2 2026 earnings and leadership transition release (July 22, 2026), Census QuickFacts Lexington County SC, USAFacts Lexington County population data, MacroTrends Columbia SC MSA population data, OriginationData.com HMDA search',
};

export default bank;
