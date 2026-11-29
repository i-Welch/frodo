import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'bank-of-travelers-rest',
  name: 'Bank of Travelers Rest',
  shortName: 'Travelers Rest',
  articleSlug: 'bank-travelers-rest-greenville-growth-engine',
  articleTitle: "Bank of Travelers Rest: Greenville's $1.6B Growth Engine",
  fdicCert: 16389,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$1.60B' },
    { label: 'ROA', value: '1.60% (1H 2026, annualized)' },
    { label: 'NIM', value: '3.27% (1H 2026)' },
    { label: 'Branch count', value: '11' },
  ],
  volumes: {
    mortgage: { count: 170, source: 'HMDA 2025 (FFIEC data browser, LEI 2549000A72B92T5BS479): 170 conventional originations totaling $68.44M, avg $403K; 108 purchase ($53.3M) / 25 refi / 22 home improvement / 15 other. 2024 was also 170 ($59.09M).', estimated: false },
    commercial: { count: 75, source: 'FDIC call report Q2 2026: real estate loans incl. nonfarm CRE $422M, 1-4 family $264M, construction $82M, LNCI $73M (C&I), LNCON $40M (consumer). Commercial count: $73M C&I book at ~$1M avg loan = ~73 active credits, estimated 75 annual originations at ~100% turnover on shorter-term lines. Consumer: $40M book at $25K avg = ~1,600 outstanding, ~35% annual turnover = ~560 new originations/year.', estimated: true },
    consumer: { count: 560, source: 'FDIC call report Q2 2026: real estate loans incl. nonfarm CRE $422M, 1-4 family $264M, construction $82M, LNCI $73M (C&I), LNCON $40M (consumer). Commercial count: $73M C&I book at ~$1M avg loan = ~73 active credits, estimated 75 annual originations at ~100% turnover on shorter-term lines. Consumer: $40M book at $25K avg = ~1,600 outstanding, ~35% annual turnover = ~560 new originations/year.', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 460,
    source: 'Greenville County grew from 525,549 (Apr 2020 base) to 583,125 (Jul 2025, Census V2025), ~11,000 residents a year; divided by avg household size of 2.4 = ~4,570 net new households countywide. BTR operates 11 branches, all in Greenville County; estimated 8-10% addressable share of new household formation = ~370-460 new households/year entering BTR\'s market.',
  },
  intro: "Greenville County, SC is the most populous county in South Carolina (583,000+ residents in July 2025, per the Census Bureau) and one of the fastest-growing metros in the Southeast, up about 11% since 2020, driven heavily by domestic in-migration from other states. The Greenville-Anderson MSA is a manufacturing and technology hub attracting transplants from higher cost-of-living states. BTR's borrower base skews toward conventional purchase buyers (108 of 170 mortgage originations in 2025 were purchases, averaging about $494K). The bank's geographic concentration in Greenville County means it captures both the established community banking relationships of the Upstate and a growing wave of in-migrant borrowers unfamiliar with local institutions.",
  strategic: [
    {
      title: "Serving Greenville's In-Migration Wave Without a Digital Intake Problem",
      body: "Greenville County has added about 11,000 residents a year since 2020, many of them out-of-state transplants with pay stubs from employers in other states, gig income, or self-employment arrangements that don't fit neatly into manual document checklists. Bank of Travelers Rest's purchase mortgage volume (108 of 170 originations in 2025) puts it squarely in the path of this in-migration demand, but its mortgage intake runs through a third-party ICE portal on a separate domain, and its consumer loan form takes income as typed, with nothing verified at intake. RAVEN's real-time payroll, bank account, and employment verification closes this gap without requiring a new LOS, letting BTR process more purchase loans faster in a competitive market where home-buying timelines are compressing. For a bank whose primary growth lever is geography, frictionless onboarding of new-to-market borrowers is a meaningful competitive moat.",
    },
    {
      title: 'An All-Conventional Mortgage Book Needs Clean Files',
      body: "With a $264M 1-4 family mortgage book growing 12.7% a year, and zero FHA/VA/USDA volume across 340 originations in 2024 and 2025, Bank of Travelers Rest is underwriting conventional borrowers where the margin for error on income and asset documentation is thin. Every stale pay stub or mismatched bank statement that makes it into underwriting costs hours of loan officer time and risks fallout at the closing table. RAVEN's automated verification of income (payroll + bank data), assets (real-time account balances), and employment status replaces the manual chase for documents with a single borrower consent flow, reducing underwriting cycle time by days on a file that already takes weeks through the current mymortgage-online portal. For an 11-branch bank with limited back-office headcount, that time savings compounds across 170 mortgage files per year and hundreds of HELOC and consumer loan applications.",
    },
    {
      title: 'Community Bank Efficiency at 60% Leaves No Room for Manual Document Processing',
      body: "Bank of Travelers Rest runs a 59.0% efficiency ratio (1H 2026), barely changed from 61% at the end of 2024 even as its margin widened, on a $1.6B balance sheet where every basis point of cost matters. Manual document collection for mortgage and consumer loan files is a hidden labor tax: loan officers spend hours chasing applicants for bank statements, pay stubs, and employer contacts that could be verified in minutes through open banking APIs. RAVEN replaces that labor with automated verification reports that are faster, more accurate, and audit-ready, directly reducing the per-loan cost that flows into noninterest expense. As BTR continues growing its loan book (net loans up 5.0% and 1-4 family mortgages up 12.7% in the year to June 2026), keeping headcount flat while volume grows requires the kind of workflow automation that community banks have traditionally left to the largest players, and RAVEN is built specifically for institutions of this size.",
    },
  ],
  sources: 'FDIC API (api.fdic.gov/banks/institutions?filters=CERT:16389, api.fdic.gov/banks/financials?filters=CERT:16389), FFIEC HMDA data browser 2024 and 2025 (LEI 2549000A72B92T5BS479), FDIC locations (Simpsonville branch opened 2026-07-20), bankoftravelersrest.com (checked 2026-10-21), omnicommander.com press release (May 28 2025), census.gov QuickFacts Greenville County SC (V2025)',
};

export default bank;
