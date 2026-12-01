import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'countybank',
  name: 'Countybank',
  shortName: 'Countybank',
  articleSlug: 'countybank-greenwood-sc-sba-deep-dive',
  articleTitle: 'Countybank Is From Greenwood. Its Mortgage Business Lives in Greenville',
  fdicCert: 9155,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$733M (Q2 2026)' },
    { label: 'ROA', value: '1.45% (1H 2026); 1.22% (FY2025)' },
    { label: 'NIM', value: '3.85% (1H 2026)' },
    { label: 'Branch count', value: '13' },
  ],
  volumes: {
    mortgage: { count: 642, source: 'HMDA 2025 (LEI 549300III1DMY3SLAW56): 642 originated loans ($215.9M), including 489 purchase loans ($166.4M); 537 conventional, 73 FHA, 26 VA, 6 USDA. Greenville County 196, Greenwood County 74, Anderson County 53.', estimated: false },
    commercial: { count: 366, source: 'FDIC Call Report via api.fdic.gov CERT 9155, Q2 2026 and FY2025 financials', estimated: true },
    consumer: { count: 444, source: 'FDIC Call Report via api.fdic.gov CERT 9155, Q2 2026 and FY2025 financials', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1300,
    source: 'Greenwood County adds ~200 net new households/year (491 domestic in-migrants, avg 2.5 persons/household). Anderson County (230K pop, ~90K households, 1-1.5% growth) adds ~900-1,350/year. Laurens County adds ~200-300/year. Countybank has branches across all three counties plus Greenville and Greer markets. Combined primary-market estimate: ~1,300 new households/year. Source: Census QuickFacts, southcarolina-demographics.com, datausa.io.',
  },
  intro: 'Operates primarily in Upstate South Carolina across Greenwood, Anderson, Laurens, and Greenville counties. The Greenville-Spartanburg-Anderson MSA is one of the fastest-growing manufacturing and industrial corridors in the Southeast, anchored by BMW, Michelin, and a dense tier-1 auto supplier base. This drives steady commercial loan demand from owner-operated businesses and in-migration of manufacturing workers, supporting a durable mortgage pipeline. Greenwood itself is a smaller anchor city (~70K county population) with a growing Hispanic workforce. Anderson and Laurens counties are absorbing the overflow growth from the Greenville MSA, with housing permits and population rising 1-1.5% annually.',
  strategic: [
    {
      title: 'SBA Powerhouse Running Manual Verification',
      body: "Countybank was the top SC-based SBA 7(a) lender by volume in 2021 and 2022, surpassing $100M in SBA closings. SBA loan files are among the most document-intensive in community banking, requiring business tax returns, personal financial statements, bank statements, and third-party verifications that lenders typically chase manually. RAVEN's income, asset, and identity verification modules can pull verified data directly from IRS, payroll processors, and financial institutions, cutting the document collection cycle from weeks to hours. For a bank competing on SBA volume against larger regional banks with dedicated processing centers, faster file completion is a direct revenue and capacity advantage.",
    },
    {
      title: 'Mortgage Department Growth Is Outpacing Its Manual Process',
      body: "Countybank Mortgage has closed over 15,000 transactions and $3B in cumulative volume, with 2021 alone hitting $525M. That production came in a rate environment where purchase and refi demand were both surging, and the team clearly has the origination muscle to move loans at scale. What the bank's public digital footprint shows is a loan process that still routes applicants through loan officers and paper-based doc collection, with no borrower portal or verification API visible on the site. As purchase volume normalizes and each basis point of pull-through matters, automating income, employment, and asset verification through RAVEN removes one of the biggest cycle-time drags in the file and frees loan officers to work more deals rather than chase documents.",
    },
    {
      title: 'New-Resident Borrowers Across the Upstate SC Growth Corridor',
      body: "The Greenville-Anderson-Greenwood corridor is absorbing significant in-migration from the Northeast and Midwest, driven by BMW, Michelin, and a growing manufacturing base. These new residents arrive without existing banking relationships or local pay stubs, making traditional manual verification especially friction-heavy. Countybank's branch expansion into Greer and Simpsonville puts it directly in the path of these new-to-market borrowers, but converting them into closed loans quickly requires digital-first verification that can handle non-local employers, recent job starts, and out-of-state asset accounts. RAVEN's payroll and asset connectivity verifies these borrowers in minutes rather than days, letting Countybank win loans that would otherwise drift to national lenders with faster digital pipelines.",
    },
  ],
  sources: 'FDIC API api.fdic.gov CERT 9155, ecountybank.com, indexjournal.com Countybank $3B milestone, ffiec.cfpb.gov LEI 7DMUJTL9FFTVIAG9H788, datausa.io Greenwood County SC, southcarolina-demographics.com, ecountybank.com/about-us/news-events.html, ecountybank.com/personal/personal-services/digital-banking.html, ecountybank.isolvedhire.com',
};

export default bank;
