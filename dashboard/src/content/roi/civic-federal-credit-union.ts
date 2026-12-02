import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'civic-federal-credit-union',
  name: 'Civic Federal Credit Union',
  shortName: 'Civic',
  articleSlug: 'civic-credit-union-secu-exit',
  articleTitle: 'Civic Cut Its Costs. Then $1.36 Billion in Member Shares Left.',
  // NOTE: this field is named for the FDIC certificate a bank carries;
  // Civic is a credit union with no FDIC cert. Populated with its NCUA
  // charter number (24003, the former Local Government FCU charter) instead
  // until this field is generalized. See `sources`.
  fdicCert: 24003,
  auditDate: 'December 2026',
  stats: [
    { label: 'Total assets', value: '$2.93B (Sep 2026)' },
    { label: 'Net worth ratio', value: '5.81% (Sep 2026, undercapitalized)' },
    { label: 'Members', value: '323,834 (407,926 at Dec 2024)' },
    { label: 'Member shares since Dec 2024', value: '-$1.36B (-37.5%)' },
  ],
  volumes: {
    mortgage: {
      count: 655,
      source:
        'Reported 2025 HMDA originations (action taken = originated) for Civic Federal Credit Union, LEI 549300SJTLYB6ZWKPR88, totaling $49.9M, via the FFIEC HMDA data browser API (847 denials, 253 withdrawals, 65 closed incomplete, 18 approved but not accepted). An actual filed figure, not an estimate. The same LEI reported 1,589 originations ($152.7M) in 2024 and 3,835 ($508.8M) in 2023.',
      estimated: false,
    },
    commercial: {
      count: 70,
      source:
        'Modeled. The September 30, 2026 NCUA call report shows 51 commercial loans to members granted in the first nine months of 2026 ($9.3M), about 70 a year annualized, against 521 commercial loans outstanding ($197.5M). As an undercapitalized credit union Civic may not grow member business loans (12 CFR 702.107(a)(4)), so this assumes replacement volume only. Not an NCUA-reported annual figure.',
      estimated: true,
    },
    consumer: {
      count: 8400,
      source:
        'Derived from the September 30, 2026 NCUA call report: 6,884 loans of all types granted in the first nine months of 2026 ($159.8M), about 9,180 annualized. Subtracting roughly 650 HMDA-reportable home loans (2025 pace) and the modeled business count leaves about 8,400 consumer loans (auto, personal, lines of credit, cards). Not a reported consumer figure.',
      estimated: true,
    },
  },
  market: {
    newHouseholdsPerYear: 2600,
    source:
      "Modeled. Civic's federal charter is a multiple common bond field of membership, primarily North Carolina local government (employees and retirees of local government units, their families, elected officials and volunteers, per civicfcu.org). The September 30, 2026 call report lists 500,000 potential members. Census Vintage 2025 estimates show North Carolina grew 145,907 residents (1.32%) from July 2024 to July 2025; applying that rate to the eligible base gives about 6,600 new potential members a year, or roughly 2,600 households at ~2.5 people per household.",
  },
  intro:
    "Civic Federal Credit Union is the former Local Government Federal Credit Union, which for 42 years served North Carolina's local government employees through State Employees' Credit Union's branches and back office, for a fee that reached $63 million in 2024. It went independent on June 3, 2025. Operating cost fell (noninterest expense $167.8M in 2024, about $135M annualized in 2026), but member shares fell $1.36B to $2.26B and membership fell from 407,926 to 323,834. After losses of $123.7M in 2025 and $56.8M through September 2026, its September 30, 2026 call report classifies it undercapitalized at a 5.81% net worth ratio. Growth is now capped by prompt corrective action, so the lever left is converting the members it has: today joining, consumer loans, mortgages and business loans run on four separate platforms.",
  strategic: [
    {
      title: 'A Balance Sheet That Cannot Grow Has to Lend Better, Not More',
      body: "As an undercapitalized credit union, Civic must file a net worth restoration plan, build net worth from earnings and generally keep total assets from rising past the prior quarter's level without an approved plan. Every loan now competes for fixed room on the balance sheet. Income and identity verified from source before approval lowers the credit losses ($47.9M in the first nine months of 2026) and the manual review cost that a smaller, slower-growing credit union can least afford.",
    },
    {
      title: 'Cheap Deposits Are the Asset That Left',
      body: "Share drafts, regular shares and money market balances fell from $2.14B to $1.19B between December 2024 and September 2026, and were replaced in part by $188.8M of nonmember deposits and $294M of Federal Home Loan Bank advances. Winning back operating accounts from eligible local government employees, with membership, eligibility and a funding account verified in one sitting and direct deposit set up in the same flow, is the cheapest capital-building tool Civic has.",
    },
    {
      title: 'Four Platforms, One Member',
      body: "A new member joins on a Fivision form, applies for consumer loans inside online banking, applies for a mortgage on a CUMA portal and for a business loan on a Baker Hill portal. Each collects identity and financial data again. One verification layer underneath all four means a member verified once at joining is not re-collected for a car, a home or a business line, which matters most for members who were already moved once in the June 2025 conversion.",
    },
  ],
  sources:
    "NCUA 5300 call report for charter #24003, September 30, 2026 (certified October 30, 2026), via the NCUA Credit Union Locator (mapping.ncua.gov): assets, loans, shares by type, nonmember deposits, borrowings, net worth (including $52.5M subordinated debt), net worth ratio 5.81%, Undercapitalized classification, members, potential members, employees, income statement, delinquency, charge-offs, loans granted YTD; NCUA quarterly call report data files June 2024 through June 2026 (ncua.gov) for charter #24003 (Local Government FCU, renamed Civic) and for North Carolina and national aggregates; FFIEC HMDA data browser API 2023-2025, LEI 549300SJTLYB6ZWKPR88; 12 CFR 702.102 and 702.107 (eCFR); Census Vintage 2025 population estimates (co-est2025-alldata); civicfcu.org and its forms.fivision.com, mortgages.cumortgage.net, nextgen.bakerhillsolutions.net and my.civicfcu.org journeys (fingerprinted December 1, 2026); Civic 2025+ Strategic Business Plan; Civic press release, May 8, 2025; Credit Union Daily, August 10, 2026 (SECU fee of $63M in 2024; transition service problems). fdicCert field holds Civic's NCUA charter number, not an FDIC certificate.",
};

export default bank;
