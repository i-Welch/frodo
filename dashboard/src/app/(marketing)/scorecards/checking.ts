import { CHECKING_ROWS, CHECKING_UNPUBLISHED, CHECKING_UPDATED } from './checking-data';
import { accessScore, clamp10, yesNo } from './scoring';
import type { CheckingFacts, ProductRow, ProductType } from './types';

type Row = ProductRow<CheckingFacts>;

const pct = (n: number | null) => (n === null ? 'Not published' : `${n.toFixed(2)}%`);
const money = (n: number | null) => (n === null ? 'Not published' : n === 0 ? '$0' : `$${n % 1 === 0 ? n.toLocaleString('en-US') : n.toFixed(2)}`);
const yn = (v: boolean | null) => (v === null ? 'Not stated' : v ? 'Yes' : 'No');

/** Monthly cost: the maintenance fee and how hard it is to avoid. */
export function costScore(f: CheckingFacts): number | null {
  if (f.monthlyFee === null) return null;
  let s: number;
  if (f.monthlyFee === 0) s = 10;
  else if (f.waive === 'easy') s = 8;
  else if (f.waive === 'direct-deposit')
    s = f.waiveDirectDeposit === null ? 6 : f.waiveDirectDeposit <= 500 ? 8 : f.waiveDirectDeposit <= 1_000 ? 7 : 6;
  else if (f.waive === 'balance' && f.waiveBalance !== null)
    s = f.waiveBalance <= 500 ? 7.5 : f.waiveBalance <= 1_500 ? 6.5 : f.waiveBalance <= 5_000 ? 5 : 3;
  else if (f.waive === 'linked-account') s = 5;
  else s = f.monthlyFee <= 5 ? 4 : 2;
  if ((f.minOpen ?? 0) >= 500) s -= 1;
  else if ((f.minOpen ?? 0) >= 100) s -= 0.5;
  return clamp10(s);
}

/** Overdraft and returned-item fees, with credit for a fee-free overdraft cushion. */
export function overdraftScore(f: CheckingFacts): number | null {
  if (f.overdraftFee === null) return null;
  const worst = Math.max(f.overdraftFee, f.nsfFee ?? f.overdraftFee);
  const base = worst === 0 ? 8 : worst <= 15 ? 6 : worst <= 25 ? 4 : worst <= 32 ? 2.5 : 1.5;
  const buffer = f.overdraftBuffer ?? 0;
  return clamp10(base + (buffer >= 100 ? 2 : buffer >= 25 ? 1 : 0));
}

/** Everyday use: fee-free ATMs, other ATMs, person-to-person payments, deposits and early pay. */
export function everydayScore(f: CheckingFacts): number {
  const n = f.freeAtms;
  const network = n === null ? 1 : n >= 40_000 ? 3 : n >= 10_000 ? 2.5 : n >= 1_000 ? 2 : n > 0 ? 1.5 : 0;
  const r = f.atmRefund;
  const other =
    r === 'unlimited' ? 2 : r !== null && r >= 10 ? 1.5 : f.outOfNetworkAtmFee === 0 ? 1 : f.outOfNetworkAtmFee !== null && f.outOfNetworkAtmFee <= 2.5 ? 0.5 : 0;
  return clamp10(
    network + other + yesNo(f.instantTransfers) + yesNo(f.mobileCheckDeposit, 1) + yesNo(f.cashDeposit, 1) + yesNo(f.earlyDirectDeposit, 1),
  );
}

/** The best interest a $10,000 balance can earn, with or without a condition. */
export function interestPoints(f: CheckingFacts): number {
  if (f.apy === null && f.conditionalApy === null) return 0.5;
  const best = Math.max(f.apy ?? 0, f.conditionalApy ?? 0);
  return best >= 1 ? 2 : best >= 0.1 ? 1 : best > 0 ? 0.5 : 0;
}

function feeLine(f: CheckingFacts): string {
  if (f.monthlyFee === null) return 'Not published';
  if (f.monthlyFee === 0) return '$0';
  return `${money(f.monthlyFee)}${f.waive === 'not-waivable' ? '' : ', can be waived'}`;
}

export const CHECKING: ProductType<CheckingFacts> = {
  slug: 'checking',
  label: 'Checking accounts',
  singular: 'checking account',
  updated: CHECKING_UPDATED,
  rows: CHECKING_ROWS,
  required: ['cost', 'overdraft'],
  criteriaSummary: 'monthly cost, overdraft fees, everyday use, in-person access and protections',
  standout: {
    key: 'cost',
    label: 'Best with no monthly fee',
    question: 'Which checking account is best with no monthly fee at all?',
    answer: (name, row) =>
      `${name} is the highest-scoring ${row.facts.monthlyFee === 0 ? 'checking account with no monthly fee' : 'checking account on monthly cost'}, per its own pages as checked on ${row.asOf}.`,
  },
  bigBankNote: (row) =>
    `The big five score well on in-person access, but their everyday accounts charge a monthly fee unless you meet a waiver (${row.name}: ${feeLine(row.facts)}, overdraft fee ${money(row.facts.overdraftFee)}), while most online banks charge neither.`,
  unpublishedNoun: 'checking fee schedule',
  criteria: [
    {
      key: 'cost',
      label: 'Monthly cost',
      description:
        'The monthly maintenance fee and how easy it is to avoid: no fee scores best, then fees waived by an easy step such as eStatements or a few debit purchases, then a small direct deposit or balance, then fees that need a large balance or another account. A high opening deposit costs a little.',
      score: (r) => costScore(r.facts),
    },
    {
      key: 'overdraft',
      label: 'Overdraft fees',
      description:
        'What it costs to overspend: the fee for each overdraft paid and each item returned unpaid. No overdraft or returned-item fees scores best, and a fee-free overdraft cushion (such as SpotMe or a $50 buffer) earns extra credit.',
      score: (r) => overdraftScore(r.facts),
    },
    {
      key: 'everyday',
      label: 'Everyday use',
      description:
        'How the account works day to day: the size of the fee-free ATM network, fees and refunds at other ATMs, Zelle or another person-to-person payment service, mobile check deposit, cash deposits and paychecks up to two days early.',
      score: (r) => everydayScore(r.facts),
    },
    {
      key: 'access',
      label: 'In-person access',
      description:
        'Branches in the state you are looking at, from FDIC and credit union branch data. Where an institution has no branches, it is scored on how you reach a person: 24/7 phone support scores best, then 24/7 chat, extended hours and business hours. The Southeast view averages the four states.',
      score: (_r, inst, state) => accessScore(inst, state),
    },
    {
      key: 'protections',
      label: 'Protections and features',
      description:
        'Deposit insurance (direct FDIC or NCUA coverage scores above coverage through a partner bank or sweep, with credit for coverage above $250,000), joint accounts, interest on the balance and paper checks.',
      score: (r, inst) =>
        (inst.insuranceKind === 'direct' ? 4 : inst.insuranceKind === 'none' ? 0 : 3) +
        (inst.extendedCoverage ? 1 : 0) +
        yesNo(r.facts.jointAccounts) +
        interestPoints(r.facts) +
        yesNo(r.facts.paperChecks, 1),
    },
  ],
  headline: { label: 'Monthly fee', value: (r: Row) => feeLine(r.facts) },
  facts: [
    {
      label: 'Monthly fee',
      value: (r) => `${feeLine(r.facts)}${r.facts.feeWaiver ? `. ${r.facts.feeWaiver}` : ''}`,
    },
    { label: 'Minimum to open', value: (r) => money(r.facts.minOpen) },
    { label: 'Overdraft fee', value: (r) => money(r.facts.overdraftFee) },
    { label: 'Returned item (NSF) fee', value: (r) => money(r.facts.nsfFee) },
    { label: 'Fee-free overdraft cushion', value: (r) => (r.facts.overdraftBuffer ? money(r.facts.overdraftBuffer) : 'None') },
    { label: 'Overdraft details', value: (r) => r.facts.overdraftNote || 'Not stated' },
    {
      label: 'Fee-free ATMs',
      value: (r) => (r.facts.freeAtms === null ? 'Not stated' : `About ${r.facts.freeAtms.toLocaleString('en-US')}`),
    },
    {
      label: 'Other ATMs',
      value: (r) => {
        const fee = r.facts.outOfNetworkAtmFee === null ? 'Fee not stated' : `${money(r.facts.outOfNetworkAtmFee)} fee from the institution`;
        const refund =
          r.facts.atmRefund === 'unlimited' ? 'other owners’ surcharges refunded' : r.facts.atmRefund ? `up to ${money(r.facts.atmRefund)} a month in surcharges refunded` : 'no surcharge refunds';
        return `${fee}, ${refund}${r.facts.atmNote ? `. ${r.facts.atmNote}` : ''}`;
      },
    },
    { label: 'Interest on $10,000', value: (r) => pct(r.facts.apy) },
    {
      label: 'With a condition',
      value: (r) => (r.facts.conditionalApy === null ? 'None' : `${pct(r.facts.conditionalApy)} ${r.facts.condition ?? ''}`.trim()),
    },
    { label: 'Zelle or pay-a-person', value: (r) => yn(r.facts.instantTransfers) },
    { label: 'Mobile check deposit', value: (r) => yn(r.facts.mobileCheckDeposit) },
    { label: 'Cash deposits', value: (r) => yn(r.facts.cashDeposit) },
    { label: 'Early direct deposit', value: (r) => yn(r.facts.earlyDirectDeposit) },
    { label: 'Paper checks', value: (r) => yn(r.facts.paperChecks) },
    { label: 'Joint accounts', value: (r) => yn(r.facts.jointAccounts) },
    { label: 'Transfers', value: (r) => r.facts.transferNotes ?? 'Not stated' },
    { label: 'Deposit insurance', value: (_r, i) => (i.insuranceLimit ? `${i.insurance}, ${i.insuranceLimit}` : i.insurance) },
    { label: 'Support', value: (_r, i) => i.support },
    { label: 'Who can join', value: (_r, i) => i.membership ?? 'Anyone' },
  ],
  method: [
    'Each institution is scored on the checking account a new customer would open for everyday use: its personal checking account with no monthly fee if it offers one to anyone, otherwise the entry account of its main lineup. Student, teen, senior, second-chance and premium relationship accounts are left out.',
    'Fees come from the account page and the institution’s fee schedule. A quarterly fee is shown as a monthly figure, and interest is what a $10,000 balance earns.',
    'Every fact was read on the institution’s own pages on the date shown; a fee we could not verify is marked not published, and that row is not ranked until it is.',
  ],
  unpublished: CHECKING_UNPUBLISHED,
};
