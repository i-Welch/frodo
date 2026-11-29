import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'first-capital-bank-charleston',
  name: 'First Capital Bank',
  shortName: 'First Capital',
  articleSlug: 'first-capital-bank-charleston-growth-digital-gap',
  articleTitle: 'First Capital Bank Hit $1B. Can It Keep Growing Without Going Digital?',
  fdicCert: 34966,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$1.32B' },
    { label: 'ROA', value: '1.14%' },
    { label: 'NIM', value: '3.47%' },
    { label: 'Branch count', value: '4' },
  ],
  volumes: {
    mortgage: { count: 370, source: 'Estimated from the one-to-four family residential book ($460.8M, Q2 2026) plus construction loans ($95.4M); assumed ~$300K average loan size and ~5-year portfolio duration implies roughly 370 originations per year. HMDA disclosure report exists at FFIEC (LEI 7DMUJTL9FFTVIAG9H788) but data tables require JS rendering not accessible via API.', estimated: true },
    commercial: { count: 729, source: 'FDIC Call Report via api.fdic.gov (CERT 34966), Q1 2026 (REPDTE 2026-03-31). Loan category detail fields: LNRENRES, LNRERES, LNRECONS, LNREMULT, LNCI, LNCON.', estimated: true },
    consumer: { count: 220, source: 'FDIC Call Report via api.fdic.gov (CERT 34966), Q1 2026 (REPDTE 2026-03-31). Loan category detail fields: LNRENRES, LNRERES, LNRECONS, LNREMULT, LNCI, LNCON.', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 7000,
    source: 'Charleston MSA (Berkeley, Charleston, Dorchester counties) added 70,000+ residents 2020-2024, averaging ~17,500/year. At 2.5 persons per household, approximately 7,000 new households per year across the tri-county market. Source: Charleston Regional Development Alliance / SC DEW 2024 population estimates.',
  },
  intro: "First Capital Bank operates three branches in the Charleston-North Charleston MSA (plus one in Pinehurst, NC), one of the fastest-growing metros in the Southeast. The tri-county area (Charleston, Berkeley, Dorchester) has grown nearly 9% since 2020, adding 70,000+ residents and is projected to reach 1 million residents by 2032. Berkeley County grew 3.2% in 2024 alone, ranking 61st nationally. The borrower base skews toward new-resident homebuyers, military-affiliated households (Joint Base Charleston), and a growing professional class attracted by tech and aerospace employers. The bank's loan book is dominated by one-to-four family residential ($461M) and nonfarm commercial real estate ($356M) at Q2 2026, reflecting Charleston's robust construction and real estate activity.",
  strategic: [
    {
      title: 'No Online Application Means Every Mortgage Starts with a Phone Call',
      body: "First Capital Bank has no online loan application on its public website. Every mortgage, HELOC, and commercial loan inquiry routes through an email address or a phone number, meaning the first verification touchpoint is a manual conversation with a loan officer. In a market where Charleston is adding roughly 17,500 new residents a year, many of whom are relocating professionals comparing multiple lenders simultaneously, a slow intake process directly costs deals. RAVEN's borrower portal lets applicants connect financial accounts, verify income, and authorize identity checks before the first loan officer call, compressing the file-gathering cycle from weeks to hours. For a four-branch bank competing against regionals and non-bank lenders with digital-native workflows, this is a structural disadvantage RAVEN resolves without requiring a new LOS.",
    },
    {
      title: 'CRE Concentration Demands Faster Commercial Underwriting',
      body: "Nonfarm commercial real estate ($356M), construction ($95M), multifamily ($82M) and C&I ($92M) together make up about 58% of First Capital's $1.08B in net loans at Q2 2026. Commercial underwriting is document-intensive: business tax returns, rent rolls, entity verification, bank statements, and personal financial statements from guarantors all flow through email and courier in a traditional workflow. RAVEN automates income verification via direct IRS transcript retrieval, pulls business financials from accounting integrations, and verifies identity for all guarantors in parallel, cutting the document assembly phase that typically consumes two to three weeks in community bank commercial deals. For a bank growing its CRE book aggressively in a hot market, faster diligence means more closed deals per lender per quarter.",
    },
    {
      title: 'New-Resident Borrowers Are Hard to Verify Manually',
      body: "The Charleston MSA's growth is driven by in-migration: people arriving from other states with out-of-market employers, variable income structures, recent job changes, and financial histories spread across multiple institutions. These are precisely the borrowers that trip up manual verification workflows, where loan processors are chasing paystubs from unfamiliar HR platforms, calling out-of-state employers, and waiting on paper bank statements from distant depositories. RAVEN's direct data connections to payroll providers (Workday, ADP, Gusto), financial aggregators, and the IRS bypass that manual chase entirely, verifying income and employment for relocating borrowers as easily as for locals. For a bank whose primary market growth engine is in-migration, this means the bank can serve the new-resident segment competitively rather than losing files to lenders with better digital intake.",
    },
  ],
  sources: 'FDIC Institution API (api.fdic.gov/banks/institutions?filters=CERT:34966), FDIC Financials API (api.fdic.gov/banks/financials?filters=CERT:34966), Visbanking call report summary (visbanking.com/call-report/first-capital-bank-reports-2849463), First Capital Bank website (bankwithfirstcapital.com), First Capital Bank investor relations (bankwithfirstcapital.com/investor-relations/), FFIEC HMDA disclosure portal (ffiec.cfpb.gov/data-publication/disclosure-reports/2023/7DMUJTL9FFTVIAG9H788), Charleston Regional Development Alliance population data (crda.org/regional-data/population-demographics/), SC DEW 2024 population estimates (dew.sc.gov), ZoomInfo (zoominfo.com/c/first-capital-bank/562888303), LinkedIn (linkedin.com/in/aliciamogreen/), Macrotrends Charleston MSA population (macrotrends.net), Wikipedia Charleston metropolitan area (en.wikipedia.org/wiki/Charleston_metropolitan_area,_South_Carolina)',
};

export default bank;
