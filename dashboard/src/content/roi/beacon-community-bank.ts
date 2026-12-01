import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'beacon-community-bank',
  name: 'Beacon Community Bank',
  shortName: 'Beacon',
  articleSlug: 'beacon-community-bank-charleston-growth-capacity',
  articleTitle: 'Beacon Community Bank: Growth at the Edge of Capacity',
  fdicCert: 59106,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '$982M (Q2 2026)' },
    { label: 'ROA', value: '0.38% (FY2025); 0.52% annualized Q1 2026' },
    { label: 'NIM', value: '2.58% (FY2025); 2.52% annualized Q1 2026' },
    { label: 'Branch count', value: '6' },
  ],
  volumes: {
    mortgage: { count: 400, source: 'Estimated from residential RE book of $439M (Q1 2026), assuming $375K average loan size and ~15% annual portfolio turnover plus net growth of ~$116M annualized, yielding roughly 400-500 originations/year. No HMDA data found via CFPB API for this institution.', estimated: true },
    commercial: { count: 175, source: 'FDIC Call Report financials via api.fdic.gov (CERT 59106), Q1 2026 and FY2025 data; CRDA population-demographics page; SC DEW 2024 population estimates report', estimated: true },
    consumer: { count: 875, source: 'FDIC Call Report financials via api.fdic.gov (CERT 59106), Q1 2026 and FY2025 data; CRDA population-demographics page; SC DEW 2024 population estimates report', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 8500,
    source: 'Charleston MSA (Berkeley, Charleston, Dorchester counties) adds roughly 40 new residents per day per CRDA (Charleston Regional Development Alliance), equating to ~14,600 new residents/year. At 2.5 persons per household, that implies ~5,800 new households/year. Additionally, IRS migration data shows Charleston County alone received 16,757 net in-migrants in the 2023-2024 period. MSA-wide new household formation is estimated at 8,000-9,000/year; 8,500 used as midpoint.',
  },
  intro: "Update, October 2026: Beacon merged with Coastal Carolina National Bank on October 1, 2026, and the combined bank takes the name Beacon Bank, N.A. in March 2027. The figures below are as of June 2026, before the merger. Mount Pleasant is the fourth-largest city in South Carolina and part of the Charleston-North Charleston MSA, one of the fastest-growing metros in the country. The MSA (Berkeley, Charleston, Dorchester counties) grew nearly 9% from 2020-2024, adding 70,000+ residents. The borrower base skews toward higher-income professionals, military personnel (Joint Base Charleston), retirees relocating from the Northeast, and small-business owners in the Lowcountry economy. Home prices are well above state averages, making the $375K+ average mortgage size realistic. Beacon competes against First Citizens, South State Bank, and national lenders while deliberately positioning as a local alternative.",
  strategic: [
    {
      title: 'An $848M Loan Book Growing 14% a Year With No Digital Verification Stack',
      body: "Beacon grew its net loan portfolio from $788M in mid-2025 to $848M by March 2026, a pace that implies loan officers are processing a rising volume of mortgage and commercial files without automated income, employment, or asset verification. At that origination velocity, document collection and manual review are almost certainly the throughput bottleneck. RAVEN's API-first verification stack plugs directly into community bank workflows, eliminating the paper-chase that slows closings without requiring a full LOS replacement. For a bank with six relationship bankers handling a $972M book, cutting borrower verification time from days to minutes frees capacity for the next tranche of growth. Beacon's COO background in financial technology suggests there is a champion in the C-suite who already understands why this matters.",
    },
    {
      title: 'The Charleston Migration Wave Is Creating a Verification Problem, Not Just an Opportunity',
      body: "The Charleston MSA is adding an estimated 8,500 new households per year, and a disproportionate share of those borrowers are transplants from higher-cost markets (New York, New Jersey, Massachusetts) with complex income profiles: remote-work compensation, equity grants, rental income from a former primary residence, or self-employment. These borrowers are exactly the applicants whose files take longest to verify manually and who are most likely to shop on speed and experience. RAVEN's income and employment verification instantly authenticates payroll data and employer records, letting Beacon compete with digitally native lenders on the one dimension where community banks have historically lost: closing speed. In a market where the average home price makes every basis point of rate and every day of cycle time meaningful, faster verification is a competitive weapon, not just an efficiency play.",
    },
    {
      title: "Relationship Banking Needs a Digital Front Door Before Devani Rici's Team Gets Overwhelmed",
      body: "Beacon has deliberately positioned its digital banking program under a dedicated AVP-level manager, signaling an intent to build out the channel, but the current digital offering stops at bill pay and mobile deposit. The mortgage page returns a 404 and loan applications begin with a phone call, meaning every new loan relationship requires manual borrower engagement before a single document is collected. RAVEN's borrower-facing verification portal gives Beacon a branded, self-service intake experience that fits the bank's relationship model: borrowers consent and connect their accounts directly, and the banker receives a clean verification report to review. This eliminates the three to five day document-request cycle without removing the banker from the relationship, which is exactly what a community bank needs to scale without adding headcount.",
    },
  ],
  sources: 'FDIC CERT 59106 institution data via api.fdic.gov/banks/institutions; FDIC financials via api.fdic.gov/banks/financials (Q1 2026, FY2025, Q3 2025, Q2 2025); beacon.bank homepage, digital banking page, executive team page, commercial bankers team page, who-we-are page; Charleston Regional Development Alliance population-demographics page (crda.org); SC Department of Employment and Workforce 2024 population estimates blog (dew.sc.gov); wheresmybank.com profile for CERT 59106; CFPB HMDA Data Browser (ffiec.cfpb.gov) -- no institution-specific HMDA record found; Post and Courier SC population growth coverage',
};

export default bank;
