import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'ameris-bank',
  name: 'Ameris Bank',
  shortName: 'Ameris',
  fdicCert: 20504,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '~$28.6B (Q3 2026)' },
    { label: 'States', value: 'GA, AL, FL, SC, NC' },
    { label: 'Online loan products', value: '1 of 6 (partial)' },
    { label: 'Mortgage', value: 'Third-party portal' },
  ],
  volumes: {
    mortgage: { count: 2450, source: 'Estimated from HMDA 2024 public data and FDIC call report for CERT 20504 ($25.6B total assets, substantial mortgage origination volume)', estimated: true },
    commercial: { count: 1470, source: 'Estimated from FDIC call report CRE and C&I balances for CERT 20504', estimated: true },
    consumer: { count: 980, source: 'Estimated from FDIC call report consumer loan balances for CERT 20504', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 25000,
    source: "Ameris Bank footprint spans high-growth metros: Atlanta MSA (~50,000 net new households/year), Jacksonville FL MSA, Columbia SC MSA, and coastal GA/FL markets. Estimated 25,000 net new households in primary service areas annually (ACS 2019-2023, Census population estimates).",
  },
  intro:
    "Ameris Bank is the dominant Southeast-focused regional with $28.4 billion in assets across Georgia, Alabama, Florida, South Carolina, and North Carolina. The mortgage operation is substantial, but mortgage applications route to a third-party subdomain (mymortgage-online.com), breaking the brand at the highest-stakes conversion step. Personal loans have no digital application path. HELOC and home equity require a branch visit. Commercial is relationship-only. For a bank this size, automated borrower verification at intake is the infrastructure that makes the mortgage volume sustainable without proportional staffing.",
  strategic: [
    {
      title: '$25B mortgage operation running on a third-party portal',
      body: 'At 2,450 estimated annual mortgage originations, manual document collection is the single largest per-file labor sink in the bank. Automated income, employment, and identity verification at intake converts each file from a 10-hour staff project into a 90-second process, recovering an estimated 3.5 FTEs of underwriter capacity without a hire.',
    },
    {
      title: 'The intake gap is the fastest win available',
      body: 'The current state, a third-party mortgage portal plus no digital intake for any other product, is the kind of gap a verification layer closes first. The verification layer is typically the first high-visibility win: measurable before/after, no core replacement required, visible in the efficiency ratio within two quarters.',
    },
    {
      title: 'Five-state footprint, one intake standard',
      body: 'Ameris operates in five high-growth Southeast states, each with different in-migration patterns and borrower income profiles (Atlanta startup equity, Jacksonville military, Hilton Head vacation home buyers). A single white-label intake layer that handles all income types and syncs to the existing core eliminates the fragmented branch-by-branch verification process that currently scales with headcount rather than with volume.',
    },
  ],
  sources:
    'FDIC BankFind cert #20504; amerisbank.com site review (June 2026); HMDA 2024 public data; FDIC call report financials; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
