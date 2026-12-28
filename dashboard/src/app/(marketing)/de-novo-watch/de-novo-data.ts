// De Novo Watch tracker data. Every row must be traceable to a public source
// (FDIC pending-applications list, state regulator filings, bank press
// releases) and must stay consistent with the published deep-dive articles.
// asOf = date the row was last verified against its source.

export type DeNovoStatus = 'application-pending' | 'conditional-approval' | 'chartered' | 'open';

export interface DeNovoBank {
  name: string;
  location: string;
  status: DeNovoStatus;
  statusDetail: string;
  capital?: string;
  leadership?: string;
  techNotes?: string;
  articleSlug?: string;
  asOf: string;
  /** Date the row was added or its status last changed (YYYY-MM-DD); feeds the newsletter. */
  statusChanged?: string;
}

export const STATUS_LABELS: Record<DeNovoStatus, string> = {
  'application-pending': 'Application pending',
  'conditional-approval': 'Conditional approval',
  chartered: 'Chartered',
  open: 'Open',
};

// Tracker-level context, verified against the FDIC pending deposit insurance
// applications list (as of 2026-12-22) and FDIC decisions on deposit insurance.
// countsThrough is rendered in the page's stat box ("filed nationally in 2026 through ...").
export const TRACKER_SUMMARY = {
  updated: '2026-12-28',
  countsThrough: 'Dec. 22',
  nationalApplications2026: 34,
  floridaApplications2026: 5,
  note: 'Deposit insurance applications received by the FDIC in 2026 through Dec. 22: 27 pending on the FDIC list dated Dec. 22 plus seven decided (Bank of St. George, UT, approved June 30 and opened Dec. 4; New South Bank, FL, Sept. 28; Alba Bank, TX, Oct. 2; Strategist Bank, NH, Oct. 19; Venture Coast Bank, Palo Alto, CA, Oct. 22; Itaú Bank, N.A., Miami, Dec. 9; and Affirm Bank, a Nevada industrial bank, Dec. 10, per the FDIC decisions page). No new applications were added to the list between Dec. 8 and Dec. 22, and the Dec. 22 list is identical to the Dec. 15 list. Florida accounts for five of the 34 (Itaú, Florida Bank of Finance, New South, Glades, Stark), the most in the Southeast. Tidestone Bank, Coral Gables (received Mar. 23, 2026), dropped off the Dec. 15 list and is still absent Dec. 22; the FDIC decisions page shows no approval and we found no withdrawal announcement, so it is no longer in the count. Georgia has one 2026 filing, Ironman Unity Bank, N.A., Marietta, received Dec. 7. Utah has the most of any state, nine (Bank of St. George, Klarna, Albert, Flex, OpenReserve, Dave, Corgi, Aegis and Zable Bank, received Dec. 3, from U.K. lending fintech Zable, now listed in Salt Lake City). Counting PayPal Bank, a 2025 filing, nine of the 29 applications on the FDIC list are pending in Utah. Sagehaven Bancorp, N.A., Pittsburgh (received July 14, 2026), dropped off the Dec. 8 list and still has no approval on the decisions page, so it is not in the count either. The FDIC also approved OneMain Bank, a Utah industrial bank filed in March 2025, on Nov. 17, 2026; as a 2025 filing it is not in the 2026 count.',
};

// The full FDIC pending deposit insurance applications list, copied as published
// (every state, not just the tracker's focus). Refresh asOf and rows from the
// FDIC page on every update; a row that disappears was approved or withdrawn.
export interface FdicPendingApplication {
  name: string;
  city: string;
  state: string;
  received: string;
}

export const FDIC_PENDING = {
  asOf: '2026-12-22',
  source: 'https://www.fdic.gov/bank-examinations/summary-new-deposit-insurance-application-activities',
  rows: [
    { name: 'Ironman Unity Bank, N.A.', city: 'Marietta', state: 'GA', received: '2026-12-07' },
    { name: 'Zable Bank', city: 'Salt Lake City', state: 'UT', received: '2026-12-03' },
    { name: 'Highnote Bank, National Association', city: 'Reno', state: 'NV', received: '2026-11-23' },
    { name: 'Aegis Bank, N.A.', city: 'Lehi', state: 'UT', received: '2026-11-20' },
    { name: 'Corgi Bank, National Association', city: 'South Salt Lake', state: 'UT', received: '2026-11-17' },
    { name: 'Dave Bank, National Association', city: 'Salt Lake City', state: 'UT', received: '2026-11-16' },
    { name: 'Metis National Association', city: 'Hanover', state: 'PA', received: '2026-10-28' },
    { name: 'Sezzle Bank, National Association', city: 'Las Vegas', state: 'NV', received: '2026-10-22' },
    { name: 'Upgrade Bank', city: 'Las Vegas', state: 'NV', received: '2026-10-09' },
    { name: 'Final Finance Bank', city: 'Seattle', state: 'WA', received: '2026-10-08' },
    { name: 'Mooddai International Bank', city: 'Washington', state: 'DC', received: '2026-09-24' },
    { name: 'Avant Bank, N.A.', city: 'Chicago', state: 'IL', received: '2026-09-18' },
    { name: 'California Standard Bank', city: 'Fresno', state: 'CA', received: '2026-09-17' },
    { name: 'Texas Patriot Bank', city: 'Frisco', state: 'TX', received: '2026-09-08' },
    { name: 'Bank Elevated', city: 'Frisco', state: 'TX', received: '2026-08-31' },
    { name: 'Stark Bank, N.A.', city: 'Miami', state: 'FL', received: '2026-08-10' },
    { name: 'Flex Bank', city: 'Lehi', state: 'UT', received: '2026-07-23' },
    { name: 'Albert Bank', city: 'Salt Lake City', state: 'UT', received: '2026-07-20' },
    { name: 'Klarna Bank USA', city: 'Salt Lake City', state: 'UT', received: '2026-07-06' },
    { name: 'Novus Bank', city: 'Edmond', state: 'OK', received: '2026-06-24' },
    { name: 'Glades Bank and Trust', city: 'Plantation', state: 'FL', received: '2026-06-02' },
    { name: 'Dorado Bank', city: 'San Juan', state: 'PR', received: '2026-05-27' },
    { name: 'Mission Lane Bank, National Association', city: 'Richmond', state: 'VA', received: '2026-04-20' },
    { name: 'Florida Bank of Finance', city: 'Coral Gables', state: 'FL', received: '2026-04-16' },
    { name: 'OpenRepublic Bank, National Association', city: 'Salt Lake City', state: 'UT', received: '2026-04-13' },
    { name: 'Upstart Bank, National Association', city: 'Wilmington', state: 'DE', received: '2026-03-25' },
    { name: 'Revolut Bank US, N.A.', city: 'Stamford', state: 'CT', received: '2026-03-05' },
    { name: 'PayPal Bank', city: 'Salt Lake City', state: 'UT', received: '2025-12-15' },
    { name: 'Nubank, National Association', city: 'McLean', state: 'VA', received: '2025-10-29' },
  ] as FdicPendingApplication[],
};

// Charter moves: banks that entered a market by acquiring and relocating or
// relaunching an existing charter instead of filing a de novo application.
// Same sourcing rules as DE_NOVO_BANKS.
export interface CharterMove {
  name: string;
  charterOrigin: string;
  move: string;
  articleSlug?: string;
  asOf: string;
}

export const CHARTER_MOVES: CharterMove[] = [
  {
    name: 'Southern Bank',
    charterOrigin: 'Chartered July 2, 1945 in Sardis, GA (Bank of Sardis; Bank of Burke County from 1987; Southern Bank since 2001)',
    move: 'Recapitalized starting 2021 (equity $9.5M to $31.4M); opened in Spartanburg in 2023; headquarters redomiciled to Spartanburg, SC on April 14, 2026. $400M assets at Q1 2026. Its four Georgia branches went to Palmetto Citizens FCU on Aug 1, 2026, leaving four South Carolina offices.',
    articleSlug: 'southern-bank-spartanburg-side-door',
    asOf: '2026-12-28',
  },
  {
    name: 'First City Bank',
    charterOrigin: 'Chartered July 2, 1945 (Georgia)',
    move: 'Relaunched in Alpharetta, GA in June 2026 by a group led by CEO Bob Koncerak after a $22M+ raise (The Bank Slate, June 1, 2026). FDIC BankFind lists it in Alpharetta with $58M in assets at Q3 2026.',
    asOf: '2026-12-28',
  },
  {
    name: 'Highlands Community Bank (Georgia Skyline Bank)',
    charterOrigin: 'Highlands Community Bank, Covington, VA: a Virginia charter established Sept 16, 2002, with $193M in assets at Q3 2026 (FDIC BankFind)',
    move: 'The organizers of Georgia Skyline Bank, a proposed Roswell, GA de novo that won FDIC conditional deposit insurance approval in December 2025, instead recapitalized Highlands in a deal that closed Sept 1, 2026, infusing $15M. The two run as separate brands under one bank, with Georgia Skyline opening a loan production office and full-service branch in Roswell (Banking Dive, Sept 8, 2026). Co-founder and president Ryan Floyd said recapitalizing the 24-year-old bank was a faster path than a new charter (American Banker, Sept 4, 2026).',
    asOf: '2026-12-28',
  },
  {
    name: 'OakNorth Bank, N.A.',
    charterOrigin: 'Community Unity Bank, Birmingham, MI: a Michigan state charter established June 26, 2023, with one office and $107M in assets at Q2 2026 (FDIC BankFind)',
    move: 'UK business lender OakNorth is merging Community Unity Bank into an interim national bank renamed OakNorth Bank, N.A., based in Birmingham, MI. OCC conditional approval Nov 19, 2026 (Corporate Decision #1396) requires an $80M capital injection from the parent at closing and a tier 1 leverage ratio of at least 11% for three years; the merger must close within six months. OakNorth said Nov 20, 2026 that the Federal Reserve had also approved the acquisition (Banking Dive, Nov 20, 2026). FDIC BankFind still listed the bank as Community Unity Bank, with $119M in assets at Q3 2026, as of Dec 28, 2026; we found no announcement that the merger has closed.',
    asOf: '2026-12-28',
  },
  {
    name: 'Ark Bank, N.A. (The First National Bank in Cooper)',
    charterOrigin: 'The First National Bank in Cooper, Cooper, TX: a national bank established Jan 15, 1891, the oldest bank in Delta County, with one office and $55M in assets at Q3 2026 (FDIC BankFind)',
    move: 'Ark Financial Holding, a Delaware company focused on digital banking and payments, agreed to buy the bank\'s holding company, Cooper Lake Financial Corp., and to inject capital for a technology overhaul (Pulse 2.0, June 2, 2026). OCC conditional approval Dec 18, 2026 (Corporate Decision #1401) covers a substantial change in the bank\'s asset composition and an operating subsidiary, Ark Fintech LLC, that will issue and redeem payment stablecoins under the GENIUS Act, including one named ArkUSD, and hold their reserves. The bank will be renamed Ark Bank, N.A. and keep its charter number, doing business locally as The First National Bank in Cooper. It cannot start the new business plan until the Federal Reserve approves the holding company deal and it closes, which must happen within six months. Proposed CEO Shawn W. Lim; current CEO Tim Gregory becomes president.',
    asOf: '2026-12-28',
  },
];

export const DE_NOVO_BANKS: DeNovoBank[] = [
  {
    name: 'Portrait Bank',
    location: 'Winter Park, FL (Orlando MSA)',
    status: 'open',
    statusDetail:
      'FDIC application Aug 27, 2025; conditional approval Feb 5, 2026; Florida charter granted June 29, 2026 (FDIC records list the bank as established June 22, 2026). Opened to the public Saturday, Sept. 19, 2026, after the article was published (Banking Dive, Sept. 22, 2026).',
    capital: '$43M raised from 256 investors (FDIC required $28.0M)',
    leadership: 'Founder and CEO Erik Weiner; CFO Jeff Jenkins, former Winter Park National Bank CFO. First new bank chartered in Orange County since 2008',
    techNotes: 'Charter announcement cites "agentic AI for real-time fraud detection." Core provider not yet public.',
    articleSlug: 'portrait-bank-winter-park-de-novo',
    asOf: '2026-12-28',
  },
  {
    name: 'New South Bank',
    location: 'Tampa, FL (Hillsborough County)',
    status: 'conditional-approval',
    statusDetail:
      'FDIC application notice published Apr 22, 2026. Florida OFR conditional approval Sept 1, 2026; FDIC deposit insurance approved with conditions Sept 28, 2026. The FDIC approval expires if insurance is not effective within one year.',
    capital: 'FDIC requires at least $25M initial paid-in capital (offering of 2.5M shares at $10)',
    leadership: 'Proposed chairman and CEO Kennard Page; proposed president and CFO Thomas Welsh',
    articleSlug: 'new-south-bank-tampa-de-novo',
    asOf: '2026-12-28',
  },
  {
    name: 'Glades Bank and Trust',
    location: 'Plantation, FL (Broward County)',
    status: 'application-pending',
    statusDetail: 'FDIC deposit insurance application received June 2, 2026; still pending on the FDIC list as of Dec 22, 2026. The bank says it plans to launch in the first quarter of 2027, pending regulatory approval (CSI/Apiture release, Oct 13, 2026).',
    capital: 'Reportedly raising $45M',
    leadership: 'Led by former Amerant executive Howard Levine',
    techNotes: 'Vendors named unusually early: CSI NuPoint core and Apiture digital and business banking (including treasury management), announced Oct 13, 2026 while the application is still pending. gladesbank.com registered Oct 9, 2025, eight months before filing.',
    articleSlug: 'glades-bank-broward-de-novo',
    asOf: '2026-12-28',
  },
  {
    name: 'Stark Bank, N.A.',
    location: 'Miami, FL',
    status: 'application-pending',
    statusDetail:
      'OCC national bank charter application filed July 15, 2026; FDIC deposit insurance application received Aug 10, 2026; pending as of Dec 22, 2026.',
    techNotes:
      'U.S. arm of Brazilian API-first business banking fintech Stark Bank. Filings describe a fully digital, business-only bank: treasury management, payments, corporate cards, merchant acquiring, business loans. No consumer products.',
    asOf: '2026-12-28',
  },
  {
    name: 'Itaú Bank, National Association',
    location: 'Miami, FL',
    status: 'conditional-approval',
    statusDetail:
      'FDIC deposit insurance application received Mar 16, 2026. OCC preliminary conditional approval Aug 14, 2026 (Corporate Decision #1386). FDIC deposit insurance approved with conditions in an order dated Dec 9, 2026 (FDIC order, posted on the FDIC decisions page by Dec 16); Itaú announced the approval Dec 10, and Federal Reserve approval is still pending (Bloomberg Línea, Dec 10, 2026). The application is off the FDIC pending lists dated Dec 15 and Dec 22. The FDIC consent expires one year from the order unless insurance is effective by then. The bank will take over substantially all assets, liabilities, staff and operations of Banco Itaú International, Itaú\'s Miami Edge Act corporation, and will open no branches during the de novo period (FDIC order and statement). Itaú expects the bank to start operating in the first months of 2027 (Wisevoter, Dec 10, 2026). Single Miami location serving Brazil- and Latin America-linked high-net-worth clients.',
    capital: 'FDIC and OCC require at least $507M in initial paid-in capital, provided through a reorganization with Banco Itaú International, and an 8% leverage ratio for the first three years (FDIC order, Dec 9, 2026)',
    leadership: "Proposed U.S. CEO Percy Moreira, head of Itaú's international private bank",
    asOf: '2026-12-28',
    statusChanged: '2026-12-14',
  },
  {
    name: 'Sezzle Bank, National Association',
    location: 'Las Vegas, NV',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Oct 22, 2026; pending as of Dec 22, 2026. Sezzle announced its OCC national bank charter application the same day and expects the OCC, Federal Reserve and FDIC reviews to take 12 to 18 months (Banking Dive, Oct 23, 2026). Planned checking and savings accounts for digitally native consumers.',
    techNotes:
      'Fintech parent: Minneapolis buy now, pay later lender Sezzle. It first sought a Utah industrial loan company license and switched to a national charter after new BNPL rules in New York, Illinois and Oregon (Banking Dive, Oct 23, 2026).',
    asOf: '2026-12-28',
    statusChanged: '2026-11-02',
  },
  {
    name: 'Dave Bank, National Association',
    location: 'Salt Lake City, UT',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Nov 16, 2026; pending as of Dec 22, 2026. Dave applied to the OCC and FDIC the same day and plans to apply to the Federal Reserve to become a bank holding company (Banking Dive, Nov 17, 2026). Planned consumer checking and savings, the ExtraCash short-term liquidity product and the Flex buy now, pay later card. On Dec 17, 2026 the National Community Reinvestment Coalition filed a comment letter with the OCC and FDIC saying it "cannot support their approval as currently proposed": it asks regulators to bar ExtraCash in its current form as a condition of any approval, citing the pending FTC lawsuit and consumer complaints about Dave, and to require a public CRA plan with goals above 1% of assets (NCRC, Dec 17, 2026).',
    leadership: 'Proposed president Anthony Sharett, Dave chief banking officer and most recently president of Pathward Financial (Banking Dive, Nov 17, 2026)',
    techNotes:
      'Fintech parent: neobank Dave, profitable since March 2024, with $315M in cash at Sept 30, 2026; it does not expect to raise new capital to form the bank. Members stay with partner bank Coastal Community Bank until the charter is approved (Banking Dive, Nov 17, 2026).',
    asOf: '2026-12-28',
    statusChanged: '2026-11-30',
  },
  {
    name: 'Corgi Bank, National Association',
    location: 'South Salt Lake, UT',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Nov 17, 2026; pending as of Dec 22, 2026. OCC national bank charter application dated Nov 17, 2026 (American Banker, from Bloomberg, Nov 18, 2026). Planned checking and savings, treasury services, credit cards, loans and lines of credit, with initial locations in San Francisco and New York if approved (Retail Banker International, Nov 19, 2026).',
    capital: 'At least $75M in initial capital planned (Retail Banker International, citing Bloomberg, Nov 19, 2026)',
    leadership: 'Proposed president Jason Wessling, former president and CEO of Pacific West Bank. General counsel Dave Stankiewicz, most recently director of the OCC\'s Office of Financial Technology (Corgi release via FF News, Dec 7, 2026)',
    techNotes:
      'Fintech parent: San Francisco AI-powered insurance company Corgi, founded in 2024, valued at about $7B, with about 300,000 insurance customers. It chose a national charter to offer products in all 50 states.',
    asOf: '2026-12-28',
    statusChanged: '2026-11-30',
  },
  {
    name: 'Highnote Bank, National Association',
    location: 'Reno, NV',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Nov 23, 2026; pending as of Dec 22, 2026. Highnote filed with the OCC for a national bank charter and with the FDIC the same week, calling the proposed bank "a national bank built for payments" (Banking Dive, Nov 25, 2026). Its adviser, Klaros Group, says the bank would offer the full range of financial services to businesses. The fourth 2026 Nevada filing, after Affirm, Upgrade and Sezzle; the FDIC approved Affirm Bank on Dec 10, 2026 (FDIC press release and decisions page).',
    leadership:
      'Tim Bogan to lead the bank; formerly chief risk officer, chief compliance officer and chief audit executive at LendingClub, including through its 2020 acquisition of Radius Bank (Banking Dive, Nov 25, 2026)',
    techNotes:
      'Fintech parent: Highnote, founded in 2020, a card issuing and payments platform that lets businesses issue payment cards, process payments, manage credit programs and move money in real time on one program. Clients named on its website include BNY, Lowe\'s and PingPong. Klaros Group and Davis Polk & Wardwell worked on the application (Banking Dive, Nov 25, 2026).',
    asOf: '2026-12-28',
    statusChanged: '2026-12-07',
  },
  {
    name: 'Ironman Unity Bank, N.A.',
    location: 'Marietta, GA (Cobb County)',
    articleSlug: 'ironman-unity-bank-cobb-de-novo',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Dec 7, 2026; pending on the FDIC list dated Dec 22, 2026. The only 2026 deposit insurance filing from Georgia on the FDIC list. Organizers have applied to open a national bank; the application was not immediately available (The Bank Slate, Dec 8, 2026). Capital and opening target not yet public. In 2023 the organizing group, Ironman Unity Resources Group, applied to buy Bank of Lumber City in Lumber City, GA; that bank was sold to another group and relaunched as First City Bank (see charter moves).',
    leadership: 'Jay Sheth would be the proposed chairman, according to his LinkedIn profile (The Bank Slate, Dec 8, 2026)',
    asOf: '2026-12-28',
    statusChanged: '2026-12-14',
  },
  {
    name: 'OneMain Bank',
    location: 'West Valley City, UT',
    status: 'conditional-approval',
    statusDetail:
      'FDIC deposit insurance application received Mar 13, 2025. FDIC approval with conditions Nov 17, 2026, the same day OneMain reported Utah Department of Financial Institutions approval of the industrial bank charter (OneMain 8-K, Nov 17, 2026). The FDIC approval expires if insurance is not effective within 12 months; OneMain expects the bank to open in about a year. The application dropped off the FDIC pending list dated Nov 24, 2026.',
    capital: 'FDIC requires at least $341M initial paid-in capital and a leverage ratio of at least 15%',
    leadership: 'President Lee Carter, formerly of UBS Bank USA and Zions Bank (OneMain release, Nov 17, 2026)',
    techNotes:
      'Parent: NYSE-listed consumer lender OneMain Holdings (Evansville, IN). The bank will originate unsecured personal loans, auto loans and credit cards, funded by brokered deposits and a nominal amount of retail savings, and sell most loans to OneMain within two days. No branches: OneMain retail offices are not bank branches. Because the parent has no consolidated federal supervision, the FDIC requires a Parent Company Agreement and a majority-independent bank board, and binds the bank to the 2023 CFPB consent order if it finances optional add-on products.',
    asOf: '2026-12-28',
    statusChanged: '2026-11-23',
  },
  {
    name: 'Upstart Bank, National Association',
    location: 'Wilmington, DE',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Mar 25, 2026; pending as of Dec 22, 2026. OCC preliminary conditional approval July 23, 2026 (Corporate Decision #1382). A fully digital consumer lender making unsecured personal, house-secured and auto-secured loans, funded at first through brokered and placement-network deposits.',
    capital: 'OCC requires at least $404.1M, a 12% tier 1 leverage ratio and a 15% total risk-based ratio for three years',
    leadership: 'Proposed CEO Annie Delgado, Upstart chief risk officer',
    techNotes: 'Fintech parent: Upstart Network moves its existing lending operations into the bank.',
    articleSlug: 'fintech-bank-charter-rush-2026',
    asOf: '2026-12-28',
  },
  {
    name: 'Revolut Bank US, N.A.',
    location: 'Stamford, CT',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Mar 5, 2026; pending as of Dec 22, 2026. OCC preliminary conditional approval Sept 2, 2026 (Corporate Decision #1390), excluding the retail foreign exchange business, which needs separate sign-off. Revolut targets a 2027 launch.',
    capital: 'OCC requires at least $95M and a 10% tier 1 leverage ratio for three years',
    techNotes: 'Fintech parent: Revolut serves U.S. customers through partner banks today.',
    articleSlug: 'fintech-bank-charter-rush-2026',
    asOf: '2026-12-28',
  },
  {
    name: 'OpenReserve Bank, National Association',
    location: 'Salt Lake City, UT',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Apr 13, 2026; pending as of Dec 22, 2026. OCC preliminary conditional approval Sept 2, 2026 (Corporate Decision #1389). Deposit and lending products with tokenized deposits, payments, treasury, digital asset services and a banking-as-a-service platform; no branches. The FDIC lists dated Nov 24, Dec 1, Dec 8, Dec 15 and Dec 22, 2026 show the same Apr 13 Salt Lake City application under the name "OpenRepublic Bank, National Association"; OCC records use OpenReserve.',
    capital: 'OCC requires at least $210M and a 12% tier 1 leverage ratio',
    techNotes: 'Plans a stablecoin-issuing subsidiary; that application had not been filed as of the OCC decision.',
    articleSlug: 'fintech-bank-charter-rush-2026',
    asOf: '2026-12-28',
  },
  {
    name: 'Mission Lane Bank, National Association',
    location: 'Richmond, VA',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Apr 20, 2026; pending as of Dec 22, 2026. OCC preliminary conditional approval Sept 25, 2026 (Corporate Decision #1394) for a credit card bank under the Competitive Equality Banking Act, focused on subprime credit cards. Mission Lane will move its card program to the bank over three years.',
    capital: 'OCC requires at least $35M and an 11% tier 1 leverage ratio for three years',
    techNotes: 'Fintech parent: card programs currently issued through partner banks TAB Bank and WebBank (Banking Dive, Sept 28, 2026).',
    articleSlug: 'fintech-bank-charter-rush-2026',
    asOf: '2026-12-28',
  },
  {
    name: 'Nubank, National Association',
    location: 'McLean, VA',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Oct 29, 2025; pending as of Dec 22, 2026. OCC conditional approval announced Jan 29, 2026, 121 days after the Sept 30, 2025 application. Planned deposit accounts, credit cards, lending and digital asset custody.',
    leadership: 'Co-founder Cristina Junqueira leads the U.S. bank; former Central Bank of Brazil president Roberto Campos Neto to chair the board',
    techNotes: 'Fintech parent: Nu Holdings, about 127M customers in Brazil, Mexico and Colombia.',
    articleSlug: 'fintech-bank-charter-rush-2026',
    asOf: '2026-12-28',
  },
  {
    name: 'Tidestone Bank',
    location: 'Coral Gables, FL',
    status: 'application-pending',
    statusDetail:
      'FDIC deposit insurance application received Mar 23, 2026; still on the FDIC pending list dated Dec 8, 2026, but gone from the lists dated Dec 15 and Dec 22, 2026. An applicant that leaves the list has been approved or has withdrawn. The FDIC decisions page shows no approval (latest action Dec 10, 2026, checked Dec 28), and we found no withdrawal announcement, so the outcome is unconfirmed.',
    asOf: '2026-12-14',
  },
  {
    name: 'Florida Bank of Finance',
    location: 'Coral Gables, FL',
    status: 'application-pending',
    statusDetail: 'FDIC deposit insurance application received Apr 16, 2026; pending as of Dec 22, 2026.',
    asOf: '2026-12-28',
  },
  {
    name: 'Private Bank & Trust',
    location: 'Gainesville, GA (Hall County)',
    status: 'open',
    statusDetail: 'FDIC deposit insurance approved with conditions Apr 3, 2026; FDIC records list the bank as opened Sept 28, 2026. First call report: $39.3M in total assets at Sept 30, 2026 (FDIC).',
    capital: 'FDIC required at least $19M net of organizational costs; organizers targeted at least $27M',
    leadership: 'President and CEO Gregory Barrett, formerly of Chattahoochee Bank of Georgia; chairman Brian Daniel',
    articleSlug: 'private-bank-trust-gainesville-de-novo',
    asOf: '2026-12-28',
  },
  {
    name: 'Nola Bank',
    location: 'New Orleans, LA',
    status: 'open',
    statusDetail:
      'FDIC deposit insurance approved Aug 11, 2025; final regulatory approval Sept 11, 2026; opened Sept 14, 2026, the eighth de novo to open nationally in 2026 (Banking Dive). First call report: $28.8M in total assets at Sept 30, 2026 (FDIC). Moved into its renovated headquarters at 1100 S. Carrollton Ave. after nearly three months in a temporary facility in the parking lot; ribbon cutting and open house set for Jan 27, 2027 (Nola Bank release, Dec 7, 2026).',
    capital: '$29.2M raised from investors',
    leadership: 'CEO Joe Omner; board chair Henry L. Coaxum Jr.',
    asOf: '2026-12-28',
  },
  {
    name: 'Echelon Bank',
    location: 'Clearwater, FL',
    status: 'open',
    statusDetail:
      'FDIC deposit insurance approved Jan 5, 2026; FDIC records list the bank as opened May 27, 2026. Earlier reporting, including our Glades Bank article, gave April 2026; the FDIC date supersedes it. First call report: $87.5M in total assets at Sept 30, 2026 (FDIC). CEO Rob Shaw said the bank had more than $101M in assets at Dec 7, 2026, including $25M in loans and about $71M in deposits, a size he had expected to reach by May 2027, its first anniversary. Three offices: headquarters in Feather Sound (Clearwater), Tarpon Springs and Tampa (2905 Bayshore Blvd.). Shaw aims to turn a profit closer to two years after opening than three, and would add a fourth Tampa Bay office only if he can recruit another team (Business Observer, Dec 17, 2026).',
    capital: '$23M minimum capital target reached January 2026',
    leadership: 'President and CEO Rob Shaw, formerly of USAmeriBank; chief banking officer Chris Kneer, who spent nearly 15 years at USAmeriBank and Valley Bank (Business Observer, Dec 17, 2026)',
    asOf: '2026-12-28',
  },
  {
    name: 'Solutions Plus Bank',
    location: 'Albertville, AL',
    status: 'open',
    statusDetail: 'FDIC records list the bank as established Dec 4, 2025.',
    asOf: '2026-12-28',
  },
  {
    name: 'BankMiami',
    location: 'Coral Gables, FL (Miami-Dade County)',
    status: 'open',
    statusDetail: 'Opened March 2025 (FDIC records list the bank as established Mar 17, 2025).',
    asOf: '2026-12-28',
  },
];

/** URL slug for a tracked bank: "Itaú Bank, National Association" -> "itau-bank". */
export function deNovoSlug(name: string): string {
  return deNovoShortName(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, 'and')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Name without the national-bank suffix: "Revolut Bank US, N.A." -> "Revolut Bank US". */
export function deNovoShortName(name: string): string {
  return name.replace(/,?\s+(National Association|N\.A\.)$/, '');
}

/** Two-letter state from a location like "Winter Park, FL (Orlando MSA)". */
export function deNovoState(location: string): string | undefined {
  return location.match(/,\s*([A-Z]{2})\b/)?.[1];
}

// Banks with enough sourced detail for their own page under /de-novo-watch:
// at least two of capital, leadership, tech notes and a deep-dive article.
// Rows with only a filing date stay on the tracker so no profile page is thin.
export const PROFILED_BANKS: DeNovoBank[] = DE_NOVO_BANKS.filter(
  (b) => [b.capital, b.leadership, b.techNotes, b.articleSlug].filter(Boolean).length >= 2,
);

export function getProfiledBank(slug: string): DeNovoBank | undefined {
  return PROFILED_BANKS.find((b) => deNovoSlug(b.name) === slug);
}
