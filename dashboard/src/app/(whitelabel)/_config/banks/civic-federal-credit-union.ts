import type { WhiteLabelConfig } from '../types';

/**
 * Civic Federal Credit Union (formerly Local Government Federal Credit Union),
 * Raleigh, NC: the primary brand red #e61e28 is taken from the credit union's
 * logo (civicfcu.org /themes/custom/civiccu/assets/img/logo_2025.svg, read
 * December 2026). The site stylesheet could not be read, so the dark variant,
 * charcoal accent and neutrals are complements chosen for contrast, not copied
 * from Civic's CSS, and Inter stands in for the site typeface. Products mirror
 * what Civic offers on civicfcu.org (fingerprinted December 1, 2026): auto,
 * personal, HELOC (traditional and interest-only), mortgages through CUMA,
 * business term loans, share drafts, Select Savings and share certificates.
 * Rate teasers echo the "as low as" rates Civic advertised on December 1, 2026
 * and are illustrative for this demo, not offers. Membership is limited to
 * North Carolina local government employees, retirees, their families and
 * volunteers, so the account-opening flow confirms eligibility.
 */
export const civicFederalCreditUnion: WhiteLabelConfig = {
  slug: 'civic-federal-credit-union',

  defaultFlows: ['account_opening', 'rate_range', 'full_application', 'data_only'],

  branding: {
    name: 'Civic Federal Credit Union',
    shortName: 'Civic',
    wordmark: 'CIVIC',
    tagline: 'Member-owned by North Carolina local government',
    primary: '#e61e28',
    primaryDark: '#b8141c',
    accent: '#1f2933',
    bg: '#f6f6f7',
    surface: '#ffffff',
    text: '#1f2933',
    textMuted: '#5c6670',
    border: '#d3d6da',
    font: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    googleFont: 'Inter',
    radius: '8px',
  },

  purposes: [
    { value: 'vehicle', label: 'Buy or refinance a vehicle' },
    { value: 'debt-consolidation', label: 'Consolidate debt' },
    { value: 'home-improvement', label: 'Home improvement or renovation' },
    { value: 'buy-home', label: 'Buy or refinance a home' },
    { value: 'major-purchase', label: 'A major purchase or expense' },
    { value: 'business', label: 'Grow my business' },
    { value: 'everyday-banking', label: 'Join Civic and open an account' },
  ],

  products: [
    {
      id: 'auto',
      type: 'auto',
      label: 'Auto Loan',
      blurb: 'New and used vehicles from a dealer, with terms up to 96 months.',
      iconPath: 'M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0z M15 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0z M5 17H3v-6l2-5h11l4 5v6h-2',
      minAmount: 5000,
      maxAmount: 125000,
      defaultAmount: 30000,
      purposes: ['vehicle'],
      rateTeaser: 'Rates as low as 5.24% APR',
      disclosure: 'Rates shown are illustrative estimates for this demo, not an offer of credit. Subject to credit approval and collateral valuation.',
    },
    {
      id: 'personal',
      type: 'personal',
      label: 'Personal Loan',
      blurb: 'Unsecured funds with terms from 12 to 60 months.',
      iconPath: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
      minAmount: 1000,
      maxAmount: 35000,
      defaultAmount: 10000,
      purposes: ['debt-consolidation', 'major-purchase', 'home-improvement'],
      rateTeaser: 'Rates as low as 10.75% APR',
      disclosure: 'Rates shown are illustrative estimates for this demo, not an offer of credit. Subject to credit approval.',
    },
    {
      id: 'heloc',
      type: 'heloc',
      label: 'Home Equity Line of Credit',
      blurb: 'Traditional or interest-only lines against a home in NC, SC, VA or GA.',
      iconPath: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
      minAmount: 25000,
      maxAmount: 400000,
      defaultAmount: 75000,
      purposes: ['home-improvement', 'debt-consolidation', 'major-purchase'],
      rateTeaser: 'Variable rates as low as 7.00%',
      disclosure: 'This demo collects the same borrower data RAVEN gathers for verification. Rates and terms are illustrative and subject to approval and property valuation.',
    },
    {
      id: 'mortgage',
      type: 'mortgage',
      label: 'Mortgage',
      blurb: 'Fixed 15- and 30-year mortgages, with up to 97% financing on a primary home.',
      iconPath: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
      minAmount: 50000,
      maxAmount: 800000,
      defaultAmount: 300000,
      purposes: ['buy-home'],
      rateTeaser: 'Speak to a mortgage loan officer',
      disclosure: 'This demo collects the same borrower data RAVEN gathers for verification. A loan officer completes the mortgage application.',
    },
    {
      id: 'business',
      type: 'business',
      label: 'Business Term Loan',
      blurb: 'Secured and unsecured term loans for businesses operating two years or longer.',
      iconPath: 'M3 21h18 M5 21V7l8-4v18 M19 21V11l-6-3 M9 9v.01 M9 12v.01 M9 15v.01',
      minAmount: 1000,
      maxAmount: 1000000,
      defaultAmount: 100000,
      purposes: ['business'],
      rateTeaser: 'Custom business pricing',
      disclosure: 'Business requests are routed to the Civic business lending team. This demo captures owner and business basics plus financial verification. Civic membership is required.',
    },
    {
      id: 'share-draft',
      type: 'deposit',
      label: 'Share Draft Account',
      blurb: 'Join Civic and open everyday checking, funded in one sitting.',
      iconPath: 'M2 5h20v14H2z M2 10h20',
      minAmount: 25,
      maxAmount: 25000,
      defaultAmount: 100,
      purposes: ['everyday-banking'],
      rateTeaser: 'Membership starts with a Select Savings deposit',
      disclosure: 'New membership and share draft accounts are subject to identity verification and field of membership eligibility (North Carolina local government employees, retirees, family members and volunteers). Demo uses sample data; no real account is opened.',
      allowedFlows: ['account_opening'],
      webDefaultFlow: 'account_opening',
    },
    {
      id: 'share-certificate',
      type: 'deposit',
      label: 'Share Certificate',
      blurb: 'Lock in a fixed dividend rate for a set term.',
      iconPath: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
      minAmount: 500,
      maxAmount: 250000,
      defaultAmount: 10000,
      purposes: ['everyday-banking'],
      rateTeaser: 'Promotional terms available',
      disclosure: 'Dividend rate shown is illustrative for this demo, not an offer. Share certificates are subject to identity verification and early-withdrawal dividend penalties.',
      allowedFlows: ['account_opening'],
      webDefaultFlow: 'account_opening',
    },
  ],

  providerRouting: {
    auto: [
      { module: 'identity', provider: 'Socure', label: 'Verifying your identity' },
      { module: 'financial', provider: 'Plaid', label: 'Connecting your bank account', interactive: true },
      { module: 'employment', provider: 'Truework', label: 'Verifying income & employment' },
      { module: 'credit', provider: 'Experian', label: 'Checking your credit profile' },
    ],
    personal: [
      { module: 'identity', provider: 'Socure', label: 'Verifying your identity' },
      { module: 'financial', provider: 'Plaid', label: 'Connecting your bank account', interactive: true },
      { module: 'employment', provider: 'Truework', label: 'Verifying income & employment' },
      { module: 'credit', provider: 'Experian', label: 'Checking your credit profile' },
    ],
    heloc: [
      { module: 'identity', provider: 'Socure', label: 'Verifying your identity' },
      { module: 'financial', provider: 'Plaid', label: 'Connecting your bank account', interactive: true },
      { module: 'employment', provider: 'Truework', label: 'Verifying income & employment' },
      { module: 'residence', provider: 'Melissa', label: 'Valuing your property' },
      { module: 'credit', provider: 'Experian', label: 'Checking your credit profile' },
    ],
    mortgage: [
      { module: 'identity', provider: 'Socure', label: 'Verifying your identity' },
      { module: 'financial', provider: 'Plaid', label: 'Connecting your bank account', interactive: true },
      { module: 'employment', provider: 'Truework', label: 'Verifying income & employment' },
      { module: 'residence', provider: 'Melissa', label: 'Pulling property details' },
      { module: 'credit', provider: 'Experian', label: 'Checking your credit profile' },
    ],
    business: [
      { module: 'identity', provider: 'Socure', label: 'Verifying owner identity' },
      { module: 'contact', provider: 'FullContact', label: 'Confirming business contact' },
      { module: 'financial', provider: 'Plaid', label: 'Connecting your business accounts', interactive: true },
      { module: 'credit', provider: 'Experian', label: 'Checking credit profile' },
    ],
    'share-draft': [
      { module: 'identity', provider: 'Socure', label: 'Verifying your identity' },
      { module: 'employment', provider: 'Truework', label: 'Confirming local government eligibility' },
      { module: 'contact', provider: 'Socure', label: 'Confirming contact details' },
      { module: 'financial', provider: 'Plaid', label: 'Linking your funding account', interactive: true },
    ],
    'share-certificate': [
      { module: 'identity', provider: 'Socure', label: 'Verifying your identity' },
      { module: 'contact', provider: 'Socure', label: 'Confirming contact details' },
      { module: 'financial', provider: 'Plaid', label: 'Linking your funding account', interactive: true },
    ],
  },

  rateCard: {
    auto: {
      defaultTermMonths: 60,
      tiers: [
        { label: 'Excellent credit', minScore: 760, terms: [
          { termMonths: 48, apr: 0.0524 }, { termMonths: 60, apr: 0.0524 }, { termMonths: 72, apr: 0.0524 }, { termMonths: 84, apr: 0.0625 },
        ] },
        { label: 'Strong credit', minScore: 700, terms: [
          { termMonths: 48, apr: 0.0649 }, { termMonths: 60, apr: 0.0674 }, { termMonths: 72, apr: 0.0699 }, { termMonths: 84, apr: 0.0774 },
        ] },
        { label: 'Good credit', minScore: 660, terms: [
          { termMonths: 48, apr: 0.0849 }, { termMonths: 60, apr: 0.0874 }, { termMonths: 72, apr: 0.0899 }, { termMonths: 84, apr: 0.0974 },
        ] },
      ],
      fallbackTerms: [
        { termMonths: 48, apr: 0.1149 }, { termMonths: 60, apr: 0.1199 }, { termMonths: 72, apr: 0.1249 }, { termMonths: 84, apr: 0.1299 },
      ],
    },
    personal: {
      defaultTermMonths: 48,
      tiers: [
        { label: 'Excellent credit', minScore: 760, terms: [
          { termMonths: 36, apr: 0.1075 }, { termMonths: 48, apr: 0.1075 }, { termMonths: 60, apr: 0.1075 },
        ] },
        { label: 'Strong credit', minScore: 700, terms: [
          { termMonths: 36, apr: 0.1275 }, { termMonths: 48, apr: 0.1299 }, { termMonths: 60, apr: 0.1325 },
        ] },
        { label: 'Good credit', minScore: 660, terms: [
          { termMonths: 36, apr: 0.1575 }, { termMonths: 48, apr: 0.1599 }, { termMonths: 60, apr: 0.1625 },
        ] },
      ],
      fallbackTerms: [
        { termMonths: 36, apr: 0.1775 }, { termMonths: 48, apr: 0.1790 }, { termMonths: 60, apr: 0.1800 },
      ],
    },
  },

  coreSync: {
    system: 'unknown',
    displayName: 'Core system not publicly disclosed',
    mode: 'mock',
  },

  loTeam: {
    name: 'Civic Lending',
    title: 'Consumer & Business Lending',
  },
};

export default civicFederalCreditUnion;
