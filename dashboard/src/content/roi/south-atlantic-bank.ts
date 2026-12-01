import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'south-atlantic-bank',
  name: 'South Atlantic Bank',
  shortName: 'South Atlantic',
  articleSlug: 'south-atlantic-bank-coastal-growth-engine',
  articleTitle: 'South Atlantic Bank: The $2B Coastal Lender Built on In-Migration',
  fdicCert: 58689,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$1.98B' },
    { label: 'ROA', value: '1.07% (1H 2026, annualized)' },
    { label: 'NIM', value: '3.30% (1H 2026)' },
    { label: 'Branch count', value: '12' },
  ],
  volumes: {
    mortgage: { count: 252, source: 'HMDA 2025 originations (FFIEC data browser, LEI 5493003I223S7AP6XL58): 252 loans totaling $148.4M; 174 purchase, 52 refi, 21 cash-out refi, 5 other; all conventional. 2024: 225 loans, $113.5M.', estimated: false },
    commercial: { count: 900, source: 'FDIC call report LNRERES $548M, LNRENRES $592M, LNRECONS $266M, LNCI $82M as of Q2 2026 (CERT 58689)', estimated: true },
    consumer: { count: 200, source: 'FDIC call report LNRERES $548M, LNRENRES $592M, LNRECONS $266M, LNCI $82M as of Q2 2026 (CERT 58689)', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 7500,
    source: 'Horry County grew from 351,038 (2020 base) to 413,391 (July 2024, Census V2024), ~14,700 residents a year, ~6,400 households at 2.3 per household; Georgetown, Charleston-area and Beaufort County offices add ~1,000+. Combined estimate ~7,500/year across the footprint (estimated).',
  },
  intro: "South Atlantic Bank's 12 offices span the South Carolina coast: Horry County (Myrtle Beach, North Myrtle Beach, Murrells Inlet), Georgetown County, the Charleston area (Charleston, Mount Pleasant, Summerville) and the Lowcountry (Bluffton, Hilton Head Island, Beaufort). Horry County grew 17.8% from 2020 to 2024 (Census Bureau), driven by in-migration. The bank serves a borrower base that skews toward retirees relocating from northern states, tourism-driven commercial borrowers, second-home buyers, and resort-area construction developers. The combination of high in-migration rates, active vacation home and CRE construction, and a relatively affluent transplant demographic creates strong ongoing demand for mortgage, HELOC, and commercial real estate financing.",
  strategic: [
    {
      title: 'A $1.5B Loan Book Growing 8-10% a Year Needs Verification That Keeps Pace',
      body: 'South Atlantic Bank grew gross loans 10.0% in 2025 and 7.6% in the year to June 2026, to $1.54B, with real estate loans now about $1.4B across residential, construction, and commercial categories. That growth is being processed by 175 FTEs across 12 offices, a ratio that leaves little slack for manual document chasing. HMDA mortgage originations rose from 225 to 252 in 2025 ($113.5M to $148.4M), meaning the bank is writing more loans without visible investment in automated verification to handle the throughput. RAVEN replaces the income-stub shuffle and borrower follow-up that eat underwriter hours at precisely the loan volume where friction compounds: when every basis point of efficiency ratio matters and you are trying to close more files without adding headcount. At South Atlantic\'s current growth trajectory, the cost of not automating borrower verification is measured in delayed closings, missed rate locks, and loan officers spending afternoons on file cleanup instead of production.',
    },
    {
      title: "Horry County's In-Migration Wave Is a New-Borrower Acquisition Machine",
      body: "Horry County grew 17.8% from 2020 to 2024, driven by in-migration: retirees, remote workers, and second-home buyers choosing the Grand Strand over Florida. These borrowers do not have existing banking relationships in South Carolina and are actively shopping for mortgages, HELOCs, and auto loans. South Atlantic Bank is competing for these borrowers against national lenders who offer fully digital applications with instant income verification. RAVEN lets a community bank match the digital experience of Rocket Mortgage or Better.com at application intake, verifying identity, income, employment, and assets in minutes rather than days, which is exactly the differentiation a $1.9B bank needs to win a transaction borrower who has no loyalty anchor. The bank's 3.8% annual county growth rate means roughly 7,500 net new households per year enter the footprint as potential first-time customers, and the bank that closes fastest captures the relationship.",
    },
    {
      title: 'Construction and CRE Concentration Demands Faster Commercial Borrower Underwriting',
      body: "South Atlantic Bank carries $266M in construction and land development loans (up 40% in a year) and $592M in nonfarm nonresidential CRE, together about 56% of its loan book. These borrowers are developers, resort operators, and commercial real estate investors who expect transactional speed and view document-collection delays as a relationship risk. Commercial loan officers who manually request two years of business tax returns, bank statements, and entity documents from a developer building a condominium project on the Grand Strand are leaving the door open for a more responsive competitor. RAVEN's commercial income and asset verification closes that gap by letting the bank issue a faster term sheet backed by verified financials, not a pending checklist. For a bank growing C&I and CRE in a hot coastal construction market, verification speed is a competitive differentiator that shows up directly in relationship retention and pipeline close rates.",
    },
  ],
  sources: 'FDIC API institutions, financials and locations endpoints CERT 58689 (Q2 2026), FFIEC HMDA data browser 2024 and 2025 (LEI 5493003I223S7AP6XL58), southatlantic.bank (/mortgage/, loan pages, re-checked 2026-10-21), stocktitan.net/news/SABK (Q2 2026 earnings; Wicker ABA treasurer), census.gov QuickFacts Horry County SC (V2024)',
};

export default bank;
