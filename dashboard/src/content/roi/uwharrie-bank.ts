import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'uwharrie-bank',
  name: 'Uwharrie Bank',
  shortName: 'Uwharrie',
  fdicCert: 24919,
  auditDate: 'August 2026',
  stats: [
    { label: 'Total assets', value: '$1.23B (Q3 2026)' },
    { label: 'Branches', value: '10, Stanly/Cabarrus/Anson/Mecklenburg, NC' },
    { label: 'ROA', value: '1.14%' },
    { label: 'Online lending channels', value: '4 of 6' },
  ],
  volumes: {
    mortgage: { count: 220, source: 'Estimated from the 10-office Stanly County footprint', estimated: true },
    commercial: { count: 110, source: 'Estimated from FDIC call-report loan mix', estimated: true },
    consumer: { count: 70, source: 'Estimated from the 10-office footprint', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 800,
    source: 'Estimated from Census population growth in Stanly and Cabarrus counties, NC (Cabarrus County, adjacent to Charlotte, is the faster-growing of the two); not a bank-specific figure.',
  },
  intro:
    "Uwharrie Bank is the only commercial bank headquartered in Stanly County, NC, with loan-production offices reaching into Cabarrus and Mecklenburg counties toward Charlotte. The bank already runs real online application portals for mortgage, auto, personal loans, and deposit account opening. HELOC and business lending are the two exceptions: both dead-end at a contact form.",
  strategic: [
    {
      title: 'Two specific gaps in an otherwise solid stack',
      body: "Uwharrie already invested in self-serve infrastructure: a mortgage application portal (Home Hub), a loan portal for auto and personal loans, and a Fivision-hosted deposit account opening flow. HELOC and business lending are the exceptions, both routing to a pre-filled contact form instead of an application. Closing those two gaps completes a stack the bank has mostly already built.",
    },
    {
      title: 'Charlotte-adjacent branches face Charlotte-level digital competition',
      body: 'The loan-production offices reaching into Cabarrus and Mecklenburg counties put a portion of Uwharrie\'s pipeline in direct competition with national digital lenders on speed, even though the core franchise remains a rural, single-county bank by charter.',
    },
    {
      title: 'A 10-branch operation has little room for manual drag',
      body: 'At this scale, a few hours of manual document-chasing per file is a meaningful share of loan-ops capacity. Automated verification recovers that time without adding staff.',
    },
  ],
  sources:
    'uwharrie.com (personal-banking/mortgages, personal-banking/loans, business-banking/loans pages, reviewed August 2026); mymortgage.uwharrie.com, uwharrie.loanwebcenter.com, forms.fivision.com/uwharrie (application portal domains); FDIC BankFind cert #24919. Brand colors (#5C8118, #594A25) pulled from inline site styles, not an official brand guide.',
};

export default bank;
