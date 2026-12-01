import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'palmetto-citizens-federal-credit-union',
  name: 'Palmetto Citizens Federal Credit Union',
  shortName: 'Palmetto Citizens',
  articleSlug: 'palmetto-citizens-90-year-wait',
  articleTitle: 'Palmetto Citizens Could Have Opened in Georgia Decades Ago. It Took 90 Years.',
  // NOTE: this field is named for the FDIC certificate a bank carries; Palmetto
  // Citizens is a credit union with no FDIC cert. Populated with its NCUA
  // charter number (1472) instead until this field is generalized. See `sources`.
  fdicCert: 1472,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$1.44B' },
    { label: 'Net worth ratio', value: '13.34%' },
    { label: 'Members', value: '85,933' },
    { label: 'Branch count', value: '14 SC (plus 4 new in Georgia)' },
  ],
  volumes: {
    mortgage: {
      count: 310,
      source:
        'Palmetto Citizens consolidates vehicle, mortgage, home equity, and credit card applications into one first-party flow (applynow.palmettocitizens.org) but does not publish category-level NCUA 5300 loan detail publicly. Estimate derived from the credit union\'s ~$830M loan portfolio (mid-2026) at a typical credit-union residential-real-estate share of the book.',
      estimated: true,
    },
    commercial: {
      count: 60,
      source:
        'All five Palmetto Citizens business loan categories (lines of credit, term loans, commercial real estate, SBA 7(a), nonprofit lending) require phone, Help Desk, or branch contact with no online application. Estimate reflects a CDFI-certified Midlands credit union with a modest, largely relationship-driven commercial book; not an NCUA-reported figure.',
      estimated: true,
    },
    consumer: {
      count: 4100,
      source:
        'Vehicle loans and personal loans are Palmetto Citizens\' highest-volume digitally-native products via the applynow.palmettocitizens.org flow. Estimate reflects an 85,933-member, $1.44B credit union with vehicle lending as a flagship product ("no payments for up to 90 days" marketing); not an NCUA-reported figure.',
      estimated: true,
    },
  },
  market: {
    newHouseholdsPerYear: 3600,
    source:
      "Palmetto Citizens' federal charter covers eight South Carolina Midlands counties (Calhoun, Fairfield, Kershaw, Lexington, Newberry, Orangeburg, Richland, Saluda), plus an associational partnership with the Carolina Consumer Council already open to SC, NC, GA, TN, and VA residents, a materially larger addressable area than a single county. No FDIC Summary of Deposits equivalent exists for credit unions, so this is sized to field of membership rather than a county deposit market. Census data shows Richland County added roughly 4,100 residents and Lexington County roughly 3,500 in the most recent year (about 3,000 households at 2.5 persons/household); the other six Midlands counties are slower-growing or flat, netting to roughly 3,600 households/year across the core SC footprint. The four new Georgia counties are flat to shrinking and are not counted toward this figure.",
  },
  intro:
    "Palmetto Citizens Federal Credit Union closed its first expansion outside South Carolina in 90 years on August 1, 2026, four former Southern Bank branches in rural Georgia, even though its charter's associational membership option had already made Georgia residents eligible to join for years. What it brings to that expansion is a genuinely solid consumer lending experience: vehicle loans, mortgages, home equity, and credit cards all apply through one consolidated first-party flow. What it doesn't bring is any digital path for business lending. All five commercial loan categories, including the SBA 7(a) program that is the natural fit for a CDFI-certified lender entering high-poverty Georgia counties, require a phone call, a Help Desk message, or a branch visit.",
  strategic: [
    {
      title: 'Consumer Lending Proves Palmetto Citizens Can Build This. Business Lending Proves It Hasn\'t.',
      body: "Vehicle loans, mortgages, home equity, and credit cards all run through one first-party application flow on Tyfone's nFinia platform, a genuinely better setup than most of the community banks and credit unions in this series. That makes the complete absence of an online application for any of the five business loan categories, lines of credit, term loans, commercial real estate, SBA 7(a), and nonprofit lending, harder to explain as a resourcing problem and easier to read as a sequencing one. RAVEN's verification layer plugs into an existing consumer flow like this one directly, which means extending the same automated identity, income, and financial verification to business borrowers is an extension of infrastructure Palmetto Citizens already runs, not a new build.",
    },
    {
      title: 'A CDFI-Certified Lender Just Inherited the Market Its Mission Was Built For, With No Digital Path to Serve It',
      body: 'Palmetto Citizens earned CDFI certification in 2023 specifically to serve low-income and underserved communities. Waynesboro, Georgia, the largest of its four new branch towns, carries a 26% poverty rate and a median household income of $41,620. SBA 7(a) lending, guaranteed in part by the federal government to expand small-business credit in exactly these markets, is the product built for this moment, and it has zero online application. A small-business owner in Gibson or Sardis, Georgia now has to drive to a branch or call a Help Desk for a loan program designed to reach borrowers like them. RAVEN\'s automated income, entity, and identity verification removes that distance requirement entirely.',
    },
    {
      title: 'New Membership and Lending Run on Two Different Systems That Happen to Sit Next to Each Other',
      body: "New membership applications route through MeridianLink, a real, purpose-built account-opening platform, while lending runs through Palmetto Citizens' own applynow.palmettocitizens.org flow on Tyfone. That's a smaller gap than a legacy third-party handoff, but it's still two systems instead of one. A new Georgia member who joins through MeridianLink and then wants a business loan starts over in a completely different flow. RAVEN sits underneath both as a single verification layer, so a member's identity and financial data verified at account opening doesn't have to be re-collected the moment they apply for credit.",
    },
  ],
  sources:
    'palmettocitizens.org (loan/, business/loans/, personal/vehicles/, personal/mortgage/, personal/homeequity/ pages, reviewed August 2026); applynow.palmettocitizens.org and app.consumer.meridianlink.com (application domains); fintechfutures.com coverage of the Tyfone nFinia digital banking platform adoption; NCUA charter #1472 via bestcashcow.com and ncuso.org call-report aggregation (assets, net worth, net worth ratio); palmettocitizens.org CDFI certification press release (April 2023) and CUInsight coverage; cutoday.info, coladaily.com, and Yahoo Finance coverage of the Southern Bank Georgia branch acquisition (announced November 2025, closed August 1, 2026, serving customers August 3, 2026); Census QuickFacts and worldpopulationreview.com for Burke, Glascock, and Richmond County GA and the eight South Carolina Midlands counties; theorg.com and Columbia Business Monthly for Palmetto Citizens leadership (CEO Robert Dozier, CFO Elizabeth Bunn, CLO Robert Terrell). fdicCert field holds Palmetto Citizens\' NCUA charter number, not an FDIC certificate; Palmetto Citizens is a federally insured credit union with no FDIC cert.',
};

export default bank;
