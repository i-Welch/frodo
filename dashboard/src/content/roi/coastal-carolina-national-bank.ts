import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'coastal-carolina-national-bank',
  name: 'Coastal Carolina National Bank',
  shortName: 'CCNB',
  articleSlug: 'ccnb-myrtle-beach-merger-growth-2026',
  articleTitle: "CCNB's $2.3B Merger Bet on SC's Fastest-Growing Coast",
  fdicCert: 58864,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$1.36B (Q3 2026); ~$2.3B combined with Beacon' },
    { label: 'ROA', value: '1.05% (1H 2026)' },
    { label: 'NIM', value: '3.60% (1H 2026)' },
    { label: 'Branch count', value: '16 after the Oct 2026 Beacon merger' },
  ],
  volumes: {
    mortgage: { count: 324, source: 'HMDA 2024 originations via originationdata.com (FFIEC LEI 54930004SDYVHYN4M716): 324 conventional originations, 292 home purchase + 17 cash-out refi + 14 rate/term refi + 1 home improvement', estimated: false },
    commercial: { count: 120, source: 'HMDA 2024 FFIEC data via originationdata.com: $110.9M total 2024 mortgage origination volume, avg loan $342K', estimated: true },
    consumer: { count: 490, source: 'HMDA 2024 FFIEC data via originationdata.com: $110.9M total 2024 mortgage origination volume, avg loan $342K', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 7100,
    source: 'Horry County 2024 population 413,391 (Census QuickFacts); 3.8% annual growth rate (34th nationally per Census 2024 estimates) = ~15,700 new residents/year; at 2.2 persons per household = ~7,100 net new households/year in CCNB\'s primary market',
  },
  intro: "CCNB operates in the Myrtle Beach-Conway-North Myrtle Beach MSA, the third fastest-growing metro in the US in 2024 at 3.8% annual growth. Horry County ranked 10th nationally for domestic in-migration (July 2022-2023). The borrower base skews toward higher-income retirees and remote workers relocating from the Northeast and Midwest: HMDA 2024 data shows the most common income band for CCNB borrowers was $250K+, with $150K-250K second. Average mortgage loan size was $342K, consistent with move-up and retirement-community buyers rather than first-time buyers. The bank has expanded inland into Columbia, Aiken, Greenville, and Spartanburg, diversifying beyond the coastal resort market into SC's population-growth corridors.",
  strategic: [
    {
      title: 'A Merger-Window Opportunity: Standardize Verification Before the Systems Conversion',
      body: "CCNB and Beacon Holding are scheduled to complete a systems conversion to a unified platform in early 2027. Any bank navigating a merger of equals faces a brief, high-stakes window to rationalize overlapping workflows before they get baked into the new stack. RAVEN can serve as the borrower verification layer that works independently of the core system, meaning it can be deployed on both legacy environments today and carried forward cleanly into the combined entity. Bringing RAVEN in now gives Gina Coltrane's team a consistent income, employment, and asset verification process that does not need to be re-implemented post-conversion. Banks that standardize verification before a core migration save significant re-training and re-integration cost on the back end.",
    },
    {
      title: "Serving the New-Resident Borrower: Speed Is the Competitive Moat in a 3.8%-Growth Market",
      body: "Horry County is adding roughly 7,000 net new households per year, making it one of the fastest household-formation markets in the country. Many of those buyers are relocating from out of state, which creates a specific verification friction: their income documentation may involve W-2s from a prior-state employer, self-employment income from a remote business, or retirement distributions that require more touchpoints to verify than a straightforward W-2 wage earner. CCNB's HMDA data shows its borrower base concentrates at $150K-250K+ income, exactly the profile where income sources are more complex and manual review is slower. RAVEN's automated income and employment verification removes the back-and-forth that kills purchase contracts in a competitive coastal market where buyers are choosing among multiple lenders. A faster clear-to-close is a durable competitive advantage when a bank is competing for 7,000 new households every year.",
    },
    {
      title: 'Portfolio Lending Needs Faster Underwriting: The "We Can Do That" Brand Promise Requires Operational Follow-Through',
      body: "CCNB has built its mortgage brand around flexible, custom solutions marketed under the \"We Can Do That\" tagline: condotel loans, bridge loans, lot loans, and portfolio ARM structures that larger banks will not touch. Non-standard loan types inherently involve more complex borrower profiles, because the borrower who needs a condotel loan or a construction-perm in a coastal market often has self-employment income, rental income streams, or asset-heavy rather than income-heavy financial profiles. Verifying those files manually is time-consuming and error-prone, and delays erode the goodwill that a flexibility-first brand is built on. RAVEN's asset and income verification automates exactly the document collection that makes non-QM and portfolio files expensive to process, letting loan officers spend their time on structuring rather than chasing pay stubs. For a bank that has differentiated itself on saying yes to harder deals, the operational bottleneck is the verification step, not the credit judgment.",
    },
  ],
  sources: 'FDIC BankFind API (CERT 58864), originationdata.com HMDA 2024 (LEI 54930004SDYVHYN4M716), myccnb.com, stocktitan.net CCNB 2024 and 2025 earnings releases, accessnewswire.com CCNB-Beacon merger announcement, citybiz.co merger details, charlestonbusinessmagazine.com merger announcement, Census Bureau QuickFacts Horry County SC 2024, SC DEW 2024 population estimates, WBTW/wpde.com Horry County migration data, macrotrends.net Myrtle Beach metro population',
};

export default bank;
