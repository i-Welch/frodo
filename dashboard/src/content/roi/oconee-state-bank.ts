import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';

const bank: BankRoiInput = {
  slug: 'oconee-state-bank',
  name: 'Oconee State Bank',
  shortName: 'Oconee State',
  fdicCert: 18143,
  auditDate: 'June 2026',
  stats: [
    { label: 'Total assets', value: '~$640M' },
    { label: 'FDIC cert', value: '18143' },
    { label: 'Online loan products', value: '1 of 6 (mortgage pre-qualification)' },
    { label: 'Market', value: 'Oconee County, GA (Athens MSA)' },
  ],
  volumes: {
    mortgage: { count: 200, source: 'Estimated from HMDA 2024 public data and FDIC call report loan portfolio composition for CERT 18143', estimated: true },
    commercial: { count: 80, source: 'Estimated from FDIC call report CRE and C&I balances for CERT 18143', estimated: true },
    consumer: { count: 300, source: 'Estimated from FDIC call report consumer loan balances for CERT 18143', estimated: true },
  },
  market: {
    newHouseholdsPerYear: 2000,
    source: 'Oconee County GA adds approximately 1,800-2,200 new households annually driven by Athens MSA growth and UGA-adjacent in-migration (ACS 2019-2023, Census population estimates).',
  },
  intro:
    "Oconee State Bank is the hometown lender for one of Georgia's fastest-growing suburban counties, anchored by the University of Georgia and the Athens tech and research corridor. Oconee County has grown 32% over the past decade with no signs of slowing: new residential construction, professional in-migration from Athens, and retirees from metro Atlanta choosing the Watkinsville-Bogart corridor for affordability and quality of life. Despite a clean, modern site and a 70-year brand, none of the bank's lending products have a digital application path. All intake is phone or branch. At $640M and growing, manual verification is already the capacity bottleneck.",
  strategic: [
    {
      title: 'Athens MSA growth demands a digital front door',
      body: 'Oconee County added more than 10,000 residents in the 2020s, nearly all from in-migration. These borrowers arrive with existing banking relationships in other markets and choose their new bank based on digital experience first. A bank with no apply button loses the first-touch comparison to any lender that has one, including national brands with zero local presence.',
    },
    {
      title: 'An innovation executive is already in place',
      body: "In April 2023 the bank named John Davis EVP, Chief Innovation and Technology Officer, and account opening has since moved online to a bank-branded subdomain. Lending is the next step: outside the Remarkable Mortgage pre-qualification page, no loan product can be started online. A verify-as-you-go intake is the most measurable project that role can deliver for lending.",
    },
    {
      title: 'University and tech workforce means complex income profiles',
      body: "Borrowers in the Athens corridor include UGA faculty on 9-month contracts, self-employed professionals, and commuters with income from more than one source. These profiles fail manual document chasing and are exactly the applicants RAVEN's automated income and employment verification resolves quickly.",
    },
  ],
  sources:
    'FDIC BankFind cert #18143; oconeestatebank.com site review (June 2026); ACS 2019-2023 Oconee County GA; Census population estimates; MBA Quarterly Mortgage Bankers Performance Report (2025); BLS OEWS (2025).',
};

export default bank;
