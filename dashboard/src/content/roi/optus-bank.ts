import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'optus-bank',
  name: 'Optus Bank',
  shortName: 'Optus',
  articleSlug: 'optus-bank-cdfi-columbia-growth',
  articleTitle: 'Optus Bank Grew From $65 Million to $764 Million. Now Comes M&F',
  fdicCert: 35241,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$764M (Q2 2026)' },
    { label: 'ROA', value: '0.95% (1H 2026); 1.11% (FY2025)' },
    { label: 'NIM', value: '2.71% (1H 2026)' },
    { label: 'Branch count', value: '2' },
  ],
  volumes: {
    mortgage: { count: 15, source: 'Optus does not appear on the HMDA filer lists for 2024 or 2025, and its one-to-four family residential book was $14.0M at Q2 2026 (FDIC call report), so annual mortgage originations are small; estimated', estimated: true },
    commercial: { count: 130, source: 'FDIC Call Report CERT 35241, Q2 2026: C&I $147M, nonfarm nonresidential CRE $198M, construction $53M; estimated from loan mix', estimated: true },
    consumer: { count: 520, source: 'FDIC Call Report CERT 35241, Q2 2026: consumer loans $23.6M; estimated from balance and typical consumer loan size and life', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1600,
    source: 'Richland County SC total population ~422K (2024 Census/ACS), ~168K households at 2.48 persons/household avg, annual population growth rate 0.96% per World Population Review 2026. New residents ~4,050/yr at 2.48/household = ~1,630 new households/year. Rounded to 1,600 reflecting Optus\'s 2-branch footprint concentrated in Columbia/Richland County.',
  },
  intro: "Optus Bank grew from $65M in assets at year-end 2018 to $764M at June 30, 2026, with two branches in Columbia, SC and 46 employees. It is a commercial lender: nonfarm nonresidential CRE ($198M) and C&I ($147M) dominate a $456M loan book, and one-to-four family residential is just $14M. In July 2026 it agreed to merge with M&F Bancorp of Durham, NC, creating a $1.27B CDFI with 10 branches across both Carolinas, expected to close in Q4 2026.",
  strategic: [
    {
      title: 'Verification Friction Is the Bottleneck for LMI Borrowers',
      body: "Optus Bank's core borrowers, low-to-moderate income and minority households in the Columbia metro, are exactly the population most likely to have non-traditional income documentation: gig work, cash wages, multiple part-time jobs, or SSI. Manual document collection for these borrowers is slower, more error-prone, and more likely to cause application abandonment than for conventional wage earners. RAVEN's permissioned open-banking income and employment verification pulls payroll and bank-transaction data directly from the source, eliminating the back-and-forth phone calls and fax requests that drive up loan officer hours on files that are already complex. For a two-branch bank with 46 employees and a commercial-heavy book, shaving even two hours of manual verification per file translates directly into capacity for more loans and better service to the underserved borrowers Optus was built to help.",
    },
    {
      title: '$764M in Assets, Two Branches, Two States Next: RAVEN Extends the Reach',
      body: "Optus has grown from $65M to $764M in assets with only two physical locations in Columbia, meaning its loan officers already serve borrowers across the state through CDFI network relationships, referrals, and online inquiries. Without a digital verification workflow, every out-of-branch loan still requires borrowers to drive in, fax documents, or email sensitive files in uncontrolled formats. RAVEN enables a fully remote borrower experience where income, employment, and asset verification happens in minutes through a mobile-first consent flow, not a trip to Gervais Street. This matters more after the M&F merger takes the bank past $1.2B and into North Carolina: it needs operational leverage, not just more headcount, to hold its efficiency ratio (55.8% in 1H 2026) across 10 branches in two states.",
    },
    {
      title: 'Mission-Aligned Data: CDFI Reporting Needs Richer Loan-File Inputs',
      body: "As a Treasury-certified CDFI and MDI, Optus Bank must demonstrate community impact in its grant reporting, ECIP compliance disclosures, and CRA exam documentation. Richer verified data at origination (income levels, employment sectors, asset levels of underserved borrowers) feeds directly into that impact narrative and makes regulatory exams smoother. RAVEN's verification reports produce structured, auditable outputs that document borrower financial profiles at the time of application, exactly the kind of granular evidence CDFI funders and bank examiners want to see. For a bank whose entire funding model depends on maintaining credible impact metrics for PayPal, Citi, and Treasury, clean borrower-level data is not just an operational convenience but a strategic asset.",
    },
  ],
  sources: 'FDIC Institutions and Financials APIs (CERT 35241; year-end 2018 to Q2 2026); FFIEC HMDA filer lists 2024 and 2025 (no Optus filing); optus.bank (consumer-loans, lending-options, sign-up), reviewed October 2026; American Banker and The Charlotte Post on the Optus Financial and M&F Bancorp merger (July 2026); Post and Courier and Columbia Business Report on the PayPal deposit (August 2020) and 2021 investments; World Population Review (Richland County 2026); Optus Bank Impact Report 2023',
};

export default bank;
