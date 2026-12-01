import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'queensborough-national-bank',
  name: 'Queensborough National Bank & Trust Company',
  shortName: 'Queensborough',
  articleSlug: 'queensborough-national-bank-trust-deep-dive',
  articleTitle: "Queensborough's Long Runway: A $2.3B Georgia Bank Built to Last",
  fdicCert: 2138,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '$2.28B (Q2 2026)' },
    { label: 'ROA', value: '1.06%' },
    { label: 'NIM', value: '3.5%' },
    { label: 'Branch count', value: '27' },
  ],
  volumes: {
    mortgage: { count: 453, source: 'HMDA 2024 originations via originationdata.com (LEI: 254900C2QXQ435D8TY78); 453 total mortgage originations, 388 home purchase, $161.7M total volume', estimated: false },
    commercial: { count: 777, source: 'FDIC call report financials API (CERT 2138), Q1 2026; LNRERES $319M, LNRECONS $199M, LNRENRES $477M, LNCI $105M, LNCON $41M', estimated: true },
    consumer: { count: 1635, source: 'FDIC call report financials API (CERT 2138), Q1 2026; LNRERES $319M, LNRECONS $199M, LNRENRES $477M, LNCI $105M, LNCON $41M', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 900,
    source: "Augusta-Richmond County MSA grew 2.82% from 2020-2023 (629K population, ~252K households). Applying ~0.94%/yr growth rate and QNB's ~3.6% mortgage market share across their Augusta-to-Savannah footprint yields roughly 900 new borrower households/yr within reach of their branches.",
  },
  intro: "Primary footprint runs the I-20/US-1 corridor from Louisville to Augusta (8 Augusta-area branches) and the Savannah market (6 branches), with a spine of rural middle Georgia branches in Sandersville, Wadley, Sylvania, Waynesboro, Wrens, Millen, Midville, Metter, and Statesboro. Augusta MSA is growing at 1.1% annually, anchored by Fort Eisenhower (formerly Fort Gordon), the U.S. Army Cyber Command, and a strong medical sector. Columbia County is one of Georgia's fastest-growing counties. The rural branch towns serve agricultural borrowers, timber interests, and small manufacturers -- a mix of conventional mortgage, farm-adjacent consumer, and small commercial credits.",
  strategic: [
    {
      title: 'Rural Borrower, Urban Ambition: Closing the Verification Gap Across a 27-Branch Footprint',
      body: "Queensborough's branch map runs from Wadley and Midville through Augusta and on to Savannah -- a 150-mile corridor where borrowers increasingly expect a digital experience but branch staff still collect paper pay stubs and bank statements. With 453 mortgage originations in 2024 and a residential RE book approaching $520M (construction plus permanent), the manual document burden on local lenders is significant. RAVEN's open-banking verification lets a borrower in Sylvania authorize income and asset data in minutes, while the Louisville underwriting team sees a verified, audit-ready file without chasing documents by email. For a bank that prides itself on \"local decision-making,\" RAVEN keeps decisions local while eliminating the bottleneck that makes community banks look slow next to digital lenders.",
    },
    {
      title: 'Fort Eisenhower Effect: Capturing Military Borrowers Before Rocket Mortgage Does',
      body: "Queensborough originated 57 VA loans in 2024 -- about 12.6% of their mortgage mix -- driven by the Fort Eisenhower (formerly Fort Gordon) military population that anchors the Augusta MSA. Military households move frequently and make purchase decisions quickly; they are also the most aggressively targeted segment by national digital lenders. Rocket Mortgage held 5.8% market share versus Queensborough's 3.6% in this same footprint. Speed is the competitive variable: a VA borrower who can get income and service verification in a single digital step rather than hunting down LES statements and DD-214s will choose the faster lender. RAVEN automates military income verification and employer data pulls, letting Queensborough compete on cycle time -- not just relationship -- for the area's most mobile borrowers.",
    },
    {
      title: 'A $477M Commercial RE Book With No Digital Front Door',
      body: "Queensborough's non-residential real estate exposure hit $477M as of Q1 2026 -- its single largest loan category, representing over 35% of total loans -- yet the commercial banking page on qnbtrust.bank offers no online application and directs all inquiries to a branch visit or phone call. Commercial borrowers, especially small business owners across rural CSRA markets, spend hours assembling tax returns, business bank statements, and rent rolls that underwriters then re-key manually. RAVEN's commercial verification layer -- business bank account aggregation, business owner identity, and employer/income verification for guarantors -- compresses the document-gathering phase that most community bank commercial lenders say is their biggest time sink. For a bank with Commercial Lending Specialization status (FDIC Spec Group 4), moving the commercial intake process online is both a competitive upgrade and a capacity multiplier for the existing lending team.",
    },
  ],
  sources: 'FDIC BankFind API (CERT 2138, Q1 2026): api.fdic.gov/banks/institutions, api.fdic.gov/banks/financials; HMDA 2024 origination data: originationdata.com/institution/254900C2QXQ435D8TY78; HMDA 2023 data: allmortgagedetail.com; QNB website: qnbtrust.bank (Mortgage, Business, QNBTNOW, Locations pages); Augusta CSRA population: WRDW/Census Bureau MSA estimates 2023; Columbia County housing: chris-still.com CSRA market update; FDIC CRA evaluation (OCC Jul 2024): occ.gov/static/cra/craeval/Jul24/6207.pdf',
};

export default bank;
