import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'united-bank',
  name: 'United Bank',
  shortName: 'United Bank',
  fdicCert: 22858,
  auditDate: 'October 2026',
  stats: [
    { label: 'Total assets', value: '~$34.2B (Q3 2026)' },
    { label: 'States', value: 'WV, VA, OH, MD, PA, NC, SC' },
    { label: 'Online loan products', value: '2 of 6 (partial)' },
    { label: 'HQ', value: 'Charleston, WV' },
  ],
  volumes: {
    mortgage: { count: 2900, source: 'Estimated from HMDA 2024 public data and FDIC call report for CERT 22858 (~$33.6B total assets, substantial mortgage origination across multi-state footprint)', estimated: true },
    commercial: { count: 1700, source: 'Estimated from FDIC call report CRE and C&I balances for CERT 22858', estimated: true },
    consumer: { count: 1100, source: 'Estimated from FDIC call report consumer loan balances for CERT 22858', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 15000,
    source: 'United Bank footprint includes Charlotte MSA (fast-growing), Richmond VA MSA, and expanding NC/SC markets. Estimated 15,000 net new households in primary growth markets annually (ACS 2019-2023, Census population estimates).',
  },
  intro:
    "United Bank is the primary subsidiary of United Bankshares, one of the largest bank holding companies headquartered in West Virginia with about $33.6 billion in bank assets across eight states, including Georgia after its January 2025 acquisition of Piedmont Bancorp. The Charlotte, NC office reflects the bank's southward growth push into the fastest-expanding markets in the Mid-Atlantic. The bank has an online mortgage application but no automated income or property verification embedded in the flow: borrowers submit and then wait for manual document collection to begin. Personal and auto lending have no online application, HELOC has no standalone path, and commercial is entirely relationship-based. At $33.6B, the friction cost of manual verification is measured in weeks of underwriter time per quarter.",
  strategic: [
    {
      title: 'Mortgage volume without embedded verification is a capacity trap',
      body: 'At an estimated 2,900 annual mortgage originations, the difference between manual document collection and automated verification is roughly 29,000 staff-hours per year in the expected scenario. That is 14+ full-time positions in underwriting support that the bank currently funds through headcount rather than automation. RAVEN replaces document chasing with a single verified file delivered at intake.',
    },
    {
      title: 'Charlotte expansion demands digital-first acquisition',
      body: "United Bank's Charlotte office targets a market where Bank of America, Truist, and Wells Fargo set the digital baseline. In-migrants choosing a bank in the Charlotte MSA make that choice on digital experience before they ever visit a branch. A bank that offers an apply button that still requires a follow-up document email is not competing with Rocket Mortgage or Better.com for that borrower.",
    },
    {
      title: 'A digital strategy team is already in place',
      body: 'United has had an SVP and Director of Digital Strategy since 2020 and a Charlotte-based digital strategy team. Converting that mandate into a measurable outcome means automating the borrower verification workflow: income, identity, employment, and assets captured in 90 seconds at intake, verified file synced to the core on submission. That is the deliverable a digital strategy mandate requires, and it is the first place the efficiency ratio improves.',
    },
  ],
  sources:
    'FDIC BankFind cert #22858; bankwithunited.com site review (June 2026); United Bankshares 10-K (FY2025); HMDA 2024 public data; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
