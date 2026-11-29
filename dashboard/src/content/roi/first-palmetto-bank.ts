import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'first-palmetto-bank',
  name: 'First Palmetto Bank',
  shortName: 'First Palmetto',
  articleSlug: 'first-palmetto-bank-sc-performance-deep-dive',
  articleTitle: 'First Palmetto Bank: 120 Years Old, $1B in Assets, Zero Excuses',
  fdicCert: 28396,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '$1.10B (Q2 2026)' },
    { label: 'ROA', value: '1.36% (1H 2026); 1.07% (FY2025)' },
    { label: 'NIM', value: '3.59% (1H 2026)' },
    { label: 'Branch count', value: '22' },
  ],
  volumes: {
    mortgage: { count: 511, source: 'HMDA 2024 origination data via originationdata.com (LEI: 549300Z7EP1HO5CH1C36)', estimated: false },
    commercial: { count: 175, source: 'HMDA 2024 via originationdata.com; FDIC call report financials via api.fdic.gov (CERT 28396)', estimated: true },
    consumer: { count: 350, source: 'HMDA 2024 via originationdata.com; FDIC call report financials via api.fdic.gov (CERT 28396)', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1200,
    source: "Estimated from new household formation across First Palmetto's 12-county SC footprint. Horry County (Myrtle Beach) alone adds 6,000-7,000 households/year; First Palmetto holds roughly 3-5% market presence in key markets. Total addressable new households across all served counties estimated at 1,200 per year conservatively.",
  },
  intro: "First Palmetto serves a geographically diverse South Carolina footprint spanning the Midlands (Camden, Columbia, Lugoff, Lexington), Lowcountry (Mount Pleasant, Summerville), Pee Dee (Darlington, Manning, Bishopville), Grand Strand (Myrtle Beach, Little River, Surfside Beach, Loris), and Upstate (Greenville). The coastal Horry County markets are among the fastest-growing in the US, with the Myrtle Beach metro area ranking among the top three fastest-growing population centers nationally in 2024. Inland markets like Kershaw and Lee counties are slower-growing rural communities. Borrower base skews toward owner-occupied residential, small business, and agricultural in inland markets, with heavier purchase-mortgage and vacation-home activity on the coast.",
  strategic: [
    {
      title: '511 Mortgages a Year, Zero Digital Verification',
      body: "First Palmetto originated 511 residential mortgage loans in 2024, roughly 78% of which were purchase transactions in a market where buyers often face competing offers and tight closing timelines. Their mortgage workflow still routes borrowers through a phone or email intake to a Mortgage Banker, with no embedded application or automated verification link. Every one of those 511 files requires someone on staff to chase pay stubs, tax returns, bank statements, and employer confirmations manually. RAVEN's borrower-permissioned income, employment, and asset verification eliminates that manual document chase, compressing the verification window from days to minutes and letting First Palmetto's Mortgage Bankers focus on the relationship rather than the paperwork.",
    },
    {
      title: 'Coastal Growth Creates a Verification Volume Problem',
      body: "First Palmetto's four Grand Strand offices (Myrtle Beach, Surfside Beach, Little River, Loris) sit inside one of the fastest-growing metro areas in the country. Horry County added roughly 7,000 net new households in 2024 alone, and the area's median property value jumped 13% year-over-year. That growth translates directly into purchase mortgage demand: new residents need home loans, existing residents are pulling HELOCs on appreciated equity, and short-term rental investors are financing vacation properties. Scaling that volume with the same manual document-collection process that works for a slower rural market creates staffing pressure and turn-time risk. RAVEN lets First Palmetto absorb coastal volume growth without a proportional headcount increase in their loan operations team.",
    },
    {
      title: 'A Small Business Specialty Deserves a Faster File',
      body: "First Palmetto is explicitly recognized for having a higher-than-peer concentration of small business and commercial real estate loans on its balance sheet. Small business borrowers are notoriously hard to verify: income comes from K-1s, business bank statements, and Schedule C filings rather than W-2s, and employment verification is self-referential. Commercial loan officers spend disproportionate time assembling and validating financial documentation before they can credit-decistion a file. RAVEN's business owner verification layer, including bank-level asset verification and business income confirmation, accelerates commercial and SBA loan underwriting at a bank whose commercial pipeline is central to its competitive identity.",
    },
  ],
  sources: 'FDIC Institutions API (api.fdic.gov, CERT 28396), FDIC Financials API (api.fdic.gov, CERT 28396), HMDA 2024 via originationdata.com (LEI 549300Z7EP1HO5CH1C36), Visbanking call report summary (visbanking.com/call-report/first-palmetto-bank-reports-586072), firstpalmetto.com/mortgage, firstpalmetto.com/about, firstpalmetto.com/locations, worldpopulationreview.com Kershaw County, datausa.io Kershaw County SC, heremyrtlebeach.com Horry County growth, CLIMB Fund press release (climbfund.org)',
};

export default bank;
