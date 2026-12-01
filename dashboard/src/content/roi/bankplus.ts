import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'bankplus',
  name: 'BankPlus',
  shortName: 'BankPlus',
  fdicCert: 5903,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$8.28B' },
    { label: 'Branches', value: '75, Mississippi, Alabama & Louisiana' },
    { label: 'ROA', value: '1.40%' },
    { label: 'Online lending channels', value: '1 of 6 (mortgage only)' },
  ],
  volumes: {
    mortgage: { count: 1800, source: 'Estimated from the 75-branch, three-state footprint', estimated: true },
    commercial: { count: 1200, source: 'Estimated from FDIC call-report loan mix', estimated: true },
    consumer: { count: 500, source: 'Estimated from the 75-branch footprint', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 2500,
    source: 'Estimated from Census population trends across BankPlus\' Mississippi, Alabama, and Louisiana footprint; not a bank-specific figure.',
  },
  intro:
    "BankPlus has made American Banker's 'Best Banks to Work For' list for nine consecutive years, one of only seven U.S. banks with that full streak, real evidence of investment in staff experience. The borrower-facing digital experience hasn't kept pace: of six lending lines (mortgage, auto, personal, HELOC, business, and wealth management access), only mortgage has a real online application. The remaining five all route to 'meet with a banker' or a branch locator, and the deposit-account-opening link found on multiple pages did not load correctly when tested.",
  strategic: [
    {
      title: 'Nine years of "Best Banks to Work For" is worth extending to borrowers',
      body: "A bank that consistently invests in staff experience has the same incentive to modernize the borrower-facing side of lending. Right now that investment hasn't reached the loan application, where auto, personal, HELOC, and business borrowers all get the same instruction: visit a branch.",
    },
    {
      title: 'At 75 branches, an $8.3B bank still has a phone-call front door',
      body: 'Scale doesn\'t eliminate the labor problem, it multiplies it across 75 branches and their loan officers. Automating verification protects margin as growth (including the 2021 First Trust Corporation acquisition) continues to add branches and files.',
    },
    {
      title: 'The account-opening link needs a direct check',
      body: 'Multiple deposit-product pages link to an "Open an Account" portal that returned an error page when tested directly. If that\'s broken for real customers too, and not just an artifact of how it was tested, there may currently be no working self-serve path into the bank at all outside a mortgage refinance.',
    },
  ],
  sources:
    'bankplus.net (personal/borrow/home-mortgages, personal/borrow/auto-loans, personal/borrow/personal-loan, personal/borrow/home-equity-line, business/borrow/business-loans, wealth-management/services pages, reviewed August 2026); bankplus.mymortgage-online.com (mortgage application portal); apply.bankplus.net (deposit account link tested, returned an error page); FDIC BankFind cert #5903.',
};

export default bank;
