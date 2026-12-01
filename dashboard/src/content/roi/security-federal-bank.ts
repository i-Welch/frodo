import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'security-federal-bank',
  name: 'Security Federal Bank',
  shortName: 'Security Federal',
  articleSlug: 'security-federal-bank-cdfi-rate-rebound-aiken',
  articleTitle: 'Security Federal Bank: CDFI Giant Navigating the Rate Rebound',
  fdicCert: 31100,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '$1.62B (Q3 2026)' },
    { label: 'ROA', value: '0.86%' },
    { label: 'NIM', value: '3.30%' },
    { label: 'Branch count', value: '19' },
  ],
  volumes: {
    mortgage: { count: 450, source: 'Estimated from Aiken MLS 2024 sales volume (3,321 transactions) and estimated 13-15% bank market share across 19-branch footprint spanning Aiken/Augusta/Columbia markets. Residential RE book of $222M at ~$185K avg balance implies ~1,200 loans in portfolio; annual origination flow estimated at 450. HMDA filer data not directly accessible.', estimated: true },
    commercial: { count: 520, source: 'FDIC call report Q1 2026 (CERT 31100): LNRERES $222.2M, LNLSNET $667.5M, LNCI $35.5M, LNCON $22.7M. Aiken MLS 2024 sales data: 3,321 homes sold at median $289,900.', estimated: true },
    consumer: { count: 900, source: 'FDIC call report Q1 2026 (CERT 31100): LNRERES $222.2M, LNLSNET $667.5M, LNCI $35.5M, LNCON $22.7M. Aiken MLS 2024 sales data: 3,321 homes sold at median $289,900.', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 1200,
    source: 'Aiken County net population growth of ~2,200 residents/year (2023-2024 Census estimates) at 2.5 persons per household = ~880 new households in Aiken County. Adding partial coverage of Richmond County GA (Augusta metro) and Lexington/Richland Counties SC (Columbia metro) where bank has branches, total footprint estimated at 1,200 new households/year.',
  },
  intro: 'Security Federal serves a three-city corridor: Aiken SC (retirement/quality-of-life destination with 1.67% annual population growth), Augusta GA (anchored by Savannah River Site nuclear complex employing 10,000+, Fort Eisenhower (formerly Fort Gordon) and Army Cyber Command, and Augusta University Medical Center), and greater Columbia SC suburbs. The Aiken-Augusta market is a steady in-migration destination attracting retirees, federal workers, and defense contractors. Aiken County grew by 7,962 residents (4.71%) between 2020-2023, outpacing the national average. Home sales totaled 3,321 in 2024 with median price $289,900. The borrower base skews toward first-time buyers, LMI households, and federal/government employees - all groups who benefit from CDFI-flexible underwriting but who also take longer to document through manual processes.',
  strategic: [
    {
      title: 'CDFI Mission Means Complex Borrowers - and Mountains of Paper',
      body: "As what it calls South Carolina's largest certified bank CDFI, Security Federal is explicitly chartered to serve LMI borrowers, first-time homebuyers, and underbanked households across the Aiken-Augusta corridor. These borrowers often have non-standard income sources: gig work, seasonal employment, multiple part-time jobs, or self-employment income that requires more documentation than a W-2 employee. Manual document collection for these files can run two to three times longer than a conventional loan file, adding days or weeks to closing timelines. RAVEN's automated income and employment verification pulls directly from payroll providers and financial institutions, cutting verification time from weeks to minutes regardless of income complexity. For a mission-driven lender competing on personalized service, faster closings mean more borrowers served with the same loan officer headcount.",
    },
    {
      title: 'A Growing Market Demands Faster Throughput Without More Headcount',
      body: 'Aiken County added over 7,900 residents between 2020 and 2023, growing at nearly five times the national rate, driven by retirees from the Northeast and mid-Atlantic, federal workers at Savannah River Site, and remote workers drawn by home prices well below major metros. That growth translated to 3,321 home sales in 2024, up 9.5% year over year, putting steady pressure on Security Federal\'s mortgage team across all 19 branches. With an efficiency ratio still running above 71%, the bank cannot simply hire its way to faster throughput without further compressing returns. RAVEN\'s verification layer reduces the manual document-chasing work that consumes loan processor time, allowing the existing team to handle higher origination volume in the same number of hours. For a community bank still adding offices in Augusta and Columbia, that capacity headroom matters.',
    },
    {
      title: 'ICE LOS Is In Place - The Verification Layer Is the Missing Piece',
      body: "Security Federal already operates on ICE Mortgage Technology for its mortgage origination workflow, meaning the core LOS infrastructure is modern and integration-ready. What the bank's mortgage portal does not show is any automated income, asset, or employment verification - no open banking connectivity, no direct payroll data pulls, no Day 1 Certainty or equivalent. That gap means loan officers and processors are still chasing pay stubs, bank statements, and employer phone calls manually after borrowers submit their applications online. RAVEN connects directly to the ICE ecosystem and financial data rails, inserting automated VOI, VOE, and VOA at the point of application without requiring a platform migration. For a bank that has already invested in modern origination technology, RAVEN is the logical next layer - not a rip-and-replace, but a targeted automation of the most time-consuming step in the file.",
    },
  ],
  sources: 'FDIC API institutions endpoint CERT 31100, FDIC API financials endpoint CERT 31100 Q1 2026 through Q2 2025, securityfederalbank.com homepage, securityfederalbank.com/about-us, securityfederalbank.com/careers, sfb-mortgage.securityfederalbank.com (ICE Mortgage Technology platform), Aiken MLS aikenmls.com 2024-2026 market stats, WRDW Aiken population boom article July 2024, Neilsberg Aiken County population by year, USAFacts Aiken County population data, Savannah River Site DOE employment data, SEC EDGAR Security Federal Corp 10-K FY2024 (sfdl20241231_10k.htm - 403 restricted), Security Federal Corp 10-K PDF securityfederalbank.com/assets/files/NCD4lBp9/10-K_2025.pdf, worldpopulationreview.com Aiken County 2026',
};

export default bank;
