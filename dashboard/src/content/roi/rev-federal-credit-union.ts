import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'rev-federal-credit-union',
  name: 'REV Federal Credit Union',
  shortName: 'REV',
  articleSlug: 'rev-credit-union-west-virginia-bet',
  articleTitle: "REV Federal Credit Union's 520-Mile Bet on West Virginia",
  // NOTE: this field is named for the FDIC certificate a bank carries; REV is
  // a credit union with no FDIC cert. Populated with REV's NCUA charter
  // number (9986) instead until this field is generalized. See `sources`.
  fdicCert: 9986,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$1.2B (net worth, not stock-issued)' },
    { label: 'Net worth ratio', value: '14.16% (Dec 2025)' },
    { label: 'Members', value: '67,000+' },
    { label: 'Branch count', value: '17 (plus 5 pending in WV)' },
  ],
  volumes: {
    mortgage: {
      count: 260,
      source:
        'REV\'s mortgage, HELOC, and land loans route through a third-party portal (mymortgage-online.com) rather than REV\'s own domain. No independently confirmed HMDA figure for this credit union: a same-named "Revity Federal Credit Union" (formerly Greensboro Municipal FCU, NC) creates a naming collision in public HMDA lookups that this estimate deliberately avoids relying on. Estimate derived from a $1.2B balance sheet at a typical credit-union residential-real-estate share of assets.',
      estimated: true,
    },
    commercial: {
      count: 90,
      source:
        'REV promoted its Director of Business Solutions to Vice President of Commercial Banking in 2025, signaling commercial as a growth priority, but commercial real estate has no online application (email-only) and REV does not publish NCUA 5300 category-level loan detail publicly. Estimate reflects a credit union of this size building a young commercial book.',
      estimated: true,
    },
    consumer: {
      count: 3200,
      source:
        'Auto, personal, and REVline (personal line of credit) are REV\'s highest-volume digitally-native products, all applied for at join.revfcu.com. Estimate reflects auto lending as the flagship product for a 67,000-member, $1.2B credit union; not an NCUA-reported figure.',
      estimated: true,
    },
  },
  market: {
    newHouseholdsPerYear: 7200,
    source:
      "REV's federal charter covers Berkeley, Charleston, Colleton, and Dorchester counties (SC), Brunswick and Columbus counties (NC), Joint Base Charleston, and, since the First Neighborhood deal, Wirt and Wood counties (WV) and Washington County (OH), a materially larger addressable area than a single county. No FDIC Summary of Deposits equivalent exists for credit unions, so this is sized to field of membership, the actual legal ceiling on who REV can serve, rather than a county deposit market. The Charleston Regional Development Alliance estimates the Berkeley-Charleston-Dorchester tri-county area (the bulk of REV's SC footprint) adds roughly 17,500 residents/year, about 7,000 households at 2.5 persons/household; Colleton County and the two North Carolina counties add modest additional growth, netting to roughly 7,200/year.",
  },
  intro:
    "REV Federal Credit Union bought a bank 520 miles from its home market: First Neighborhood Bank in Spencer, West Virginia (closed July 1, 2026), the first-ever credit union purchase of a bank in that state's history. REV brings real strengths to that expansion. Net worth sits at 14.16% of assets, more than double the 7% regulatory floor, funded entirely from retained member dividends since credit unions cannot issue stock. What it does not yet bring is a consistent digital front door: auto, personal, and REVline loans apply directly on REV's own domain, but mortgage and commercial lending each hand off to a different third-party portal, and commercial real estate has no online path at all. That gap is a member-experience problem today. It becomes a member-acquisition problem the moment REV starts serving members two states away with no nearby branch.",
  strategic: [
    {
      title: 'Three Lending Portals for One Credit Union, Right Before the Member Base Spreads Across Two States',
      body: "A REV member financing a car applies at join.revfcu.com. The same member applying for a mortgage lands on revfcu3333.mymortgage-online.com, a different domain with a different look. Commercial term loans route through a third portal, revfcu.onlineportalnow.com. None of this matters much when every member lives within a short drive of a branch. It matters considerably more once REV is verifying members in Roane County, West Virginia, where the nearest REV branch is 500-plus miles away and every one of those handoffs becomes a place a member can get lost or give up. RAVEN's single verification layer works identically across every product REV offers, which turns three inconsistent systems into one experience regardless of which state a member is applying from.",
    },
    {
      title: 'Commercial Lending Is REV\'s Newest Priority and Its Least Digital Product',
      body: 'REV elevated its Director of Business Solutions to Vice President of Commercial Banking in 2025, a clear signal that commercial lending is where REV wants to grow next. Commercial real estate borrowers currently get an email address, businesssolutions@revfcu.com, and the business credit card requires a branch visit. Roane County, West Virginia is a rural, commercial-dependent county with 11% unemployment and no REV branch presence at all. Verifying a small-business borrower\'s income, entity documents, and guarantor financials by email across a time zone and 500 miles is exactly the kind of manual process that RAVEN\'s automated intake replaces, at the moment REV needs it most.',
    },
    {
      title: 'REV Is Already Building the Fix. The Question Is Whether It Builds Three of Them or One.',
      body: 'REV relaunched its digital banking platform over the past year and has an in-house loan origination and application system targeted for a 2026 launch, its own admission that the current patchwork needs replacing. That build-not-buy instinct is the right one for an institution that wants to control the member experience end to end. The risk is building a single new system that still has to reconcile data from three legacy vendor relationships (the consumer portal, the mortgage Mortgagebot-style platform, and the commercial portal) behind the scenes. RAVEN sits underneath a build like that as the verification layer, so REV\'s new front door captures identity, income, and asset data the same way for a Charleston auto loan and a West Virginia mortgage, instead of inheriting three different data shapes from three legacy systems.',
    },
  ],
  sources:
    'revfcu.com (auto-loans, business-lending, mortgage-rates, digital-banking, open-membership pages, reviewed August 2026); join.revfcu.com, revfcu3333.mymortgage-online.com, and revfcu.onlineportalnow.com (REV\'s three lending application domains); NCUA charter #9986 via bestcashcow.com and ncuso.org call-report aggregation (net worth, net worth ratio, non-current loans, loan loss reserves, Texas ratio; Dec 2025); revfcu.com press release "South Carolina CU Expands With Planned Bank Acquisition in West Virginia"; S&P Global Market Intelligence and CUToday.info coverage of the First Neighborhood Bank acquisition (approved May 27, 2026; closed July 1, 2026); Charleston Regional Development Alliance population data; Census QuickFacts Berkeley/Charleston/Colleton/Dorchester Counties SC; e-WV / Roane County WV economic data. fdicCert field holds REV\'s NCUA charter number, not an FDIC certificate; REV is a federally insured credit union with no FDIC cert.',
};

export default bank;
