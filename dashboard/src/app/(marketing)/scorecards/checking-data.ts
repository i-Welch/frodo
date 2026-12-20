// Checking scorecard rows. Every number was read on the institution's own pages
// on asOf; sources lists them. A fee we could not verify is null, never a
// guess. apy is what a $10,000 balance earns. /scorecard-update re-verifies weekly.

import type { CheckingFacts, ProductRow, UnpublishedRate } from './types';

export const CHECKING_UPDATED = '2026-12-20';

export const CHECKING_ROWS: ProductRow<CheckingFacts>[] = [
  {
    "institution": "x-money",
    "name": "X Money account",
    "url": "https://money.x.com",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly fee. The FAQ lists the only fees as instant withdrawals (1.75%, $0.25 minimum), ATM operator fees beyond the reimbursement, metal card ($15 order, $35 replacement, waived for paid X plans), outbound domestic wires ($20 on the free plan) and international wires ($1.65 plus 0.65%).",
      "minOpen": null,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "No overdraft coverage and no overdraft or NSF fee in the published fee list. If the balance goes negative the account is restricted, blocking new transactions until it is positive again.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 8,
      "freeAtms": null,
      "atmNote": "X Money charges no ATM fee of its own. All users are reimbursed operator fees up to $4 per transaction for 2 transactions per calendar month ($8 a month), as of December 1, 2026. No ATM network or fee-free ATM count is named.",
      "apy": 4,
      "conditionalApy": 6,
      "condition": "6.00% APY for subscribers to the Premium, Super or Ultra plan on The X Subscription (or legacy X Premium+), or with qualifying direct deposits of $1,000 or more in a trailing 34-day period. As of December 1, 2026 the 6.00% applies to the first $150,000 of combined balances; amounts above earn 4.00%. Not available to New York residents, who earn no interest.",
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": true,
      "transferNotes": "Free, usually instant payments to other X Money users. Instant withdrawals to outside accounts cost 1.75% ($0.25 minimum); standard ACH withdrawals are free (1 to 3 business days). Mobile check deposit (funds in up to 7 business days). Free cash deposits at participating retailers. Checks can be mailed from the app (Send > Mail a Check); checkbooks are not mentioned. Joint accounts: two owners, one joint account per customer."
    },
    "sources": [
      {
        "url": "https://money.x.com/en/i/faq",
        "what": "Complete fee list, negative balance restriction, ATM reimbursement ($4 x 2 per month), APY 4.00% / 6.00% with conditions and $150,000 cap, early direct deposit, P2P, mobile check deposit, cash deposit at retailers, mail a check, joint accounts, Cross River Bank"
      },
      {
        "url": "https://money.x.com",
        "what": "Up to 6.00% APY and eligibility, 6.00% on first $150,000 as of December 1, 2026, ATM reimbursement, early direct deposit, free P2P, mail checks"
      }
    ],
    "notes": [
      "X Money is a single account (a stored value account at Cross River Bank, Member FDIC, with a Visa debit card); the FAQ never calls it checking.",
      "Base apy recorded as 4.00% (what a non-subscriber without qualifying direct deposit earns on $10,000); conditionalApy 6.00%.",
      "minOpen left null: no minimum opening deposit is stated.",
      "freeAtms left null: no ATM network or count is stated.",
      "paperChecks left null: checks can be mailed through the app but checkbooks are not addressed.",
      "The interest FAQ (money-support.x.com/en/i/interest-faq) returned HTTP 402; rates were read on money.x.com and the main FAQ instead.",
      "2026-12-20: FAQ and home page re-read. No monthly fee; fee list (instant withdrawals 1.75% with $0.25 minimum, $20 domestic wires on the free plan, metal card $15 and $35 replacement, international wires $1.65 plus 0.65%); negative balance restricts the account; ATM reimbursement up to $4 for 2 transactions a month; 4.00% / 6.00% APY with $150,000 cap; early direct deposit; mobile check deposit up to 7 business days; free retail cash deposits; mailed checks; joint accounts. All unchanged."
    ]
  },
  {
    "institution": "robinhood",
    "name": "Robinhood Banking (Robinhood Checking)",
    "url": "https://robinhood.com/us/en/banking/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 5,
      "waive": "not-waivable",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "Robinhood charges no account, maintenance or minimum balance fee, but Robinhood Banking requires an active Robinhood Gold subscription ($5 a month or $50 a year), recorded here as a $5 monthly fee that cannot be waived. Banking is currently invitation only (request access on the Banking page). Without $1,000 a month of direct deposit, checkbooks ($15), mailed checks ($1.99), debit cards ($15) and in-network ATM use ($2.50) carry fees.",
      "minOpen": null,
      "overdraftFee": 0,
      "nsfFee": null,
      "overdraftBuffer": 0,
      "overdraftNote": "No overdraft fees. There is no overdraft protection, so a transfer without enough funds will likely fail; the FAQ says you will not be charged for overdrafting but does not address a returned item fee.",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 0,
      "freeAtms": 75000,
      "atmNote": "$0 at in-network ATMs (75,000+ per the Banking page) only when at least $1,000 of direct deposit arrives each month; otherwise $2.50 even in network. $2.50 plus the owner's fee out of network on the Standard tier. The Premier tier (over $100,000 in Robinhood assets plus direct deposit) pays no Robinhood fee and gets owner fees refunded. No network name is given.",
      "apy": 0,
      "conditionalApy": 3.75,
      "condition": "3.75% APY (accurate as of 12/11/2026) with at least $1,000 in monthly direct deposits to Robinhood Checking and an active Gold subscription. Without direct deposit, checking earns 0%. New Gold subscribers can earn a boosted 5.25% APY on checking and savings for 90 days after receiving $1,000 in direct deposits within a statement period during the first 60 days (not counted here).",
      "earlyDirectDeposit": null,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Instant moves between Robinhood Banking and Robinhood brokerage. Sending money to other people is listed as coming soon on the Banking page. $0 mobile check deposit. Cash at 7,000 retail locations for $0. Free premium checkbooks and mailed checks with direct deposit. Outgoing domestic wires $25 (free on Premier). Joint and child accounts offered."
    },
    "sources": [
      {
        "url": "https://robinhood.com/us/en/banking/",
        "what": "Gold required, no account fees, up to 3.75% APY accurate as of 12/11/2026, 5.25% 90-day boost for new Gold subscribers with $1,000 direct deposit, no overdraft fee, $2.50 out-of-network ATM fee, 75,000+ ATMs, mobile check deposit, cash at 7,000 locations, checkbooks, joint accounts, request access"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/robinhood-banking-benefits-limits-fees/",
        "what": "Tier table: checking APY 0% without direct deposit, ATM fees by tier, debit card / checkbook / mailed check fees without direct deposit, wires, $1,000 monthly direct deposit threshold"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/robinhood-banking-auth-faq",
        "what": "No monthly maintenance, minimum balance or overdraft fees; invitation only; no overdraft protection, transfers fail"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/robinhood-banking",
        "what": "Gold subscription $5/month or $50 annual required; invite-only rollout; joint and child accounts"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/robinhood-banking-debit-card",
        "what": "In-network ATMs free only with $1,000 monthly direct deposit; Mastercard debit card"
      },
      {
        "url": "https://robinhood.com/us/en/gold/",
        "what": "Gold $5/month or $50/year"
      }
    ],
    "notes": [
      "Judgment call: Robinhood Banking cannot be opened without Robinhood Gold, so the $5 monthly Gold price is recorded as the monthly fee (not waivable). The annual Gold option is $50 ($4.17 a month); one support page calls the requirement an annual subscription.",
      "Availability: invitation only as of today.",
      "apy recorded as 0 (checking earns nothing without the $1,000 direct deposit); conditionalApy 3.75%.",
      "nsfFee left null: no returned item fee is stated. earlyDirectDeposit and instantTransfers left null: not stated (P2P is listed as coming soon; a 'Send money with a text' article exists but was not read).",
      "minOpen left null: the page says no minimum balance is required but does not state an opening deposit.",
      "The Robinhood Banking Deposit Account Agreement PDF could not be read (compressed PDF).",
      "2026-12-20: Banking page, tier table, auth FAQ, Banking article, debit card article and Gold page re-read. Fees, $5 Gold requirement, invitation-only access, no overdraft fee, $2.50 ATM fees, 75,000+ ATMs, 0% checking without direct deposit and 3.75% with it are unchanged. The rate is now dated 12/11/2026 (was 12/10/2026) and the Banking page adds a 5.25% 90-day boost for new Gold subscribers; the earlier claim that the direct deposit requirement is waived for 60 days and the 'first 30 days free' Gold trial no longer appear, so condition and feeWaiver are reworded."
    ]
  },
  {
    "institution": "chime",
    "name": "Chime Checking Account",
    "url": "https://www.chime.com/checking-account/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service fees and no minimum balance fees.",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 200,
      "overdraftNote": "No overdraft fees and no fee on declined transactions. Overdrafts are not permitted except through SpotMe: fee-free coverage on debit purchases and cash withdrawals that starts at $20 and may go up to $200 based on account history, for members with $200 or more in qualifying direct deposits each month and an activated card. SpotMe does not cover ACH, Pay Anyone or Chime Checkbook transactions. Optional tips only after repayment.",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 0,
      "freeAtms": 47000,
      "atmNote": "Over 47,000 fee-free ATMs: Allpoint, Visa Plus Alliance ATMs in the Allpoint network, and FCTI ATMs at 7-Eleven and Speedway. $2.50 per out-of-network ATM withdrawal and $2.50 per over-the-counter withdrawal, plus any owner fee.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": false,
      "jointAccounts": false,
      "transferNotes": "Pay Anyone transfers to Chime members typically arrive within seconds (non-members must claim within 14 days), no fee. Instant transfers out to an external account cost 1.75%. Free mobile check deposit. Cash deposits free at Walgreens and Duane Reade (89,000+ retail locations; other retailers may charge). No personal checkbook; Chime Checkbook mails paper checks for free."
    },
    "sources": [
      {
        "url": "https://www.chime.com/checking-account/",
        "what": "No monthly fees, no minimum opening deposit, no overdraft fees, SpotMe, $2.50 out-of-network ATM fee, 47,000+ fee-free ATMs, early direct deposit, mobile check deposit, retail cash deposits"
      },
      {
        "url": "https://www.chime.com/spotme/",
        "what": "SpotMe starts at $20, up to $200, no fees, eligibility"
      },
      {
        "url": "https://www.chime.com/policies/bancorp/deposit-account-agreement/",
        "what": "Deposit agreement Rev. 09/2026: fee schedule ($2.50 out-of-network ATM and OTC, 1.75% instant transfer out), not interest-bearing, cannot be owned jointly, checkless account, overdrafts only via SpotMe, Pay Anyone within seconds"
      },
      {
        "url": "https://www.chime.com/policies/stride/deposit-account-agreement/",
        "what": "Stride agreement Rev. 08/2026: same fee schedule (no monthly, overdraft or NSF fee listed)"
      }
    ],
    "notes": [
      "overdraftBuffer recorded as $200, the published SpotMe maximum; new members start at $20.",
      "nsfFee recorded as 0: Chime declines transactions instead of returning them for a fee, and the fee schedule lists no NSF fee.",
      "paperChecks false: the account is checkless and Chime will not issue a checkbook, though Chime Checkbook can send paper checks to payees.",
      "2026-12-20: checking page, SpotMe page and Bancorp deposit agreement (Rev. 09/2026) re-read. No monthly fees, no minimum deposit, no overdraft fees, SpotMe $20 up to $200 with $200+ direct deposits, $2.50 out-of-network ATM and OTC fee, 47,000+ fee-free ATMs, early direct deposit, 1.75% instant transfer out, Pay Anyone within seconds, 89,000+ cash deposit locations (free at Walgreens and Duane Reade), no checkbook, not interest-bearing, no joint ownership. All unchanged."
    ]
  },
  {
    "institution": "sofi",
    "name": "SoFi Checking and Savings (checking side)",
    "url": "https://www.sofi.com/banking/checking-account/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "SoFi charges no account, service or maintenance fees for SoFi Checking and Savings. Transaction fees apply to outgoing wires, Instant Transfers and global remittances.",
      "minOpen": null,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 50,
      "overdraftNote": "No-fee Overdraft Coverage of up to $50 on debit card purchases only, for members with $1,000 or more in Eligible Direct Deposits every 31 days. Not available for P2P, bill payments or checks. The pages read today do not say what happens to other overdrafts or whether an overdraft or NSF fee applies; the fee sheet PDF could not be read.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 0,
      "freeAtms": 55000,
      "atmNote": "Free withdrawals at 55,000+ Allpoint ATMs. SoFi lists no ATM fee of its own (its only transaction fees are wires, Instant Transfers and remittances); out-of-network owners may charge and those fees are not reimbursed.",
      "apy": 0.5,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": true,
      "transferNotes": "Zelle with no fee. Paychecks up to two days early. Mobile check deposit. Cash deposits through Green Dot retail locations. Joint accounts referenced in the bonus terms."
    },
    "sources": [
      {
        "url": "https://www.sofi.com/banking/",
        "what": "No account, service or maintenance fees; Overdraft Coverage up to $50; 55,000+ Allpoint ATMs; early direct deposit; savings APY as of 10/20/26; joint account terms"
      },
      {
        "url": "https://www.sofi.com/banking/checking-account/",
        "what": "Rates as of 10/20/26, overdraft coverage, Allpoint 55,000+, early direct deposit, Zelle no fee, joint account references"
      },
      {
        "url": "https://support.sofi.com/hc/en-us/articles/360060188512-What-are-the-benefits-of-banking-with-SoFi",
        "what": "0.50% APY on checking balances with direct deposit or $5,000 deposits, out-of-network fees not reimbursed, mobile check deposit, Green Dot cash deposits"
      },
      {
        "url": "https://support.sofi.com/hc/en-us/articles/6573263074701-What-is-Overdraft-Coverage-",
        "what": "Overdraft Coverage up to $50 on debit purchases with no fees, $1,000 direct deposit every 31 days"
      },
      {
        "url": "https://www.sofi.com/banking/fees/",
        "what": "No account fees; transaction fees only for wires, Instant Transfers and remittances; no in-network ATM fee"
      },
      {
        "url": "https://d32ijn7u0aqfv4.cloudfront.net/wp/wp-content/uploads/raw/SoFi-Bank-Fee-Sheet-May-18-2026.pdf",
        "what": "SoFi Bank Fee Sheet effective May 18, 2026: $0 monthly maintenance, minimum balance, overdraft and return item fees; $0 at Allpoint ATMs and no SoFi fee at other ATMs; Zelle free; cash deposits up to $4.95 partner fee"
      },
      {
        "url": "https://d32ijn7u0aqfv4.cloudfront.net/wp/wp-content/uploads/raw/SoFi-Bank-Rate-Sheet-October-20-2026.pdf",
        "what": "SoFi Checking and Savings Rates effective October 20, 2026: checking 0.50% APY on all balances for every account holder (with or without direct deposit or SoFi Plus)"
      }
    ],
    "notes": [
      "2026-12-13: the fee sheet and rate sheet PDFs were read by extracting their text (the fetch tool could not read them). Checking pays 0.50% APY for everyone; the fee sheet lists $0 overdraft and $0 return item fees.",
      "minOpen and paperChecks left null: not stated on the pages read today.",
      "2026-12-20: checking page, fees page, both support articles and the rate sheet (still October 20, 2026) re-read. No account fees, $50 Overdraft Coverage with $1,000 direct deposit every 31 days, Allpoint 55,000+ ATMs with out-of-network fees not reimbursed, Zelle free, early direct deposit, Green Dot cash deposits, 0.50% checking APY for all. The fee sheet link still redirects to the May 18, 2026 version ($0 overdraft and return item fees). All unchanged."
    ]
  },
  {
    "institution": "varo",
    "name": "Varo Bank Account",
    "url": "https://www.varomoney.com/bank-account/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly fees and no minimum balance fees.",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "No overdraft fees: transactions are declined when funds are insufficient (a negative balance can still occur when a charge posts above the approved amount). The fee chart lists no overdraft or NSF fee. Varo Advance is a separate cash advance ($20 to $250 at first, up to $1,000) with fees from $1.60 to $120, so it is not counted as free overdraft coverage.",
      "outOfNetworkAtmFee": 3.5,
      "atmRefund": 0,
      "freeAtms": 40000,
      "atmNote": "Free at 40,000+ Allpoint ATMs in the U.S. and Puerto Rico. $3.50 per withdrawal at out-of-network and international ATMs plus any owner fee; $2.50 over-the-counter withdrawal.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": false,
      "jointAccounts": false,
      "transferNotes": "Send Money to Anyone feature; instant transfer to a debit card at another bank costs 1.75%. Mobile check deposit with limits based on account age and activity. Cash deposits free at 7,500+ stand-alone CVS stores ($20 to $500 per deposit); other retailers may charge up to $5.95. Only one bank account per customer, individually owned."
    },
    "sources": [
      {
        "url": "https://www.varomoney.com/bank-account/",
        "what": "No monthly fees, declined instead of overdraft, Varo Advance terms, $3.50 out-of-network ATM fee, 40,000+ Allpoint ATMs, early direct deposit, Send Money to Anyone, mobile check deposit, CVS cash deposits"
      },
      {
        "url": "https://www.varomoney.com/privacy-legal/fees/",
        "what": "Fee chart (updated September 2026): $3.50 out-of-network ATM, $2.50 OTC, 1.75% instant transfer, retailer cash fee up to $5.95, no overdraft or NSF fee listed"
      },
      {
        "url": "https://www.varomoney.com/taxes/",
        "what": "Accounts must be individually owned; joint accounts not supported; one bank account per customer"
      },
      {
        "url": "https://prod-cdn.varomoney.com/agreements/CHECKING_ACCOUNT.pdf",
        "what": "Varo Bank Account Agreement (effective November 13, 2026): not interest-bearing, no minimum opening deposit, checkless checking account, no overdrafts, $3.50 out-of-network ATM fee"
      }
    ],
    "notes": [
      "2026-12-13: the account agreement PDF was read by extracting its text.",
      "nsfFee recorded as 0: transactions are declined and the fee chart lists no NSF fee.",
      "2026-12-20: bank account page, fee chart (updated September 2026) and taxes page re-read. No monthly fees, declined instead of overdraft, Varo Advance $20 to $250 up to $1,000 with $1.60 to $120 fees, $3.50 out-of-network ATM, $2.50 OTC, 1.75% instant transfer, 40,000+ Allpoint ATMs, early direct deposit, CVS cash deposits $20 to $500 (other retailers up to $5.95), individual ownership only. The account agreement PDF is still the November 2026 version (title read). All unchanged."
    ]
  },
  {
    "institution": "current",
    "name": "Current account",
    "url": "https://current.com/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "The account agreement's fee schedule lists no monthly fee. Fees that can apply: $3.50 out-of-network ATM, $3.50 cash deposit at partners, $5 a month after 12 months of inactivity, $10 account closure.",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "No overdraft or NSF fee in the fee schedule. Without the opt-in Fee-Free Overdraft program you are not permitted to overdraw. Fee-Free Overdraft needs one eligible payroll deposit of $200 or more in the past 35 days; the limit is set by Current at its discretion and no amount is published, so no cushion is scored. Negative balances must be repaid.",
      "outOfNetworkAtmFee": 3.5,
      "atmRefund": 0,
      "freeAtms": 40000,
      "atmNote": "40,000+ fee-free ATMs nationwide (network not named on the homepage). $2.50 per out-of-network ATM transaction per the Build Card disclosure; the debit card section lists out-of-network ATM fees without an amount.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": false,
      "transferNotes": "Paychecks up to 2 days early with direct deposit. In-store cash deposits, $3.50 per deposit (Build Card disclosure). Savings Pods earn 4.00% on up to $2,000 per Pod ($6,000 total) with a $200+ payroll deposit, 0.25% otherwise; the spending balance rate is not stated. Cross River Bank, Member FDIC."
    },
    "sources": [
      {
        "url": "https://current.com/",
        "what": "Fee-free overdraft eligibility, 40,000+ fee-free ATMs, early direct deposit, Savings Pods rates, Build Card $2.50 ATM and $3.50 cash deposit fees, Cross River Bank"
      },
      {
        "url": "https://current.com/legal_disclaimers",
        "what": "Disclosures last updated Dec 1, 2026: fee list without amounts for debit card, Fee-free Overdraft amount varies, individual accounts only, Savings Pods terms"
      },
      {
        "url": "https://current.com/fees-disclaimer",
        "what": "Build Card fees ($2.50 out-of-network ATM, $3.50 cash deposit, $5 card reorder); debit card fees listed without amounts; no monthly fee stated"
      },
      {
        "url": "https://cdn.current.com/agreements/crb_account_agreement_07_29_2026.pdf",
        "what": "Current and Cross River Bank Deposit Account Agreement (July 29, 2026): not interest-bearing, no minimum to open, fee schedule ($3.50 out-of-network ATM, $3.50 cash deposit, $5 inactivity, $10 closure), mobile check deposit, Fee-Free Overdraft section"
      },
      {
        "url": "https://cdn.current.com/agreements/current_fee-free_overdraft_terms_11_03_2026.pdf",
        "what": "Fee-Free Overdraft Terms (November 3, 2026): opt-in, $200 eligible payroll deposit in 35 days, discretionary limit"
      }
    ],
    "notes": [
      "2026-12-13: the account agreement and overdraft terms PDFs were read by extracting their text (the fetch tool could not read them).",
      "jointAccounts false: the savings scorecard's reading of the same agreement (no joint accounts) applies to the account.",
      "instantTransfers and paperChecks left null: not stated on the pages read today.",
      "2026-12-20: home page, fees disclaimer and legal disclaimers (last updated Dec 1, 2026) re-read: Fee-Free Overdraft with $200 eligible deposits in 35 days and a discretionary amount, 40,000+ fee-free ATMs, Build Card $2.50 ATM and $3.50 cash deposit fees, early direct deposit, individual accounts only, no monthly fee listed. current.com/docs/crb_account_agreement/ still redirects to the July 29, 2026 agreement, so its fee schedule ($3.50 out-of-network ATM, $5 inactivity, $10 closure) is unchanged."
    ]
  },
  {
    "institution": "ally-bank",
    "name": "Ally Bank Spending Account",
    "url": "https://www.ally.com/bank/interest-checking-account/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fees, overdraft fees or minimum balance.",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 250,
      "overdraftNote": "Ally never charges an overdraft fee and the Spending Account charges no NSF fee. CoverDraft covers up to $100, or up to $250 after qualifying direct deposits of $250 or more for two months in a row; usually available 30 days after $100 in total deposits. Purchases not covered are declined. Overdraft Transfer Service from Ally savings is also free.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 10,
      "freeAtms": 75000,
      "atmNote": "No Ally fee at any ATM nationwide; 75,000+ Allpoint and MoneyPass ATMs are fee-free. Up to $10 per statement cycle reimbursed for other U.S. ATM owners' fees; up to 1% international transaction fee abroad.",
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle in the Ally app. Early direct deposit enabled automatically, up to 2 days sooner. Mobile check deposit. Free cash deposits at 11,000+ Walgreens and Walmart locations (not at ATMs or by mail). Free standard checks."
    },
    "sources": [
      {
        "url": "https://www.ally.com/bank/interest-checking-account/",
        "what": "No monthly fee or minimum, APY 0.10% under $15,000 and 0.25% at $15,000+ (correct as of 12/17/26), no overdraft fees, CoverDraft $100/$250, $10 ATM reimbursement, 75,000+ ATMs, early direct deposit, Zelle, mobile deposit, cash at Walgreens/Walmart, free standard checks"
      },
      {
        "url": "https://www.ally.com/help/bank/atms-withdrawals/",
        "what": "No Ally fee at any ATM, $10 per statement cycle reimbursement, 75,000+ Allpoint and MoneyPass ATMs"
      },
      {
        "url": "https://www.ally.com/stories/spend/what-is-overdraft-protection/",
        "what": "Spending Account charges neither overdraft nor NSF fees"
      },
      {
        "url": "https://www.ally.com/content/dam/pdf/bank/ally-bank-deposit-agreement.pdf",
        "what": "Deposit agreement (Oct 10, 2026 with Nov 20, 2026 changes): joint accounts of 2 to 4 owners, CoverDraft terms, no overdraft or returned deposited item fees, Add Cash up to $1,000 a day"
      }
    ],
    "notes": [
      "apy 0.10%: a $10,000 balance falls in the under-$15,000 tier (0.25% applies at $15,000 and above). Rates correct as of 12/10/26.",
      "overdraftBuffer recorded as the $250 published CoverDraft maximum (requires two months of $250+ direct deposits; $100 otherwise).",
      "atmRefund is per statement cycle, recorded as a monthly figure.",
      "jointAccounts left null: not stated on the pages read today. The deposit agreement PDF could not be read.",
      "2026-12-20: Spending Account page, ATM help page and the deposit agreement re-read. Rates unchanged (0.10% under $15,000, 0.25% at $15,000+), now correct as of 12/17/26. No monthly fee, no overdraft fee, CoverDraft $100/$250, $10 ATM reimbursement, 75,000+ ATMs, early direct deposit, Zelle, mobile deposit, cash at Walgreens and Walmart and free checks unchanged. jointAccounts null -> true: the deposit agreement says joint accounts have two, three or four owners."
    ]
  },
  {
    "institution": "capital-one",
    "name": "Capital One 360 Checking",
    "url": "https://www.capitalone.com/bank/checking-accounts/online-checking-account/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly cycle service charge and no minimum balance. Fees may apply to optional services such as cashier's checks, outgoing wires and checkbooks after the first free 50-count checkbook.",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "Capital One charges no overdraft or NSF fees on consumer checking. Three choices: Auto-Decline (the default), Free Savings Transfer from a linked savings or money market account at no cost, and No-Fee Overdraft (Capital One may pay checks, ACH and recurring debit transactions, and everyday debit and ATM transactions if opted in, with no fee; requires deposits of at least $250 in two of the previous three calendar months, so new accounts wait). No dollar limit is published.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 0,
      "freeAtms": 70000,
      "atmNote": "70,000+ fee-free Capital One, MoneyPass and Allpoint ATMs (count updated Nov. 16, 2026). Capital One adds no fee at other ATMs; the owner may charge. No reimbursement of owner fees is described.",
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle free in the app. Paychecks up to two days early with direct deposit. Mobile check deposit. Free cash deposits at participating Walgreens, CVS, Kroger, Dollar General and 7-Eleven stores (up to $999 per deposit, $1,500 a day, $5,000 and 10 deposits a month) and at deposit-taking Capital One ATMs. First 50 checks free. Joint owners can be invited after opening."
    },
    "sources": [
      {
        "url": "https://www.capitalone.com/bank/checking-accounts/online-checking-account/",
        "what": "No monthly fee or minimum, overdraft options, 70,000+ ATMs, no Capital One ATM fee, early paycheck, Zelle, mobile deposit, retail cash deposit limits, free first checkbook, joint holders; APY tiers dated 12/9/2026 render as NaN"
      },
      {
        "url": "https://www.capitalone.com/bank/disclosures/checking-accounts/online-checking-account/",
        "what": "360 Checking disclosures (11/17/2026): no minimum deposit, overdraft options and eligibility, first 50 checks free, joint ownership terms, ATM fee terms; APY renders as NaN"
      },
      {
        "url": "https://www.capitalone.com/bank/overdraft-options/",
        "what": "No overdraft fees for consumer checking; No-Fee Overdraft eligibility"
      },
      {
        "url": "https://www.capitalone.com/learn-grow/money-management/nsf-fee/",
        "what": "Capital One doesn't charge NSF fees"
      }
    ],
    "notes": [
      "overdraftBuffer 0: No-Fee Overdraft has no published dollar amount.",
      "The 360 Checking key terms PDF (ecm.capitalone.com) could not be read (compressed PDF).",
      "apy 0.10%: read from the rates feed the 360 Checking page calls to fill its rate (POST api.capitalone.com/deposits/products/~/search, product code 4000, 360 Checking): 0.10% APY at every balance tier. The rendered page shows NaN.",
      "2026-12-20: rate feed re-read: product 4000 (360 Checking) still 0.10% APY on every tier. 360 Checking page, disclosure (still 11/17/2026), overdraft options page and NSF article re-read: no monthly fee or minimum, Auto-Decline / Free Savings Transfer / No-Fee Overdraft ($250 in two of three months), no overdraft or NSF fees, 70,000+ ATMs (updated Nov. 16, 2026), no Capital One fee at other ATMs, early paycheck, Zelle, mobile deposit, retail cash limits, first 50 checks free, joint holders."
    ]
  },
  {
    "institution": "wealthfront",
    "name": "Wealthfront Cash Account",
    "url": "https://www.wealthfront.com/cash",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "Zero account fees; Wealthfront says it has never charged account fees for the Cash Account.",
      "minOpen": 1,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "Wealthfront's fee article says there are no fees for the Cash Account and gives a complete list of debit card fees with no overdraft or NSF fee.",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 15,
      "freeAtms": 19000,
      "atmNote": "Free at in-network ATMs (19,000 per the Cash Account page); $2.50 plus the owner's fee elsewhere. Wealthfront reimburses 2 out-of-network domestic ATM withdrawals per debit card each month, up to $7.50 each ($15 a month).",
      "apy": 3.8,
      "conditionalApy": 4.05,
      "condition": "Base 3.80% APY as of 12/11/2026. An ongoing +0.25% boost for funding any Wealthfront investing account and keeping $1,000 a month of direct deposit or $2,500 of recurring deposits. New clients also get +0.65% for 3 months on up to $150,000 (not counted here).",
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": true,
      "transferNotes": "Free 24/7 instant withdrawals to eligible RTP or FedNow accounts; others usually one business day. Mobile check deposit. Bill pay with account and routing numbers. Joint Cash Accounts with debit cards. Up to $8M FDIC insurance ($16M joint) through up to 32 program banks."
    },
    "sources": [
      {
        "url": "https://www.wealthfront.com/cash",
        "what": "Zero account fees, 3.80% APY as of 12/11/2026, boosts, ATM reimbursement 2 x $7.50, 19,000+ free ATMs, instant RTP/FedNow withdrawals, mobile check deposit, bill pay, joint accounts, program banks"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360043518112-Fees-for-Cash-Accounts",
        "what": "Fees for Cash Accounts (updated 2026-12-02, read through the help center API): no account fees, complete debit card fee list, $2.50 out-of-network ATM fee, two reimbursements up to $7.50 a month, cash deposits at retailers up to $5.95"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360043850632-Get-checking-features",
        "what": "Checking features for Individual and Joint Cash Accounts: paycheck deposit, bill pay, no account fees"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360043196472-What-is-the-Wealthfront-Cash-Account",
        "what": "$1 minimum to open an account (updated 2026-12-15, read through the help center API)"
      }
    ],
    "notes": [
      "conditionalApy 4.05% = 3.80% base plus the ongoing 0.25% boost; the page does not state a balance cap for that boost (the temporary new-client boost is capped at $150,000).",
      "2026-12-13: the support articles block the fetch tool; their text was read through the help center's public article API.",
      "paperChecks, earlyDirectDeposit and minOpen left null: not stated on the pages read today.",
      "2026-12-20: Cash page and the fee, checking features and Cash Account help articles (read through the help center API) re-read. Zero account fees, $2.50 out-of-network ATM fee with two $7.50 reimbursements a month, 19,000+ free ATMs, 3.80% / 4.05% APY, instant withdrawals, mobile check deposit, retail cash deposits and joint accounts unchanged. minOpen null -> 1: the Cash Account help article states a $1 minimum to open."
    ]
  },
  {
    "institution": "chase",
    "name": "Chase Total Checking",
    "url": "https://www.chase.com/personal/checking/total-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 15,
      "waive": "direct-deposit",
      "waiveBalance": 1500,
      "waiveDirectDeposit": 500,
      "feeWaiver": "$500 or more in qualifying electronic deposits per statement period (ACH, RTP, FedNow, Visa or Mastercard push; Zelle, cash, checks and wires do not count), or a $1,500 beginning day balance, or a $5,000 average beginning day balance across linked Chase deposits and investments, or linking a qualifying Chase checking account. No fee for at least the first two statement periods on new accounts.",
      "minOpen": null,
      "overdraftFee": 34,
      "nsfFee": 0,
      "overdraftBuffer": 50,
      "overdraftNote": "Chase Overdraft Assist: no overdraft fee if the account is overdrawn by $50 or less at the end of the business day, or is brought back to overdrawn by $50 or less by 11 pm ET the next business day. $34 per item otherwise, up to 3 per day ($102). No fee on transactions of $5 or less. No fee when an item is returned or declined. Everyday debit card transactions are declined unless the customer opts into Debit Card Coverage. Overdraft Protection transfers from a linked Chase savings account carry no fee.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 0,
      "freeAtms": 14000,
      "atmNote": "$3 per non-Chase ATM transaction in the US, $5 outside the US, and the ATM owner's surcharge still applies. Surcharge refunds are limited to premium accounts such as Chase Private Client.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle for instant transfers to other people. Chase QuickDeposit for mobile check deposits. Cash deposits at Chase ATMs and branches."
    },
    "sources": [
      {
        "url": "https://www.chase.com/personal/checking/total-checking",
        "what": "Monthly fee, fee waivers, Overdraft Assist $50, ATM and branch counts, Zelle, QuickDeposit"
      },
      {
        "url": "https://www.chase.com/personal/fees/total-checking",
        "what": "Fee page: $15 monthly fee, $34 overdraft fee only when overdrawn by more than $50, max 3 per day, no fee on returned or declined items, $3 non-Chase ATM fee, $5 international"
      },
      {
        "url": "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/ABSF-en.pdf",
        "what": "Additional Banking Services and Fees for Personal Accounts (effective 11/15/2026): qualifying electronic deposit definition, $5 or less no-fee rule, Debit Card Coverage, ATM surcharge policy, Chase Secure Checking terms, non-interest bearing, no fee for Overdraft Protection transfers"
      },
      {
        "url": "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/deposit-account-agreement.pdf",
        "what": "Deposit Account Agreement (effective 11/15/2026): joint accounts for personal accounts (II.A.2)"
      },
      {
        "url": "https://personal.chase.com/personal/checking",
        "what": "Checking lineup: Total Checking check writing, Secure Banking $4.95, access to more than 14,000 ATMs and 5,000 branches"
      },
      {
        "url": "https://www.chase.com/personal/offers/chase-total-checking-account-offer",
        "what": "Confirms $15 monthly fee and $500 direct deposit waiver; no minimum opening deposit stated"
      }
    ],
    "notes": [
      "Entry account of the main lineup. Chase has no no-fee checking account that anyone can open.",
      "Cheaper checkless option: Chase Secure Banking (called Chase Secure Checking in the fee disclosure), $4.95 a month, waived with $250 or more in qualifying electronic deposits, linking a qualifying checking account, or an owner aged 17 to 24. No overdraft services, no check writing, early direct deposit up to two business days.",
      "minOpen left null: no Chase page fetched today states a minimum opening deposit for Total Checking.",
      "earlyDirectDeposit left null: the fee disclosure lists early direct deposit only for Chase Secure Checking, not for Total Checking.",
      "jointAccounts left null: not stated on the pages fetched.",
      "2026-12-20: the product page, fee page, checking lineup, offer page and the Additional Banking Services and Fees (effective 11/15/2026) were re-read: $15 fee and the four waivers, $34 overdraft fee only past $50 overdrawn, 3 per day ($102), no fee on items of $5 or less or on returned or declined items, $3 and $5 non-Chase ATM fees with surcharges still applying, 14,000+ ATMs, non-interest bearing, check writing, Zelle and QuickDeposit. jointAccounts null -> true: the Deposit Account Agreement (effective 11/15/2026, II.A.2) defines joint ownership for personal accounts. minOpen and earlyDirectDeposit stay null (not stated for Total Checking)."
    ]
  },
  {
    "institution": "bank-of-america",
    "name": "Bank of America Advantage Plus Banking",
    "url": "https://www.bankofamerica.com/deposits/checking/advantage-banking/",
    "asOf": "2026-12-13",
    "facts": {
      "monthlyFee": 12,
      "waive": "direct-deposit",
      "waiveBalance": 1500,
      "waiveDirectDeposit": 250,
      "feeWaiver": "At least one qualifying direct deposit of $250 or more of regular monthly income each statement cycle, or a $1,500 minimum daily balance, or an account owner enrolled in BofA Rewards at the Preferred Plus tier or higher. The monthly fee rises to $15 effective February 19, 2027.",
      "minOpen": 100,
      "overdraftFee": 10,
      "nsfFee": 0,
      "overdraftBuffer": 1,
      "overdraftNote": "$10 per overdraft item, up to 2 per day. No fee on items of $1 or less or when the account is overdrawn by $1 or less. Everyday non-recurring debit card and ATM transactions are declined rather than paid into overdraft. No fee when an item is declined or returned. Customers can choose a Decline All setting. Balance Connect overdraft protection can link other accounts. The overdraft fee rises to $15 effective February 19, 2027.",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "$2.50 per transaction at non-Bank of America ATMs in the US ($5 international), plus the ATM owner's surcharge. Rises to $3.00 effective February 19, 2027. BofA Rewards Preferred Plus members get the fee waived and the operator fee refunded for one withdrawal and one transfer per statement cycle; Preferred Honors and Premier members get all U.S. non-Bank of America ATM fees waived and operator fees refunded.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle for transfers to other people. Mobile Check Deposit, usually available the next business day. Cash deposits at financial centers and ATMs are available the same day."
    },
    "sources": [
      {
        "url": "https://www.bankofamerica.com/salesservices/deposits/resources/personal-schedule-fees",
        "what": "Personal Schedule of Fees (effective November 13, 2026): Advantage Plus $12 fee and waivers, $100 minimum opening deposit, $10 overdraft fee, 2 per day, $1 rules, no returned item fee, $2.50 non-BofA ATM fee and BofA Rewards ATM waivers, February 19, 2027 increases, SafeBalance terms, Zelle"
      },
      {
        "url": "https://www.bankofamerica.com/content/documents/deposits/service/pdf/docrepo/BofA_CoreChecking_en_ADA.pdf",
        "what": "Advantage Plus Banking Clarity Statement (current as of 11/2026): $100 opening deposit, $12 fee rising to $15 on February 19, 2027, overdraft and declined item policy, funds availability for Mobile Check Deposit and cash deposits"
      },
      {
        "url": "https://www.bankofamerica.com/salesservices/deposits/resources/deposit-agreements/?request_locale=en_US",
        "what": "Deposit Agreement and Disclosures (effective May 15, 2026): joint accounts and co-owners, no Balance Connect transfer fee"
      }
    ],
    "notes": [
      "Entry account of the main lineup. Bank of America has no no-fee checking account that anyone can open.",
      "Cheaper checkless option: Bank of America SafeBalance Banking, $4.95 a month, waived for owners under 25, a $500 minimum daily balance, or Preferred Rewards; $25 to open; no overdraft item fees; no paper checks.",
      "Scheduled changes effective February 19, 2027: monthly fee to $15, overdraft fee to $15, non-Bank of America ATM fee to $3.00.",
      "freeAtms left null: the product page renders client-side and no ATM count was found on the fee documents.",
      "jointAccounts set true because the fee schedule refers to a joint owner of the checking account.",
      "earlyDirectDeposit left null: not stated in the documents fetched.",
      "2026-12-20: the Personal Schedule of Fees (effective November 13, 2026), the Clarity Statement (current as of 11/2026) and the Deposit Agreement (effective May 15, 2026) were re-read: $12 fee and waivers, $100 minimum, $10 overdraft fee, 2 per day, no fee at $1 or less or on returned or declined items, everyday debit and ATM declined, $2.50 non-BofA ATM fee, February 19, 2027 increases (fee $15, overdraft $15, ATM $3.00), non-interest bearing, mobile and cash deposit availability, joint accounts. feeWaiver and atmNote reworded: Preferred Rewards is now BofA Rewards, and the old atmNote wrongly limited ATM waivers to Platinum tiers (Preferred Plus gets one withdrawal and one transfer per cycle; Preferred Honors and Premier get full waivers). The product page returned HTTP 404 to WebFetch, so freeAtms and earlyDirectDeposit stay null."
    ]
  },
  {
    "institution": "wells-fargo",
    "name": "Wells Fargo Everyday Checking",
    "url": "https://www.wellsfargo.com/checking/everyday/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 15,
      "waive": "direct-deposit",
      "waiveBalance": 1500,
      "waiveDirectDeposit": 500,
      "feeWaiver": "$500 or more in total qualifying electronic deposits each fee period (ACH direct deposit, RTP or FedNow instant payments, Visa or Mastercard push credits), or a $1,500 minimum daily balance, or $5,000 or more in combined linked deposit and investment balances, or a primary owner aged 17 to 24, or a military direct deposit. Waived for fee periods ending within the first 64 days.",
      "minOpen": 25,
      "overdraftFee": 35,
      "nsfFee": 0,
      "overdraftBuffer": 10,
      "overdraftNote": "$35 per overdraft item, up to 3 per business day. No fee on items of $10 or less, and no fee if both the ending daily account balance and available balance are overdrawn by $10 or less. ATM and everyday debit card transactions are not paid into overdraft unless the customer enrolls in Debit Card Overdraft Service. No fee for returned (non-sufficient funds) items. Overdraft Protection transfers from linked savings or credit carry no fee.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 0,
      "freeAtms": 11000,
      "atmNote": "$3 per transaction at non-Wells Fargo ATMs in the US, $5 outside the US, and the ATM owner may charge a surcharge. Non-Wells Fargo ATM fee reimbursements apply only to Prime and Premier checking.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Early Pay Day makes eligible direct deposits available up to two business days early. Zelle for transfers to other people. Mobile deposit in the app. Deposits at Wells Fargo ATMs and branches."
    },
    "sources": [
      {
        "url": "https://www.wellsfargo.com/checking/everyday/",
        "what": "Product page: $15 fee and waivers, $25 to open, $3 and $5 non-Wells Fargo ATM fees, Zelle, mobile deposit, check writing, joint accounts"
      },
      {
        "url": "https://www.wellsfargo.com/fetch-pdf?formNumber=CNS2013&subProductCode=ANY",
        "what": "Consumer Account Fee and Information Schedule (effective July 28, 2026): $35 overdraft fee, 3 per business day, $10 rules, no NSF fee, Overdraft Protection transfer no fee, ATM fee reimbursement limited to Prime and Premier, not interest bearing"
      },
      {
        "url": "https://www.wellsfargo.com/depositdisclosures",
        "what": "Deposit disclosures index linking the fee and information schedule"
      },
      {
        "url": "https://www.wellsfargo.com/checking/early-pay-day/",
        "what": "Early Pay Day available with all Wells Fargo checking accounts including Everyday Checking, up to two business days early"
      },
      {
        "url": "https://www.wellsfargo.com/atm/tour/",
        "what": "Free access to more than 11,000 Wells Fargo ATMs"
      }
    ],
    "notes": [
      "Entry account of the main lineup. Wells Fargo has no no-fee checking account that anyone can open.",
      "Cheaper checkless option: Wells Fargo Clear Access Banking, $5 a month, waived with $250 or more in qualifying electronic deposits, a primary owner aged 13 to 24, or a military direct deposit; $25 to open; no checks; no overdraft coverage and no fees for returned or declined items.",
      "freeAtms uses the ATM tour page figure (more than 11,000). Other Wells Fargo pages give different counts.",
      "2026-12-20: the product page, the Consumer Account Fee and Information Schedule (CNS2013, effective July 28, 2026), the Early Pay Day page and the ATM tour page were re-read: $15 fee and the five waivers, 64-day new-account rule, $25 minimum, $35 overdraft fee up to 3 per business day, no fee on items of $10 or less or when overdrawn by $10 or less, no NSF fee, debit card overdraft only with opt-in, no Overdraft Protection transfer fee, $3 and $5 non-Wells Fargo ATM fees with reimbursements only for Prime and Premier, not interest bearing, Early Pay Day up to two business days early, more than 11,000 ATMs, Zelle, mobile deposit, checks and joint accounts. Nothing changed."
    ]
  },
  {
    "institution": "citi",
    "name": "Citi Regular Checking",
    "url": "https://www.citi.com/banking/checking-account",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 15,
      "waive": "direct-deposit",
      "waiveBalance": null,
      "waiveDirectDeposit": 250,
      "feeWaiver": "$250 or more per month in Direct Deposits or other qualifying transactions (rising to $1,000 or more effective January 1, 2027), or qualifying for a Citi Relationship Tier ($30,000 or more in combined average monthly balances).",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "Citi charges no overdraft, non-sufficient funds, returned item or overdraft protection transfer fees. Citi may pay or decline items at its discretion. Safety Check and Checking Plus are available for overdraft protection.",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 0,
      "freeAtms": 65000,
      "atmNote": "Over 65,000 fee-free ATMs including Citibank branches, select retail locations and the MoneyPass network. $2.50 Non-Citi ATM fee elsewhere, waived for Relationship Tiers. ATM surcharge refunds apply only to Citigold and Citigold Private Client.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle for transfers to other people. Mobile check deposit in the app. Cash deposits at Citibank ATMs and branches. Unlimited check writing."
    },
    "sources": [
      {
        "url": "https://www.citi.com/banking/bank-accounts",
        "what": "Checking lineup: Access Checking and Regular Checking"
      },
      {
        "url": "https://www.citi.com/banking/checking-account",
        "what": "Regular Checking: $15 fee, $250 waiver rising to $1,000 on 1/1/2027, no minimum opening deposit, no overdraft or returned item fees, $2.50 Non-Citi ATM fee, 65,000+ fee-free ATMs, mobile deposit, Zelle, check writing"
      },
      {
        "url": "https://www.citi.com/banking/access-checking",
        "what": "Access Checking: $5 fee, checkless, waivers"
      },
      {
        "url": "https://www.citi.com/content/dam/cfs/mobile/assets/JRS/popups/ao/CDAA.pdf",
        "what": "Consumer Deposit Account Agreement (November 20, 2025 edition, amendments last updated 12/08/2026): Regular Checking does not earn interest, joint accounts, monthly fees begin on the opening day, $1,000 direct deposit waiver from January 1, 2027, no fees for returned items and overdrafts, surcharge refunds limited to Citigold tiers"
      }
    ],
    "notes": [
      "Chose Regular Checking: it is the entry account with check writing in Citi's current lineup. Access Checking ($5 a month, checkless, waived with $250 in Enhanced Direct Deposits, age 23 or younger, or a Relationship Tier) is the cheaper checkless option.",
      "The direct deposit waiver rises from $250 to $1,000 per month effective January 1, 2027.",
      "waiveBalance left null: there is no account-level balance waiver, only the Relationship Tier based on $30,000 in combined balances.",
      "overdraftBuffer set to 0 because Citi charges no overdraft fee at all; it does not offer a defined cushion.",
      "earlyDirectDeposit left null: not stated on the pages fetched.",
      "2026-12-20: the product page, Access Checking page and the current Consumer Deposit Account Agreement (November 20, 2025 edition, amendments last updated 12/08/2026) were re-read: $15 fee, $250 waiver rising to $1,000 on January 1, 2027, Relationship Tier waiver, no minimum, no overdraft or returned item fees, $2.50 non-Citi ATM fee, 65,000+ fee-free ATMs, surcharge refunds only for Citigold tiers, no interest, Zelle, mobile deposit, unlimited checks, joint accounts. feeWaiver changed: the clause 'Fees waived for the month of opening plus the first 3 full calendar months' was dropped because the current agreement says monthly service fees begin from the first day the account is open and no current page states an opening waiver; the old source link pointed to a 2024 edition of the agreement and is replaced."
    ]
  },
  {
    "institution": "us-bank",
    "name": "U.S. Bank Smartly Checking",
    "url": "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 12,
      "waive": "direct-deposit",
      "waiveBalance": 1500,
      "waiveDirectDeposit": 1500,
      "feeWaiver": "$1,500 or more in total monthly direct deposits, or a $1,500 average account balance, or a U.S. Bank Smartly Visa Signature card, or an eligible U.S. Bank small business checking account, or Smart Rewards Gold tier or higher, or an owner aged 13 to 24 or 65 and older, or military or veteran status. Waived for the first two statement periods.",
      "minOpen": 25,
      "overdraftFee": 36,
      "nsfFee": 0,
      "overdraftBuffer": 50,
      "overdraftNote": "$36 Overdraft Paid Fee per item only when the item is $5.01 or more and the end-of-day available balance is overdrawn by $50.01 or more. Up to 3 per day. No fee on transactions of $5 or less or when overdrawn by $50 or less. Overdraft Fee Forgiven waives the fee if the balance is brought positive by the deadline. No fee for declined or returned items. The $12.50 overdraft protection transfer fee is waived for Smartly Checking.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 0,
      "freeAtms": 4000,
      "atmNote": "$3 per transaction at non-U.S. Bank ATMs, with the first two waived each statement period for Smart Rewards Bronze and Silver tiers. MoneyPass ATMs are surcharge-free but the U.S. Bank fee may apply. Surcharge reimbursement applies only to Platinum and Platinum Plus tiers.",
      "apy": 0.001,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle for transfers to other people. Mobile check deposit in the app. Cash deposits at branches and U.S. Bank ATMs. Checks optional, 50% off the first order."
    },
    "sources": [
      {
        "url": "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
        "what": "Product page: $12 fee, waivers, $25 to open, $50 overdraft no-fee threshold, 4,000+ no-fee U.S. Bank ATMs, Zelle, joint accounts, checks optional, APY tiers (rates effective as of 11/24/2025)"
      },
      {
        "url": "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/smartly-checking-fee-schedule.pdf",
        "what": "Smartly Checking fee schedule: waivers, $36 Overdraft Paid Fee rules, $5 and $50 thresholds, Overdraft Fee Forgiven, OD protection transfer fee waived, $3 non-U.S. Bank ATM fee, Bronze and Silver waivers, surcharge reimbursement limits"
      },
      {
        "url": "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/consumer-pricing-information.pdf",
        "what": "Consumer Pricing Information (effective August 10, 2026): $25 minimum opening deposit, mobile check deposit, Zelle"
      },
      {
        "url": "https://www.usbank.com/customer-service/knowledge-base/KB0205931.html",
        "what": "No fee for a declined or returned item"
      }
    ],
    "notes": [
      "Entry account of the main lineup. U.S. Bank has no no-fee checking account that anyone can open.",
      "Cheaper checkless option: U.S. Bank Safe Debit Account, $4.95 a month, no checks and no overdraft fees.",
      "apy is the 0.001% tier for balances of $0 to $24,999.99 shown on the product page, which says rates are effective as of 11/24/2025.",
      "The first two non-U.S. Bank ATM fees each statement period are waived at the Bronze and Silver Smart Rewards tiers; outOfNetworkAtmFee records the $3 standard fee.",
      "2026-12-20: the product page, the Smartly Checking fee schedule, the Consumer Pricing Information (effective August 10, 2026) and knowledge base article KB0205931 were re-read: $12 fee and all waivers, first two statement periods waived, $25 minimum, $36 Overdraft Paid Fee only for items of $5.01+ with the balance overdrawn $50.01+, 3 per day, Overdraft Fee Forgiven, overdraft protection transfer fee waived, no fee for declined or returned items, $3 non-U.S. Bank ATM fee with Bronze and Silver first-two waivers, surcharge reimbursement only at Platinum tiers, 4,000+ no-fee ATMs, 0.001% APY tier (rates effective as of 11/24/2025), Zelle, mobile check deposit, optional checks, joint accounts. Nothing changed; early direct deposit is still not mentioned."
    ]
  },
  {
    "institution": "anderson-brothers-bank",
    "name": "Rewards Free Checking",
    "url": "https://www.abbank.com/personal/accounts/rewards-free-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fee and no minimum balance requirement.",
      "minOpen": 50,
      "overdraftFee": 28,
      "nsfFee": 28,
      "overdraftBuffer": 0,
      "overdraftNote": "$28 per overdraft item paid (Overdraft Privilege) and $28 per item returned unpaid. Overdraft Privilege paid item fees on personal accounts are limited to five per day ($140). Fee schedule revised 08/2026.",
      "outOfNetworkAtmFee": 1,
      "atmRefund": 10,
      "freeAtms": null,
      "atmNote": "Fee schedule lists a $1.00 foreign ATM fee. Rewards Free Checking reimburses up to $10 a month of ABB and foreign ATM fees. No ATM network or nationwide count is stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Free mobile check deposit in the ABB app. No Zelle or pay-a-person service found on abbank.com. Earns a $0.05 cash reward for each debit card purchase of $10 or more (ATM transactions excluded). First order of standard checks free."
    },
    "sources": [
      {
        "url": "https://www.abbank.com/personal/accounts/checking",
        "what": "checking lineup: monthly fees, minimums, interest columns"
      },
      {
        "url": "https://www.abbank.com/personal/accounts/rewards-free-checking",
        "what": "no monthly fee, $50 to open, debit rewards, up to $10 ATM fee reimbursement, $28 overdraft and NSF fees, free first check order"
      },
      {
        "url": "https://www.abbank.com/about-abb/fee-schedule",
        "what": "overdraft and NSF $28, five-per-day ($140) cap, $1 foreign ATM fee (revised 08/2026)"
      },
      {
        "url": "https://www.abbank.com/personal/services-resources/mobile-banking",
        "what": "mobile check deposit"
      },
      {
        "url": "https://www.abbank.com/personal/services-and-resources/mobile-deposit-customer-faq",
        "what": "mobile deposit is free"
      }
    ],
    "notes": [
      "2026-12-13: Chose Rewards Free Checking, the lineup's account with no monthly fee and no qualifier. Rewards Interest Checking is also listed as free but requires any direct deposit or ACH; Rewards 50+ is age-restricted; Rewards Elite has a $6 fee waived at a $1,500 daily balance.",
      "2026-12-13: apy set to 0: the checking lineup shows interest only for the three Interest Checking accounts and lists the minimum to earn interest on Rewards Free Checking as N/A.",
      "2026-12-13: Zelle, early direct deposit, joint ownership and ATM network not stated on abbank.com pages read.",
      "2026-12-20: Re-read the checking lineup, Rewards Free Checking page, fee schedule (revised 08/2026) and mobile banking page. No monthly fee, $50 to open, no interest listed, $28 overdraft and NSF fees with a five-per-day ($140) cap, $1 foreign ATM fee, up to $10 monthly ATM fee reimbursement and mobile deposit unchanged."
    ]
  },
  {
    "institution": "conway-national-bank",
    "name": "CNB Free Checking",
    "url": "https://conwaynationalbank.com/personal/personal-checking/regular-checking/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No service charge and no minimum balance. Free monthly imaged statements.",
      "minOpen": null,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "Fee schedule lists a single Return Item (NSF)/Overdraft fee of $35.00. Overdraft fees may be imposed on items paid by check, in-person withdrawal or electronic means other than ATM withdrawal. No daily cap is stated.",
      "outOfNetworkAtmFee": 1,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "$1.00 per cash withdrawal and $1.00 per balance inquiry at non-CNB ATMs. No ATM network, nationwide count or surcharge refund is stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "CNB Mobile Deposit for personal accounts at no charge. CNB2GO app and online banking support transfers between your own CNB accounts and bill pay; no Zelle or pay-a-person service found on the bank's pages. First order of CNB custom wallet checks free."
    },
    "sources": [
      {
        "url": "https://conwaynationalbank.com/personal/personal-checking/regular-checking/",
        "what": "CNB Free Checking: no minimum balance, no service charge, free ATM or debit card, free imaged statements, first check order free"
      },
      {
        "url": "https://conwaynationalbank.com/banking-fees/",
        "what": "$35 return item (NSF)/overdraft fee, $1 non-CNB ATM fees, mobile deposit no charge"
      },
      {
        "url": "https://www.conwaynationalbank.com/current-interest-rates/",
        "what": "interest checking rates (NOW 0.10%, SuperNOW tiers, effective 2026-12-16); no rate listed for Free Checking"
      },
      {
        "url": "https://conwaynationalbank.com/personal/mobile-banking/",
        "what": "app features: transfers between own accounts, balances, alerts"
      },
      {
        "url": "https://conwaynationalbank.com/mobile-banking-faq/",
        "what": "transfers limited to own accounts; bill pay"
      }
    ],
    "notes": [
      "2026-12-13: Chose CNB Free Checking, open to all non-business customers with no service charge. Regular Checking charges $5 a month plus $0.35 per debit below a $250 balance.",
      "2026-12-13: apy set to 0: the bank offers interest checking as NOW and SuperNOW accounts, and its rates page lists no rate for Free Checking.",
      "2026-12-13: Minimum opening deposit, Zelle, early direct deposit and joint ownership not stated on the bank's pages.",
      "2026-12-20: Re-read the Free Checking page, fee page, rates page (effective December 16, 2026) and mobile banking page. No service charge or minimum balance, $35 return item/overdraft fee with no cap stated, $1 non-CNB ATM fees, free mobile deposit, and no Free Checking rate unchanged."
    ]
  },
  {
    "institution": "bank-of-travelers-rest",
    "name": "Free Checking",
    "url": "https://www.bankoftravelersrest.com/checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly fee. Free eStatements with images.",
      "minOpen": 100,
      "overdraftFee": 28.5,
      "nsfFee": null,
      "overdraftBuffer": 10,
      "overdraftNote": "$28.50 per Overdraft Privilege item paid, up to $114 a day. No overdraft fee if the account is overdrawn by $10 or less at the end of the processing day. Overdraft Privilege limit $500, or $700 with recurring direct deposit. Returned item (NSF) fee not published on the bank's pages.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "Bank of Travelers Rest waives its own fee at non-BTR ATMs; other banks' surcharges apply. No ATM network or nationwide count is stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Free Zelle and free mobile check deposit in the myBTRmoney app. New customers who set up direct deposit and eStatements within 90 days receive $100 (terms apply)."
    },
    "sources": [
      {
        "url": "https://www.bankoftravelersrest.com/checking",
        "what": "Free Checking: no monthly fee, $100 to open, no interest, ATM fee waiver, $28.50 overdraft fee, Overdraft Privilege limits, Zelle, mobile deposit"
      },
      {
        "url": "https://www.bankoftravelersrest.com/overdraft-opt-in-form",
        "what": "$28.50 overdraft fee, $114 daily cap, no fee when overdrawn by $10 or less"
      },
      {
        "url": "https://www.bankoftravelersrest.com/mobile-banking",
        "what": "mobile check deposit and Zelle"
      }
    ],
    "notes": [
      "2026-12-13: Chose Free Checking, the bank's no-fee account. Other accounts: SimpleStart ($15), ValuePack ($7.50 waived at $500), Prestige ($10, waived 55+), Premium ($25 waived at $25,000).",
      "2026-12-13: overdraftBuffer set to 10 from the stated rule that no overdraft fee applies when overdrawn by $10 or less.",
      "2026-12-13: NSF / returned item fee not found: the bank publishes no fee schedule online. Joint ownership, ATM network and early direct deposit not stated.",
      "2026-12-20: Re-read the checking page, overdraft opt-in form and mobile banking page. No monthly fee, $100 to open, no interest, own foreign ATM fee waived, $28.50 overdraft fee with a $114 daily cap and no fee when overdrawn by $10 or less, $500/$700 Overdraft Privilege, free Zelle and mobile deposit unchanged. NSF fee still not published."
    ]
  },
  {
    "institution": "srp-federal-credit-union",
    "name": "Checking Account",
    "url": "https://srpfcu.org/bank/accounts/checking-account/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 200,
      "waiveDirectDeposit": null,
      "feeWaiver": "Regular Checking monthly service fee is $0. A $5.00 monthly Low Balance fee is assessed per checking account for members ages 21 to 65 whose end-of-day combined deposit balances never reach $200 during the month and who have no current active loan. Paper statements $1.00 a month, waived with eStatements.",
      "minOpen": null,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "Overdraft Privilege fee is tiered by the negative Available Balance change: $2 (up to $4.99), $10 ($5 to $9.99), $20 ($10 to $19.99), $30 ($20 to $29.99), $35 ($30 or more). NSF $35 per presentment. Overdraft Protection transfer from savings $2.00. No daily cap stated. Fee schedule effective December 1, 2026.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "$2.00 per withdrawal and $1.00 per inquiry at non-SRP ATMs, plus owner surcharges. Virtual Teller ATMs at SRP locations accept cash and check deposits. No network or nationwide count is stated.",
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Pay A Person sends money by email or mobile number through SRP Online and the SRP Mobile app. Mobile check deposit (Snap and Submit). No per-check charges."
    },
    "sources": [
      {
        "url": "https://srpfcu.org/bank/accounts/checking-account/",
        "what": "dividends on full balance, no per-check charges, overdraft protection from savings, Visa debit card"
      },
      {
        "url": "https://srpfcu.org/bank/fee-schedule/",
        "what": "Regular Checking $0 monthly, Basic Checking $10, $5 Low Balance fee terms, tiered overdraft fee, NSF $35, $2 transfer, non-SRP ATM fees, $1 paper statement fee (effective 2026-12-01)"
      },
      {
        "url": "https://srpfcu.org/member-news/rates/consumer-business-accounts/",
        "what": "Checking Account 0.10% APY, Basic Checking 0.00%, as of 2026-12-01"
      },
      {
        "url": "https://srpfcu.org/payaperson/",
        "what": "Pay A Person by email or mobile number"
      },
      {
        "url": "https://srpfcu.org/online-services/srp-mobile/",
        "what": "mobile check deposit"
      },
      {
        "url": "https://srpfcu.org/bank/atms/",
        "what": "Virtual Teller ATMs accept cash and check deposits"
      }
    ],
    "notes": [
      "2026-12-13: Chose the standard Checking Account (fee schedule: Regular Checking, $0 monthly service fee, 0.10% APY). Basic Checking charges $10 a month and earns 0.00%.",
      "2026-12-13: monthlyFee recorded as the $5 Low Balance fee because the fee schedule assesses it per checking account; most members avoid it with $200 in combined deposits, an active loan, or being under 21 or over 65. The main session may prefer monthlyFee 0 with this in feeWaiver.",
      "2026-12-13: overdraftFee recorded as $35, the per-item fee for overdrafts of $30 or more; smaller overdrafts cost $2 to $30 (see overdraftNote).",
      "2026-12-13: Minimum opening deposit, early direct deposit, joint ownership and ATM network not stated.",
      "2026-12-20: Re-read the checking page, fee schedule (effective December 1, 2026), rates page, Pay a Person, SRP Mobile and ATM pages. $0 Regular Checking service fee with the $5 Low Balance fee terms, tiered overdraft fee up to $35, $35 NSF, $2 transfer fee, $2 non-SRP ATM withdrawal fee, 0.10% APY and Virtual Teller cash deposits unchanged."
    ]
  },
  {
    "institution": "safe-federal-credit-union",
    "name": "RealLife Checking",
    "url": "https://www.safefed.org/checking-savings/checking-accounts",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance charge. Statement Mail Fee $5 a month, avoided with eStatements (not charged under 18 or 65 and older).",
      "minOpen": 25,
      "overdraftFee": 30,
      "nsfFee": 30,
      "overdraftBuffer": 0,
      "overdraftNote": "Overdraft Privilege fee $30 per item and NSF fee $30 per item each time presented, combined maximum $180 a day. Overdraft Privilege Plus for ATM and everyday debit card transactions is opt-in. Overdraft protection can link a line of credit, savings or money market account. Fee schedule current as of November 1, 2026.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 0,
      "freeAtms": 30000,
      "atmNote": "Access to over 30,000 CO-OP ATMs nationwide. The fee schedule lists no fee for members at other ATMs (its foreign ATM fee applies to non-members using SAFE ATMs); owner surcharges may apply.",
      "apy": 0.05,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Pay-a-Person in online and mobile banking. Remote Deposit Capture for mobile check deposit. No per-check fees."
    },
    "sources": [
      {
        "url": "https://www.safefed.org/checking-savings/checking-accounts",
        "what": "RealLife Checking: no monthly charge, $25 to open, $500 to earn dividends, no per-check fees, overdraft options; joint accounts FAQ"
      },
      {
        "url": "https://www.safefed.org/sites/default/files/00721%20-%20Deposit%20Rate%20Schedule.pdf",
        "what": "RealLife Checking 0.05% APY ($500 minimum to earn), PowerUp tiers, current as of 2026-12-04"
      },
      {
        "url": "https://www.safefed.org/sites/default/files/SAFE%20Federal%20Credit%20Union%20Fee%20Schedule.pdf",
        "what": "$30 Overdraft Privilege and NSF fees, $180 daily cap, $5 statement mail fee, ATM fees (current as of 2026-11-01)"
      },
      {
        "url": "https://safefed.org/checking-savings/mobile-online-banking",
        "what": "Remote Deposit Capture and Pay-a-Person"
      },
      {
        "url": "https://www.safefed.org/llms.txt",
        "what": "over 30,000 CO-OP ATMs nationwide"
      },
      {
        "url": "https://www.safefed.org/powerup",
        "what": "PowerUp Checking terms (alternative considered)"
      }
    ],
    "notes": [
      "2026-12-13: Chose RealLife Checking, the everyday no-fee account. PowerUp Checking also has no monthly fee and pays 3.00% APY on up to $20,000 (0.05% above, or on everything if requirements are missed: online banking, eStatements, $800 in monthly deposits), but it is limited to one per member and is not eligible for courtesy pay.",
      "2026-12-13: Early direct deposit and Zelle not stated on safefed.org pages read.",
      "2026-12-20: the checking page and rates page still show no monthly charge, $25 to open, no per-check fees and joint accounts; mobile banking shows Pay-a-Person and Remote Deposit Capture; llms.txt still cites over 30,000 CO-OP ATMs. PDFs decoded locally: Deposit Rate Schedule (current as of December 14, 2026) RealLife Checking 0.05% APY with $500 minimum; Fee Schedule (current as of November 01, 2026) $30 Overdraft Privilege and $30 NSF fee per item each time presented, combined maximum $180 a day, Statement Mail Fee $5 a month, foreign ATM fee only for non-members using SAFE ATMs."
    ]
  },
  {
    "institution": "north-state-bank",
    "name": "Rewards Checking",
    "url": "https://www.northstatebank.com/personal/spend-and-save/checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 10,
      "waive": "balance",
      "waiveBalance": 100,
      "waiveDirectDeposit": null,
      "feeWaiver": "$10 monthly maintenance fee waived with a $100 minimum daily balance.",
      "minOpen": 100,
      "overdraftFee": 33,
      "nsfFee": null,
      "overdraftBuffer": 0,
      "overdraftNote": "One overdraft fee waived per calendar year; after that $33 per transaction, up to five per day, and no fee on transactions of $50 or less. The NSF (returned item) fee is not published on the checking pages and no personal fee schedule could be found on the site. An Overdraft Protection line of credit is available.",
      "outOfNetworkAtmFee": null,
      "atmRefund": 12,
      "freeAtms": null,
      "atmNote": "Fees at non-North State Bank ATMs reimbursed up to $12 per statement cycle. The bank's own fee at other ATMs and its ATM count are not stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Zelle and Bill Pay included with all checking accounts; mobile deposit in the app. Rewards Checking pays up to $10 a month cash back (not interest) with an e-statement, 20+ paid debit card transactions and a $500+ direct deposit in the cycle."
    },
    "sources": [
      {
        "url": "https://www.northstatebank.com/personal/spend-and-save/checking",
        "what": "Checking lineup: Rewards Checking fee, waiver, $100 to open, $12 ATM reimbursement, $33 overdraft fee and caps, Zelle"
      },
      {
        "url": "https://www.northstatebank.com/personal/checking",
        "what": "Account summaries, cash back terms, no interest listed for Rewards Checking"
      },
      {
        "url": "https://www.northstatebank.com/personal/tools-and-resources/digital-banking",
        "what": "Mobile deposit and Zelle"
      },
      {
        "url": "https://www.northstatebank.com/online-banking-disclosures",
        "what": "Refers to a separate service charge schedule for NSF fees (no amounts)"
      }
    ],
    "notes": [
      "No personal checking account here is free for everyone: Beyond Checking ($5, waived with five debit card purchases, no overdraft or NSF fees) is a Bank On certified checkless account, so it was excluded per the brief. Chose Rewards Checking as the entry account (simplest waiver, a $100 daily balance). eChecking is the alternative: $10 waived with e-statement, Online Banking with one paid Bill Pay, and a direct deposit; paper-free; $15 ATM reimbursement.",
      "The checking page's comparison table shows garbled fee values ($01 or $10); the detailed account descriptions were used.",
      "No interest is listed for Rewards Checking; only Performance Checking 2.0 shows an APY (0.35% up to $10,000, as of 2026-12-01).",
      "2026-12-20: checking page re-read: Rewards Checking $10 fee waived with $100 minimum daily balance, $100 to open, ATM fees reimbursed up to $12 per statement cycle, one overdraft fee waived per year then $33 per transaction (max five per day, none on $50 or less), no interest, cash back up to $10 a month. NSF fee still not published. Digital banking page still lists Zelle and mobile deposit."
    ]
  },
  {
    "institution": "piedmont-federal-bank",
    "name": "PFFree Checking",
    "url": "https://www.piedmontfederal.bank/personal/checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 20,
      "waive": "balance",
      "waiveBalance": 100,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly fee in any cycle with one of: a $100 average daily balance, a $2,500 minimum balance across Piedmont Federal deposit accounts, or 25+ debit card purchases; otherwise $20.",
      "minOpen": 20,
      "overdraftFee": 20,
      "nsfFee": 20,
      "overdraftBuffer": 0,
      "overdraftNote": "Fee schedule: NSF paid check/ACH $20 per item, NSF returned check/ACH $20 per item, maximum $60 per day. Overdraft protection by automatic transfer from another Piedmont Federal account (no transfer fee listed) or a Fixed-Rate Personal Reserve line (credit approval).",
      "outOfNetworkAtmFee": 0,
      "atmRefund": "unlimited",
      "freeAtms": null,
      "atmNote": "Fee schedule lists ATM fees as FREE. The checking page advertises Free ATMs Worldwide and the debit card page says Piedmont Federal reimburses the service fees at any ATM in the world, with no monthly limit stated (the debit card page also says the benefit is free with a Statement Savings Account, not Start or Go accounts).",
      "apy": 0.01,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle offered (fee schedule lists Zelle microbusiness payment fees). Mobile deposit up to $5,000 per day. External transfers out cost $2 each; transfers in are free. Unlimited check writing."
    },
    "sources": [
      {
        "url": "https://www.piedmontfederal.bank/personal/checking",
        "what": "PFFree fee, waivers, $20 to open, earns interest, unlimited check writing, Free ATMs Worldwide, Zelle and mobile deposit listed"
      },
      {
        "url": "https://www.piedmontfederal.bank/rates",
        "what": "PFFree 0.01% APY (no effective date shown)"
      },
      {
        "url": "https://piedmontfederal.nyc3.cdn.digitaloceanspaces.com/pdf/Retail-Fee-Schedule.pdf",
        "what": "Fee schedule effective 04/01/2024: NSF paid and returned $20, $60 daily max, ATM fees free, external transfer $2, Zelle fees"
      },
      {
        "url": "https://www.piedmontfederal.bank/personal-features/debit-cards",
        "what": "Reimburses service fees at any ATM in the world"
      },
      {
        "url": "https://www.piedmontfederal.bank/features/overdraft-protection",
        "what": "Overdraft protection by automatic transfer or Personal Reserve line"
      }
    ],
    "notes": [
      "PFFree headlines No Monthly Fees but a footnote sets a $20 fee unless one waiver is met, so it was treated as a conditional-fee entry account. PFBoost ($4, checkless) and SmartStart (students 13 to 23) were excluded.",
      "The rates page shows a placeholder instead of an effective date for the 0.01% APY.",
      "2026-12-20: checking page unchanged ($20 to open, $20 fee unless $100 average daily balance, $2,500 in deposits or 25 debit purchases; unlimited check writing; Free ATMs Worldwide). Rates page still shows PFFree 0.01% APY with no date. Fee schedule PDF (04/01/2024) re-read: NSF paid and returned $20 each, $60 daily max, ATM fees free, $2 external transfer out. Debit card page still says ATM service fees are reimbursed worldwide with no monthly limit stated."
    ]
  },
  {
    "institution": "truliant-federal-credit-union",
    "name": "Essentials Plus Banking",
    "url": "https://www.truliantfcu.org/bank/essentials-plus-banking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 7.5,
      "waive": "direct-deposit",
      "waiveBalance": 1500,
      "waiveDirectDeposit": 500,
      "feeWaiver": "$7.50 monthly fee waived with $500+ in qualifying direct deposits (paycheck, pension or government benefits), a $1,500 average monthly checking balance, or a $5,000 average across qualifying deposit accounts; waived for the first two statement cycles. Paper statements cost $2 a month.",
      "minOpen": 25,
      "overdraftFee": 29,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "Balance Backup: $29 per item paid, up to six per day, no charge on transactions under $3, one fee waiver per calendar year on request. No fee when a transaction is declined. Overdraft transfer from another account or line of credit $3, once per day. A $10 fee applies to deposited items returned unpaid.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 0,
      "freeAtms": 80000,
      "atmNote": "80,000+ surcharge-free ATMs. Truliant's $2 non-Truliant ATM fee is waived on Essentials Plus; other ATM owners' surcharges may apply outside the network and are not refunded.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": false,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Truliant does not support Zelle and has no pay-a-person service; it can receive (not send) FedNow/RTP instant payments for free. Early Pay up to two days early, automatic. Mobile deposit in the app. Standard checks $10 per order. Cash deposits at Truliant and shared-branch ATMs."
    },
    "sources": [
      {
        "url": "https://www.truliantfcu.org/bank/essentials-plus-banking",
        "what": "Fee, waivers, $25 to open, $29 overdraft, Early Pay, 80,000+ ATMs, joint accounts, checks"
      },
      {
        "url": "https://www.truliantfcu.org/bank/checking-comparison",
        "what": "Lineup comparison: no interest, $0 NSF (rejected without fee), $10 check orders, ATM fees"
      },
      {
        "url": "https://www.truliantfcu.org/fees",
        "what": "Balance Backup $29, six per day, $3 overdraft transfer, $2 foreign ATM fee waived for Essentials Plus, $2 paper statement"
      },
      {
        "url": "https://www.truliantfcu.org/bank/checking/overdraft-protection",
        "what": "No charge under $3, no fee on declined transactions, one waiver per year"
      },
      {
        "url": "https://www.truliantfcu.org/digital-banking/mobile-check-deposit",
        "what": "Mobile check deposit"
      },
      {
        "url": "https://www.truliantfcu.org/knowledge-base/digital-wallet/truliant-and-the-zelle-app",
        "what": "Truliant does not support Zelle"
      },
      {
        "url": "https://www.truliantfcu.org/knowledge-base/instant-payments/instant-payments",
        "what": "Receive-only FedNow/RTP instant payments, free"
      },
      {
        "url": "https://www.truliantfcu.org/knowledge-base/atm/atm-deposits-and-withdrawals",
        "what": "Cash deposits at Truliant and shared-branch ATMs (per site search listing)"
      }
    ],
    "notes": [
      "No checking account is free for everyone. SafeSpend ($5, waived with $250 monthly deposits or age 23 and under) cannot write checks and has no overdraft service, so it was treated as a checkless account and excluded; Essentials Plus is the main account (labeled Most Popular).",
      "The comparison page shows $28 in its fee table and $29 in a footnote; the fee schedule, product page and overdraft page all say $29, which was used.",
      "2026-12-20: product, comparison, fee and overdraft pages re-read: $7.50 fee with the same three waivers and first two cycles waived, $25 to open, $29 overdraft (six per day, none under $3, one waiver per year on request), declined items not charged, $3 overdraft transfer, $2 paper statement, $10 returned deposit, $2 foreign ATM fee waived, 80,000+ surcharge-free ATMs, Early Pay up to 2 days, no dividends, Zelle not supported. The comparison table still shows $28 while other pages say $29."
    ]
  },
  {
    "institution": "allegacy-financial",
    "name": "SmartRate Checking",
    "url": "https://allegacy.org/personal/checking/smartrate",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service fee or minimum balance fee with eStatements; the fee schedule lists a $2 monthly paper statement fee for SmartRate, waived with eStatements.",
      "minOpen": 50,
      "overdraftFee": 29,
      "nsfFee": 29,
      "overdraftBuffer": 0,
      "overdraftNote": "Standard Overdraft Protection comes with SmartRate; Enhanced Overdraft Protection (debit card purchases) is opt-in. $29 per overdraft paid; $29 per item returned unpaid. Overdraft limit $100 for the first 60 days, up to $700 if qualified. Linked account transfers from savings or other accounts are free. No daily cap is published.",
      "outOfNetworkAtmFee": 1,
      "atmRefund": 25,
      "freeAtms": 40000,
      "atmNote": "40,000+ surcharge-free CO-OP ATMs. Allegacy charges $1 per withdrawal or transfer at non-Allegacy ATMs ($0.50 balance inquiry). Up to $25 a month in other ATM fees is refunded only in months the SmartRate requirements are met.",
      "apy": 0.05,
      "conditionalApy": 5,
      "condition": "Enroll in eStatements, make at least 20 debit card transactions per statement cycle, and have at least one direct deposit or ACH debit per cycle: 5.00% APY on balances up to $25,000, 0.10% above.",
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": true,
      "transferNotes": "No Zelle; Pay-a-Person in online and mobile banking (free next business day, $1 for immediate). Direct deposits up to two days early, automatically. Mobile deposit in the app."
    },
    "sources": [
      {
        "url": "https://allegacy.org/personal/checking/smartrate",
        "what": "Fee waiver with eStatements, $50 to open, 5.00% / 0.10% / 0.05% APYs as of 12-01-26, requirements, CO-OP ATMs, $25 refund, early direct deposit, mobile deposit, joint owner"
      },
      {
        "url": "https://allegacy.org/disclosures/fee-schedule",
        "what": "$2 paper statement fee (waived with eStatements), $29 insufficient funds paid and returned, $1 non-Allegacy ATM fee"
      },
      {
        "url": "https://allegacy.org/sites/default/files/2026-04/what-to-know-about-overdraft.pdf",
        "what": "$29 per overdraft paid, SOP included with SmartRate, $100/$700 limits, free linked account transfers"
      },
      {
        "url": "https://www.allegacy.org/digital-banking/ways-to-pay/",
        "what": "Pay-a-Person (free next day, $1 immediate), mobile deposit"
      }
    ],
    "notes": [
      "SmartRate is the only personal checking account in the Personal menu; Allegacy Preferred appears in the fee schedule ($3, waived over $250 average balance).",
      "SmartRate APYs are stated as accurate as of 2026-12-01. At $10,000 a qualifying member earns 5.00%; without the requirements all balances earn 0.05%.",
      "The fee schedule's descriptions for the paid and returned insufficient funds rows appear swapped, but both are $29.",
      "atmRefund 25 counts the refund available in months the SmartRate requirements are met, the same way the conditional rate is credited (and as for other accounts whose refunds depend on monthly qualifications).",
      "2026-12-20: SmartRate page and rates page re-read: no monthly fee with eStatements, $50 to open, 5.00% APY up to $25,000 and 0.10% above when qualified, 0.05% otherwise, accurate as of 12.01.26; 40,000+ CO-OP ATMs, up to $25 refund in qualifying months, early direct deposit, joint owner. Fee schedule unchanged ($29 insufficient funds paid and returned, $1 non-Allegacy ATM, $2 paper statement). Overdraft PDF read: $29 per overdraft paid, $100 then $700 limit, free linked account transfers. Pay-a-Person free next day, $1 immediate."
    ]
  },
  {
    "institution": "united-bank-zebulon",
    "name": "Just Checking Account",
    "url": "https://www.accessunited.com/personal/bank/checking-accounts",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service charge. A $3 paper statement fee applies unless you enroll in e-statements.",
      "minOpen": 50,
      "overdraftFee": 33,
      "nsfFee": 33,
      "overdraftBuffer": 0,
      "overdraftNote": "Deposit Account Agreement (August 1, 2026) fee schedule: $33.00 per overdraft item and $33.00 per NSF item presented. The fee schedule says an NSF fee is charged the first time an item is presented and the avoiding-overdrafts page says a represented item is not charged again; the agreement's NSF section says an NSF fee may be charged each time an item is presented, up to three per item. Overdraft Service is added to most consumer accounts unless you opt out, with a personalized limit; ATM and everyday debit card overdrafts need opt-in. The free Sweep Account Service can move funds from a linked account. No fee-free amount is stated.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "Agreement fee schedule: $2.00 per transaction at non-United Bank ATMs (the checking page footnote still says $1.50). The page mentions 1,100 Presto! ATMs across the Southeast with no additional withdrawal fees in the Gold Checking section, so it is not counted for Just Checking.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": true,
      "transferNotes": "Pay-a-person through the mobile banking app (P2P terms linked on the disclosures page). Cash deposits accepted at teller windows and United Bank ITMs per the deposit agreement. The comparison table shows free personal checks are not included with Just Checking."
    },
    "sources": [
      {
        "url": "https://www.accessunited.com/personal/bank/checking-accounts",
        "what": "Just Checking: no monthly service charge, $50 to open, no interest, $3 paper statement fee, mobile deposit; Gold and United Account comparison"
      },
      {
        "url": "https://www.accessunited.com/customer-service/disclosures",
        "what": "Deposit Account Agreement effective 2026-08-01 with fee schedule on page 35; notice that ATM and NSF fees increased"
      },
      {
        "url": "https://www.accessunited.com/avoiding-overdrafts",
        "what": "Overdraft Service, free Sweep Account Service, no fee for a represented NSF item"
      },
      {
        "url": "https://accessunited.com/assets/files/vULEJe04",
        "what": "2023 Deposit Account Agreement: joint accounts, pay-a-person, cash deposits at tellers and ITMs (its fee schedule is superseded)"
      },
      {
        "url": "https://www.accessunited.com/assets/files/FuG06XLm",
        "what": "Deposit Account Agreement (August 1, 2026 edition) fee schedule: $33 overdraft, $33 NSF, $2 non-United Bank ATM fee"
      }
    ],
    "notes": [
      "Chose Just Checking: the only personal checking account with no monthly service charge. The United Account ($4.95 a month, no checks, no overdraft) and Gold Checking ($15) were the alternatives.",
      "The August 1, 2026 agreement PDF was read on 2026-12-13 by extracting its text: NSF fee $33 (the 2023 agreement listed $22) and non-United Bank ATM fee $2.00 (was $1.50); the overdraft fee is $33 in both.",
      "2026-12-20: Re-read the checking page (Just Checking: no monthly service charge, $50 to open, no interest, $3 paper statement fee, mobile deposit, no free checks), the disclosures page and the August 1, 2026 agreement fee schedule ($33 overdraft, $33 NSF, $2.00 non-United Bank ATM). All fees unchanged. overdraftNote reworded: the agreement's NSF section allows up to three NSF fees per item, which differs from the fee schedule line and the avoiding-overdrafts page."
    ]
  },
  {
    "institution": "primesouth-bank",
    "name": "Prime Interest Checking",
    "url": "https://www.primesouth.com/Personal/Personal-Checking/Prime-Interest-Checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fees; the page says the account 'is and will always be free' whether or not the monthly qualifications are met.",
      "minOpen": 25,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "Fee schedule: $35.00 per overdraft item paid and $35.00 per nonsufficient funds item returned, for overdrafts created by checks, ACH, point of sale, ATM withdrawals, in-person withdrawals or other electronic means. No daily cap or fee-free amount is stated.",
      "outOfNetworkAtmFee": null,
      "atmRefund": 25,
      "freeAtms": null,
      "atmNote": "ATM withdrawal fees refunded nationwide up to $25 a month in months the account qualifies (12 debit card purchases, eStatements and one ACH debit or credit). The fee schedule lists no fee of its own for other banks' ATMs, but does not say so outright, so that fee is left as not stated.",
      "apy": 0.01,
      "conditionalApy": 4.07,
      "condition": "in months with at least 12 debit card purchases, eStatements and one ACH debit or credit posted (4.07% on balances up to $25,000; 0.35% above)",
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Online banking and bill pay, mobile banking with mobile deposit, and Zelle (listed under PrimeSouth's digital banking services)."
    },
    "sources": [
      {
        "url": "https://www.primesouth.com/Personal/Personal-Checking/Prime-Interest-Checking",
        "what": "4.07% APY up to $25,000 when qualified, 0.01% otherwise, qualifications, ATM refunds up to $25, no monthly fee, $25 to open, unlimited check writing, mobile deposit"
      },
      {
        "url": "https://www.primesouth.com/Personal/Personal-Checking",
        "what": "Personal checking lineup: Prime Interest, Prime Rewards, Choice (direct deposit required) and Prime Senior Checking"
      },
      {
        "url": "https://www.primesouth.com/Tools-Services/Tools/Fee-Schedule",
        "what": "Fee schedule: $35 overdraft (paid item) and $35 NSF (returned item) fees"
      }
    ],
    "notes": [
      "Prime Interest Checking was chosen as PrimeSouth's free account open to anyone: it has no monthly fee whether or not the qualifications are met. Choice Checking requires direct deposit to keep the account, and Prime Senior Checking is limited to customers 50 and older.",
      "Read with curl on 2026-12-13; the site returns 403 to the fetch tool.",
      "2026-12-20: read with curl (WebFetch gets 403). Prime Interest Checking page unchanged: 4.07% APY up to $25,000 and 0.35% above when qualified (12 debit card purchases, eStatements, one ACH), 0.01% otherwise, APYs accurate as of 11/01/2022, ATM fee refunds up to $25 a month when qualified, no monthly maintenance fees, $25 to open, mobile deposit. Fee schedule: $35.00 overdraft paid item and $35.00 NSF returned item. Zelle in the app."
    ]
  },
  {
    "institution": "american-pride-bank",
    "name": "American Rewards Checking",
    "url": "https://www.americanpride.bank/personal/checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "Described as a free account. eStatement enrollment is one of the monthly reward qualifications, not a fee condition.",
      "minOpen": 50,
      "overdraftFee": null,
      "nsfFee": null,
      "overdraftBuffer": null,
      "overdraftNote": "American Pride Bank's pages publish no overdraft or NSF fee for personal checking and no fee schedule or deposit disclosure is linked on the site. The American First account (ages 18 to 26) mentions refunding 2 NSF fees per year.",
      "outOfNetworkAtmFee": null,
      "atmRefund": 25,
      "freeAtms": null,
      "atmNote": "Up to $25 in domestic ATM fee refunds per qualification cycle, only when the monthly qualifications are met; fees of $5.00 or more need an ATM receipt. No fee-free ATM network count is stated.",
      "apy": 0.05,
      "conditionalApy": 5,
      "condition": "Each monthly cycle: eStatements plus either 7 ACH debits and/or direct deposits, or 12 debit card purchases and at least one direct deposit or ACH. 5.00% APY applies on balances up to $100,000, 0.50% APY on the portion above; 0.05% APY on all balances if not qualified.",
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Mobile deposit is offered as Remote Deposit Anywhere (qualifications apply). Bank to Bank Transfers link accounts at other financial institutions (external cutoff 3:30 pm on business days). Online and mobile banking have a pay-a-person feature that uses the recipient's phone number and email address. Zelle is not mentioned."
    },
    "sources": [
      {
        "url": "https://www.americanpride.bank/personal/checking",
        "what": "American Rewards: free account, $50 to open, 5.00% APY up to $100,000 when qualified, 0.05% base, qualifications, up to $25 ATM refunds when qualified; rates stated as of 01/15/2026"
      },
      {
        "url": "https://www.americanpride.bank/personal/services",
        "what": "Remote Deposit Anywhere mobile deposit, bank-to-bank transfers"
      },
      {
        "url": "https://www.americanpride.bank/online-and-mobile-banking",
        "what": "Transfer cutoff times and pay-a-person transfers"
      },
      {
        "url": "https://www.americanpride.bank/terms-and-conditions",
        "what": "Checked for fee schedule or disclosures: none listed"
      }
    ],
    "notes": [
      "Chose American Rewards: both American Rewards and American Freedom (3% debit cash back) are free accounts anyone can open; Rewards is the main interest checking product. American First (ages 18 to 26) and American Heritage (50 and over) are age-restricted.",
      "The checking page gives the rates as of 01/15/2026 but a repeated footnote says APYs accurate as of 11/12/2025; the rate shown today is recorded.",
      "Limit one American Rewards account per SSN.",
      "2026-12-20: Re-read the checking page ('Free account', $50 to open, 5.00% APY up to $100,000 and 0.50% above when qualified, 0.05% otherwise, APYs accurate as of 01/15/2026 with a repeated 11/12/2025 footnote), the Open Now rates page and the services page; no overdraft or NSF fee is published. The checking page says ATM fees are reimbursed up to $25 'if qualifications are met', so atmNote now says so. instantTransfers null -> true: the online and mobile banking page describes pay a person, the same basis used for the savings row."
    ]
  },
  {
    "institution": "delta-community-credit-union",
    "name": "Free Checking",
    "url": "https://www.deltacommunitycu.com/personal/banking/checking-accounts/free-checking.html",
    "asOf": "2026-12-13",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service fee and no required minimum monthly balance.",
      "minOpen": 0,
      "overdraftFee": 25,
      "nsfFee": 15,
      "overdraftBuffer": 0,
      "overdraftNote": "Courtesy Pay: $25 per item paid. NSF: $15 per presentment. Overdraft transfer: $3 from a deposit account, $5 from a credit account. No daily cap is stated. SpendSafe Checking is the no-overdraft-fee alternative.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": 33000,
      "atmNote": "Surcharge-free CO-OP network: more than 33,000 ATMs in all 50 states per Delta Community's January 2026 post. $2 per transaction at non-network ATMs; $500 daily ATM withdrawal limit.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Zelle and mobile check deposit listed in the checking comparison. Deposits at surcharge-free ATMs. Unlimited check writing."
    },
    "sources": [
      {
        "url": "https://www.deltacommunitycu.com/personal/banking/checking-accounts/free-checking.html",
        "what": "No monthly fee, no minimum deposit, surcharge-free ATM deposits, checks, joint owners"
      },
      {
        "url": "https://www.deltacommunitycu.com/personal/banking/checking-accounts.html",
        "what": "Comparison: $25 Courtesy Pay, $15 NSF, $2 out-of-network ATM fee, Zelle, mobile deposit, unlimited check writing"
      },
      {
        "url": "https://www.deltacommunitycu.com/home/fees.html",
        "what": "Fee schedule: $25 per item paid, $15 per presentment, $3/$5 overdraft transfers, $2 non-network ATM"
      },
      {
        "url": "https://www.deltacommunitycu.com/knowledge-center/blog/january-2026/don-t-be-scammed-by-an-atm-skimmer.html",
        "what": "CO-OP network of more than 33,000 surcharge-free ATMs"
      }
    ],
    "notes": [
      "Free Checking earns no interest (Interest Checking is the interest-bearing option).",
      "2026-12-20: Re-read the checking comparison ($0 monthly fee, no minimum opening deposit, $25 Courtesy Pay per item, $15 NSF per presentment, $2 out-of-network ATM, Zelle, mobile deposit, unlimited check writing, no dividends), the fee schedule ($3 and $5 overdraft transfers, no daily cap), the Free Checking page (surcharge-free ATM deposits, checks) and the January 2026 post (more than 33,000 CO-OP ATMs). No fee changes. The Free Checking page text returned today does not mention joint owners, so jointAccounts was not re-seen and is kept."
    ]
  },
  {
    "institution": "robins-financial-credit-union",
    "name": "Classic Checking Account",
    "url": "https://www.robinsfcu.org/checking-accounts",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": null,
      "minOpen": 25,
      "overdraftFee": 25,
      "nsfFee": null,
      "overdraftBuffer": 0,
      "overdraftNote": "Consumer fee schedule: Bounce Protection overdraft fee $25.00 for each submission or resubmission of checks, ACH and other transactions; for point-of-sale and ATM withdrawals the $25.00 applies only when the account is $50.01 or more negative, so debit card and ATM overdrafts of up to $50 carry no fee (checks and ACH have no such cushion, so no cushion is scored). A separate returned-item (NSF) fee is not listed; an ACH Non-Post Fee is $5.00 per occurrence.",
      "outOfNetworkAtmFee": 1,
      "atmRefund": null,
      "freeAtms": null,
      "atmNote": "No fee at Robins Financial ATMs; $1.00 for each transaction or balance inquiry at any other ATM. The checking page says ATM refunds need a 'qualifying checking account' without saying whether Classic Checking qualifies.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Digital Banking transfers to accounts at Robins Financial or other financial institutions, bill pay and mobile check deposit in the apps. Zelle or another pay-a-person service is not mentioned on the pages read."
    },
    "sources": [
      {
        "url": "https://www.robinsfcu.org/checking-accounts",
        "what": "Classic Checking: age 16+, $25 initial deposit, $0 minimum balance, no monthly maintenance fee, any number of checks; Advantage Checking is the dividend-paying account"
      },
      {
        "url": "https://www.robinsfcu.org/rates/fees/consumer",
        "what": "Consumer fees: $25 Bounce Protection overdraft fee, $50.01 threshold for POS and ATM, $1 fee at other ATMs, $5 ACH non-post fee"
      },
      {
        "url": "https://www.robinsfcu.org/digital-banking",
        "what": "Digital Banking: transfers to other financial institutions, bill pay, mobile check deposit"
      }
    ],
    "notes": [
      "apy 0: the checking page describes Advantage Checking (a $10,000 minimum balance) as the account that pays dividends; no rate is listed for Classic Checking.",
      "Read with curl on 2026-12-13; the site returns 403 to the fetch tool.",
      "2026-12-20: read with curl (WebFetch gets 403). Checking page: Classic Checking $25 initial deposit, $0 minimum, no monthly maintenance fee; ATM refunds need a qualifying checking account. Consumer fee schedule: Bounce Protection $25.00 per submission, POS and ATM only at $50.01 or more negative; $1.00 per transaction or inquiry at other ATMs; ACH Non-Post Fee $5.00. Digital Banking: transfers to other financial institutions, mobile check deposit in the apps."
    ]
  },
  {
    "institution": "georgias-own-credit-union",
    "name": "All Access Checking",
    "url": "https://www.georgiasown.org/checking/all-access",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service fee and no balance or deposit minimums. A $5 per mailed statement fee applies unless you enroll in eStatements.",
      "minOpen": 0,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "Premium Overdraft fee $35 per presentment; NSF fee $35 per presentment. Overdraft Protection Transfers from Primary Savings are set up at opening, $6 per transfer. Premium Overdraft Protection is available after an account-opening probationary period; one-time debit card and ATM coverage needs opt-in. No daily cap is stated.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 0,
      "freeAtms": 30000,
      "atmNote": "30,000+ surcharge-free ATMs and 5,000+ shared branches (CO-OP). $3 per withdrawal, inquiry or transfer at out-of-network ATMs.",
      "apy": 0.01,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Early Direct Deposit up to two days early. Zelle offered; person-to-person and outside account transfers are free per the fee schedule. Mobile check deposit in the app. Checks available (check printing charge varies by style)."
    },
    "sources": [
      {
        "url": "https://www.georgiasown.org/checking/all-access",
        "what": "No monthly service fee with eStatements, $5 mailed statement fee, no deposit minimums, Early Direct Deposit, 30,000+ ATMs, joint owner rules"
      },
      {
        "url": "https://www.georgiasown.org/checking",
        "what": "Comparison: 30,000+ surcharge-free ATMs, $35 Premium Overdraft fee, $6 transfer fee"
      },
      {
        "url": "https://www.georgiasown.org/pdf/disclosures/tis_sav_ck.pdf",
        "what": "Consumer Truth-in-Savings Disclosure: All Access Checking 0.01% / 0.01% APY, monthly compounding, effective December 1 to December 31, 2026"
      },
      {
        "url": "https://www.georgiasown.org/pdf/disclosures/tis_fee_schedule.pdf",
        "what": "Consumer Truth-in-Savings Fee Schedule 1.01.25: $35 OD, $35 NSF, $6 transfer, $3 out-of-network ATM, $5 mailed statement, free P2P transfers"
      },
      {
        "url": "https://www.georgiasown.org/pdf/disclosures/overdraft-services-disclosure.pdf",
        "what": "Overdraft Services Disclosure (rev. 05/15/2024): eligibility, probationary period, opt-in"
      },
      {
        "url": "https://www.georgiasown.org/support/banking-services/overdraft-protection",
        "what": "$35 Premium Overdraft Fee, $6 Overdraft Transfer Fee, opt-in for one-time debit and ATM"
      }
    ],
    "notes": [
      "2026-12-13: All Access APY not verified; the checking rates table on the rates page rendered empty (client-side). All Access is likely non-dividend but no page said so.",
      "2026-12-20: apy null -> 0.01: the Consumer Truth-in-Savings Disclosure lists All Access Checking (with Golden Bell, Student Access and i[check]) at a 0.01% dividend rate / 0.01% APY, compounded and credited monthly, no balance tiers, effective December 1 to December 31, 2026. Also re-read the All Access page, checking comparison, fee schedule 1.01.25 ($35 OD, $35 NSF, $6 transfer, $3 out-of-network ATM, starter checks free), overdraft protection page and Zelle page; no other changes."
    ]
  },
  {
    "institution": "seacoast-bank",
    "name": "Essential Checking",
    "url": "https://www.seacoastbank.com/personal/banking/checking/essential-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 10,
      "waive": "easy",
      "waiveBalance": null,
      "waiveDirectDeposit": 500,
      "feeWaiver": "$10 monthly maintenance fee is $0 when you opt into eStatements and meet one of: account holder age 24 or younger, one direct deposit of $500 or more per statement cycle, or 10 or more debit card purchases per statement cycle.",
      "minOpen": null,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 5,
      "overdraftNote": "$35 per item for overdrafts or returned (NSF) items, at most seven overdraft and returned item fees per calendar day. Fees are waived if the account is overdrawn $5.00 or less at the end of the business day, or if the transaction causing the overdraft is $5.00 or less. Overdraft Protection Transfer (CheckProtek) is $10 per transfer.",
      "outOfNetworkAtmFee": 3.5,
      "atmRefund": 0,
      "freeAtms": 55000,
      "atmNote": "Fee-free at 55,000+ Allpoint ATMs (the bank says worldwide, including the USA, UK, Canada, Australia and Mexico) plus Seacoast ATMs. $3.50 Seacoast fee per inquiry or transaction at non-Seacoast ATMs. ATM rebates are listed only for Preferred (2 per cycle) and Elite (4 per cycle), not Essential.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle offered (Zelle Network Standard Terms, January 2026, on the Agreements and Disclosures page). Mobile check deposit in the Seacoast app. Unlimited check writing."
    },
    "sources": [
      {
        "url": "https://www.seacoastbank.com/personal/banking/checking/essential-checking",
        "what": "$10 monthly fee and eStatements plus one-of waiver, no minimum balance, 55,000+ Allpoint ATMs, mobile deposit, unlimited check writing"
      },
      {
        "url": "https://www.seacoastbank.com/personal/checking",
        "what": "Checking lineup (Essential, Preferred, Elite, BankOn Opportunity); only Elite listed as earning interest; ATM rebates only on Preferred and Elite"
      },
      {
        "url": "https://www.seacoastbank.com/hubfs/Consumer_Account_Fees_and_Service_Charges_Rev09-25.pdf",
        "what": "Consumer fee schedule effective August 1, 2025: $35 NSF/overdraft per item, 7 per day max, $5 de minimis, $10 CheckProtek transfer, $3.50 non-Seacoast ATM fee"
      },
      {
        "url": "https://www.seacoastbank.com/agreements-and-disclosures",
        "what": "Links to fee schedule, deposit agreement, and Zelle terms (January 2026)"
      }
    ],
    "notes": [
      "Chose Essential Checking: the entry account of the personal lineup; BankOn Opportunity Checking is excluded as a bank-on account.",
      "Waive set to easy because 10 debit card purchases per cycle (with eStatements) avoids the fee without a direct deposit; the $500 direct deposit is an alternative.",
      "apy set to 0: the checking pages list interest only for Elite Checking.",
      "Minimum opening deposit not stated on the product or compare pages.",
      "2026-12-20: the Essential Checking page still shows the $10 monthly fee waived with eStatements plus one of age 24 or younger, one $500 direct deposit or 10 debit card purchases per cycle, no minimum balance, 55,000+ Allpoint ATMs worldwide, mobile deposit and unlimited check writing, with no interest listed. The fee schedule effective August 1, 2025 still lists $35 per NSF or overdraft item, seven per day, the $5.00 waiver, $10 CheckProtek transfer and $3.50 at non-Seacoast ATMs. The checking lineup page still lists ATM rebates only for Preferred and Elite."
    ]
  },
  {
    "institution": "amerant-bank",
    "name": "Value Checking",
    "url": "https://www.amerantbank.com/products/personal/personal-checking/value-checking/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 5,
      "waive": "easy",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "$5 monthly service fee avoided with any one of: enroll in e-Statements, a monthly direct deposit (no minimum stated), or 4 debit card transactions per statement cycle (ATM withdrawals do not count). Mailed paper statements are $5 each per the Schedule of Fees.",
      "minOpen": 50,
      "overdraftFee": 10,
      "nsfFee": null,
      "overdraftBuffer": 100,
      "overdraftNote": "Personal accounts: $10 per overdraft item paid, at most 5 items paid per day. Amerant CoverMe: items that leave the account overdrawn by $100 or less are paid with no fee (checks, debit card, ACH). Overdraft protection available from savings, money market or a line of credit. The fee schedule lists a returned-item fee only for business accounts ($35); the personal line says only \"$10 per item paid\".",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "No Amerant fee and surcharge-free at Amerant Bank ATMs, Publix Presto! ATMs and Allpoint network ATMs; no nationwide count stated. $2.50 per withdrawal and $2.50 per balance inquiry at other ATMs.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle in the Amerant app and Online Banking, no charge for personal accounts. Outgoing external ACH transfers via online/mobile banking are $5 each; incoming free. Unlimited check writing."
    },
    "sources": [
      {
        "url": "https://www.amerantbank.com/products/personal/personal-checking/value-checking/",
        "what": "$5 fee, waiver, $50 to open, CoverMe up to $100, ATM networks, Zelle and mobile deposit"
      },
      {
        "url": "https://media.amerantbank.com/wp-content/uploads/2023/01/AMTB_Personal_CASA_Grid_Current.pdf",
        "what": "Personal account grid dated December 2026: Value Checking $50 to open, $5 fee, waivers, no interest, unlimited check writing, no fees on daily overdraft balances of $100 or less"
      },
      {
        "url": "https://media.amerantbank.com/wp-content/uploads/2022/12/AMTB-MISC-DOMENG.pdf",
        "what": "Schedule of Fees effective November 16, 2026: personal overdraft $10 per item paid, 5 per day, other ATM $2.50, paper statement $5, Zelle no charge, outgoing ACH $5"
      }
    ],
    "notes": [
      "Chose Value Checking: the entry account of the lineup (Interest Checking has a $15 fee, Student Checking is age-limited).",
      "nsfFee left null: the personal overdraft line covers paid items only; the account grid footnote says a fee may be imposed for paid or returned overdrafts, so whether returned personal items carry a fee is not stated.",
      "2026-12-20: the Value Checking page and the account grid dated December 2026 still show $50 to open, $5 monthly fee avoided with e-Statements, monthly direct deposit or 4 debit card transactions per cycle, no interest, unlimited check writing, CoverMe no-fee overdraft up to $100, and Amerant, Presto! and Allpoint ATMs. The Schedule of Fees effective November 16, 2026 still lists personal overdrafts at $10 per item paid (5 per day), business $35 paid or returned, other ATMs $2.50 per withdrawal and inquiry, mailed statements $5, personal Zelle no charge and outgoing online ACH $5."
    ]
  },
  {
    "institution": "ocean-bank",
    "name": "Ocean Personal Free Checking",
    "url": "https://www.oceanbank.com/personal/personal-banking/checking.html",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fee. The account guide shows N/A in the paper statement fee column for Free Checking; the general fee schedule lists $5.00 per paper statement period.",
      "minOpen": 20,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "$35 per paid non-sufficient funds item and $35 per returned item. No daily cap stated. Overdraft interest listed at 17.65% (daily). Uncollected funds: $21 paid item, $35 returned item.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "No charge at Ocean Bank, Allpoint U.S. and Publix Presto! ATMs; no nationwide count stated. Non-proprietary ATM fees: $2.00 per withdrawal, $1.00 per inquiry, $1.00 per transfer.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Zelle for Ocean checking, savings and money market holders (U.S. banks and credit unions only). Mobile Deposit in Mobile Banking."
    },
    "sources": [
      {
        "url": "https://www.oceanbank.com/personal/personal-banking/checking.html",
        "what": "Personal Free Checking: $0 monthly fee, $20 to open, unlimited transactions, mobile deposit, Zelle, Ocean/Allpoint/Presto! ATMs"
      },
      {
        "url": "https://www.oceanbank.com/content/dam/documents-en/personal-accounts-overview.pdf",
        "what": "Personal Checking and Savings Account Guide and Schedule of Fees effective December 1, 2026: Free Checking $20 to open, no fee, no APY; $35 paid and returned NSF items; non-proprietary ATM fees; paper statement $5"
      }
    ],
    "notes": [
      "Chose Personal Free Checking: no monthly fee and open to anyone (Student, Minor and Prime Advantage are age-based).",
      "2026-12-20: the checking page still shows Personal Free Checking with no monthly fee, $20 to open, unlimited transactions, mobile deposit and no fee at Ocean Bank and Presto! ATMs. The Schedule of Fees effective December 1, 2026 (rev 10.9.26) still lists Free Checking at $20 with no fee and N/A paper statement fee, $35 paid and returned NSF items, 17.65% overdraft interest, $21/$35 uncollected funds fees, and non-proprietary ATM fees of $2.00 withdrawal, $1.00 inquiry and $1.00 transfer with Allpoint and Presto! free. Zelle and mobile deposit confirmed on the online banking page."
    ]
  },
  {
    "institution": "midflorida-credit-union",
    "name": "Free Checking",
    "url": "https://www.midflorida.com/personal/checking/free-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fee. The $3 monthly paper statement fee is waived for Free Checking accounts.",
      "minOpen": 50,
      "overdraftFee": 25,
      "nsfFee": 25,
      "overdraftBuffer": 0,
      "overdraftNote": "$25 per overdraft item for checks and ACH. ATM and debit card overdrafts (Check Advance, opt-in, up to $1,000): $10 for the first overdraft in a month, $25 for each later one that month; Check Advance items of $5 or less carry no fee. $25 per item returned for insufficient funds (refunded if a paper check is returned). Overdraft fees beyond 5 in one day are rebated. Negative balance fee of $5 per day from the sixth day the account is negative by more than $30. Courtesy transfer from savings or checking $3 per transfer ($10 from a loan).",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": 1300,
      "atmNote": "Over 1,300 no-fee ATMs: MIDFLORIDA and Publix Presto! ATMs. Foreign ATM transaction fee $2.00 per item.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Early Paycheck: direct deposit up to 2 days early when the employer sends the file early. Zelle offered (site has a Zelle page and guide). Mobile check deposit in the app."
    },
    "sources": [
      {
        "url": "https://www.midflorida.com/personal/checking/free-checking",
        "what": "No monthly fee, $50 to open, 0.00% APY, over 1,300 no-fee ATMs, Early Paycheck, mobile deposit, Zelle guide link"
      },
      {
        "url": "https://www.midflorida.com/personal/checking",
        "what": "Checking lineup and Check Advance up to $1,000 on debit card and ATM transactions"
      },
      {
        "url": "https://www.midflorida.com/resources/account-details/consumer-fees",
        "what": "Consumer fees effective October 1, 2026: overdraft and NSF fees, daily rebate above 5, $5 threshold, courtesy transfer $3, foreign ATM $2.00, paper statement fee waived for Free Checking"
      }
    ],
    "notes": [
      "Membership and eligibility requirements apply. Savings share deposit amount not stated on the pages read.",
      "overdraftFee recorded as $25 (checks and ACH, and the second or later ATM/debit overdraft each month); the first ATM/debit overdraft each month is $10.",
      "2026-12-20: the Free Checking page still shows no monthly fee, $50 to open, 0.00% APY, over 1,300 no-fee MIDFLORIDA and Presto! ATMs, Early Paycheck up to two days early and mobile deposit. The checking page still offers Check Advance up to $1,000 on debit card and ATM transactions. The consumer fee schedule (effective October 1, 2026) still lists $25 per overdraft and returned item, ATM/debit overdrafts $10 first and $25 after each month, no fee on Check Advance items of $5 or less, rebate above 5 per day, $5 daily negative balance fee, $3 courtesy transfer, $2.00 foreign ATM fee and the paper statement fee waived for Free Checking."
    ]
  },
  {
    "institution": "founders-federal-credit-union",
    "name": "Checking Account",
    "url": "https://www.foundersfcu.com/checking-account",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly fees and no minimum balance. Accounts without eStatements pay $2 for each statement by mail.",
      "minOpen": null,
      "overdraftFee": 32,
      "nsfFee": 32,
      "overdraftBuffer": 3,
      "overdraftNote": "Fee schedule: Insufficient Funds and Founders Privilege fees are $32.00 per item when the item is greater than $3.00, no charge for items of $3.00 or less; maximum $160 a day. Founders Privilege may pay up to $500 of overdrawn checks, ACH and opted-in debit card purchases. Transfers from savings or a line of credit are other overdraft options.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": null,
      "freeAtms": null,
      "atmNote": "No charge at Founders ATMs; $2.00 per withdrawal and $1.00 per balance inquiry or transfer at other ATMs. No ATM fee refund is mentioned.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": true,
      "transferNotes": "Founders Pay sends money to other Founders members and pays bills from checking; Zelle is not mentioned. Mobile Deposit in the Founders app."
    },
    "sources": [
      {
        "url": "https://www.foundersfcu.com/checking-account",
        "what": "Checking Account: free with eStatements, $2 statement by mail fee, no minimum balance, debit card, joint owner rule for members under 18"
      },
      {
        "url": "https://www.foundersfcu.com/truth-savings-rates-and-fees-schedule",
        "what": "Fee schedule: $32 insufficient funds and Founders Privilege fees above $3, foreign ATM fees"
      },
      {
        "url": "https://www.foundersfcu.com/founders-privilege",
        "what": "Founders Privilege overdraft coverage up to $500, $32 per item above $3, $160 daily maximum"
      },
      {
        "url": "https://www.foundersfcu.com/founders-pay",
        "what": "Founders Pay: member-to-member transfers and bill pay"
      },
      {
        "url": "https://www.foundersfcu.com/dividend-rates",
        "what": "Checking Account 0.00% APY, rates effective December 11, 2026"
      }
    ],
    "notes": [
      "minOpen null: the dividend rates page lists the Checking Account minimum opening deposit as N/A, which may mean none is required but does not say so.",
      "Read with curl on 2026-12-13; the site returns 403 to the fetch tool.",
      "2026-12-20: read with curl (WebFetch gets 403). Dividend rates page: Checking Account 0.00% (effective December 17, 2026). Fee schedule: Insufficient Funds and Founders Privilege fees $32.00 per item over $3.00, no charge at $3.00 or less; $2.00 foreign ATM withdrawal, $1.00 balance inquiry or transfer, no charge at Founders ATMs; statement by mail $2.00. Founders Privilege page: may pay up to $500, maximum daily fee $160. Checking page still lists mobile deposit and Founders Pay."
    ]
  },
  {
    "institution": "allsouth-federal-credit-union",
    "name": "Freedom Checking",
    "url": "https://www.allsouth.org/freedom-checking/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No maintenance fee and no minimum balance.",
      "minOpen": 25,
      "overdraftFee": 20,
      "nsfFee": 0,
      "overdraftBuffer": 0,
      "overdraftNote": "$20 per paid overdraft item (Overdraft Privilege and overdrafts on ATM and everyday debit card transactions). $0 for items returned unpaid. Overdraft transfer from savings $4; line of credit transfers subject to loan terms. No daily cap stated. Fee schedule effective January 28, 2026.",
      "outOfNetworkAtmFee": 1,
      "atmRefund": 0,
      "freeAtms": 30000,
      "atmNote": "Surcharge-free at over 30,000 ATMs nationwide. Out-of-network ATMs: $1.00 per withdrawal and $0.75 per inquiry, plus owner surcharges.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Early Payday: direct deposits up to one day early. Free Zelle. Mobile check deposit in the AllSouth app. Opening deposit $25 online; no minimum deposit in person."
    },
    "sources": [
      {
        "url": "https://www.allsouth.org/freedom-checking/",
        "what": "no maintenance fee, $25 online opening deposit (none in person), 30,000+ surcharge-free ATMs, Early Payday up to one day early, Zelle, joint owners"
      },
      {
        "url": "https://www.allsouth.org/bank/checking/",
        "what": "checking lineup (Premium, Freedom, Basic, Teen)"
      },
      {
        "url": "https://www.allsouth.org/fee-schedule/",
        "what": "Freedom $0 monthly, $20 overdraft fee, $0 NSF, $4 overdraft transfer, out-of-network ATM fees (effective 2026-01-28)"
      },
      {
        "url": "https://www.allsouth.org/rates/",
        "what": "checking rates as of 2026-12-01: only Premium Checking and Interest Checking listed"
      },
      {
        "url": "https://www.allsouth.org/bank/mobile-banking/",
        "what": "mobile check deposit and Zelle"
      }
    ],
    "notes": [
      "2026-12-13: Chose Freedom Checking, the no-fee everyday account. Premium Checking also has no maintenance fee and pays 4.59% APY on up to $10,000 (0.10% above or if not qualified: 10+ debit purchases of $3+, $500+ direct deposit, eStatements and Online Banking), but it is limited to one per tax ID, requires age 18+, and does not qualify for Overdraft Privilege. Basic Checking charges $5.95, waived with 15 debit card uses.",
      "2026-12-13: apy set to 0: the rates page lists checking rates only for Premium Checking and Interest Checking.",
      "2026-12-13: earlyDirectDeposit true for Early Payday, which is up to one day early (not two).",
      "2026-12-20: Re-read the Freedom Checking page, fee schedule (effective January 28, 2026), rates page (December 1, 2026) and online and mobile banking page. No maintenance fee, $25 online opening deposit, $20 overdraft fee, $0 NSF, $4 overdraft transfer, $1 out-of-network ATM fee, 30,000+ ATMs, Early Payday up to one day early, Zelle and mobile deposit unchanged; no Freedom Checking rate listed."
    ]
  },
  {
    "institution": "palmetto-citizens-federal-credit-union",
    "name": "Classic Checking",
    "url": "https://www.palmettocitizens.org/personal/checking/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service fees and no minimum balance. Statement mailing $3 a month for personal accounts (no cost for members 17 and under or 65 and older).",
      "minOpen": null,
      "overdraftFee": 29,
      "nsfFee": 29,
      "overdraftBuffer": 0,
      "overdraftNote": "Overdraft Privilege $29 per presentment; NSF $29 per presentment. Overdraft protection available through a line of credit, share-secured line, HELOC or money market link (a small fee applies to automated advances; manual transfers in online or mobile banking or at an office are free). No daily cap stated.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "Palmetto Citizens and Allpoint ATMs at no cost; $2.00 per transaction at other ATMs. The pages read describe a large surcharge-free network but give no count.",
      "apy": 0.01,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Send money to anyone by email or mobile number, and transfer to your accounts at other institutions, in online and mobile banking. Mobile check deposit in the app. Direct deposits often arrive a day early (not guaranteed)."
    },
    "sources": [
      {
        "url": "https://www.palmettocitizens.org/personal/checking/",
        "what": "Classic Checking: no monthly service fees, no minimum balance, 0.01% at $500+, surcharge-free ATM network"
      },
      {
        "url": "https://www.palmettocitizens.org/rates/",
        "what": "Classic Checking 0.01% APY as of 2026-10-01; fee schedule: $29 Overdraft Privilege and NSF, $2 non-Palmetto Citizens / non-Allpoint ATM fee, $3 statement mailing"
      },
      {
        "url": "https://www.palmettocitizens.org/overdraft/",
        "what": "overdraft protection options"
      },
      {
        "url": "https://palmettocitizens.org/accounts/",
        "what": "mobile check deposit, transfers to anyone by email or phone, external transfers"
      },
      {
        "url": "https://palmettocitizens.org/direct-deposit/",
        "what": "direct deposits often arrive a day early"
      }
    ],
    "notes": [
      "2026-12-13: Chose Classic Checking, the no-fee account. Premium Checking charges $12 below a $2,500 balance.",
      "2026-12-13: apy is 0.01% (rate as of 2026-10-01, earned at $500+); the rates page gives no newer date.",
      "2026-12-13: Minimum opening deposit, nationwide ATM count, checks for Classic Checking and joint ownership not stated on the pages read. Fee schedule shows no effective date.",
      "2026-12-13: earlyDirectDeposit true because the credit union says direct deposits often arrive a day early; not a guaranteed two-day early pay feature.",
      "2026-12-20: Re-read the checking page, rates and fee page, account access page and direct deposit page. No monthly fee or minimum balance, 0.01% APY at $500+ (as of October 1, 2026), $29 Overdraft Privilege and NSF fees, $2 non-Palmetto Citizens/non-Allpoint ATM fee, $3 statement mailing fee, transfers and mobile deposit, and direct deposits often a day early unchanged."
    ]
  },
  {
    "institution": "sharonview-federal-credit-union",
    "name": "Essential Checking",
    "url": "https://www.sharonview.org/banking/checking/essential-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fee and no minimum balance. Fee schedule lists a $10 monthly paper statement fee (eStatements avoid it).",
      "minOpen": 25,
      "overdraftFee": 32,
      "nsfFee": 32,
      "overdraftBuffer": 0,
      "overdraftNote": "Overdraft / ODP / Courtesy Pay fee $32 per occurrence; NSF $32 per occurrence. Overdraft protection transfer $5 each (not charged on HELOC or PAL advances). No daily cap stated. Fee schedule effective November 1, 2025.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 0,
      "freeAtms": 30000,
      "atmNote": "More than 30,000 fee-free ATMs; $3.00 per transaction at ATMs outside the Sharonview and CO-OP network, plus owner surcharges.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "EarlyPay: eligible ACH direct deposits up to two days early, no enrollment. Free mobile check deposit. Unlimited check writing. External transfers next business day ($5 each per fee schedule). No Zelle or pay-a-person service found on sharonview.org."
    },
    "sources": [
      {
        "url": "https://www.sharonview.org/banking/checking/essential-checking",
        "what": "no monthly fee, $25 to open, no minimum balance, does not earn dividends"
      },
      {
        "url": "https://www.sharonview.org/banking/checking",
        "what": "all checking: 30,000 no-fee ATMs, free mobile deposit, unlimited check writing, overdraft protection options"
      },
      {
        "url": "https://www.sharonview.org/resources/rates-fees/fee-schedule",
        "what": "$32 overdraft and NSF, $5 overdraft transfer, $3 non-CO-OP ATM fee, $10 paper statement fee, $5 external transfer (effective 2025-11-01)"
      },
      {
        "url": "https://www.sharonview.org/resources/join-us/switch-kit/earlypay-faqs",
        "what": "EarlyPay up to two days early"
      },
      {
        "url": "https://sharonview.org/faqs",
        "what": "more than 30,000 fee-free ATMs; fee outside Sharonview or CO-OP network"
      }
    ],
    "notes": [
      "2026-12-13: Chose Essential Checking, the no-fee account. High-Yield Checking ($10 unless $1,000 direct deposits, 10 debit purchases and a login; 2.00% APY on up to $10,000 when met) and SpendingPlus ($10) are fee-bearing tiers.",
      "2026-12-13: Zelle or another person-to-person service not mentioned on the pages read; joint ownership not stated.",
      "2026-12-20: Re-read the Essential Checking page, checking overview, fee schedule (effective November 1, 2025) and EarlyPay FAQ. No monthly fee, $25 to open, no dividends, $32 overdraft and NSF fees, $5 overdraft transfer, $3 non-CO-OP ATM fee, 30,000 no-fee ATMs, free mobile deposit, unlimited checks and EarlyPay up to two days early unchanged."
    ]
  },
  {
    "institution": "state-employees-credit-union",
    "name": "Checking Account",
    "url": "https://www.ncsecu.org/accounts/spending/checking.html",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 1,
      "waive": "not-waivable",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "$1 monthly maintenance fee, charged in lieu of a contribution to the SECU Foundation (members can choose either; the cost is $1 a month either way).",
      "minOpen": 0,
      "overdraftFee": 0,
      "nsfFee": 12,
      "overdraftBuffer": 0,
      "overdraftNote": "SECU lists no overdraft (paid item) fee. Items denied or returned for insufficient funds cost $12 each (excluding identified re-presentments) after one NSF Fee Free Day per calendar year. The optional Overdraft Transfer Service is free (up to two protecting accounts). No returned check or stop payment fees.",
      "outOfNetworkAtmFee": 0.75,
      "atmRefund": 0,
      "freeAtms": 1000,
      "atmNote": "Over 1,000 CashPoints ATMs statewide in North Carolina, free with SECU cards. Visa/Plus ATMs cost $0.75 per completed transaction ($0.35 attempted or denied), plus any owner surcharge.",
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "No Zelle; real-time Member-to-Member transfers in the app (to other SECU members only). Early Direct Deposit up to one day early, not guaranteed. Mobile deposit in the SECU App. Cash deposits at CashPoints ATMs. Up to 50 checks, teller-cashed and Another Chance items per statement free, then $0.20 each."
    },
    "sources": [
      {
        "url": "https://www.ncsecu.org/accounts/spending/checking.html",
        "what": "$1 fee in lieu of Foundation contribution, no minimum to open, dividends, NSF fees apply, free Overdraft Transfer Service, Early Direct Deposit up to one day, checks, joint ownership"
      },
      {
        "url": "https://www.ncsecu.org/content/dam/ncsecu/pdfs/account-disclosures/SECUFeesAndTerms.pdf",
        "what": "Fees and Terms as of August 3, 2026: $0 to open, $1 fee, $12 NSF after NSF Fee Free Day, $0.75 Visa/Plus ATM fee, $0.20 per item over 50"
      },
      {
        "url": "https://www.ncsecu.org/rates-fees/account-fees.html",
        "what": "NSF $12 per item denied or returned, Overdraft Transfer Service $0, ATM fees"
      },
      {
        "url": "https://www.ncsecu.org/rates-fees/account-rates.html",
        "what": "Checking 0.10% dividend rate / 0.10% APY, rates as of 1/30/25"
      },
      {
        "url": "https://www.ncsecu.org/AutomatedServices/ATM.html",
        "what": "Over 1,000 CashPoints ATMs, cash deposits"
      },
      {
        "url": "https://www.ncsecu.org/services/mobile",
        "what": "Mobile check deposit, real-time Member-to-Member transfers"
      }
    ],
    "notes": [
      "SECU offers one checking account. Membership requires a $25 Share account deposit, though the checking account itself needs $0 to open.",
      "The rates page shows the checking rate as of 1/30/25 while other tables on the page are dated 10/1/26 and 12/10/26; the 0.10% shown is what SECU publishes today.",
      "instantTransfers set true for real-time Member-to-Member transfers, which only reach other SECU members (judgment call).",
      "2026-12-20: checking page, fee page and rates page re-read: $1 a month (Foundation contribution or maintenance fee), no minimum to open, 0.10% APY (rates as of 1/30/25), $12 NSF after one NSF Fee Free Day, no overdraft paid fee listed, free Overdraft Transfer Service, $0.75 Visa/Plus ATM fee, $0.20 per item over 50, Early Direct Deposit up to one day, joint ownership. ATM page still says over 1,000 ATMs with cash deposits; mobile page lists mobile deposit and real-time Member-to-Member transfers."
    ]
  },
  {
    "institution": "civic-federal-credit-union",
    "name": "Essential Checking",
    "url": "https://www.civicfcu.org/bank/checking/essential-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 1,
      "waive": "not-waivable",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "$1 monthly maintenance fee with no waiver listed; no minimum balance. Paper statements cost $5 per statement.",
      "minOpen": 5,
      "overdraftFee": 19,
      "nsfFee": 25,
      "overdraftBuffer": 0,
      "overdraftNote": "Courtesy Pay Basic: $19 per item paid; requires active direct deposit, 90+ days of membership and good standing. No daily cap published. $25 insufficient funds fee when an item is not paid. Overdraft transfer from a designated account $0.50 per instance.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 20,
      "freeAtms": null,
      "atmNote": "Select surcharge-free networks (count not stated). Other ATM operators' fees reimbursed up to $20 per month per account. The fee schedule lists no Civic fee for using other ATMs.",
      "apy": 0.05,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": true,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle included (sending requires approval and a U.S. bank account). Direct deposit up to three days early. Mobile deposit (amounts over $250 not immediately available). Cash can be added with a barcode or at Walmart. Checks can be ordered (pass-through cost)."
    },
    "sources": [
      {
        "url": "https://www.civicfcu.org/bank/checking/essential-checking",
        "what": "$1 fee, $5 to open, 0.05% APY, $20 ATM refund, Courtesy Pay, $25 NSF, $0.50 transfer, early direct deposit, Zelle, mobile deposit, add cash at Walmart, checks"
      },
      {
        "url": "https://www.civicfcu.org/bank/checking/account-comparison",
        "what": "Lineup: Essential $1 vs Signature+ $6, Courtesy Pay $19 and requirements"
      },
      {
        "url": "https://www.civicfcu.org/fees",
        "what": "Service fee schedule: $1 Essential, $19 Courtesy Pay per item, $25 insufficient funds, $0.50 overdraft transfer, $20 ATM reimbursement, $5 paper statement"
      },
      {
        "url": "https://www.civicfcu.org/rates",
        "what": "Essential Checking 0.05% APY effective 07/15/2026"
      }
    ],
    "notes": [
      "Civic has no fee-free checking; Essential Checking ($1, online account) is the entry account and Signature+ ($6) the upper tier.",
      "outOfNetworkAtmFee set to 0 because the fee schedule lists no Civic charge at other ATMs (only reimbursement of operators' fees).",
      "2026-12-20: product, comparison, fee and rates pages re-read: $1 monthly fee, $5 to open, 0.05% APY effective 07/15/2026, ATM fees reimbursed up to $20 per month, Courtesy Pay $19 per item with the same requirements and no daily cap published, $25 NSF, $0.50 overdraft transfer, $5 paper statement, direct deposit up to 3 days early, Zelle, mobile deposit, checks."
    ]
  },
  {
    "institution": "skyla-credit-union",
    "name": "Simply Checking",
    "url": "https://www.skylacu.com/bank/checking/simply-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fee with eStatements and no minimum balance; the fee schedule lists a $2 monthly paper statement fee.",
      "minOpen": 25,
      "overdraftFee": 29,
      "nsfFee": 29,
      "overdraftBuffer": 0,
      "overdraftNote": "Courtesy Pay $29 per item, maximum five per day. NSF $29 per item, charged on each submission or resubmission. Overdraft transfer from savings free for six per month, then $3 per item.",
      "outOfNetworkAtmFee": 1.5,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "Six fee-free withdrawals a month at other (nonproprietary) ATMs, then $1.50 per withdrawal or transfer, plus any owner surcharge. Network size not stated on the pages read.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Zelle free in the Skyla Mobile App. Mobile check deposit in the app. Check ordering prices vary by style."
    },
    "sources": [
      {
        "url": "https://www.skylacu.com/bank/checking/simply-checking",
        "what": "No monthly fee with eStatements, $25 to open, 6 fee-free foreign ATM withdrawals, Courtesy Pay and savings overdraft protection"
      },
      {
        "url": "https://www.skylacu.com/bank/checking/",
        "what": "Lineup: Simply Checking and Simply Prosper free, Fresh Start $6.95; rates as of 12/01/2026"
      },
      {
        "url": "https://www.skylacu.com/hubfs/Website/PDFs/TIS.pdf",
        "what": "Truth-in-Savings and fee schedule effective 12.01.2026: Simply Checking non-dividend, $25 opening; Courtesy Pay $29 (max 5/day), NSF $29, overdraft transfer $3 after six, ATM $1.50 after six free, paper statement $2"
      },
      {
        "url": "https://www.skylacu.com/zelle",
        "what": "Zelle free in the app"
      },
      {
        "url": "https://www.skylacu.com/bank/digital-banking/mobile-banking/",
        "what": "Mobile check deposit and Zelle"
      }
    ],
    "notes": [
      "Two no-fee accounts: chose Simply Checking (the basic account). Simply Prosper is also free and pays 4.00% APY up to $25,000 with 10 card transactions, a $500 direct deposit and e-statements (0.10% otherwise), as of 2026-12-01.",
      "Skyla's site search listing mentions CO-OP surcharge-free ATMs (30,000+), but that page was not read today, so freeAtms is left null.",
      "2026-12-20: product page, rates page and Truth-in-Savings and fee schedule (effective 12.01.2026) re-read: no monthly fee with eStatements, $25 to open, non-dividend; Courtesy Pay $29 (max 5 per day), NSF $29 per submission, overdraft transfer $3 after six per month, $1.50 at nonproprietary ATMs after six free, $2 paper statement. Zelle still free in the app."
    ]
  },
  {
    "institution": "georgia-united-credit-union",
    "name": "Everyday Spending",
    "url": "https://gucu.org/bank/checking/everyday-spending",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service fee. The Schedule of Fees and Charges lists an Electronic and Paper Statements fee of $5.00 a month.",
      "minOpen": 0,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "Optional Courtesy Pay. Overdraft (check, ATM, one-time debit, ACH) $35 per item; NSF $35 per item for each submission or resubmission. Overdraft protection transfer $5. No daily cap is stated in the fee schedule.",
      "outOfNetworkAtmFee": 0,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "Surcharge-free ATM network; size not stated. The Schedule of Fees and Charges lists no fee for using other ATMs (only $3 per Co-Op shared branch transaction).",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Early Pay is listed as a standard feature; deposits may arrive up to two days before the scheduled payment date. Zelle offered through online banking. Mobile Deposit offered. Checks available (printing price varies by style)."
    },
    "sources": [
      {
        "url": "https://gucu.org/bank/checking/everyday-spending",
        "what": "No monthly service fee, surcharge-free ATM network, optional Courtesy Pay, Early Pay up to two days early"
      },
      {
        "url": "https://gucu.org/bank/checking",
        "what": "Lineup: Everyday (no fee), Savvy ($4.95), Enriched ($6.95)"
      },
      {
        "url": "https://gucu.org/docs/default-source/account-disclosures/truth-in-savings.pdf?sfvrsn=b34b0591_419",
        "what": "Truth-in-Savings Disclosure (last dividend declaration 2/26/2026) and Schedule of Fees and Charges: Everyday Spending no dividends, no minimum, $35 OD and NSF, $5 transfer, $5 statements fee, $5 membership share and $5 fee"
      },
      {
        "url": "https://gucu.org/rates",
        "what": "Rates page: Everyday Spending dividend rate and APY listed as None"
      },
      {
        "url": "https://gucu.org/bank-on-the-go/online-banking/zelle",
        "what": "Zelle offered"
      }
    ],
    "notes": [
      "Membership requires a $5 share and a $5 nonrefundable membership fee; Everyday Spending itself has no minimum opening deposit.",
      "The $5.00 a month Electronic and Paper Statements line in the fee schedule is unclear (it may apply only to paper statements); recorded in feeWaiver rather than as a monthly fee.",
      "2026-12-20: earlyDirectDeposit null -> true: the Everyday Spending page now lists Early Pay as a standard feature, with funds up to two days before the scheduled payment date. Re-read the Truth-in-Savings disclosure and Schedule of Fees ($35 overdraft and NSF per item, $5 overdraft protection transfer, $3 Co-Op shared branch, $5 a month Electronic and Paper Statements line, no dividends) and the rates page (Everyday Spending: None); no fee changes."
    ]
  },
  {
    "institution": "lge-community-credit-union",
    "name": "Flex Checking",
    "url": "https://lgeccu.org/bank/personal-accounts/checking-accounts-and-debit-cards/flex-checking.html",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No annual or monthly maintenance fee and no minimum balance to open or maintain.",
      "minOpen": 0,
      "overdraftFee": 20,
      "nsfFee": 20,
      "overdraftBuffer": 0,
      "overdraftNote": "Overdraft Courtesy Pay $20 per occurrence; NSF $20 per occurrence (may be charged each time an item is presented). Maximum 3 Courtesy Pay and/or NSF fees a day. Overdraft protection transfer from savings $5. ATM and everyday debit card overdrafts need opt-in.",
      "outOfNetworkAtmFee": 1,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "$1 per withdrawal at non-LGE ATMs; $5 per shared branching withdrawal. Network size not stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": null,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle offered through mobile banking. Checks can be reordered. Flex earns points on debit purchases (redeemable for savings), not interest."
    },
    "sources": [
      {
        "url": "https://lgeccu.org/bank/personal-accounts/checking-accounts-and-debit-cards/flex-checking.html",
        "what": "No monthly maintenance fee, no minimum balance, non-dividend-bearing, one per membership"
      },
      {
        "url": "https://lgeccu.org/bank/personal-accounts/checking-accounts-and-debit-cards.html",
        "what": "Lineup comparison (High Rewards vs Flex), Zelle and reordering checks links"
      },
      {
        "url": "https://www.lgeccu.org/content/docs/FeeSchedule_Personal.pdf",
        "what": "Fee Schedule - Personal (as of November 20, 2023): $20 Courtesy Pay, $20 NSF, max 3 a day, $5 transfer, $1 non-LGE ATM"
      }
    ],
    "notes": [
      "Chose Flex Checking: no monthly fee and open to any member. High Rewards Checking (4.50% APY up to $25,000 with conditions) does not publish its monthly fee.",
      "The public fee schedule PDF is dated November 20, 2023; LGE says the current fee schedule is in online banking under Accounts > Fee Schedule, so the overdraft and ATM fees could not be confirmed as current.",
      "2026-12-20: Re-read the Flex Checking page (no monthly maintenance fee, no minimum balance, non-dividend-bearing, one per membership), the deposit rates page (no rate for Flex) and the public Fee Schedule - Personal (as of November 20, 2023: $20 Courtesy Pay, $20 NSF, max 3 a day, $5 transfer, $1 non-LGE ATM, $5 shared branching) and the Zelle page. No changes; the current fee schedule is only in online banking."
    ]
  },
  {
    "institution": "banksouth",
    "name": "Simple Checking",
    "url": "https://banksouth.com/personal/checking/simple/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 5,
      "waive": "easy",
      "waiveBalance": 100,
      "waiveDirectDeposit": null,
      "feeWaiver": "$5 monthly maintenance fee waived with a $100 minimum daily balance or $250 in deposits a month. A $5 monthly paper statement fee is waived with e-statement only registration.",
      "minOpen": 50,
      "overdraftFee": 20,
      "nsfFee": 20,
      "overdraftBuffer": 0,
      "overdraftNote": "Overdraft Privilege up to $1,000 if qualifications are met: $20 per item paid; returned item $20. BankSouth does not authorize and pay overdrafts on ATM and everyday debit card transactions. Overdraft and fee must be repaid within 30 calendar days. No daily cap is stated.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 12,
      "freeAtms": null,
      "atmNote": "BankSouth's $3 fee at ATMs it does not own is waived on up to four withdrawals per statement cycle for Simple Checking, and up to $12 in other owners' surcharges is refunded each cycle. Free withdrawals at BankSouth-owned ATMs; no network count stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": null,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Early Pay is automatic for eligible ACH direct deposits, up to one day early (not two). Mobile check deposit in the app. First order of standard checks free. Zelle is not mentioned."
    },
    "sources": [
      {
        "url": "https://banksouth.com/personal/checking/simple/",
        "what": "$5 fee and waivers, $50 to open, $5 paper statement fee, $20 overdraft, ATM waivers and $12 refund, Early Pay, free first checks"
      },
      {
        "url": "https://banksouth.com/personal/checking/",
        "what": "Lineup: Complete, Performance, Simple, Young Adult; Simple earns no interest"
      },
      {
        "url": "https://banksouth.com/wp-content/uploads/2025/02/20250401-BankSouth-Schedule-of-Fees-With-Message-V2.pdf",
        "what": "Schedule of fees effective April 1, 2025: $20 overdraft item, $20 returned item, $3 non-BankSouth ATM withdrawal, $5 paper statement"
      },
      {
        "url": "https://banksouth.com/personal/checking/young-adult/",
        "what": "Young Adult: no monthly fee but converts to Simple at age 24"
      }
    ],
    "notes": [
      "Chose Simple Checking: the entry account of the lineup. Young Adult Checking has no monthly fee but is age-limited (converts to Simple at 24), so it is excluded like a student account.",
      "Waive set to easy because $250 in any monthly deposits (not only direct deposit) or a $100 daily balance waives the fee.",
      "2026-12-20: Re-read the Simple Checking page ($5 fee waived with $100 minimum daily balance or $250 monthly deposits, $50 to open, $5 paper statement fee, $20 overdraft, four non-BankSouth ATM withdrawals free and $12 surcharge refund per cycle, Early Pay up to one day early, mobile deposit, free first checks), the checking lineup (Simple earns no interest) and the April 1, 2025 fee schedule ($20 overdraft and returned item, $3 non-BankSouth ATM). No changes. The Pay a Person FAQ says BankSouth does not use Zelle; Pay a Person is instant only to BankSouth customers."
    ]
  },
  {
    "institution": "center-parc-credit-union",
    "name": "Kasasa Cash Checking",
    "url": "https://www.mycenterparc.com/personal/checking/checking-accounts/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly maintenance fee and no minimum balance. Paper statements in addition to eStatements cost $5 per statement cycle.",
      "minOpen": 1,
      "overdraftFee": 32,
      "nsfFee": 32,
      "overdraftBuffer": 0,
      "overdraftNote": "Courtesy Pay fee $32 per item; NSF $32 per item. Automatic transfer from savings to cover an overdraft $5. No daily cap stated for checking.",
      "outOfNetworkAtmFee": 3,
      "atmRefund": 10,
      "freeAtms": null,
      "atmNote": "Center Parc charges $3 per withdrawal at non-Center Parc ATMs after four free a month. Kasasa Cash refunds up to $10 a cycle in nationwide ATM withdrawal fees only in cycles when the qualifications are met. Surcharge-free ATMs and shared branching offered; count not stated.",
      "apy": 0.05,
      "conditionalApy": 5,
      "condition": "Each monthly cycle: at least one direct deposit or ACH credit, at least 12 debit card purchases, and eStatement enrollment. 5.00% APY on balances up to $25,000, 0.25% APY above; 0.05% APY if not qualified.",
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": null,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle at no charge; standard and next-day external transfers free. Check orders available (cost depends on style)."
    },
    "sources": [
      {
        "url": "https://www.mycenterparc.com/personal/checking/checking-accounts/",
        "what": "Kasasa Cash: no monthly fee, $1 to open, qualifications, ATM refunds up to $10 only when qualified, surcharge-free ATMs and shared branching"
      },
      {
        "url": "https://www.mycenterparc.com/resources/rates/",
        "what": "Rates effective December 1, 2026: Kasasa Cash 5.00% APY up to $25,000, 0.25% above, 0.05% base; $1 minimum opening deposit"
      },
      {
        "url": "https://www.mycenterparc.com/wp-content/uploads/FeeSchedule.pdf",
        "what": "Fee schedule effective April 15, 2026: $32 Courtesy Pay and NSF, $5 transfer, $3 non-Center Parc ATM after four free, $5 paper statements, free Zelle"
      }
    ],
    "notes": [
      "Chose Kasasa Cash Checking: no monthly fee and open to any member. Kasasa Cash Back (3% cash back up to $9 a cycle) is the other free option; Renewal Checking ($10) is a second-chance account; Member Benefits ($5.49) and Member Advantage ($6.00) carry fees.",
      "Rate at $10,000: 5.00% APY when qualified (balance is within the $25,000 tier); rateAsOf 2026-12-01.",
      "2026-12-20: Re-read the checking page (no monthly fee, $1 to open, up to $10 ATM refunds only when qualified, surcharge-free ATMs and shared branching), the rates page (Kasasa Cash 5.00% APY up to $25,000, 0.25% above, 0.05% base, effective December 1, 2026) and the fee schedule effective April 15, 2026 ($32 Courtesy Pay and NSF, $5 transfer, $3 non-Center Parc ATM after four free, $5 paper statements, free Zelle). No changes."
    ]
  },
  {
    "institution": "first-federal-bank-lake-city",
    "name": "Enhanced Checking",
    "url": "https://www.ffbf.com/personal/checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 9,
      "waive": "not-waivable",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "$9 per month; the comparison table lists no way to avoid it. eStatements free; $2 per month paper statement fee.",
      "minOpen": 50,
      "overdraftFee": 37,
      "nsfFee": 37,
      "overdraftBuffer": 0,
      "overdraftNote": "Discretionary overdraft coverage up to $300. $37 per item paid or returned, at most five items per business day. $7 per business day from the second day of overdraft, for up to 20 business days. Debit card courtesy coverage requires opt-in and 90 days in good standing. Overdraft protection transfer $7. Enhanced Checking: 2 NSF charges waived per year on request (not automatic).",
      "outOfNetworkAtmFee": 2.49,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "Access to the Allpoint ATM network; no count stated. Foreign ATM fee $2.49 per transaction.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": null,
      "transferNotes": "Zelle in online banking and the mobile app. Mobile eDeposit with a $2,500 daily limit. First box of standard checks free."
    },
    "sources": [
      {
        "url": "https://www.ffbf.com/personal/checking",
        "what": "Checking lineup: Enhanced $9 with no waiver listed, $50 to open, overdraft coverage up to $300, $37 per item, 5 per day, $7 daily charge, 2 NSF waived per year, Allpoint, mobile eDeposit, first box of checks free"
      },
      {
        "url": "https://www.ffbf.com/miscellaneous-fees?hsLang=en",
        "what": "Miscellaneous fees (last updated December 4, 2026): $37 NSF paid and returned item, $7 continuing overdraft, $7 overdraft protection transfer, $2.49 foreign ATM fee, $2 paper statement"
      },
      {
        "url": "https://www.ffbf.com/zelle",
        "what": "Zelle available in mobile and online banking"
      }
    ],
    "notes": [
      "Chose Enhanced Checking: the no-fee Essential Checking is limited to ages 16 to 30 (converts to Enhanced at 31), so Enhanced is the entry account a typical customer opens. Employee Advantage and Community Heroes are $0 but limited to specific groups.",
      "apy set to 0: the page lists interest only for Elite and Employee Advantage.",
      "2026-12-20: the checking page still shows Enhanced Checking at $9 a month with no waiver listed, $50 to open, overdraft coverage up to $300, $37 per item up to 5 per business day, $7 daily charge from the second day for up to 20 business days, 2 NSF charges waived annually, Allpoint ATMs, $2,500 daily mobile eDeposit, first box of checks free and a $2 paper statement fee. The miscellaneous fee page (last updated December 4, 2026) still lists $37 paid and returned NSF items, $7 continuing overdraft, $7 overdraft protection transfer, $2.49 foreign ATM fee and $2 paper statement."
    ]
  },
  {
    "institution": "crews-bank-and-trust",
    "name": "Access Checking",
    "url": "https://www.crews.bank/personal/banking/checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 8,
      "waive": "easy",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "$8 monthly maintenance charge avoided by enrolling in Online Statements.",
      "minOpen": null,
      "overdraftFee": 33,
      "nsfFee": 33,
      "overdraftBuffer": 10,
      "overdraftNote": "$33 Overdraft Item Fee and $33 Returned Item (NSF) Fee, including each representment. Daily cap of $165 (5 fees) on consumer accounts. No Overdraft Item Fee if a consumer account is overdrawn by $10 or less. Overdraft sweep from another Crews deposit account $3 per transfer; $0 from a consumer HELOC or line of credit.",
      "outOfNetworkAtmFee": null,
      "atmRefund": 0,
      "freeAtms": 55000,
      "atmNote": "Free access to more than 55,000 surcharge-free ATMs through Allpoint and Publix Presto!. Current Crews fee at other ATMs not published on the pages read.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": null,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": true,
      "jointAccounts": true,
      "transferNotes": "Person-to-person payments through Zelle in Online Banking and the app. Mobile check deposit. Unlimited check writing. Minors 16 and 17 open as joint accounts with a parent or guardian."
    },
    "sources": [
      {
        "url": "https://www.crews.bank/personal/banking/checking",
        "what": "Checking lineup: Access Checking $0 to $8 avoided with Online Statements, non-interest; Zelle, mobile deposit, unlimited check writing, 55,000+ ATMs, joint accounts for minors"
      },
      {
        "url": "https://www.crews.bank/personal-overdraft-coverage",
        "what": "$33 overdraft item and returned item fees, $165 (5 fees) daily cap, no fee if overdrawn $10 or less, $3 sweep transfer; Overdraft Privilege not available on Early Access Checking"
      },
      {
        "url": "https://www.crews.bank/hubfs/_CBT/Regulatory_Disclosure.pdf",
        "what": "2022 account conversion notice: Access Checking $8 maintenance charge waived with Online Statements, non-interest bearing (used only to confirm the fee structure)"
      }
    ],
    "notes": [
      "Judgment call: chose Access Checking, the entry account of the comparison table. Crews also features Early Access Checking (no overdraft fees, no sweep fees, early direct deposit up to 2 business days, Zelle, 55,000+ ATMs), but the bank says it generally prevents overdrawing and its monthly fee and opening deposit are not stated on its product pages; a May 27, 2025 Crews blog post says enrolling in online statements avoids an $8 monthly charge. Main session may prefer Early Access Checking if it decides that is the everyday account.",
      "outOfNetworkAtmFee left null: the only Crews fee schedule found is the April 11, 2022 conversion notice ($1.00 ATM foreign withdrawal fee), which may be stale.",
      "Minimum opening deposit not stated.",
      "2026-12-20: the checking page still shows Access Checking at $0 to $8 avoided with Online Statements, no interest, 55,000+ free ATMs, Zelle, mobile deposit, unlimited check writing and joint accounts for minors 16 and 17; the opening deposit is still not stated. The overdraft coverage page still lists $33 overdraft and returned item fees per presentment, a $165 (5 fee) daily cap, no fee when overdrawn $10 or less and a $3 transfer from another deposit account. No current fee at other ATMs was found."
    ]
  },
  {
    "institution": "fairwinds-credit-union",
    "name": "Spend Smart Checking",
    "url": "https://www.fairwinds.org/personal/checking-accounts/spend-smart-checking",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly service charge and no minimum balance requirement. Always bundled with the Save Smart Savings account.",
      "minOpen": 25,
      "overdraftFee": 30,
      "nsfFee": 30,
      "overdraftBuffer": 0,
      "overdraftNote": "NSF/Courtesy Pay (checks, ACH, recurring debit card, paid or returned) $30 each; Courtesy Pay Plus (ATM and everyday debit card, opt-in) $30 each. At most five NSF, Courtesy Pay and Courtesy Pay Plus fees combined per day. Spend Smart Checking gets 2 NSF/Courtesy Pay fees rebated per year.",
      "outOfNetworkAtmFee": 2.5,
      "atmRefund": 0,
      "freeAtms": 35000,
      "atmNote": "Free at FAIRWINDS, Publix Presto! and CO-OP network ATMs (over 35,000 nationwide). $2.50 FAIRWINDS fee at other ATMs, which the fee schedule says is refunded up to $10 per month for Spend Smart Checking; refunds of other owners' surcharges are not stated.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Direct deposits up to two days early. Zelle in the app and online banking. Mobile check deposit. Incoming domestic and international wire fees rebated for Spend Smart Checking."
    },
    "sources": [
      {
        "url": "https://www.fairwinds.org/personal/checking-accounts/spend-smart-checking",
        "what": "No monthly fee, $25 to open, 2 NSF refunds per year, 35,000+ ATMs, up to $10 monthly out-of-network refunds, early direct deposit, Zelle, mobile deposit"
      },
      {
        "url": "https://www.fairwinds.org/personal/smart-bundle",
        "what": "Spend Smart Checking always bundled with Save Smart Savings; link to service charge schedule"
      },
      {
        "url": "https://www.fairwinds.org/checking",
        "what": "Checking lineup (Freedom Builder, Freedom Spending, Spend Smart, Signature, UCF Student)"
      },
      {
        "url": "https://assets.ctfassets.net/dmzde5ytz0gs/46rc29YnGsGmlSgiWoPPJ0/57d6f339afe0d75558e4ece011a9b3c0/service-charge-schedule.pdf",
        "what": "Consumer Service Charge Schedule effective January 30, 2026: $30 NSF/Courtesy Pay and Courtesy Pay Plus, 5 per day, $2.50 out-of-network ATM fee refunded up to $10 monthly for Spend Smart"
      },
      {
        "url": "https://assets.ctfassets.net/dmzde5ytz0gs/1UKjsCJCxACIKZ73qqZsQj/bf439c01aab7e9db031e66ecbdccc9e2/Consumer_TIS_11.23.2026.pdf",
        "what": "Truth-in-Savings disclosure, last dividend declaration 11/23/2026: Spend Smart Checking listed with dividend rate/APY n/a and no balance computation method, $25 to open"
      }
    ],
    "notes": [
      "Judgment call: two no-fee accounts are open to anyone. Chose Spend Smart Checking, the featured everyday account (bundled with Save Smart Savings, $10 monthly ATM fee refunds, 2 NSF rebates per year). Freedom Spending Account is also $0 with $25 to open, CO-OP ATMs, Zelle and early direct deposit, but no rebates.",
      "atmRefund set to 0 because the $10 monthly refund applies to FAIRWINDS's own $2.50 fee per the schedule; the product page words it as \"up to $10 in monthly refunds whenever accessing out-of-network ATMs\".",
      "Checking dividend rate not published on the pages read.",
      "2026-12-20: the Spend Smart page and the Consumer Service Charge Schedule (effective January 30, 2026) still show no monthly charge, $25 to open, $30 NSF/Courtesy Pay and Courtesy Pay Plus (5 combined per day), 2 NSF/Courtesy Pay rebates per year, 35,000+ free ATMs, the $2.50 out-of-network fee refunded up to $10 monthly, early direct deposit, Zelle and incoming wire rebates. Changed: the Truth-in-Savings disclosure (last dividend declaration 11/23/2026) lists Spend Smart Checking with dividend rate/APY 'n/a' and no balance computation method, so apy null -> 0."
    ]
  },
  {
    "institution": "campus-usa-credit-union",
    "name": "CAMPUS Free Checking",
    "url": "https://campuscu.com/free-checking/",
    "asOf": "2026-12-20",
    "facts": {
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "waiveDirectDeposit": null,
      "feeWaiver": "No monthly fee and no minimum balance; the member must elect to receive eDocuments (the $3 paper document fee does not apply with eDocuments). The fee schedule exempts Free Checking from the $8 checking account fee. Online Bill Pay free with Free Checking.",
      "minOpen": 5,
      "overdraftFee": 35,
      "nsfFee": 35,
      "overdraftBuffer": 0,
      "overdraftNote": "CAMPUS Courtesy Pay (checks and ACH) $35; Courtesy Fee Debit (debit card transactions, discretionary) $35; NSF returned check or ACH $35. No daily cap stated. Automatic transfer from another CAMPUS account or loan $8.",
      "outOfNetworkAtmFee": 2,
      "atmRefund": 0,
      "freeAtms": null,
      "atmNote": "No service fee at CAMPUS, CO-OP and Publix Presto! ATMs; no count stated. Other ATM networks: $2.00 per withdrawal, $1.00 per transfer or balance inquiry.",
      "apy": 0,
      "conditionalApy": null,
      "condition": null,
      "earlyDirectDeposit": true,
      "instantTransfers": true,
      "mobileCheckDeposit": true,
      "cashDeposit": null,
      "paperChecks": null,
      "jointAccounts": null,
      "transferNotes": "Early Pay: paychecks up to 2 days sooner. Zelle, generally no transaction fees. Mobile deposit in CAMPUS Online and Mobile Banking."
    },
    "sources": [
      {
        "url": "https://campuscu.com/free-checking/",
        "what": "No monthly fee with eDocuments, credit approval and $5 savings opening deposit, Early Pay, Zelle, mobile deposit, membership area (24 Florida counties)"
      },
      {
        "url": "https://campuscu.com/personal/banking/checking-accounts/",
        "what": "Checking lineup (Free Checking, Rising Star youth, Money Market Checking); Debit Card Courtesy Pay; CAMPUS and Presto! ATMs"
      },
      {
        "url": "https://www.campuscu.com/personal-banking/checking-comparison-chart/",
        "what": "Free Checking: $5 minimum opening deposit, $0 minimum balance, eDocuments required; 'Interest-Earning Checking Account' checked only for Money Market Checking"
      },
      {
        "url": "https://campuscu.com/fee-schedule",
        "what": "Fee schedule effective 12/2026: $35 Courtesy Pay, Courtesy Fee Debit and NSF; $8 automatic transfer; other ATM $2.00/$1.00; $3 paper document fee; Free Checking exempt from checking account fee"
      },
      {
        "url": "https://campuscu.com/media/apyhjdh1/tis-sav-05-15-2024.pdf",
        "what": "Truth-in-Savings disclosure form (rates left blank): Free Checking listed with a dividend rate field and monthly crediting"
      }
    ],
    "notes": [
      "Opening requires credit approval and a $5 deposit to a savings account (membership share); minOpen recorded as that $5.",
      "Waive set to none-needed: Free Checking carries no monthly fee, but the account requires electing eDocuments.",
      "Checking dividend rate not published on the pages read.",
      "2026-12-20: the Free Checking page still shows no monthly fee or minimum balance with eDocuments, credit approval and a $5 savings deposit, Early Pay, free Zelle and mobile deposit. A new fee schedule (Effective 12/2026, was 01/2025) lists the same $35 Courtesy Pay, Courtesy Fee Debit and NSF fees, $8 automatic transfer, $2.00/$1.00 other-ATM fees and the Free Checking exemption. Changed: the checking comparison chart marks 'Interest-Earning Checking Account' only for Money Market Checking, not Free Checking, and the rates page lists no Free Checking rate, so apy null -> 0. A Truth-in-Savings form on the site (dated 05-15-2024, rates left blank) does list Free Checking with a dividend rate field, so the main session may prefer to keep null."
    ]
  }
];

export const CHECKING_UNPUBLISHED: UnpublishedRate[] = [];
