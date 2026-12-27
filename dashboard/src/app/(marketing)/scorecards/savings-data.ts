// Savings scorecard rows. Every number was read on the institution's own pages
// on asOf; sources lists them. A rate we could not verify is null, never a
// guess. apy and conditionalApy are what a $10,000 balance earns (blended when
// a rate applies to only part of it). /scorecard-update re-verifies weekly.

import type { ProductRow, SavingsFacts, UnpublishedRate } from './types';

export const SAVINGS_UPDATED = '2026-12-27';

export const SAVINGS_ROWS: ProductRow<SavingsFacts>[] = [
  {
    "institution": "x-money",
    "name": "X Money account",
    "url": "https://money.x.com/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 4.0,
      "conditionalApy": 6.0,
      "condition": "with an X Premium, Super or Ultra subscription (or legacy Premium+), or $1,000+ in qualifying direct deposits in a trailing 34-day period",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "FAQ: 'All other users earn 4.00% APY.' Up to 6.00% APY accurate as of 12/1/2026. Since December 1, 2026 the 6.00% applies only to the first $150,000 of combined balances; the rest earns 4.00%, so a $10,000 balance is not affected by the cap. New York residents earn no APY. Availability: no subscription is required; the home page now says 'Money is currently available to users in the United States who are 18 or older' and 'We're working to expand access to more users soon.' No monthly account fee appears in the FAQ fee list. HQ is the licensee address on the California DFPI register; older licensing records list San Francisco.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": null,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No monthly count limit stated; dollar limits vary by method and are shown in the app",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "ACH transfers are free and usually take 1 to 3 business days; instant withdrawals cost 1.75% ($0.25 minimum). Domestic wires are $20 each on the free tier; Plus and legacy Premium get two free per year, then $20; Premium, Super, Ultra and legacy Premium+ get free wires.",
      "atmAccess": true,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://money.x.com/",
        "what": "Up to 6.00% APY accurate as of 12/1/2026, $150,000 cap from Dec 1 2026 (4.00% above), available to US users 18 or older with access still expanding, Cross River Bank and $10M sweep coverage, ATM reimbursement $4 x 2 per month"
      },
      {
        "url": "https://money.x.com/en/i/faq",
        "what": "4.00% base APY, $1,000 qualifying deposit rule (trailing 34 days), $150,000 cap from Dec 1 2026, fees, joint accounts, up to 3 secondary accounts, cash deposits, ATM reimbursement"
      },
      {
        "url": "https://www.engadget.com/2224633/x-money-begins-limited-us-rollout/",
        "what": "News context: limited US rollout began July 2026"
      },
      {
        "url": "https://dfpi.ca.gov/regulated_entity/x-payments-llc",
        "what": "X Payments LLC licensee address (Palo Alto, CA)"
      }
    ],
    "notes": [
      "2026-12-13: home page and FAQ re-read. Up to 6.00% APY accurate as of 12/1/2026, 4.00% for all other users, $150,000 cap on the 6.00% from Dec 1 2026, $1,000 qualifying deposits in a trailing 34-day period, no monthly account fee listed, rollout to select US users. Both pages now also say that from December 1, 2026 all users get out-of-network ATM fees reimbursed up to $4 per transaction for up to 2 transactions per calendar month.",
      "2026-12-20: home page and FAQ re-read. 4.00% base, 6.00% with subscription or $1,000 qualifying deposits in 34 days, $150,000 cap, no monthly fee, ATM reimbursement, joint and secondary accounts and cash deposits all unchanged. The home page no longer says 'select users'; it now says Money is available to US users 18 or older and access is expanding, so apyNote is reworded.",
      "2026-12-27: home page and FAQ re-read. 4.00% base, 6.00% with a Premium, Super or Ultra subscription (or legacy Premium+) or $1,000 qualifying deposits in a trailing 34-day period, 6.00% capped at the first $150,000 from December 1, 2026, APY accurate as of 12/1/2026, no monthly or inactivity fee, instant withdrawals 1.75% ($0.25 minimum), free ACH in 1 to 3 business days, wires $20 on the free tier, ATM reimbursement $4 for 2 transactions a month, up to 3 secondary accounts, one joint account, free retail cash loads, available to US users 18 or older. All unchanged."
    ]
  },
  {
    "institution": "robinhood",
    "name": "High-Yield Cash Program (brokerage cash sweep, Robinhood Gold)",
    "url": "https://robinhood.com/us/en/gold/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": null,
      "conditionalApy": 3.75,
      "condition": "with Robinhood Gold, $5/month",
      "conditionMonthlyCost": 5,
      "noRateWithoutCondition": true,
      "apyNote": "3.75% APY for Gold members as of Dec 10, 2026; no cap, no minimum. New Gold subscribers earn 4.25% APY for their first 60 days (which need not be consecutive), then 3.75%. Robinhood says the program 'allows Robinhood Gold subscribers ($5 monthly subscription) to earn interest'; no rate for non-Gold self-directed accounts is published. The first $10,000 stays as a free credit balance at the broker (SIPC) and still earns the rate; amounts above are swept to FDIC program banks. No FDIC dollar limit for this sweep is stated on the pages read. Robinhood Banking pays up to 3.75% APY on savings (accurate as of 12/11/2026), plus a 5.25% boost for 90 days for new Gold subscribers who receive $1,000 in direct deposits within the first 60 days; it requires Gold, is invitation only, and advertises up to $50 million FDIC coverage via sweep.",
      "rateAsOf": "2026-12-10",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": null,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit stated",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Standard bank withdrawals are free and can take up to 5 business days; instant withdrawals to an eligible bank account or debit card cost 1.75% ($1 minimum, $150 maximum) and typically arrive in about 10 minutes. Cash earns interest only once settled and not part of a pending transfer.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": null
    },
    "sources": [
      {
        "url": "https://robinhood.com/us/en/gold/",
        "what": "Gold $5/month or $50/year; new Gold subscribers earn 4.25% APY on brokerage cash for 60 days, then 3.75%"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/high-yield-cash-program/",
        "what": "Gold required, eligible account types incl. joint, first $10,000 as free credit balance, SIPC, no minimum or maximum, settled cash only"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/cash-program-interest-rate/",
        "what": "3.75% for Gold members as of Dec 10, 2026; no non-Gold rate stated"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/instant-bank-transfers/",
        "what": "Instant withdrawal fee 1.75% ($1 minimum, $150 maximum), typically about 10 minutes; standard option up to 5 business days"
      },
      {
        "url": "https://robinhood.com/us/en/support/articles/withdraw-money-from-robinhood/",
        "what": "Instant withdrawals to debit card or bank account 1.75% fee, daily withdrawal limits"
      },
      {
        "url": "https://robinhood.com/us/en/banking/",
        "what": "Robinhood Banking: up to 3.75% APY accurate as of 12/11/2026, 5.25% boost for 90 days for new Gold subscribers with $1,000 direct deposit, Gold required, request access, up to $50M FDIC sweep"
      }
    ],
    "notes": [
      "2026-11-29: an image on the Gold page has alt text reading '3.25% APY'. The dated rate page (3.60% for Gold members as of Sept 17, 2026), the Gold page text ('Earn 3.6% APY') and the Banking page (3.60% as of 9/17/2026) all agree on 3.60%, so 3.60% is kept.",
      "2026-12-13: Gold rate rose from 3.60% (as of Sept 17, 2026) to 3.75% as of Dec 10, 2026 on the dated rate page, the High-Yield Cash Program article and the Gold page; the Banking page also shows 3.75% accurate as of 12/10/2026.",
      "2026-12-13: the Gold page image alt text still reads '3.25% APY'; the page body text and both dated pages say 3.75%, so 3.75% is used.",
      "2026-12-13: the rate page says accounts managed by Robinhood Strategies also earn 3.75% on eligible swept cash regardless of Gold status; this does not apply to the self-directed account scored here, so noRateWithoutCondition stays true.",
      "2026-12-20: rate page, High-Yield Cash Program article, Gold page and Banking page re-read. Gold rate still 3.75% as of Dec 10, 2026 with the 4.25% 60-day new subscriber rate; no non-Gold rate. The Gold page no longer shows transfer timing or a 1.5% instant fee; Robinhood's transfer articles now give 1.75% ($1 minimum, $150 maximum) and up to 5 business days for standard withdrawals, so transferNotes is updated. The Banking page now dates its 3.75% to 12/11/2026 and adds a 5.25% 90-day boost for new Gold subscribers; the Gold page image alt text no longer shows a rate.",
      "2026-12-27: rate page, High-Yield Cash Program article, Gold page, instant transfers article and Banking page re-read. Gold rate still 3.75% as of Dec 10, 2026 with 4.25% for new subscribers' first 60 days; Gold required, no non-Gold rate; joint accounts eligible; first $10,000 held as free credit balance; no minimum or maximum; settled cash only; instant withdrawals 1.75% ($1 minimum, $150 maximum, about 10 minutes), standard free in up to 5 business days. Banking page still 3.75% accurate as of 12/11/2026 with the 5.25% 90-day boost. No FDIC dollar figure for the sweep is stated. All unchanged."
    ]
  },
  {
    "institution": "chime",
    "name": "Chime Savings Account",
    "url": "https://www.chime.com/savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 1.0,
      "conditionalApy": 4.0,
      "condition": "with Chime Prime status: $3,000+ in qualifying direct deposits in the past 34 days",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rates effective 10/06/26, variable. Three tiers: standard 1.00% APY; Chime Plus 3.00% APY (single qualifying direct deposit of $200+, or $400+ cumulative, in the preceding 34 days); Chime Prime 4.00% APY. Requires a Chime Checking Account. Must keep $0.01 to earn interest.",
      "rateAsOf": "2026-10-06",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit (agreement sets no limit on number of transfers)",
      "externalTransfers": false,
      "instantTransfers": false,
      "transferNotes": "Savings can only be withdrawn by online transfer to Chime Checking, which is available immediately; external transfers go through Checking. Cash deposits at retailers go to Checking, not Savings.",
      "atmAccess": false,
      "subAccounts": null,
      "jointAccounts": false,
      "cashDeposit": false
    },
    "sources": [
      {
        "url": "https://www.chime.com/savings-account/",
        "what": "1.00% base APY, Chime Plus 3.00% and Chime Prime 4.00% conditions, effective 10/06/26, partner banks, cash deposits to Checking"
      },
      {
        "url": "https://www.chime.com/policies/bancorp/savings-account-agreement/",
        "what": "Rate tiers, no transfer limits, no joint ownership, transfer rules, 24/7 Member Services"
      },
      {
        "url": "https://www.chime.com/policies/",
        "what": "Corporate address, San Francisco, CA"
      }
    ],
    "notes": [
      "2026-12-20: savings page and Savings Account Agreement (effective 10/2026) re-read. 1.00% standard, 3.00% Chime Plus, 4.00% Chime Prime ($3,000+ qualifying direct deposits in 34 days), effective 10/06/26; Chime Checking required; $0.01 to earn interest; no fee; withdrawals only by online transfer to Checking; no joint ownership. Cash deposits are described only for retail locations into Checking. All unchanged.",
      "2026-12-27: savings page and Savings Account Agreement (effective 10/2026) re-read. 1.00% standard, 3.00% Chime Plus, 4.00% Chime Prime ($3,000+ qualifying direct deposits in 34 days), effective 10/06/26; Chime Checking required; $0.01 to earn interest; no fee; $0 to open; no transfer count or dollar limit; withdrawals only by online transfer to Checking; single owner only; retail cash deposits go to Checking. All unchanged."
    ]
  },
  {
    "institution": "sofi",
    "name": "SoFi Savings (SoFi Checking and Savings)",
    "url": "https://www.sofi.com/banking/savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.8,
      "conditionalApy": 3.5,
      "condition": "with Eligible Direct Deposit or $5,000+ in Qualifying Deposits every 31 calendar days",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rate sheet effective December 22, 2026. Standard 0.80% APY without direct deposit, qualifying deposits or SoFi Plus; 3.50% APY with Eligible Direct Deposit or $5,000 in Qualifying Deposits every 31 days. SoFi Plus (paid subscription) members earn 5.00% APY on the first $20,000 and 3.50% above. Product page also advertises a temporary 1.10% boost for new members for up to six months (promotion period December 22, 2026 to December 31, 2027). HQ is SoFi Bank, N.A.'s FDIC main office.",
      "rateAsOf": "2026-12-22",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No count limit stated; SoFi sets confidential daily and monthly dollar limits",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "ACH deposits received before 6pm ET on a business day are available the same day. Instant Transfers via FedNow run 24/7 and may carry a fee. Cash deposits (Green Dot) go to Checking only.",
      "atmAccess": false,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": false
    },
    "sources": [
      {
        "url": "https://www.sofi.com/banking/savings-account/",
        "what": "3.50% APY with Eligible Direct Deposit or $5,000 Qualifying Deposits every 31 days, rate as of 12/22/2026, 1.10% new member boost (Dec 22, 2026 to Dec 31, 2027), no account fees, no minimum balance, $3M SIDP coverage"
      },
      {
        "url": "https://d32ijn7u0aqfv4.cloudfront.net/wp/wp-content/uploads/raw/SoFi-Bank-Rate-Sheet-December-22-2026.pdf",
        "what": "Rate sheet effective December 22, 2026: 0.80% standard savings APY, 3.50% with Eligible Direct Deposit or $5,000 Qualifying Deposits, SoFi Plus 5.00% to $20,000 then 3.50%, checking 0.50% for all (redirect target of sofi.com/legal/banking-rate-sheet/)"
      },
      {
        "url": "https://www.sofi.com/SoFiBankDepositAccountAgreement/",
        "what": "Deposit Account Agreement effective Oct 22, 2026: Vaults, no debit card for savings, cash deposits not available to savings, Instant Transfers, transaction limits"
      },
      {
        "url": "https://www.sofi.com/banking/joint-bank-account/",
        "what": "Joint accounts offered"
      },
      {
        "url": "https://api.fdic.gov/banks/institutions?filters=NAME%3A%22SoFi%20Bank%2C%20National%20Association%22",
        "what": "FDIC BankFind main office: Cottonwood Heights, UT"
      }
    ],
    "notes": [
      "2026-12-20: savings page and rate sheet (still effective October 20, 2026) re-read. 0.80% standard, 3.30% with Eligible Direct Deposit or $5,000 Qualifying Deposits every 31 days, SoFi Plus 4.70% to $20,000 then 3.30%; 1.10% new member boost still advertised; no account fees; no minimum balance; $3M SIDP. The Deposit Account Agreement link still redirects to the Oct 22, 2026 version, so the Vaults, cash deposit and transfer terms taken from it are unchanged.",
      "2026-12-27: savings page and the new rate sheet (effective December 22, 2026; sofi.com/legal/banking-rate-sheet/ now redirects to it) re-read. Rate with Eligible Direct Deposit or $5,000 Qualifying Deposits rose from 3.30% (October 20, 2026) to 3.50%; standard rate still 0.80%; SoFi Plus now 5.00% on the first $20,000 (was 4.70%) and 3.50% above. 1.10% new member boost still advertised. No account fees and no minimum balance unchanged. The Deposit Account Agreement link still redirects to the Oct 22, 2026 version, so the Vaults, cash deposit and transfer terms taken from it are unchanged (its compressed text was not re-read)."
    ]
  },
  {
    "institution": "varo",
    "name": "Varo Savings Account",
    "url": "https://www.varomoney.com/savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 1.0,
      "conditionalApy": 2.38,
      "condition": "on the first $5,000 with $800+ in direct deposits and a positive balance in all Varo accounts",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "At $10,000: 3.75% on the first $5,000 and 1.00% on the rest, so 2.38% blended when qualified. Accurate as of October 5, 2026. The 3.75% applies only to the first $5,000; the remainder earns 1.00%, so a $10,000 balance that qualifies earns a blended rate below 3.75%. HQ is Varo Bank, N.A.'s FDIC main office.",
      "rateAsOf": "2026-10-05",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit",
      "externalTransfers": true,
      "instantTransfers": null,
      "transferNotes": "Transfers between Varo Savings and the Varo Bank Account in the app have no count or dollar limit. ACH transfers into the Bank Account or Savings from another bank using the app are capped at $5,000 per transfer and $5,000 per month; direct deposits from outside institutions have no limit. CVS cash deposits ($20 to $500) go to the Varo Bank Account, not Savings. The debit card draws only on the Bank Account.",
      "atmAccess": false,
      "subAccounts": null,
      "jointAccounts": false,
      "cashDeposit": false
    },
    "sources": [
      {
        "url": "https://www.varomoney.com/savings-account/",
        "what": "1.00% base, 3.75% on first $5,000 with conditions, as of Oct 5 2026, no fees, no minimum balance or minimum deposit, no joint accounts, CVS cash deposits"
      },
      {
        "url": "https://prod-cdn.varomoney.com/agreements/GENERAL_TERMS_AGREEMENT.pdf",
        "what": "General Terms Agreement effective Nov 13, 2026: no limit on Savings to Bank Account transfers, $5,000 monthly cap on in-app ACH transfers in, cash deposits go to the Bank Account, debit card limited to Bank Account funds"
      },
      {
        "url": "https://support.varomoney.com/hc/en-us/articles/21993909789204-Savings-Transfers",
        "what": "No withdrawal limit, instant internal transfers, external transfer method (returned 403 on 2026-11-29)"
      },
      {
        "url": "https://support.varomoney.com/hc/en-us/articles/360000334946-Contact-Us",
        "what": "Support channels and hours"
      },
      {
        "url": "https://api.fdic.gov/banks/institutions?filters=NAME%3A%22Varo%20Bank%2C%20National%20Association%22",
        "what": "FDIC BankFind main office: Draper, UT"
      }
    ],
    "notes": [
      "2026-11-29: the Savings Transfers help article returned 403. Withdrawal and transfer facts were confirmed instead in the Varo Bank General Terms Agreement effective Nov 13, 2026.",
      "instantTransfers stays null: the agreement lists Zelle and instant debit transfers for the Bank Account but says nothing about instant transfers from Savings.",
      "2026-12-20: savings page re-read: 1.00% base, up to 3.75% on the first $5,000 and 1.00% above with $800 monthly direct deposit and positive balances, accurate as of October 5, 2026 (2.38% blended at $10,000); no fees or minimums; no joint accounts; CVS cash deposits $20 to $500. The General Terms Agreement PDF is still the November 2026 version (title read; body text is compressed and could not be read by the fetch tool), so the transfer terms taken from it carry over. The Savings Transfers help article still returns 403.",
      "2026-12-27: savings page and the General Terms Agreement (effective November 13, 2026, text read today) re-read. 1.00% base, up to 3.75% on the first $5,000 and 1.00% above with $800+ monthly direct deposits and positive balances, accurate as of October 5, 2026 (2.38% blended at $10,000); no fees, no minimum balance or deposit; individual ownership only; CVS cash deposits $20 to $500 go to the Bank Account. The agreement confirms no limit on Savings to Bank Account transfers, in-app ACH transfers in capped at $5,000 per transfer and $5,000 a month, and the debit card limited to Bank Account funds. Instant transfers from Savings still not addressed. All unchanged."
    ]
  },
  {
    "institution": "current",
    "name": "Savings Pods",
    "url": "https://current.com/save/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.15,
      "conditionalApy": 2.4,
      "condition": "with at least one eligible payroll deposit of $200+ in a 35-day period",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "At $10,000: the 0.25% base and 4.00% boosted rates apply only to the first $2,000 in each of up to three pods ($6,000), so 0.15% and 2.40% blended. Current pays a 'bonus rate', not a bank APY; the rest of the balance earns 0.00%, so a $10,000 balance earns a blended rate well below 0.25% (about 0.15% if $6,000 sits in pods). Disclosed rate effective August 1, 2023. Bonuses are paid daily. Monthly fee of 0 is from the fee schedule in the Current - Cross River Deposit Account Agreement last updated July 29, 2026, which lists no monthly fee (a $5.00 inactivity fee applies only after 12 consecutive months without activity).",
      "rateAsOf": "2023-08-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": 0.01,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit (no restrictions on moving money in or out of a pod)",
      "externalTransfers": false,
      "instantTransfers": null,
      "transferNotes": "All transfers to and from Savings Pods go through the main Current account, with no limits on the frequency or dollar amount of those transfers. ACH transfers out to another bank account you own are up to $5,000 per day; transfers in initiated in the app may take up to five business days. Cash loads ($3.50 fee at participating partners) go to the main account.",
      "atmAccess": false,
      "subAccounts": true,
      "jointAccounts": false,
      "cashDeposit": false
    },
    "sources": [
      {
        "url": "https://current.com/save/",
        "what": "0.25% base and up to 4.00% bonus, $2,000 per pod cap, three pods, $200 payroll deposit condition, Cross River Bank"
      },
      {
        "url": "https://current.com/savings-pods-disclaimer",
        "what": "Remaining balance earns 0.00%, effective August 1, 2023"
      },
      {
        "url": "https://support.current.com/hc/en-us/articles/4406612181275-How-do-I-earn-a-bonus-on-my-Savings-Pods",
        "what": "Bonus is not a bank-provided APY, paid daily"
      },
      {
        "url": "https://support.current.com/hc/en-us/articles/4408253372699-What-are-Savings-Pods",
        "what": "No money movement restrictions on pods"
      },
      {
        "url": "https://current.com/boost_terms_of_service/",
        "what": "In-app chat 24/7, no minimum deposit for Boost"
      },
      {
        "url": "https://current.com/",
        "what": "Cash deposit fee $3.50 per deposit"
      },
      {
        "url": "https://cdn.current.com/choice_account_agreement.pdf",
        "what": "Deposit Account Agreement last updated May 29, 2025 (names Choice Financial Group, an earlier partner): no joint ownership, pod transfers via main account, fee schedule with no monthly fee, New York, NY address"
      },
      {
        "url": "https://cdn.current.com/agreements/crb_account_agreement_07_29_2026.pdf",
        "what": "Current - Cross River Deposit Account Agreement last updated July 29, 2026 (target of current.com/docs/crb_account_agreement/): single owner only, no joint ownership; Savings Pods not interest bearing at the bank, up to three pods, no limits on transfers between account and pods, pod transfers only through the main account; fee schedule with no monthly fee, $3.50 cash deposit fee, $3.50 out-of-network ATM fee; ACH out up to $5,000 per day"
      }
    ],
    "notes": [
      "2026-11-29: the two support.current.com help articles returned 403. The facts they backed were confirmed today on other Current pages: the Boost terms (last updated November 3, 2026) say Boost is not an annual percentage yield product, the disclaimer says bonuses are credited daily, and the May 29, 2025 deposit agreement says there are no limits on the frequency or dollar amount of transfers between the account and Savings Pods.",
      "The FAQ on current.com/save describes the 4.00% condition as direct deposits of $200 or more a month; the rate disclosure on the same page, the disclaimer page and the Boost terms all say at least one Eligible Payroll Deposit of $200 in a 35-day period. The condition follows the disclosure.",
      "2026-12-13: current.com/save, the Savings Pods disclaimer, the Boost terms (last updated November 3, 2026) and the home page all still show 0.25% base and 4.00% boosted on the first $2,000 per pod (three pods, $6,000), the rest at 0.00%, effective August 1, 2023, with at least one Eligible Payroll Deposit of $200 in a 35-day period.",
      "2026-12-13: Current's deposit agreement is now the Cross River version last updated July 29, 2026. It replaces cdn.current.com/choice_account_agreement.pdf (May 29, 2025, Choice Financial Group) as the source for the fee schedule, joint ownership and pod transfer rules; the facts are unchanged (no monthly fee, no joint ownership, unlimited pod transfers through the main account). apyNote is replaced only to cite the new agreement for the monthly fee.",
      "2026-12-13: the What are Savings Pods help article still returns 403; the facts it backed are in the new agreement.",
      "2026-12-20: current.com/save, the Savings Pods disclaimer, legal disclaimers (last updated Dec 1, 2026) and home page re-read: 0.25% base and 4.00% boosted on the first $2,000 per pod (three pods, $6,000), rest 0.00%, effective August 1, 2023, with one Eligible Payroll Deposit of $200 in 35 days; individual accounts only. current.com/docs/crb_account_agreement/ still redirects to the July 29, 2026 agreement, so the fee schedule and pod transfer terms taken from it are unchanged (its compressed text could not be read by the fetch tool).",
      "2026-12-27: current.com/save, the Savings Pods disclaimer, legal disclaimers (last updated Dec 1, 2026), fees disclaimer and home page re-read: 0.25% base and 4.00% boosted on the first $2,000 per pod (three pods, $6,000), rest 0.00%, effective August 1, 2023, with one Eligible Payroll Deposit of $200 in 35 days; $0.01 to earn; bonuses credited daily; individual accounts only; no monthly fee listed. current.com/docs/crb_account_agreement/ still redirects to the same July 29, 2026 agreement, so the fee schedule and pod transfer terms taken from it are unchanged (its compressed text was not re-read)."
    ]
  },
  {
    "institution": "ally-bank",
    "name": "Ally Savings Account",
    "url": "https://www.ally.com/bank/online-savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 3.35,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "3.35% APY accurate as of 12/17/2026, same rate in all balance tiers (under $5,000, $5,000 to $24,999.99, $25,000+). Variable. HQ is Ally Bank's FDIC main office.",
      "rateAsOf": "2026-12-17",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": 10,
      "excessWithdrawalFee": 0,
      "withdrawalLimit": "10 per statement cycle, no fee; Ally may close the account if exceeded more than occasionally",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "External ACH transfers offered at Standard (3 business days) and Next Day (1 business day) speeds; dollar limits are disclosed online or by phone at the time of transfer. Zelle is available from non-IRA savings accounts, with limits shown in the Zelle tool. Cash can be added only to an Ally Spending Account.",
      "atmAccess": false,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": false
    },
    "sources": [
      {
        "url": "https://www.ally.com/bank/online-savings-account/",
        "what": "3.35% APY as of 12/17/2026, same in all tiers, no fees or minimums, 10-transaction limit with no fee, buckets, cash only to Spending Account"
      },
      {
        "url": "https://www.ally.com/content/dam/pdf/bank/ally-bank-deposit-agreement.pdf",
        "what": "Deposit agreement (Oct 10, 2026 with Nov 20, 2026 changes): no debit card or checks for savings, joint accounts of 2 to 4 owners, Zelle available on non-IRA savings, Standard (3 business days) and Next Day transfers, dollar limits disclosed at transfer, no fee for excessive transactions"
      },
      {
        "url": "https://api.fdic.gov/banks/institutions?filters=NAME%3A%22Ally%20Bank%22",
        "what": "FDIC BankFind main office: Sandy, UT"
      }
    ],
    "notes": [
      "2026-12-20: savings page and deposit agreement (Oct 10, 2026 with Nov 20, 2026 changes) re-read. APY rose from 3.20% (as of 12/10/2026) to 3.35% as of 12/17/2026, same in all tiers. No fees or minimums, 10 withdrawals per statement cycle with no fee, buckets, Zelle on savings, Next Day transfers, joint accounts and no cash deposits to savings are unchanged.",
      "2026-12-27: savings page re-read: 3.35% APY correct as of 12/17/26, same in all tiers; $0 fees and minimums; 10 withdrawals per statement cycle with $0 excess fee; buckets; cash only to a Spending Account. The deposit agreement PDF is still the version last modified November 20, 2026 (Oct 10, 2026 with Nov 20, 2026 changes), so joint accounts, Zelle on savings and Next Day transfer terms taken from it are unchanged. All unchanged."
    ]
  },
  {
    "institution": "marcus",
    "name": "Marcus Online Savings Account",
    "url": "https://www.marcus.com/us/en/savings/high-yield-savings",
    "asOf": "2026-12-20",
    "facts": {
      "apy": 3.75,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "3.75% APY as of December 20, 2026, variable. Referral promo: a 1.00% APY boost for 3 months for referrer and new customer (up to 5 referrals). Maximum balance limits apply (amount not stated on page). Deposits issued by Goldman Sachs Bank USA, Salt Lake City Branch; HQ is the bank's FDIC main office.",
      "rateAsOf": "2026-12-27",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit",
      "externalTransfers": true,
      "instantTransfers": false,
      "transferNotes": "Same-day transfers of $100,000 or less to and from other banks; Marcus charges no transfer fee.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": null
    },
    "sources": [
      {
        "url": "https://www.marcus.com/us/en/savings/high-yield-savings",
        "what": "3.50% APY as of Nov 29 2026, referral boost, no fees, no minimum, no withdrawal limit, same-day transfers, 24/7 contact center, joint owners (page returns 403 to WebFetch; read via direct HTTP request)"
      },
      {
        "url": "https://api.fdic.gov/banks/institutions?filters=NAME%3A%22Goldman%20Sachs%20Bank%20USA%22",
        "what": "FDIC BankFind main office: New York, NY"
      }
    ],
    "notes": [
      "2026-12-13: marcus.com returned 403 to WebFetch on both the high-yield savings page and the savings hub; rate and fees not re-read.",
      "2026-12-13: product page (read with curl; it blocks the fetch tool) says 'our current high-yield rate of 3.75% APY', 'Annual percentage yield as of December 13, 2026', 'No fees. No minimum deposit.'",
      "2026-12-20: product page read with curl (WebFetch gets 403): 3.75% APY as of December 20, 2026, no fees, no minimum deposit, no limit on the number of withdrawals or transfers, no Marcus transfer fees, transfers of $100,000 or less made by 12 pm ET processed by 5 pm ET the same business day.",
      "2026-12-27: marcus.com product page returned 403 to WebFetch; rate, fees and transfer terms not re-read. Facts kept from 2026-12-20.",
      "2026-12-27: main session read the Online Savings page with curl: 3.75% APY, \"Annual percentage yield as of December 27, 2026\", no fees, no minimum deposit, transfers to and from other banks, 24/7 contact center. Rate unchanged; rateAsOf 2026-12-20 -> 2026-12-27. The withdrawal terms were not re-read, so asOf stays."
    ]
  },
  {
    "institution": "capital-one",
    "name": "360 Performance Savings",
    "url": "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 3.35,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "3.35% APY on all balances (not tiered: every balance tier in the feed, from $0 to $100,000+, carries the same 3.35% APY and 3.2996% interest rate), so $10,000 earns 3.35%. Read on 2026-12-13 from Capital One's own deposit-products rate feed, the endpoint the product page's scripts call to fill the rate client-side (POST https://api.capitalone.com/deposits/products/~/search with body {\"include\":[\"RATES\"],\"isRenewableRate\":true} and header Accept: application/json;v=4). Product code 3800 (360 Performance Savings, shortName PSA, matching the page's ${rates:psa:rateType=Standard Rate...} placeholder), rateType 'Standard Rate', rateStatus 'Active'. The feed gives rateEffectiveDate 2026-12-10, used as rateAsOf. Rate is variable.",
      "rateAsOf": "2026-12-10",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "6 transfers per statement cycle under the disclosure, but Capital One says it is not currently enforcing the limit",
      "externalTransfers": true,
      "instantTransfers": null,
      "transferNotes": "Withdraw online or at a branch, not at an ATM. External ACH dollar limits apply but amounts are not published. ATM cash deposits generally up to $5,000 at a time.",
      "atmAccess": false,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://api.capitalone.com/deposits/products/~/search",
        "what": "Capital One rate feed (POST, include RATES): product 3800 360 Performance Savings, Standard Rate, Active, 3.20% APY / 3.154% interest at every balance tier, effective 2026-10-21"
      },
      {
        "url": "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/",
        "what": "Product page: rate placeholder ${rates:psa:rateType=Standard Rate:interestRateType=APY:productType=simple}, applies to all balances, variable, effective as of current date"
      },
      {
        "url": "https://www.capitalone.com/assets/shell/bank/scripts/",
        "what": "Page's bank JS bundle: maps psa to product code 3800 and loads rates from productApiUrl https://api.capitalone.com + /deposits/products/~/search"
      },
      {
        "url": "https://www.capitalone.com/bank/disclosures/savings-accounts/online-performance-savings-account/",
        "what": "Disclosure: 6-transfer limit not enforced, joint ownership, ATM cash deposit limits, APY shown as NaN"
      },
      {
        "url": "https://www.capitalone.com/360savings/",
        "what": "Tried for rate; also shows NaN APY"
      },
      {
        "url": "https://api.fdic.gov/banks/institutions?filters=NAME%3A%22Capital%20One%2C%20National%20Association%22",
        "what": "FDIC BankFind main office: McLean, VA"
      }
    ],
    "notes": [
      "2026-11-29: the APY still renders as 'NaN' on the 360 Performance Savings product page, its features page, the savings hub, the open-an-account comparison page, capitalone.com/360savings and the account disclosure (dated 11/17/2026). A guessed rates endpoint on api.capitalone.com returned 403, and the page's rate feed could not be located because the fetch tool does not expose the page's network calls. APY stays null. The product pages still give the rate as variable, effective 11/25/2026, on all balances.",
      "2026-12-13: fees and features re-read on the product page and the account disclosure (dated 11/17/2026): $0 monthly fee, no minimum to open or keep, same rate on all balances, multiple savings accounts for goals, withdrawals online or at a branch but not at an ATM, 6-transfer limit stated but 'currently not enforcing', joint ownership allowed, Capital One ATM cash deposits generally up to $5,000 at a time, external ACH dollar limits not published. The APY still renders as NaN on both pages; the product page says rates are variable and effective as of 12/9/2026.",
      "2026-12-13: rate read from the rates feed the product page calls (POST api.capitalone.com/deposits/products/~/search, product code 3800, 360 Performance Savings): 3.35% APY at every balance tier, rate effective 2026-12-10. The rendered page still shows NaN.",
      "2026-12-20: rate feed re-read (POST api.capitalone.com/deposits/products/~/search, Accept application/json;v=4): product 3800 still 3.35% APY on every balance tier, rateEffectiveDate 2026-12-10, so the rate is unchanged even though the product page now says rates are effective as of 12/17/2026. Product page and account disclosure (still dated 11/17/2026) re-read: $0 monthly fee, no minimum, multiple savings accounts, withdrawals online or at a branch but not at an ATM, 6-transfer limit not enforced, joint ownership, ATM cash deposits generally up to $5,000 at a time.",
      "2026-12-27: non-rate facts re-read on the product page and the account disclosure (still dated 11/17/2026): $0 monthly fee, no minimum to open or keep, same rate on the entire balance, multiple savings accounts for goals, withdrawals online or at a branch but not at an ATM, 6-transfer limit stated but not enforced, joint ownership, ATM cash deposits generally up to $5,000 at a time, external ACH dollar limits not published. The product page now says advertised rates are effective as of 12/23/2026; the rate itself is left to the main session's feed check.",
      "2026-12-27: rate re-read from the deposit-products rate feed (POST api.capitalone.com/deposits/products/~/search, Accept application/json;v=4), product 3800: 3.35% APY at every tier, rateEffectiveDate 2026-12-10, unchanged. The product pages now show \"rates effective as of 12/23/2026\" as a display date; the feed's effective date is kept as rateAsOf. Non-rate facts re-read by page (see above)."
    ]
  },
  {
    "institution": "wealthfront",
    "name": "Wealthfront Cash Account",
    "url": "https://www.wealthfront.com/cash",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 3.8,
      "conditionalApy": 4.05,
      "condition": "with $1,000+/mo direct deposit (or $2,500 recurring deposits) and a funded Wealthfront investing account",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Base 3.80% APY as of 12/11/2026 on the entire balance ('The APY rates and other information listed are as of December 11, 2026'). Ongoing +0.25% boost, on balances up to $150,000, for clients who invest and deposit monthly (a monthly direct deposit of $1,000, or recurring deposits of $2,500 into any account), so 4.05% when qualified. New clients also get a 0.65% boost for 3 months on up to $150,000; the headline 'up to 4.70%' combines all three. Cash Account is a brokerage cash sweep, not a bank account; per the Cash Sweep Program Disclosure (revised February 10, 2026), cash is SIPC-protected while held at Wealthfront Brokerage and in transit to program banks, and eligible for FDIC pass-through insurance once at a program bank.",
      "rateAsOf": "2026-12-11",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 1,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit stated; unlimited free transfers",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Free instant withdrawals 24/7 to RTP or FedNow-eligible accounts; otherwise typically 1 to 2 business days. Withdrawals above $250,000 are split over several business days.",
      "atmAccess": true,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.wealthfront.com/cash",
        "what": "3.80% base APY as of 12/11/2026, +0.25% ongoing boost up to a $150,000 balance and 0.65% new-client boost (up to 4.70%), zero account fees, instant withdrawals, 19,000+ free ATMs, Cash Categories, $8M FDIC ($16M joint)"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360043196472-What-is-the-Wealthfront-Cash-Account",
        "what": "$1 minimum to open, Individual and Joint Cash Accounts, $8M/$16M coverage (updated 2026-12-15, read through the help center API)"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360038289152-How-do-I-transfer-funds-to-and-from-Wealthfront",
        "what": "Cash withdrawals typically 1 to 2 business days, withdrawals above $250,000 split over several business days (updated 2026-12-26, read through the help center API)"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360043518112-Fees-for-Cash-Accounts",
        "what": "No Cash Account fees; cash deposits at select retailers up to $5.95, up to $3,000 a day (updated 2026-12-02, read through the help center API)"
      },
      {
        "url": "https://support.wealthfront.com/hc/en-us/articles/360037529012-What-level-of-support-can-I-expect-from-Wealthfront",
        "what": "Support weekdays 7am-5pm PT"
      },
      {
        "url": "https://www.wealthfront.com/static/documents/form_adv_part_2.pdf",
        "what": "HQ: 261 Hamilton Avenue, Palo Alto, CA"
      },
      {
        "url": "https://www.wealthfront.com/static/documents/cash_sweep_program_disclosure.pdf",
        "what": "Cash Sweep Program Disclosure revised February 10, 2026: SIPC protection while at the broker and in transit, FDIC pass-through at program banks, up to $8 million with 32 program banks"
      },
      {
        "url": "https://www.wealthfront.com/legal/disclosure",
        "what": "Cash Account APY requires no minimums, SIPC $250,000 cash limit at the broker, $8M / $16M joint FDIC pass-through, instant withdrawals via RTP or FedNow subject to daily caps"
      }
    ],
    "notes": [
      "2026-11-29: the three support.wealthfront.com help articles returned 403. The $1 minimum, the rule that withdrawals above $250,000 are split over several business days, and the SIPC wording in apyNote are kept from 2026-11-26.",
      "2026-11-29: wealthfront.com/cash says withdrawals to accounts outside the RTP or FedNow networks usually take one business day; transferNotes keeps the help-center wording (1 to 2 business days) until that article can be reread.",
      "2026-12-06: the Cash page was re-read (3.55% base APY as of 11/13/2026, +0.25% ongoing boost, $0 account fees, instant withdrawals, ATM access, joint accounts). The help center returned 403, so the $1 minimum, the $250,000 withdrawal split rule and the SIPC wording carry over from 2026-11-26.",
      "2026-12-13: base APY rose from 3.55% (as of 11/13/2026) to 3.80% as of 12/11/2026 on wealthfront.com/cash; the +0.25% ongoing boost and the 0.65% new-client boost are unchanged, so the qualified rate rises from 3.80% to 4.05% and the headline from 4.45% to 4.70%.",
      "2026-12-13: the support.wealthfront.com help center still returns 403. The $1 minimum and the rule that withdrawals above $250,000 are split over several business days carry over from 2026-11-26; neither appears on the Cash page, the legal disclosure or the sweep disclosure (the legal disclosure says the APY 'requires no minimums'). The SIPC wording is now confirmed in the sweep disclosure.",
      "2026-12-13: the Cash page now lists 19,000+ free ATMs and reimbursement of two out-of-network ATM fees per month, up to $7.50 each, at US ATMs; Joint Cash Account with $16 million FDIC eligibility confirmed.",
      "2026-12-20: Cash page re-read (3.80% base as of 12/11/2026, +0.25% ongoing boost to 4.05%, 0.65% new-client boost, zero fees, instant withdrawals, ATM access, joint accounts). The help center articles were read through the public article API: $1 minimum to open, withdrawals typically 1 to 2 business days, and the $250,000 split rule are confirmed. No facts changed; sources updated.",
      "2026-12-27: Cash page and the Cash Account, transfer and fee help articles (read through the help center API) re-read. 3.80% base as of 12/11/2026, +0.25% ongoing boost to 4.05% (the page now says the boost applies up to a $150,000 balance, which does not affect $10,000), 0.65% new-client boost, zero fees, $1 minimum to open, instant withdrawals, 1 to 2 business days otherwise and the $250,000 split rule, 19,000+ free ATMs, Cash Categories, joint accounts unchanged. cashDeposit null -> true: the Fees for Cash Accounts article says cash can be deposited at select retailers for up to $5.95, up to $3,000 a day."
    ]
  },
  {
    "institution": "chase",
    "name": "Chase Savings",
    "url": "https://www.chase.com/personal/savings/savings-account",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.01,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "From Chase's North Carolina consumer rate sheet (rdnc1.pdf), rates in effect as of Monday, December 28, 2026. It is the only NC sheet in Chase's rate sheet index, so it covers ZIP 28202 (Charlotte). Chase Savings pays 0.01% APY at every balance tier. Chase Premier Savings pays the same 0.01% standard rate (0.02% relationship rate only with a linked Premier Plus, Sapphire, Private Client or J.P. Morgan checking account) and charges $25 a month unless the balance is $15,000+, so it is not better for a $10,000 emergency fund.",
      "rateAsOf": "2026-12-28",
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 300,
      "feeWaiver": "Any one per statement period: $300+ balance at the beginning of each day; $25+ in Autosave or other repeating automatic transfers from a personal Chase checking account; linked to a qualifying primary checking account (J.P. Morgan Private Client Checking Plus, J.P. Morgan Classic Checking, Chase Private Client Checking, Chase Sapphire Checking or Chase Premier Plus Checking); linked to a Chase College Checking account enrolled in Overdraft Protection; or an account owner under age 25.",
      "minOpen": 0,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": 0,
      "withdrawalLimit": "No limit: the deposit account agreement allows transfers and withdrawals regardless of number",
      "externalTransfers": null,
      "instantTransfers": false,
      "transferNotes": "Zelle is listed as not available on Chase Savings in the fee disclosure. The account can be linked as an Overdraft Protection backup for a Chase checking account with no transfer fee. The deposit account agreement lists transfers between external accounts and Chase accounts among its electronic transfer types but does not say whether Chase Savings can send them, so transfers to other banks are not confirmed for this account.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.chase.com/personal/savings/savings-account",
        "what": "Product page: $5 fee, waivers, no minimum to open"
      },
      {
        "url": "https://www.chase.com/content/dam/chase-ux/ratesheets/pdfs/rdnc1.pdf",
        "what": "North Carolina consumer deposit rate sheet, rates in effect December 18, 2026: Chase Savings 0.01% APY at every tier; Premier Savings 0.01% standard, 0.02% relationship"
      },
      {
        "url": "https://www.chase.com/etc/ratesheets/ratesheets_consumer.json",
        "what": "Chase rate sheet index mapping markets to rate sheet PDFs (single NC sheet, start date 12/18/2026)"
      },
      {
        "url": "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/ABSF-en.pdf",
        "what": "Additional Banking Services and Fees, effective 11/15/2026: Chase Savings fee, waivers, services not available (Zelle, debit card), ATM card available, no Overdraft Protection transfer fee, savings withdrawals regardless of number"
      },
      {
        "url": "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/deposit-account-agreement.pdf",
        "what": "Deposit Account Agreement, effective 11/15/2026: savings withdrawals regardless of number (III.F.7), joint accounts (II.A.2), external transfer types (III.D.1.b)"
      },
      {
        "url": "https://www.chase.com/personal/savings/interest-savings",
        "what": "Chase Premier Savings page: $25 fee, $15,000 waiver, relationship rate requirements (alternative considered)"
      },
      {
        "url": "https://www.chase.com/digital/customer-service",
        "what": "Customer service phone number"
      }
    ],
    "notes": [
      "hq is the parent company's corporate headquarters, taken from secondary listings; the official pages read today did not state it.",
      "Chase's customer service page lists the phone number but no hours.",
      "ATM access: the fee disclosure lists a debit card as not available on Chase Savings but says an ATM card is available.",
      "subAccounts not verified on an official page.",
      "2026-12-06: the NC rate sheet (rdnc1.pdf, rates in effect as of Friday, December 4, 2026) was read by direct download: Chase Savings pays 0.01% APY at every balance tier, including $10,000 to $24,999. The fee, waivers and no minimum to open were re-read on the product page. The Additional Banking Services and Fees and Deposit Account Agreement PDFs were not re-read.",
      "2026-12-13: the NC rate sheet (rdnc1.pdf, rates in effect as of Friday, December 11, 2026; rate sheet index start date 12/11/2026) was read: Chase Savings pays 0.01% APY at every tier, including $10,000 to $24,999. The product page and the Additional Banking Services and Fees (effective 11/15/2026) were re-read: $5 fee, the five waivers, no minimum to open, Zelle, Online Bill Pay, check writing and debit card not available (ATM card available), no fee for Overdraft Protection transfers, and savings transfers and withdrawals allowed regardless of number. The fee document also says new and converted accounts are not charged the Monthly Service Fee for at least the first two statement periods. The Deposit Account Agreement PDF was not re-read, so joint accounts and the external transfer wording carry over.",
      "2026-12-20: the NC rate sheet (rdnc1.pdf, rates in effect as of Friday, December 18, 2026; index start date 12/18/2026) was read: Chase Savings still pays 0.01% APY at every tier, so only rateAsOf moved (2026-12-11 -> 2026-12-18). The product page, the Additional Banking Services and Fees and the Deposit Account Agreement (both effective 11/15/2026) were re-read: $5 fee, the five waivers, no minimum to open, Zelle and debit card not available (ATM card available), no Overdraft Protection transfer fee, withdrawals regardless of number, joint accounts, and external transfer types listed without naming savings.",
      "2026-12-27: the product page, the savings lineup page, the Chase Zelle page, the Additional Banking Services and Fees and the Deposit Account Agreement (both effective 11/15/2026) were re-read, and the main session re-read the NC rate sheet (unchanged at 0.01% APY at every tier). $5 fee and the five waivers ($300+ beginning day balance, $25+ Autosave or repeating transfers from Chase checking, linked qualifying primary checking, linked College Checking with Overdraft Protection, owner under 25), no minimum to open, no fee for at least the first two statement periods on new accounts; Zelle, Online Bill Pay, check writing and debit card not available (ATM card available), and the Zelle page requires a Chase checking account; no fee for Overdraft Protection transfers; savings transfers and withdrawals allowed regardless of number; joint accounts (II.A.2). Nothing changed; externalTransfers and subAccounts stay null (not stated for this account).",
      "2026-12-27: NC rate sheet (rdnc1.pdf) re-read: rates in effect as of Monday, December 28, 2026 (the sheet was already posted on December 27). Chase Savings 0.01% APY at every tier, unchanged. The Additional Banking Services and Fees (effective 11/15/2026) was re-read: $5 fee, the waivers ($300 beginning day balance, $25 Autosave, linked checking, linked College Checking, owner under 25), Zelle and debit card not available (ATM card available)."
    ]
  },
  {
    "institution": "bank-of-america",
    "name": "Bank of America Advantage Savings",
    "url": "https://www.bankofamerica.com/deposits/savings/savings-accounts/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.04,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "From Bank of America's Western North Carolina online rate sheet, effective December 28, 2026 (posted and read on 2026-12-27). The rate sheet defines Western North Carolina to include Mecklenburg County, which contains ZIP 28202 (Charlotte). Advantage Savings pays 0.04% APY at every balance tier. The rate sheet lists no BofA Rewards rate booster for consumer Advantage Savings (boosters appear only for Business Advantage Savings), so conditionalApy is null.",
      "rateAsOf": "2026-12-28",
      "monthlyFee": 8,
      "waive": "balance",
      "waiveBalance": 500,
      "feeWaiver": "Waived for the first six months on new accounts. After that, any one per statement cycle: $500+ minimum daily balance; owner has a Bank of America Advantage Relationship Banking account; an account owner is enrolled in BofA Rewards at the Preferred Plus, Preferred Honors or Premier tier; or an owner is under age 25.",
      "minOpen": 100,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No withdrawal limit or excess-withdrawal fee listed in the Personal Schedule of Fees",
      "externalTransfers": null,
      "instantTransfers": null,
      "transferNotes": "Advantage Savings can be linked as a backup account for Balance Connect overdraft protection, and the deposit agreement says there is no transfer fee for Balance Connect. Automatic transfers between accounts are offered; transfers to other banks and Zelle from savings were not confirmed on an official page.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.bankofamerica.com/deposits/savings/savings-accounts/",
        "what": "Product page: $8 fee, waivers, Balance Connect, ATM and financial center access (returned HTTP 404 to WebFetch on 2026-12-20)"
      },
      {
        "url": "https://www.bankofamerica.com/deposits/bank-account-interest-rates/",
        "what": "Rates page with ZIP and county lookup that serves the area rate sheet"
      },
      {
        "url": "https://media.bac-assets.com/DigitalDeposit_NC_NC_Western.pdf",
        "what": "Western North Carolina consumer and business online rates, effective December 21, 2026: Advantage Savings 0.04% APY at every tier; county list includes Mecklenburg"
      },
      {
        "url": "https://www.bankofamerica.com/salesservices/deposits/resources/personal-schedule-fees/?request_locale=en_US",
        "what": "Personal Schedule of Fees, effective November 13, 2026: fee, waivers, $100 minimum to open, no paper checks, Balance Connect backup only, ATM fees"
      },
      {
        "url": "https://www.bankofamerica.com/salesservices/deposits/resources/deposit-agreements/?request_locale=en_US",
        "what": "Deposit Agreement and Disclosures, effective May 15, 2026: no Balance Connect transfer fee, joint accounts and co-owners, savings notice rule"
      },
      {
        "url": "https://www.bankofamerica.com/customer-service/contact-us/checking-savings/",
        "what": "Checking and savings phone number and hours"
      }
    ],
    "notes": [
      "hq is the parent company's corporate headquarters, taken from secondary listings; the official pages read today did not state it.",
      "excessWithdrawalFee is null because no such fee appears in the Personal Schedule of Fees (effective November 13, 2026) or the deposit agreement (effective May 15, 2026); no explicit statement of unlimited withdrawals was found.",
      "No paper checks on this account (fee schedule).",
      "The rates page ZIP lookup widget did not load on 2026-11-29; the Western North Carolina assignment rests on the rate sheet's county list, which includes Mecklenburg County.",
      "subAccounts not verified on an official page.",
      "2026-12-06: the Western North Carolina rate sheet (DigitalDeposit_NC_NC_Western.pdf) is an encrypted, compressed PDF that WebFetch could not read, and the rates page again showed 'Unable to load widget' (with ?zipCode=28202 it pointed to the California sheet), so apy 0.04% and rateAsOf 2026-11-27 are kept. The Personal Schedule of Fees and Deposit Agreement links also served unreadable PDFs. Fee, six-month new-account waiver, the four ongoing waivers and Balance Connect were re-read on the product page.",
      "2026-12-13: the Western North Carolina rate sheet (DigitalDeposit_NC_NC_Western.pdf, effective December 10, 2026) was read from the downloaded file: Advantage Savings 0.04% APY at every tier from under $10,000 to $10,000,000+, and the county list still includes Mecklenburg. The Personal Schedule of Fees (effective November 13, 2026) was read: $8 fee, six-month waiver for new accounts, the four ongoing waivers ($500 minimum daily balance, Advantage Relationship Banking, BofA Rewards Preferred Plus or higher, owner under 25), $100 minimum to open, no paper checks, Decline All Overdraft Setting with no Overdraft Item Fees, and Balance Connect backup only. No withdrawal limit or excess-withdrawal fee is listed. The schedule says the non-Bank of America ATM fee in the U.S. rises from $2.50 to $3.00 on February 19, 2027. The rates page ZIP widget again defaulted to the California sheet. The Deposit Agreement was not re-read.",
      "2026-12-20: the Western North Carolina rate sheet now carries an effective date of December 21, 2026 and still shows Advantage Savings at 0.04% APY at every tier, with Mecklenburg in the county list; rateAsOf 2026-12-10 -> 2026-12-21. The Personal Schedule of Fees (effective November 13, 2026) and Deposit Agreement (effective May 15, 2026) were re-read: $8 fee, six-month new-account waiver, the four ongoing waivers, $100 minimum, no paper checks, ATM card use, no withdrawal limit or excess-withdrawal fee, no Balance Connect transfer fee, joint accounts. The product page returned HTTP 404 to WebFetch, but its facts were all confirmed in these documents.",
      "2026-12-27: the Western North Carolina rate sheet now carries an effective date of December 28, 2026 and still shows Advantage Savings at 0.04% APY at every tier from under $10,000 to $10,000,000+, with Mecklenburg in the county list; rateAsOf 2026-12-21 -> 2026-12-28. The product page, the Personal Schedule of Fees (effective November 13, 2026) and the Deposit Agreement (effective May 15, 2026) were re-read: $8 fee waived for the first six months on new accounts, then the four waivers ($500 minimum daily balance, Advantage Relationship Banking, owner under 25, BofA Rewards Preferred Plus or higher), $100 minimum to open, no paper checks, Decline All Overdraft Setting, Balance Connect backup only with no transfer fee, Bank of America ATM and ATM card use, joint accounts. No withdrawal limit or excess-withdrawal fee is listed. Nothing else changed."
    ]
  },
  {
    "institution": "wells-fargo",
    "name": "Wells Fargo Platinum Savings",
    "url": "https://www.wellsfargo.com/savings-cds/platinum/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.01,
      "conditionalApy": 0.05,
      "condition": "linked to a Premier Checking account (0.02% APY if linked to Prime Checking)",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rates for ZIP 28202, which Wells Fargo maps to its Charlotte metropolitan area market (Cabarrus, Cleveland, Gaston, Iredell, Mecklenburg, Rowan, Stanly and Union counties), effective 12/26/2026 to 01/01/2027, read from the rates service behind wellsfargo.com/savings-cds/rates (a POST with the headers the page script sends; the rendered page showed rates as unavailable). Platinum Savings standard rate is 0.01% APY at all balances. A 4.00% APY promotion for new Wells Fargo savings customers (APY accurate as of 12/3/2026) requires depositing $25,000 within 30 days of opening and keeping a $25,000 minimum daily balance, so it is excluded. Way2Save Savings also pays 0.01% APY in this market; Platinum was chosen because it adds relationship rates and unlimited withdrawals, and its fee is waived at the $10,000 balance used here.",
      "rateAsOf": "2026-12-26",
      "monthlyFee": 12,
      "waive": "balance",
      "waiveBalance": 3500,
      "feeWaiver": "Any one each fee period: $3,500 minimum daily balance; linked to a Prime Checking or Premier Checking account (those accounts waive monthly service fees on linked savings); or an owner who is a current U.S. Wells Fargo employee or qualified retiree. New accounts are not charged the fee for fee periods ending within the first 64 days.",
      "minOpen": 25,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": 0,
      "withdrawalLimit": "Unlimited withdrawals and transfers",
      "externalTransfers": true,
      "instantTransfers": null,
      "transferNotes": "Wells Fargo online banking can transfer between Wells Fargo accounts and accounts at other U.S. financial institutions after setup and verification. Platinum Savings can provide Overdraft Protection for a linked Wells Fargo checking account, and the fee schedule lists no fee for transfers from eligible savings.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.wellsfargo.com/savings-cds/platinum/",
        "what": "Product page: $12 fee and $3,500 waiver, $25 minimum, 4.00% promo terms, unlimited withdrawals, ATM access, overdraft protection, joint accounts"
      },
      {
        "url": "https://www.wellsfargo.com/savings-cds/rates/",
        "what": "Rates page; rates for ZIP 28202 read from the page's rates service (www.wellsfargo.com/xapi/product-service-research/products-rates/v1/deposit/rates): Platinum standard 0.01%, Prime 0.02%, Premier 0.05%, Way2Save 0.01%"
      },
      {
        "url": "https://www.wellsfargo.com/fetch-pdf?formNumber=CNS2013&subProductCode=ANY",
        "what": "Consumer Account Fee and Information Schedule, effective July 28, 2026: Platinum and Way2Save fees and waivers, no fee for overdraft protection transfers from savings"
      },
      {
        "url": "https://www.wellsfargo.com/fetch-pdf?formNumber=CCB2018C&subProductCode=ANY",
        "what": "Deposit Account Agreement: savings notice rule"
      },
      {
        "url": "https://www.wellsfargo.com/savings-cds/way2save/",
        "what": "Way2Save Savings page: $5 fee and waivers (alternative considered)"
      },
      {
        "url": "https://www.wellsfargo.com/online-banking/transfers/",
        "what": "Transfers to accounts at other U.S. financial institutions"
      },
      {
        "url": "https://www.wellsfargo.com/help/contact-us/",
        "what": "General banking phone number, 24/7"
      }
    ],
    "notes": [
      "hq is the parent company's corporate headquarters, taken from secondary listings; the official pages read today did not state it.",
      "Whether Zelle can send from Platinum Savings was not confirmed on an official page.",
      "Platinum Savings allows check writing (fee schedule).",
      "subAccounts not verified on an official page.",
      "2026-11-29: fee, waivers, $25 minimum, unlimited withdrawals, ATM card access, Overdraft Protection with no transfer fee, joint accounts and external transfers were re-read on the product page, the Consumer Account Fee and Information Schedule (effective July 28, 2026), the Deposit Account Agreement (in use 7/28/2026) and the transfers page.",
      "2026-12-06: the rates page again rendered 'Rates are unavailable at this time', but its rates service answered a POST for ZIP 28202 (market NC02) with the headers the page's script sends: Platinum Savings (sub-product 436) standard rate 0.01% at all balances from $0, $25 minimum to open, effective 12/05/2026 to 12/11/2026. The new-customer promotion is now 4.00% APY at $25,000+ (APY accurate as of 12/3/2026), still excluded. The $12 fee, $3,500 waiver, $25 minimum, unlimited withdrawals, ATM card, overdraft protection, joint accounts, check writing and external transfers were re-read on the product and transfers pages. The fee schedule PDF (CNS2013) was not re-read, so the linked-checking and employee waivers and the 64-day new-account rule carry over from 2026-11-29.",
      "2026-12-13: the rates page (wellsfargo.com/savings-cds/rates, defaulting to CA 94105) showed '-' for the standard and relationship Platinum Savings rates (rates unavailable), so the 0.01% standard rate was not re-read; only the new-customer promotion is visible (4.00% APY at $25,000+, APY accurate as of 12/3/2026, still excluded). The product page was re-read: $12 fee, $3,500 minimum daily balance waiver, $25 minimum, unlimited withdrawals, ATM card, optional Overdraft Protection, joint accounts and check writing. The Consumer Account Fee and Information Schedule (CNS2013, effective July 28, 2026) was re-read: Platinum Savings $12 fee waived with a $3,500 minimum daily balance or a current Wells Fargo employee or qualified retiree owner; Prime and Premier Checking waive monthly service fees on linked savings; fees are waived for fee periods ending within the first 64 days; no fee for Overdraft Protection transfers from linked savings (transfers are the exact amount or a minimum of $25).",
      "2026-12-13: rates service for ZIP 28202 (Charlotte metro market), effective 12/12/2026 to 12/18/2026: Platinum Savings standard 0.01% APY, relationship rate 0.05% linked to Premier Checking and 0.02% linked to Prime Checking.",
      "2026-12-20: rates service re-read for ZIP 28202 (effective 12/19/2026 to 12/25/2026): Platinum Savings 0.01% standard, 0.02% linked to Prime Checking, 0.05% linked to Premier Checking, all unchanged. The product page and the Consumer Account Fee and Information Schedule (effective July 28, 2026) were re-read: $12 fee, $3,500 minimum daily balance waiver, employee or retiree waiver, linked Prime or Premier Checking waiver, $25 minimum, unlimited withdrawals, ATM card, joint accounts, transfers to other U.S. institutions; the 4.00% new-customer promotion ($25,000 minimum) is still excluded.",
      "2026-12-27: the product page, transfers page, overdraft services page and the Consumer Account Fee and Information Schedule (CNS2013, effective July 28, 2026) were re-read, and the main session re-read the rates service for ZIP 28202 (unchanged: 0.01% standard, 0.02% linked to Prime Checking, 0.05% linked to Premier Checking). $12 fee waived with a $3,500 minimum daily balance or a current Wells Fargo employee or qualified retiree owner; Prime and Premier Checking waive monthly service fees on linked savings; fees waived for fee periods ending within the first 64 days; $25 minimum; interest-bearing with check writing; unlimited withdrawals and transfers; ATM card on request; Overdraft Protection with no transfer fee; joint accounts; transfers to other U.S. financial institutions. The 4.00% new-customer promotion ($25,000 minimum, APY accurate as of 12/3/2026) is still excluded. Nothing changed; Zelle from savings is still not confirmed (instantTransfers stays null).",
      "2026-12-27: rates service re-read for ZIP 28202 (sub product 436): standard 0.01%, rir_prime 0.02%, rir_premier 0.05%, effective 12/26/2026 to 01/01/2027. Unchanged; rateAsOf 2026-12-19 -> 2026-12-26."
    ]
  },
  {
    "institution": "citi",
    "name": "Citi Savings",
    "url": "https://www.citi.com/banking/savings-account",
    "asOf": "2026-11-26",
    "facts": {
      "apy": 0.05,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rates for ZIP 28202 last read on 2026-11-25 from the rates service behind citi.com's savings rates page (APY accurate as of 11/25/2026): standard APY 0.05% for all balance ranges, and the no-tier (Citi Blue) Premium Boost rate also 0.05%. The 3.50% Premium Boost rate needs a Citi Relationship Tier (Citi Priority starts at $30,000 in combined balances) plus an open Regular Checking account and $5,000 a month in direct deposits or qualifying transactions (or $25,000 in EDI investment accounts), out of reach for a $10,000 saver, so it is not counted. The deposit agreement amendments effective October 26, 2026 say an account's Region no longer affects its APY. Citi's former regional high-yield product, Citi Accelerate Savings (offered by residential address in NC, SC, GA and many other states, plus select Florida markets), was moved to discontinued products on October 26, 2026 per the deposit agreement amendments, so Citi Savings is what a Southeast customer can open today.",
      "rateAsOf": "2026-11-25",
      "monthlyFee": 4.5,
      "waive": "balance",
      "waiveBalance": 500,
      "feeWaiver": "Any one: in a Citi Relationship Tier; any owner also owns a Citi Regular or Access Checking account; a $500+ average monthly balance; or a UTMA account whose beneficiary is under 18.",
      "minOpen": 0,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": 0,
      "withdrawalLimit": "No limit on the number of withdrawals, including checks",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Supports Zelle, real-time transfers and ACH transfers. Citi Savings can be the contributing account for Safety Check, which covers Regular Checking overdrafts in $100 increments.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.citi.com/banking/savings-account",
        "what": "Product page: $4.50 fee and waivers, no minimum deposit, Premium Boost, 65,000+ fee-free ATMs, Zelle and transfers"
      },
      {
        "url": "https://www.citi.com/banking/current-interest-rates/savings-accounts?zipcode=28202",
        "what": "Savings rates page; rates for ZIP 28202 read from its rates service (www.citi.com/gcgapi/prod/public/v1/bank/rates/retrieve): National region, standard 0.05%, Premium Boost 3.50% / 4.00% / 4.35%"
      },
      {
        "url": "https://www.citi.com/content/dam/cfs/mobile/assets/JRS/popups/ao/CDAA.pdf",
        "what": "Consumer Deposit Account Agreement with amendments: fee table, no withdrawal limits, ATM card, Accelerate Savings discontinued October 26, 2026, National Rate Region, Premium Boost rules, Relationship Tier ranges, Safety Check, 24/7 phone"
      }
    ],
    "notes": [
      "hq is the parent company's corporate headquarters, taken from secondary listings; the official pages read today did not state it.",
      "cashDeposit is true for Citi branches and ATMs, but among NC, SC, GA and FL only Florida appears in the deposit agreement's list of states with their own rate region (CA, CT, FL, IL, MD, NV, NJ, NY, TX, VA, DC), so Charlotte-area customers may have no nearby branch. Non-Citi ATM fee is $2.50.",
      "The Consumer Deposit Account Agreement read is the November 20, 2025 edition with amendments last updated 11/10/2026 (re-read 2026-11-29, unchanged).",
      "Premium Boost needs a Citi Relationship Tier (Citi Priority: $30,000 to $199,999.99 in combined balances), an open Regular Checking account and Citi Savings account, opt-in, and monthly activity; at a $10,000 balance alone a new customer earns the standard rate.",
      "subAccounts not verified on an official page.",
      "2026-11-29: the savings rates page rendered no rate figures (it showed 'APY is accurate as of 11/29/2026' with no values), and a direct request to its rates service (gcgapi/prod/public/v1/bank/rates/retrieve) returned HTTP 401; apy, conditionalApy and rateAsOf are kept from 2026-11-25. Fee, waivers, no minimum, unlimited withdrawals, ATM card, Zelle, ACH and real-time transfers, Safety Check ($100 increments, no transfer fee) and joint accounts were re-read on the product page and the deposit agreement.",
      "2026-12-06: the savings rates page (?zipcode=28202) and product page again showed 'APY is accurate as of 12/06/2026' with no rate figures, and the rates service (gcgapi/prod/public/v1/bank/rates/retrieve?zipCode=28202) returned HTTP 401; apy, conditionalApy and rateAsOf are still kept from 2026-11-25. Fee, waivers, no minimum, Premium Boost requirements, 65,000+ fee-free ATMs, Zelle, real-time transfers, multiple withdrawals and joint accounts were re-read on the product page. The deposit agreement PDF was unreadable today, so Safety Check and the region and withdrawal wording were not rechecked.",
      "2026-12-13: the savings rates page (?zipcode=28202), the product page and the current-interest-rates overview showed 'APY is accurate as of 12/13/2026' with no rate figures, and the rates service (gcgapi/prod/public/v1/bank/rates/retrieve?zipCode=28202) returned HTTP 401; apy, conditionalApy and rateAsOf are still kept from 2026-11-25. A web search summary said the rates page lists a 0.05% standard APY as of 12/13/2026, but that figure was not visible on the page as fetched, so it is not counted. The product page was re-read: $4.50 fee waived with a Relationship Tier, a $500+ average monthly balance or a Citi Regular or Access Checking account; no minimum deposit; multiple withdrawals; 65,000+ fee-free ATMs; Zelle, real-time and ACH transfers; joint accounts. The Consumer Deposit Account Agreement PDF could not be decoded by WebFetch, so the UTMA waiver, Safety Check, region and withdrawal wording were not rechecked.",
      "2026-12-20: the savings rates page (?zipcode=28202), the product page and the current-interest-rates overview showed 'APY is accurate as of 12/20/2026' with no rate figures, so apy, conditionalApy and rateAsOf are still kept from 2026-11-25. The product page and the Consumer Deposit Account Agreement (November 20, 2025 edition, amendments last updated 12/08/2026) were re-read: $4.50 fee waived with a Relationship Tier, a Citi checking account, a $500+ average monthly balance or a UTMA beneficiary under 18; no minimum deposit; no limit on withdrawals; ATM card; Zelle, real-time and ACH transfers; Safety Check in $100 increments with no fee; Region does not affect APY; Accelerate Savings discontinued October 26, 2026; joint accounts.",
      "2026-12-27: the savings rates page (?zipcode=28202) and the product page showed 'Annual Percentage Yield (APY) is accurate as of 12/27/2026' with no Citi Savings rate figures (also none in the page source the main session downloaded), and the rates service (gcgapi/prod/public/v1/bank/rates/retrieve?zipCode=28202) returned HTTP 401, so apy, conditionalApy and rateAsOf are still kept from 2026-11-25. The product page and the Consumer Deposit Account Agreement (November 20, 2025 edition, amendments last updated 12/08/2026) were re-read: $4.50 fee waived with a Relationship Tier, a Citi checking account, a $500+ average monthly balance or a UTMA beneficiary under 18; no minimum deposit; Premium Boost needs Citi Priority or higher, Regular Checking and monthly activity; no limit on the number of withdrawals; ATM card and check writing; 65,000+ fee-free ATMs; Zelle, real-time and ACH transfers; Safety Check with Citi Savings as an eligible contributing account; National Rate Region for NC; Accelerate Savings discontinued October 26, 2026; joint accounts. Nothing else changed."
    ]
  },
  {
    "institution": "us-bank",
    "name": "U.S. Bank Smartly Savings",
    "url": "https://www.usbank.com/bank-accounts/savings-accounts/bank-smartly-savings.html",
    "asOf": "2026-11-26",
    "facts": {
      "apy": 0.05,
      "conditionalApy": 2.0,
      "condition": "an owner has a U.S. Bank Smartly Checking, Safe Debit account or Smartly Visa Signature Card, with a Combined Qualifying Balance of $5,000 to $24,999.99 (3.50% at $25,000+)",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rates for ZIP 28202 (U.S. Bank region: Charlotte North Carolina MSA), effective 2026-11-25, read from the rates service behind the Bank Smartly Savings rate page (the rendered page showed a service error). Standard APY is 0.05% at any balance. With an eligible product, total APY is 1.00% under $5,000 CQB, 2.00% at $5,000 to $24,999.99 (the service returns 1.99969), and 3.50% at $25,000+ CQB. Rates shown are for new customers.",
      "rateAsOf": "2026-11-25",
      "monthlyFee": 5,
      "waive": "linked-account",
      "waiveBalance": null,
      "feeWaiver": "Any one: an owner on a U.S. Bank Smartly Checking or Safe Debit account; an owner on a U.S. Bank Smartly Visa Signature Card; or account holder age 17 or younger.",
      "minOpen": 25,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No monthly withdrawal limit or excess-withdrawal fee found in the pricing disclosure or deposit agreement",
      "externalTransfers": null,
      "instantTransfers": true,
      "transferNotes": "Can be linked as Overdraft Protection for a U.S. Bank checking account, and no Overdraft Protection Transfer Fee is charged for transfers from linked deposit accounts. Zelle works with eligible checking or savings accounts; recurring transfers between U.S. Bank accounts are offered.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.usbank.com/bank-accounts/savings-accounts/bank-smartly-savings.html",
        "what": "Product page: $5 fee and waivers, $25 minimum, up to 3.50% APY with eligible product, U.S. Bank ATM access, joint accounts"
      },
      {
        "url": "https://www.usbank.com/bank-accounts/savings-accounts/bank-smartly-savings/savings-account-interest-rates.html",
        "what": "Rate page; rates for ZIP 28202 read from its rates service (www.usbank.com/svt/usbank/zafinRateApi, product DDA4A): standard 0.05%, CQB tiers 1.00% / 2.00% / 3.50%"
      },
      {
        "url": "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/consumer-pricing-information.pdf",
        "what": "Consumer Pricing Information, effective August 10, 2026: fee, waivers, $25 minimum, rate bump rules, ATM fees, Zelle"
      },
      {
        "url": "https://www.usbank.com/content/experience-fragments/usbank/en_us/deposits/Consumer-Pricing-Information/deposit-products/master.html",
        "what": "HTML version of the Consumer Pricing Information deposit products section, effective August 10, 2026: $5 fee and waivers, $25 minimum, single tier and rate bump rules, $3.00 non-U.S. Bank ATM fee, no Overdraft Protection Transfer Fee from linked deposit accounts, Zelle"
      },
      {
        "url": "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/your-deposit-account-agreement.pdf",
        "what": "Your Deposit Account Agreement, effective November 16, 2026: savings transaction policy, no overdraft protection fee from linked deposit accounts, ATM withdrawals from savings, 24-Hour Banking phone"
      },
      {
        "url": "https://www.usbank.com/bank-accounts/savings-accounts.html",
        "what": "Savings overview: product lineup, branch and ATM withdrawals"
      },
      {
        "url": "https://www.usbank.com/customer-service.html",
        "what": "Customer service phone number"
      }
    ],
    "notes": [
      "hq is the parent company's corporate headquarters, taken from secondary listings; the official pages read today did not state it.",
      "excessWithdrawalFee is null because no such fee appears in the Consumer Pricing Information (effective August 10, 2026) or Your Deposit Account Agreement (effective November 16, 2026); neither states unlimited withdrawals outright. The agreement (p.22) refers to a monthly limit on certain transfers out of non-transaction savings accounts, but the section it cites (p.15) states no such limit.",
      "The Elite Money Market (up to 4.00% APY) needs $25,000+ and is a money market, so it is excluded.",
      "U.S. Bank's customer service page gives 800-USBANKS but no hours; the deposit agreement lists it under 24-Hour Banking.",
      "Non-U.S. Bank ATM transactions cost $3.00 on Smartly Savings; ATM fee waivers apply only to Smartly Checking (pricing disclosure).",
      "subAccounts not verified on an official page.",
      "2026-11-29: the Bank Smartly Savings rate page showed 'temporarily having trouble displaying our current rates' and the product page calculator showed 'The Service is down'; the rates service (zafinRateApi) needs a POST request that could not be made (a GET returned HTTP 405). apy, conditionalApy, condition and rateAsOf are kept from 2026-11-25. Fee, waivers, $25 minimum, rate bump eligibility, Zelle, Overdraft Protection, ATM, joint and withdrawal facts were re-read in the Consumer Pricing Information, the deposit agreement and the product page.",
      "A variant rate page (savings-account-interest-rates-var-1.html) states a 'Standard interest rate of 0.01% APY' with no ZIP or date shown; this conflicts with the 0.05% standard rate last read for ZIP 28202 and should be rechecked when the rates service is readable. On 2026-12-06 the same page also listed bonus offers ending March 31, 2026, so its static text appears out of date.",
      "2026-12-06: the Bank Smartly Savings rate page again showed 'We're temporarily having trouble displaying our current rates' with unfilled ZIP and date placeholders, and the product page calculator showed 'The Service is down'; apy, conditionalApy, condition and rateAsOf are still kept from 2026-11-25. The Consumer Pricing Information PDF was unreadable today. Fee, waivers, $25 minimum, rate bump eligibility, joint accounts, no-fee overdraft protection transfers and U.S. Bank ATM access were re-read on the product page, rate page and savings overview.",
      "2026-12-13: the Bank Smartly Savings rate page again showed 'We're temporarily having trouble displaying our current rates' with 'currentdate' and 'currentZipCode' placeholders, and the product page calculator showed 'The Service is down'; apy, conditionalApy, condition and rateAsOf are still kept from 2026-11-25. A web search summary said the rate page showed a 0.05% standard rate and 3.50% at $25,000+ effective December 12, 2026, but for ZIP 55402 (Minneapolis), not 28202, and it was not visible on the page as fetched, so it is not used. The variant page (savings-account-interest-rates-var-1.html) still states a 0.01% standard APY next to bonus offers that ended March 31, 2026. The Consumer Pricing Information (effective August 10, 2026) was re-read: $5 fee waived for an owner on Smartly Checking, Safe Debit or a Smartly Visa Signature Card, or an account holder 17 or younger; $25 minimum; single interest tier; the rate bump needs one of those products and varies with Combined Qualifying Balance; $3.00 non-U.S. Bank ATM transaction fee; Zelle works with eligible checking or savings accounts; no Overdraft Protection transfer fee from linked deposit accounts; no withdrawal limit or excess-withdrawal fee listed. The product page also confirmed joint accounts and up to 3.50% APY with an eligible product (no ZIP or date shown).",
      "2026-12-20: the Bank Smartly Savings rate page again showed 'We're temporarily having trouble displaying our current rates' with 'currentZipCode' and 'currentdate' placeholders, and the product and savings overview pages show only 'up to 3.50% APY' with no ZIP or date, so apy, conditionalApy, condition and rateAsOf are still kept from 2026-11-25. The Consumer Pricing Information (effective August 10, 2026) and product page were re-read: $5 fee and its three waivers, $25 minimum, single interest tier, rate bump needs an eligible product and varies with Combined Qualifying Balance, $3.00 non-U.S. Bank ATM fee, no withdrawal limit or excess-withdrawal fee listed, no Overdraft Protection transfer fee from linked deposit accounts, joint accounts, branch and ATM withdrawals.",
      "2026-12-27: the Bank Smartly Savings rate page (fetched directly and by the main session) again showed 'We're temporarily having trouble displaying our current rates' with 'currentdate' and 'currentZipCode' placeholders, and the product page shows only 'up to 3.50% APY' with no ZIP or date, so apy, conditionalApy, condition and rateAsOf are still kept from 2026-11-25. The Consumer Pricing Information (effective August 10, 2026, PDF and its HTML version), the Smartly Checking fee schedule and the product page were re-read: $5 fee waived for an owner on Smartly Checking, Safe Debit or a Smartly Visa Signature Card, or an account holder 17 or younger; $25 minimum; single interest tier; rate bump needs an eligible product and varies with Combined Qualifying Balance; $3.00 non-U.S. Bank ATM fee and $0 at U.S. Bank ATMs; no Overdraft Protection Transfer Fee from linked deposit accounts; Zelle with eligible checking or savings; joint accounts; no withdrawal limit or excess-withdrawal fee listed. Nothing changed."
    ]
  },
  {
    "institution": "anderson-brothers-bank",
    "name": "Regular Savings Account",
    "url": "https://www.abbank.com/personal/accounts/savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.25,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.25% APY, stated as accurate and effective as of 9/17/2026. Interest accrues daily and is paid quarterly; minimum balance to earn interest is $100.",
      "rateAsOf": "2026-09-17",
      "monthlyFee": 2,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "No monthly fee. A $6 service charge applies per quarterly statement cycle if the balance drops below $100 on any day of that cycle; keeping $100 or more every day avoids it. Fee schedule also lists a $5 monthly dormant fee on savings under $100 with no activity for one year.",
      "minOpen": 50,
      "minBalanceForApy": 100,
      "withdrawalsPerMonth": 1,
      "excessWithdrawalFee": 2,
      "withdrawalLimit": "4 free withdrawals per quarterly statement, $2 per debit item after",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and mobile banking transfer between ABB accounts; online banking has a Send Money to Individual feature (email or text notice, or direct deposit with routing and account numbers), and the fee schedule lists $2 for eBanking B2B or P2P outbound transfers. Zelle is not mentioned; the app offers mobile check deposit ($2,500 per day limit).",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.abbank.com/personal/accounts/savings",
        "what": "Product page: APY, as-of date, minimums, quarterly service charge, withdrawal limits, ATM card access"
      },
      {
        "url": "https://www.abbank.com/about-abb/fee-schedule",
        "what": "Fee schedule: dormant fee, P2P/B2B outbound transfer fee, foreign ATM fee"
      },
      {
        "url": "https://www.abbank.com/about-abb/contact-us",
        "what": "Customer service phone hours"
      },
      {
        "url": "https://www.abbank.com/personal/services-resources/online-banking",
        "what": "Online banking transfer and send-money features"
      },
      {
        "url": "https://www.abbank.com/personal/services-resources/mobile-banking",
        "what": "Mobile app transfers and mobile deposit limits"
      }
    ],
    "notes": [
      "2026-12-20: Re-read the savings product page, fee schedule (revised 08/2026), online banking and mobile banking pages. 0.25% APY (accurate and effective as of 9/17/2026), $50 to open, $100 to earn interest, $6 quarterly charge below $100, 4 free withdrawals per quarter then $2, $5 dormant fee and $2 P2P/B2B outbound fee all unchanged.",
      "2026-12-27: Re-read the savings product page, fee schedule (revised 08/2026), online banking and mobile banking pages. 0.25% APY (accurate and effective as of 9/17/2026), $50 to open, $100 to earn interest, $6 quarterly charge below $100, 4 free withdrawals per quarter then $2, Visa Debit/ATM card access, $5 dormant fee, $2 P2P/B2B outbound fee and Send Money to Individual feature all unchanged."
    ]
  },
  {
    "institution": "conway-national-bank",
    "name": "Passbook Savings Account",
    "url": "https://conwaynationalbank.com/personal/personal-savings/passbook-savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.35,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.35% rate and 0.35% APY on the deposit rates page, RATES EFFECTIVE: December 23, 2026. Product page says the rate may change quarterly. This is the bank's only general-purpose savings account.",
      "rateAsOf": "2026-12-23",
      "monthlyFee": 0.33,
      "waive": "easy",
      "waiveBalance": null,
      "feeWaiver": "No monthly fee. A $1.00 quarterly maintenance fee applies if the balance falls below the minimum; the page does not define the minimum beyond the $5 opening deposit. Fee page lists a $2 monthly dormant fee after two years without customer activity, charged when the balance is below $200.",
      "minOpen": 5,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": 2,
      "excessWithdrawalFee": 2,
      "withdrawalLimit": "6 per quarter, $2 per withdrawal after",
      "externalTransfers": null,
      "instantTransfers": null,
      "transferNotes": "The mobile app transfers money between CNB accounts and online banking includes bill pay. Transfers to other banks, Zelle and mobile check deposit are not mentioned on the online or mobile banking pages. Account must be opened in person at a branch.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.conwaynationalbank.com/current-interest-rates/",
        "what": "Deposit rates page: Passbook rate and APY, effective date"
      },
      {
        "url": "https://conwaynationalbank.com/personal/personal-savings/passbook-savings-account/",
        "what": "Product page: opening minimum, quarterly maintenance fee, withdrawal fee"
      },
      {
        "url": "https://www.conwaynationalbank.com/banking-fees/",
        "what": "Fee page: dormant savings fee, ATM fees"
      },
      {
        "url": "https://www.conwaynationalbank.com/contact-us",
        "what": "Customer service and automated line numbers"
      },
      {
        "url": "https://conwaynationalbank.com/about-us/locations-hours/",
        "what": "Banking hours (no phone-specific hours published)"
      },
      {
        "url": "https://www.conwaynationalbank.com/personal/mobile-banking/",
        "what": "Mobile app features"
      },
      {
        "url": "https://www.conwaynationalbank.com/personal/online-banking/",
        "what": "Online banking features"
      }
    ],
    "notes": [
      "2026-12-20: Re-read the deposit rates page, Passbook product page, fee page, and online and mobile banking pages. Passbook still pays 0.35% APY; the rates effective date moved from December 9 to December 16, 2026. $5 opening deposit, $1 quarterly maintenance fee, 6 withdrawals per quarter then $2, and $2 dormant fee unchanged.",
      "2026-12-27: Re-read the deposit rates page, Passbook product page, fee page and mobile banking page. Passbook still pays 0.35% APY; the rates effective date moved from December 16 to December 23, 2026. $5 opening deposit, $1 quarterly maintenance fee, 6 withdrawals per quarter then $2, and $2 dormant fee unchanged."
    ]
  },
  {
    "institution": "bank-of-travelers-rest",
    "name": "Personal Savings",
    "url": "https://www.bankoftravelersrest.com/savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.15,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single tier ($25 and over), 0.15% rate and 0.15% APY; rates page says the APY is accurate as of December 16, 2026.",
      "rateAsOf": "2026-12-16",
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 200,
      "feeWaiver": "$5 maintenance fee per statement cycle, waived with a $200 daily minimum balance or for savers under age 21",
      "minOpen": 50,
      "minBalanceForApy": 25,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": 3,
      "withdrawalLimit": "6 per statement cycle, $3 per withdrawal after",
      "externalTransfers": null,
      "instantTransfers": true,
      "transferNotes": "The mobile app schedules transfers between Bank of Travelers Rest accounts, supports consumer Zelle, and offers mobile check deposit. Transfers to accounts at other banks are not mentioned.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.bankoftravelersrest.com/rates",
        "what": "Rates page: Personal Savings rate, APY, APY minimum balance, as-of date"
      },
      {
        "url": "https://www.bankoftravelersrest.com/savings",
        "what": "Product comparison: opening deposit, maintenance fee and waiver, withdrawal limit and fee"
      },
      {
        "url": "https://www.bankoftravelersrest.com/contact-us",
        "what": "Customer Support Center phone hours"
      },
      {
        "url": "https://www.bankoftravelersrest.com/mobile-banking",
        "what": "Mobile app transfers, Zelle, mobile deposit"
      }
    ],
    "notes": [
      "2026-12-20: Re-read the rates page, savings page and mobile banking page. Personal Savings still pays 0.15% APY at $25 and over; the accuracy date moved from December 10 to December 16, 2026. $50 to open, $5 fee waived at $200 daily balance or under age 21, 6 withdrawals per cycle then $3, Zelle and mobile deposit unchanged.",
      "2026-12-27: Re-read the rates page, savings page and mobile banking page. Personal Savings still pays 0.15% APY at $25 and over, accurate as of December 16, 2026 (unchanged). $50 to open, $5 fee waived at $200 daily balance or under age 21, 6 withdrawals per cycle then $3, Zelle and mobile deposit unchanged."
    ]
  },
  {
    "institution": "south-carolina-federal-credit-union",
    "name": "Share Savings",
    "url": "https://www.scfederal.org/savings/share-savings",
    "asOf": "2026-11-26",
    "facts": {
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.10% dividend rate and 0.10% APY; dividends paid only on balances over $150. The rates page still shows Effective Date: December 30, 2025 (read 2026-11-26). MY Savings pays 1.11% APY on the first $1,000 but is limited to ages 18-25, so it is excluded.",
      "rateAsOf": "2025-12-30",
      "monthlyFee": 6,
      "waive": "easy",
      "waiveBalance": null,
      "feeWaiver": "$6 monthly account service fee waived for eStatement users (Online Banking enrollment enrolls you in eStatements), members age 18 and under, and accounts open 90 days or less. A separate $6 monthly low balance fee applies if the daily balance is under $100, with the same age and new-account exceptions.",
      "minOpen": 10,
      "minBalanceForApy": 150,
      "withdrawalsPerMonth": 3,
      "excessWithdrawalFee": 5,
      "withdrawalLimit": "3 per month, $5 per withdrawal after",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online Banking transfers money between accounts at South Carolina Federal or other financial institutions. Zelle is available in Online and Mobile Banking.",
      "atmAccess": null,
      "subAccounts": true,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.scfederal.org/rates-fees/savings-certificates-rates",
        "what": "Rates page: Share Savings dividend rate, APY, minimum balance, effective date"
      },
      {
        "url": "https://www.scfederal.org/savings/share-savings",
        "what": "Product page: $10 opening deposit, dividends over $150, multiple savings accounts FAQ"
      },
      {
        "url": "https://www.scfederal.org/rates-fees/fee-schedule",
        "what": "Fee schedule: account service fee and waivers, low balance fee, withdrawal fee"
      },
      {
        "url": "https://www.scfederal.org/why-us/membership-benefits",
        "what": "Membership eligibility"
      },
      {
        "url": "https://www.scfederal.org/branches-atms",
        "what": "Branch locator (31 financial centers returned, all in SC) and Contact Center hours in footer"
      },
      {
        "url": "https://www.scfederal.org/online-mobile-banking/online-banking",
        "what": "External transfers in Online Banking"
      },
      {
        "url": "https://www.scfederal.org/online-mobile-banking/zelle",
        "what": "Zelle availability"
      }
    ],
    "notes": [
      "2026-11-29: every scfederal.org page tried (rates page, Share Savings product page, fee schedule, online banking, Zelle, and the sitemap, with and without www) returned HTTP 403 to automated fetches; no facts could be re-read today, so all facts are kept from 2026-11-26.",
      "2026-12-06: the rates page, Share Savings product page and branch locator again returned HTTP 403 to automated fetches; all facts are kept from 2026-11-26.",
      "2026-12-13: the rates page returned HTTP 403 to automated fetches; all facts are kept from 2026-11-26.",
      "2026-12-20: the rates page and Share Savings product page returned HTTP 403 to automated fetches; no facts could be re-read, so all facts are kept from 2026-11-26.",
      "2026-12-27: the rates page returned HTTP 403 to automated fetches; no facts could be re-read, so all facts are kept from 2026-11-26."
    ]
  },
  {
    "institution": "srp-federal-credit-union",
    "name": "Member Boost Savings Account",
    "url": "https://srpfcu.org/bank/accounts/member-boost-savings-account/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 1.5,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Tiered by balance: 0.37% APY under $10,000; 1.50% APY $10,000 to $49,999.99; 2.25% APY $50,000 to $249,999.99; 3.00% APY $250,000 and above. Rates page shows As of December 1, 2026 (APY accurate 12/01/2026 to 12/31/2026); the product page shows the same tiers as of December 1, 2026, with a footnote that still says effective 09/01/2026. A $10,000 balance is at the bottom of the 1.50% tier. One per membership, consumer accounts only. Emergency Fund Builder pays 5.00% APY only on the first $1,000 (0.37% above), so it earns less at $10,000.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No maintenance fee listed for savings. $1 per month mailed statement fee, waived with eStatements.",
      "minOpen": null,
      "minBalanceForApy": 10000,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "Not stated",
      "externalTransfers": null,
      "instantTransfers": true,
      "transferNotes": "SRP Online and SRP Mobile transfer between savings, checking and loan accounts, and the app offers mobile check deposit. Pay a Person sends money by email or mobile number to anyone with a checking or savings account at a U.S. financial institution; Zelle is not mentioned.",
      "atmAccess": null,
      "subAccounts": true,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://srpfcu.org/member-news/rates/consumer-business-accounts/",
        "what": "Rates page: Member Boost tiers, Primary Savings and Emergency Fund Builder rates, as-of dates"
      },
      {
        "url": "https://srpfcu.org/bank/accounts/member-boost-savings-account/",
        "what": "Product page: tiered rates and terms"
      },
      {
        "url": "https://srpfcu.org/bank/accounts/savings-accounts/",
        "what": "Savings overview: $0.01 membership share"
      },
      {
        "url": "https://srpfcu.org/bank/fee-schedule/",
        "what": "Truth-in-Savings fee schedule effective December 1, 2026"
      },
      {
        "url": "https://srpfcu.org/become-a-member/",
        "what": "Community charter membership eligibility"
      },
      {
        "url": "https://srpfcu.org/contact/",
        "what": "Phone number and hours"
      },
      {
        "url": "https://srpfcu.org/locations/",
        "what": "Branch list: 13 SC, 8 GA (mobile branch not counted)"
      },
      {
        "url": "https://srpfcu.org/online-services/srp-online/",
        "what": "Online banking transfers"
      },
      {
        "url": "https://srpfcu.org/online-services/srp-mobile/",
        "what": "Mobile app transfers and mobile deposit"
      },
      {
        "url": "https://srpfcu.org/payaperson/",
        "what": "Pay a Person to accounts at other U.S. institutions"
      }
    ],
    "notes": [
      "2026-12-20: Re-read the rates page, Member Boost product page, fee schedule (effective December 1, 2026), Pay a Person and SRP Mobile pages. Member Boost tiers unchanged (1.50% APY at $10,000 to $49,999.99, as of December 1, 2026, accurate 12/01/2026 to 12/31/2026); no savings maintenance fee or withdrawal limit listed; $1 mailed statement fee unchanged.",
      "2026-12-27: Re-read the rates page, Member Boost product page, fee schedule (effective December 1, 2026), Pay a Person, SRP Mobile and ATM pages. Member Boost tiers unchanged (1.50% APY at $10,000 to $49,999.99, as of December 1, 2026, accurate 12/01/2026 to 12/31/2026; product page footnote still says 09/01/2026); no savings maintenance fee or withdrawal limit listed; $1 mailed statement fee, Pay a Person and Virtual Teller cash deposits unchanged."
    ]
  },
  {
    "institution": "safe-federal-credit-union",
    "name": "Flexible Savings",
    "url": "https://www.safefed.org/checking-savings/savings-accounts",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.15,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.15% APY (Regular Savings pays 0.10%). The rates web page shows no date; the Deposit Rate Schedule PDF says Current as of: December 14, 2026. Flexible Savings is a second savings account opened alongside the required primary Regular Savings ($5 par value).",
      "rateAsOf": "2026-12-14",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No monthly maintenance fee. A $5 per month statement mail fee applies unless enrolled in eStatements (not charged under age 18 or 65 and over).",
      "minOpen": 1,
      "minBalanceForApy": 1,
      "withdrawalsPerMonth": 1,
      "excessWithdrawalFee": 1,
      "withdrawalLimit": "1 per month, $1 fee per withdrawal after",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and Mobile Banking include Account to Account transfers to and from your external accounts outside SAFE (primary account holder only) and Pay-a-Person. Zelle is not mentioned; fee schedule lists a $10 convenience fee only for one-time debit card or ACH payments.",
      "atmAccess": null,
      "subAccounts": true,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.safefed.org/rates",
        "what": "Rates page: Flexible Savings and Regular Savings APYs"
      },
      {
        "url": "https://www.safefed.org/sites/default/files/00721%20-%20Deposit%20Rate%20Schedule.pdf",
        "what": "Deposit Rate Schedule PDF, current as of December 04, 2026"
      },
      {
        "url": "https://www.safefed.org/checking-savings/savings-accounts",
        "what": "Product page: Flexible Savings minimums and one-withdrawal limit"
      },
      {
        "url": "https://www.safefed.org/sites/default/files/SAFE%20Federal%20Credit%20Union%20Fee%20Schedule.pdf",
        "what": "Fee schedule PDF (current as of November 01, 2026): Flex Savings excessive withdrawal fee, statement mail fee"
      },
      {
        "url": "https://www.safefed.org/credit-union-membership",
        "what": "Membership eligibility overview"
      },
      {
        "url": "https://www.safefed.org/credit-union-membership/check-eligibility-location",
        "what": "Eligible counties"
      },
      {
        "url": "https://www.safefed.org/contact-support",
        "what": "Call center hours"
      },
      {
        "url": "https://www.safefed.org/branches-atms",
        "what": "Branch locator (18 branches; locator data at /json/locations-prox?service=731 lists 20 Branch entries including the Administrative Office and Operations Building)"
      },
      {
        "url": "https://www.safefed.org/checking-savings/mobile-online-banking",
        "what": "External account transfers and Pay-a-Person"
      }
    ],
    "notes": [
      "2026-12-13: the rates page still shows Flexible Savings 0.15% APY with no date; the Deposit Rate Schedule PDF and fee schedule PDF downloaded but could not be read as text, so the as-of date and the statement mail fee were not re-confirmed.",
      "2026-12-20: rates page and product page re-read: Flexible Savings 0.15% APY, $1 to open, $1 to earn dividends, one withdrawal per month and a $1 fee per extra. The Deposit Rate Schedule PDF (text decoded locally) says Current as of December 14, 2026 (was December 04) with Flexible 0.15% and Regular Savings 0.10%. Fee schedule PDF (current as of November 01, 2026): Flex Savings excessive withdrawal fee $1 from the 2nd withdrawal in a month, Statement Mail Fee $5 per month avoided with eStatements (not charged under 18 or 65 and older).",
      "2026-12-27: rates page and product page re-read: Flexible Savings 0.15% APY (Regular Savings 0.10%), $1 to open, $1 to earn dividends on the product page ($0.01 on the rates page), one withdrawal per month and a $1 fee per extra; mobile banking page still lists external account transfers and Pay-a-Person. The Deposit Rate Schedule PDF and fee schedule PDF downloaded but could not be read as text, so the December 14, 2026 rate date, the absence of a monthly fee and the $5 statement mail fee were not re-confirmed.",
      "2026-12-27: main session read the Deposit Rate Schedule PDF (current as of December 14, 2026: Flexible 0.15% / 0.15% APY, $1.00 to open; Regular Savings 0.10%) and the Fee Schedule PDF (current as of November 01, 2026: Flex Savings Excessive Withdrawal Fee $1 for the 2nd and later withdrawals in a month; $5 statement mail fee avoided with eStatements). Unchanged."
    ]
  },
  {
    "institution": "live-oak-bank",
    "name": "Personal High-Yield Savings",
    "url": "https://www.liveoak.bank/personal-savings/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 4.0,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate for all balances (4.00% APY). Rate data embedded in the page shows a rate effective date of 12/21/2026; the visible 'APY as of' field did not render in the page text.",
      "rateAsOf": "2026-12-21",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": 0.01,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit on the number of transfers; transfers capped at $250,000 per transfer day",
      "externalTransfers": true,
      "instantTransfers": false,
      "transferNotes": "Online-only account: money moves by ACH to and from linked external accounts through the Live Oak portal and mobile app (outgoing ACH arrives in 1 to 2 business days, 5 p.m. ET cutoff). Zelle is not mentioned on the savings page.",
      "atmAccess": false,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": false
    },
    "sources": [
      {
        "url": "https://www.liveoak.bank/personal-savings/",
        "what": "Product page: APY, rate effective date, fees, minimums, transfer limits, support hours, no cash deposits, no debit card"
      },
      {
        "url": "https://resources.liveoak.bank/hubfs/important-disclosures/consumer-fee-and-limits-schedule.pdf",
        "what": "Consumer fee and limits schedule (effective 6.12.24): savings monthly account fee no charge, no excess-withdrawal fee listed"
      },
      {
        "url": "https://support.liveoak.bank/personal-savings-accounts",
        "what": "Support FAQ: no limit on number of transfers, external linked accounts"
      }
    ],
    "notes": [
      "Live Oak is a branchless, nationwide digital bank headquartered in Wilmington; it has no consumer branches and does not accept cash deposits. Consider whether it fits a 'local institution' comparison.",
      "jointAccounts left null: the savings page and support FAQ do not say whether joint ownership is offered on savings (the CD FAQ allows a co-owner, but that was not confirmed for savings).",
      "subAccounts left null: not addressed on the pages read.",
      "atmAccess false: the page says the savings account does not include checks or a debit card.",
      "2026-12-06: the product page, read by direct download, embeds personal_apy 4.00 and a rate effective date of 11/16/2026; fee and transfer terms re-read the same day.",
      "2026-12-13: the product page loaded through WebFetch and shows 4.00% APY, $0 monthly maintenance fee, no minimum to open ($0.01 to earn interest), no limit on the number of transfers and a $250,000 per transfer day cap. The rate effective date field was blank in the rendered page text, so the 11/16/2026 effective date could not be re-read; the page is listed as blocked so the embedded date can be read by direct download.",
      "2026-12-20: product page re-read: 4.00% APY, $0 monthly maintenance fee, no minimum to open, $0.01 to earn interest, no debit card or checks, no cash deposits; support FAQ still says no limit on the number of transfers and $250,000 per transfer day. The page's embedded rate data (read with curl) still shows personal_apy 4.00 and rate_effective_date 12/7/2026.",
      "2026-12-27: product page and support FAQ re-read: 4.00% APY, $0 monthly maintenance fee, no minimum to open, $0.01 balance to earn interest, no checks or debit card, no cash deposits; support FAQ still says no limit on the number of transfers and $250,000 per transfer day. The page's embedded rate data (read by direct download) shows personal_apy 4.00 and rate_effective_date 12/21/2026 (was 12/7/2026). Fee schedule PDF not re-read; the product page gives the $0 fee."
    ]
  },
  {
    "institution": "north-state-bank",
    "name": "High Yield Savings",
    "url": "https://www.northstatebank.com/personal/spend-and-save/savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": null,
      "conditionalApy": 1.0,
      "condition": "Companion account: only available to customers with an active North State Bank checking account or a loan (loan balance must equal or exceed $15,000)",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Premium 1.00% APY on balances up to $10,000; balances greater than $10,000 earn 0.45% APY (blended APY shown on statement). APY available as of December 1, 2026. A $10,000 balance earns 1.00%. No rate is published for the non-relationship Everyday Savings account.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 6,
      "waive": "balance",
      "waiveBalance": 500,
      "feeWaiver": "Waived with a $500 minimum daily balance",
      "minOpen": 500,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": 2,
      "excessWithdrawalFee": 3,
      "withdrawalLimit": "2 free withdrawals per month, $3 for each additional withdrawal",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and mobile banking can move money between North State Bank accounts and accounts at other financial institutions. Zelle and mobile deposit are available in the North State Bank Mobile app.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.northstatebank.com/personal/spend-and-save/savings",
        "what": "Savings page: High Yield Savings APY tiers, December 1, 2026 rate date, eligibility, fees, withdrawal limits, comparison table"
      },
      {
        "url": "https://www.northstatebank.com/personal/spend--save/high-yield-savings",
        "what": "High Yield Savings product page: same APY tiers, December 1, 2026 rate date, fees, minimums; Everyday Savings terms with no rate"
      },
      {
        "url": "https://www.northstatebank.com/personal/tools-and-resources/digital-banking",
        "what": "Digital banking: external transfers, Zelle, mobile app"
      },
      {
        "url": "https://www.northstatebank.com/about/connect/contact-us",
        "what": "Contact phone numbers and hours"
      }
    ],
    "notes": [
      "apy is null because the High Yield Savings rate requires an existing checking account or $15,000+ loan, and North State does not publish a rate for its standard Everyday Savings account. 2026-11-29: re-checked the savings page and the High Yield Savings product page; Everyday Savings still shows terms ($100 to open, $4 fee waived at $100, 2 free withdrawals) but no rate or APY. No rate sheet or truth-in-savings PDF is linked from either page, and a site search found none.",
      "2026-12-06: both pages re-read; Everyday Savings still shows no rate or APY, and no rate sheet or disclosure is linked. High Yield Savings tiers unchanged with a new rate date of December 1, 2026.",
      "No fee schedule or truth-in-savings PDF was linked from the savings page; terms come from the savings page itself.",
      "atmAccess, subAccounts and jointAccounts not stated on the pages read.",
      "2026-12-13: savings page and High Yield Savings product page re-read. Everyday Savings still shows terms ($100 to open, $4 fee waived at $100 minimum daily balance, 2 free withdrawals then $3) but no rate or APY, and no rate sheet or disclosure PDF is linked. High Yield Savings unchanged: 1.00% APY up to $10,000, 0.45% above, as of December 1, 2026; $500 to open, $6 fee waived at $500, 2 free withdrawals then $3; requires active checking or a $15,000+ loan.",
      "2026-12-20: savings page and High Yield Savings product page re-read. High Yield Savings unchanged: 1.00% APY up to $10,000, 0.45% above, as of December 1, 2026; requires active checking or a $15,000+ loan; $500 to open, $6 fee waived at $500 minimum daily balance, 2 free withdrawals then $3. Everyday Savings still shows terms but no rate or APY and no rate sheet is linked, so apy stays null. Digital banking page still lists external transfers, Zelle and mobile deposit.",
      "2026-12-27: savings page and High Yield Savings product page re-read for the unpublished savings rate. Everyday Savings still shows terms ($100 to open, $25 for ages 26 and younger or 55 and older, $4 fee waived at $100 minimum daily balance, 2 free withdrawals then $3) and says interest is compounded daily, but gives no rate or APY; no rate sheet or disclosure PDF is linked (the only document link is a login portal), so apy stays null. High Yield Savings unchanged: 1.00% APY up to $10,000, 0.45% above, as of December 1, 2026; requires active checking or a $15,000+ loan; $500 to open, $6 fee waived at $500 minimum daily balance, 2 free withdrawals then $3. The comparison table shows fees as '$0 or $63' style values, which read as $6 with footnote marker 3. Digital banking page still lists external transfers, Zelle and mobile deposit."
    ]
  },
  {
    "institution": "piedmont-federal-bank",
    "name": "Statement Savings",
    "url": "https://www.piedmontfederal.bank/personal/savings",
    "asOf": "2026-12-20",
    "facts": {
      "apy": 0.05,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.05% APY (0.05% interest). The rates page date field shows the placeholder 'Month Day Year', so no rates-as-of date is published. A $0.01 minimum daily balance is required to obtain the disclosed APY.",
      "rateAsOf": null,
      "monthlyFee": 2,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "Waived with a $100 average daily balance",
      "minOpen": 100,
      "minBalanceForApy": 0.01,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": 10,
      "withdrawalLimit": "Fee schedule lists an Excessive Activity Fee of $10 per item 'over limit of 6' for Savings and Money Market accounts; the period for the limit is not stated",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Mobile banking can transfer funds between Piedmont Federal accounts and accounts at other institutions. Zelle is offered in online and mobile banking. The fee schedule lists external transfers to another financial institution at $2.00 per transfer (incoming external transfers free).",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.piedmontfederal.bank/rates",
        "what": "Rates page: Statement Savings 0.05% APY, minimum opening balance, minimum balance to obtain APY"
      },
      {
        "url": "https://www.piedmontfederal.bank/personal/savings",
        "what": "Savings product comparison: opening balance, monthly fee and waiver"
      },
      {
        "url": "https://piedmontfederal.nyc3.cdn.digitaloceanspaces.com/pdf/Retail-Fee-Schedule.pdf",
        "what": "Products and Services Fee Schedule effective 04/01/2024 (image PDF, read visually): Statement Savings $2.00/month if average daily balance under $100, $10 Excessive Activity Fee over limit of 6, $2.00 outgoing external transfer"
      },
      {
        "url": "https://www.piedmontfederal.bank/personal-features/mobile-banking",
        "what": "Mobile banking: transfers to accounts at other institutions"
      },
      {
        "url": "https://www.piedmontfederal.bank/features/zelle",
        "what": "Zelle availability"
      },
      {
        "url": "https://www.piedmontfederal.bank/contact",
        "what": "Phone numbers and hours"
      }
    ],
    "notes": [
      "The savings page is internally inconsistent on the fee: the comparison card says 'Monthly Fee: $2 or $0' with waivers ($100 average daily balance, $2,500 in Piedmont Federal deposits, or 25 debit card purchases) followed by 'Otherwise, $20 Monthly Fee', while the footnote says the $2 fee is waived with a $100 average daily balance. Recorded $2 with the footnote waiver; the fee schedule (effective 04/01/2024) also lists Statement Savings at $2.00 per month when the average daily balance is under $100.",
      "The rates page lists a 'Companion Deposit Account' at 2.25% APY ($2,500 minimum), but the site sitemap files it under Certificates of Deposit and no product page could be found, so it was not used.",
      "PFStart/PFGo Savings (0.20% APY up to $2,500) is a youth account and was excluded.",
      "2026-11-29: the Retail Fee Schedule PDF is an image with no text layer, but it was read visually today. It lists 'Excessive Activity Fee (Over limit of 6) (Savings and Money Market accounts) $10.00 per item'. The schedule does not state the period for the limit of 6, so withdrawalsPerMonth stays not stated.",
      "atmAccess, subAccounts and jointAccounts not stated on the pages read.",
      "2026-12-13: rates page still shows Statement Savings 0.05% rate / 0.05% APY, $100 minimum opening balance, $0.01 daily balance to obtain the APY, and a 'Month Day Year' placeholder instead of a rates-as-of date. Savings page still gives $100 to open and the $2 fee waived with a $100 average daily balance (comparison card footnote also lists $2,500 in deposits or 25 debit purchases and 'Otherwise, $20 Monthly Fee'; the Statement Savings footnote says 'Otherwise, $2 Monthly Maintenance Fee'). Fee schedule PDF not re-read today.",
      "2026-12-20: rates page still shows Statement Savings 0.05% rate / 0.05% APY, $100 minimum opening balance, $0.01 daily balance to obtain the APY, and a 'Month Day Year' placeholder instead of a date. Savings page unchanged ($2 fee waived with a $100 average daily balance per the footnote, with the same $20 wording in the comparison card). Fee schedule PDF (effective 04/01/2024) re-read visually: $2.00 per month under $100, $10 Excessive Activity Fee over limit of 6, $2.00 outgoing external transfer.",
      "2026-12-27: rates page still shows Statement Savings 0.05% rate / 0.05% APY, $100 minimum opening balance, $0.01 daily balance to obtain the APY, and a 'Month Day Year' placeholder instead of a date. Savings page unchanged ($100 to open, $2 fee waived with a $100 average daily balance per the Statement Savings footnote, with the same '$2 or $0' and 'Otherwise, $20 Monthly Fee' wording in the comparison card). Mobile banking page still allows transfers to accounts at other institutions; Zelle still included in online and mobile banking. The Retail Fee Schedule PDF is an image with no text layer (direct download decoded to 0 characters) and must be read visually, so the $10 Excessive Activity Fee over a limit of 6 was not re-read today."
    ]
  },
  {
    "institution": "coastal-credit-union",
    "name": "High Yield Savings",
    "url": "https://www.coastal24.com/products/checking-savings/savings/high-yield-savings",
    "asOf": "2026-11-26",
    "facts": {
      "apy": 3.0,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Premium tier 3.00% APY (2.96% dividend rate) on average daily balances of $10,000 or more, applied to the entire balance; base tier 0.10% APY at $9,999.99 or less. Tier set by the month's average daily balance. Site footer: rates current as of November 2026; APY accurate as of the last dividend declaration date.",
      "rateAsOf": null,
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 25,
      "minBalanceForApy": 10000,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit stated; the page says you can withdraw or transfer anytime",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Digital banking supports external transfers to your own accounts at other institutions and Zelle person-to-person payments; the Coastal mobile app is available.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.coastal24.com/products/checking-savings/savings/high-yield-savings",
        "what": "Product page: tiers, APY, footnote, fees, access"
      },
      {
        "url": "https://www.coastal24.com/resources/financial-information/rates/checking-savings-rates",
        "what": "Rates page: High Yield Savings and other savings rates, savings FAQ"
      },
      {
        "url": "https://www.coastal24.com/getContentAsset/12a3d4b7-d88b-4974-bc64-485ac5893269/c03b315a-46e9-462a-9072-f0e24631b193/Truth-In-Savings-Savings-and-Checking.pdf?language=en",
        "what": "Truth-in-Savings disclosure: account limitations, tier method"
      },
      {
        "url": "https://www.coastal24.com/getContentAsset/431105ab-b224-44be-8355-7460fbc2aa22/c03b315a-46e9-462a-9072-f0e24631b193/Personal-Fees.pdf?language=en",
        "what": "Personal fee schedule effective January 1, 2026: no excess-withdrawal fee listed; $5/month inactive fee after 6 months inactivity under $250"
      },
      {
        "url": "https://www.coastal24.com/getContentAsset/a71d2a5c-2f30-485b-ac2e-d9e8828e2bf7/c03b315a-46e9-462a-9072-f0e24631b193/Digital-Banking-Services-Agreement-and-Disclosure.pdf?language=en",
        "what": "Digital banking agreement: external transfers, Zelle"
      },
      {
        "url": "https://www.coastal24.com/getContentAsset/25228c05-2f45-41a3-af81-13472efe621c/c03b315a-46e9-462a-9072-f0e24631b193/16-Membership-Account-Agreement.pdf?language=en",
        "what": "Membership and account agreement: joint accounts"
      },
      {
        "url": "https://www.coastal24.com/become-a-member",
        "what": "Membership eligibility, $25 primary savings deposit"
      },
      {
        "url": "https://www.coastal24.com/about/about-coastal/locations",
        "what": "Branch locator: 17 NC branches"
      },
      {
        "url": "https://www.coastal24.com/about/support-contact/contact-us",
        "what": "Phone numbers and hours"
      }
    ],
    "notes": [
      "Membership requires a Primary Savings account ($25 deposit; $5 must stay in it).",
      "The Truth-in-Savings PDF rate schedule template lists five High Yield Savings balance tiers with blank rates; the live product and rates pages show two tiers. The web pages were used.",
      "atmAccess null: the High Yield Savings FAQ lists digital banking, transfers and branches as ways to access funds; ATM access to this account is not stated.",
      "subAccounts null: not stated whether more than one High Yield Savings account can be opened.",
      "2026-11-29: the High Yield Savings product page, the checking and savings rates page and the savings overview page all returned HTTP 403, so the 3.00% / 0.10% APY tiers, $0 fee and withdrawal terms could not be re-read today; rate facts kept from 2026-11-26. The Truth-in-Savings disclosure ($25 minimum opening deposit, no minimum balance to avoid a service fee, tier applies to the full balance, no transaction limit beyond a deposit within 6 months) and the Personal Fee Schedule effective January 1, 2026 (no excess-withdrawal fee; $5/month inactive fee after 6 months, not charged at $250 or more) were re-read and are unchanged.",
      "2026-12-13: the High Yield Savings product page and the checking and savings rates page both returned HTTP 403 to automated fetches, so the 3.00% / 0.10% APY tiers, $0 fee and withdrawal terms could not be re-read; facts kept from 2026-11-26.",
      "2026-12-20: the High Yield Savings product page and the checking and savings rates page returned HTTP 403, so the 3.00% / 0.10% APY tiers, $0 fee and withdrawal terms could not be re-read; facts kept from 2026-11-26. The Truth-in-Savings disclosure ($25 minimum opening deposit, no minimum balance to avoid a fee, tier applies to the full balance, only limitation is a deposit within 6 months) and the Personal Fee Schedule effective January 1, 2026 (no excess-withdrawal fee; $5/month inactive fee not charged at $250 or more) were re-read and are unchanged.",
      "2026-12-27: the High Yield Savings product page and the checking and savings rates page still return HTTP 403, so the 3.00% / 0.10% APY tiers and rate date could not be re-read; rate facts kept from 2026-11-26. The Truth-in-Savings disclosure (decoded) lists five High Yield Savings balance tiers with blank rates and no last dividend declaration date; it still gives a $25 minimum opening deposit, no minimum balance to avoid a service fee, the tier rate applying to the full balance, and only one limitation (a deposit within the first 6 months). The Personal Fee Schedule effective January 1, 2026 (decoded) lists no excess-withdrawal fee, a $5/month inactive fee after 6 months (not charged at $250 or more or on minor accounts), and a $5/month fee for paper statements, letters and notices avoided by enrolling in eDocs."
    ]
  },
  {
    "institution": "truliant-federal-credit-union",
    "name": "High Yield Rewards Savings",
    "url": "https://www.truliantfcu.org/bank/high-yield-rewards-savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": 3.4,
      "condition": "Active Truliant checking account each month: $500+ in deposits from outside Truliant and 10+ withdrawals; the primary owner must own both the checking and the savings. Premium rate is applied automatically for the first two statement cycles.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Premium 3.400% APY on balances up to $25,000 with qualifying checking; non-premium 1.000% APY on balances above $25,000; base 0.100% APY if checking activity does not qualify. Savings rates accurate as of October 1, 2026.",
      "rateAsOf": "2026-10-01",
      "monthlyFee": 10,
      "waive": "balance",
      "waiveBalance": 1000,
      "feeWaiver": "Waived with a $1,000 average monthly balance",
      "minOpen": 1000,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "Not stated",
      "externalTransfers": true,
      "instantTransfers": false,
      "transferNotes": "Online banking and the app can move money to your own accounts at other banks (outbound limits start at $3,000 a day and $10,000 per rolling 30 days; 1 to 3 business days). Truliant does not support Zelle.",
      "atmAccess": true,
      "subAccounts": false,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.truliantfcu.org/bank/high-yield-rewards-savings",
        "what": "Product page: premium, non-premium and base APY, qualification rules, fee, minimum, rate date"
      },
      {
        "url": "https://www.truliantfcu.org/rates",
        "what": "Rates page: all savings APYs and rate date"
      },
      {
        "url": "https://www.truliantfcu.org/bank/savings",
        "what": "Savings comparison: minimums, service fee, non-Truliant ATM fee on savings"
      },
      {
        "url": "https://www.truliantfcu.org/fees",
        "what": "Fee schedule: no excess-withdrawal fee listed"
      },
      {
        "url": "https://www.truliantfcu.org/knowledge-base/digital-wallet/truliant-and-the-zelle-app",
        "what": "No Zelle support"
      },
      {
        "url": "https://www.truliantfcu.org/knowledge-base/transfer-money/the-limits-on-transferring-money",
        "what": "External transfer limits"
      },
      {
        "url": "https://www.truliantfcu.org/knowledge-base/mobile-banking/external-transfers-how-long-and-why",
        "what": "External transfer timing"
      },
      {
        "url": "https://www.truliantfcu.org/bank/become-a-member",
        "what": "Membership eligibility"
      },
      {
        "url": "https://www.truliantfcu.org/locations",
        "what": "Branch list (state confirmed on branch pages)"
      },
      {
        "url": "https://www.truliantfcu.org/contact-us",
        "what": "Phone number and hours"
      }
    ],
    "notes": [
      "Truliant also has 2 branches in Virginia (Radford, Wytheville), not counted in the SC/NC/GA/FL fields.",
      "Rainy Day Savings and Save Your Way pay 0.150% APY, slightly above the High Yield Rewards base rate, but both are tied to automatic transfers from checking.",
      "Withdrawal limits for savings are not stated on public pages; Truliant says the full Deposit Account Agreement is only viewable after logging in.",
      "atmAccess true is inferred from the savings comparison table, which lists a $2.00 non-Truliant ATM fee for all three savings accounts.",
      "subAccounts false: 'One High Yield Savings account per membership.' jointAccounts true: the disclosure says joint owners exist but the primary owner must own the checking account.",
      "2026-12-20: product and rates pages re-read: premium 3.400% APY up to $25,000, 1.000% above, base 0.100%, rates accurate as of October 1, 2026; same qualification rules; $1,000 to open; $10 fee waived at $1,000 average monthly balance; one account per membership. Fee schedule lists no excess-withdrawal fee; Zelle still not supported; outbound external transfer limits still $3,000 a day and $10,000 per rolling 30 days.",
      "2026-12-27: product and rates pages re-read: premium 3.400% APY (3.334% dividend) up to $25,000, 1.000% above, base 0.100%, rates accurate as of October 1, 2026; same qualification rules ($500+ outside deposits and 10+ withdrawals, primary owner must own the checking); $1,000 to open; $10 fee waived at $1,000 average monthly balance; one account per membership; $2 non-Truliant ATM fee on savings. The product page hero image alt text says 3.20% APY while the body and rates page say 3.40%; 3.40% kept. Fee schedule lists no excess-withdrawal fee; Zelle still not supported; outbound external transfer limits still start at $3,000 a day and $10,000 per rolling 30 days."
    ]
  },
  {
    "institution": "allegacy-financial",
    "name": "Daily Access Savings",
    "url": "https://allegacy.org/personal/savings/daily-access",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rate table shows 0.10% APY at every tier (up to $2,500 through $25,000 or more). APY accurate as of 02.17.26. The footnote under the table says '0.30% APY applies to all balance tiers', which contradicts the table.",
      "rateAsOf": "2026-02-17",
      "monthlyFee": 3,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "No fee with a balance of $100 or more; members 23 or younger are exempt (fee schedule says the fee applies to members older than 24)",
      "minOpen": 5,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": 5,
      "withdrawalLimit": "6 per month, $5 fee for each additional transaction (per fee schedule)",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Digital banking offers transfers and a pay-a-person service (network not named; Zelle not mentioned). The fee schedule lists $3 for same-day external transfers; standard external transfer terms were not found.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://allegacy.org/personal/savings/daily-access",
        "what": "Product page: rate table, rate date, minimum to open, fee FAQ, access FAQ"
      },
      {
        "url": "https://allegacy.org/rates",
        "what": "Rates page: all savings APYs including AllHealth Wellness Savings"
      },
      {
        "url": "https://allegacy.org/personal/savings",
        "what": "Savings overview: Daily Access Savings features"
      },
      {
        "url": "https://allegacy.org/sites/default/files/2026-09/Fee-Schedule-2026.08.28.pdf",
        "what": "Fee schedule effective 08.2026: excessive transactions, single service fee, external transfer fee"
      },
      {
        "url": "https://allegacy.org/disclosures/fee-schedule",
        "what": "Fee schedule web page"
      },
      {
        "url": "https://allegacy.org/banking-services/ways-to-pay",
        "what": "Pay-a-person and payment options"
      },
      {
        "url": "https://allegacy.org/about/membership",
        "what": "Membership eligibility"
      },
      {
        "url": "https://allegacy.org/locations",
        "what": "Financial center list: 20 NC locations"
      },
      {
        "url": "https://allegacy.org/contact",
        "what": "Phone numbers and hours"
      }
    ],
    "notes": [
      "Judgment call: AllHealth Wellness Savings pays 0.10% to 1.05% APY depending on monthly visits to YMCA of Northwest North Carolina or the Kaplan Center (12 visits for 1.05%; one account per household). It is technically the highest-yielding savings account but is a wellness incentive, not a general emergency-fund account, so Daily Access Savings was used. Swap if you prefer the strict rule (apy 0.10, conditionalApy 1.05).",
      "The savings overview page says 'unlimited withdrawals' for Daily Access Savings, but the fee schedule charges $5 per transaction over six per month for Savings and Money Market accounts. The fee schedule was used.",
      "The product page says there is no monthly maintenance fee but separately describes a $3 single service fee when the balance is under $100; the fee schedule lists it as $3.00 per month.",
      "atmAccess, subAccounts and jointAccounts not stated on the pages read.",
      "2026-12-13: product and rates pages still show 0.10% APY at every tier as of 02.17.26, with the conflicting '0.30% APY applies to all balance tiers' footnote. The fee schedule web page still lists the $3.00 single service fee, $5.00 per transaction over six per month and $3.00 same-day external transfer; the fee schedule PDF (2026.08.28) is compressed and could not be read as text today.",
      "2026-12-20: product and rates pages still show 0.10% APY at every tier, accurate as of 02.17.26, with the conflicting '0.30% APY applies to all balance tiers' footnote; $5 to open; $3 single service fee below $100 unless age 23 or younger. Fee schedule web page still lists $3.00 single service fee, $5.00 per transaction over six per month and $3.00 same-day external transfer.",
      "2026-12-27: product and rates pages still show 0.10% APY at every tier, accurate as of 02.17.26, with the conflicting '0.30% APY applies to all balance tiers' footnote; $5 to open; $3 single service fee below $100 unless age 23 or younger. Fee schedule web page still lists $3.00 single service fee, $5.00 per transaction over six per month for Savings and Money Market and $3.00 same-day external transfer. Pay-a-Person still free next day, $1 immediate; no Zelle."
    ]
  },
  {
    "institution": "united-bank-zebulon",
    "name": "Regular Savings",
    "url": "https://www.accessunited.com/personal/bank/savings-accounts",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.5,
      "conditionalApy": 0.6,
      "condition": "The Reserve Account is a partner account to Gold Checking: it requires Gold Checking, must be opened in an office, and withdrawals are only allowed as a transfer into the Gold Checking account (6 per statement cycle, $10 fee each after). 0.60% APY applies at a $10,000 balance.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Regular Savings: 0.50% rate / 0.50% APY, single rate. The Reserve Account is tiered: 0.60% APY from $0 to $74,999.99, 0.80% at $75,000 to $99,999.99, 1.16% at $100,000 to $149,999.99, 1.41% at $150,000 to $199,999.99, 1.87% at $200,000 and up. Rates page says 'Effective as of 9/18/2026'.",
      "rateAsOf": "2026-09-18",
      "monthlyFee": 1,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "The charge is $3 per quarter, not per month, and applies only if the balance falls below the $100 minimum; keep $100 or more to avoid it.",
      "minOpen": 50,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": 1,
      "excessWithdrawalFee": 2,
      "withdrawalLimit": "3 free withdrawals per quarter, $2 fee for each additional withdrawal",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Digital banking offers real-time transfers between United Bank accounts, linking of external accounts at other financial institutions, and sending money to others with an email address or cell phone number; the pages read do not name Zelle. The mobile app supports transfers and check deposit.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.accessunited.com/customer-service/current-rates",
        "what": "Current rates page: Regular Savings 0.50% APY and Reserve Account tiers, effective 9/18/2026"
      },
      {
        "url": "https://www.accessunited.com/personal/bank/savings-accounts",
        "what": "Savings accounts page: Regular Savings $50 to open, $3 per quarter below $100, 3 free withdrawals per quarter then $2; Reserve Account terms"
      },
      {
        "url": "https://www.accessunited.com/assets/files/FuG06XLm",
        "what": "Deposit Account Agreement effective August 1, 2026, incl. joint account terms and fee schedule (page 35)"
      },
      {
        "url": "https://www.accessunited.com/customer-service/contact-us",
        "what": "Call center number and hours"
      },
      {
        "url": "https://www.accessunited.com/personal/digital/online-banking",
        "what": "Digital banking transfer features"
      },
      {
        "url": "https://www.accessunited.com/personal/digital/mobile-banking",
        "what": "Mobile app features"
      }
    ],
    "notes": [
      "Monthly fee field holds $1, the monthly equivalent of the $3 charge United Bank bills each quarter when the balance is below $100.",
      "ATM access to savings and sub-accounts are not stated on the pages read, so they are null. The Deposit Account Agreement says a debit card is linked to a single primary account and that non-United Bank ATM access is generally available for the primary linked checking account.",
      "2026-12-20: Re-read the current rates page (Regular Savings 0.50% APY, Reserve Account 0.60% APY at $10,000, effective 9/18/2026), the savings page ($50 to open, $3 per quarter below $100, 3 free withdrawals per quarter then $2), the August 1, 2026 Deposit Account Agreement (joint accounts) and the online and mobile banking pages (external account transfers, send money by mobile number or email). No changes.",
      "2026-12-27: Re-read the current rates page (Regular Savings 0.50% / 0.50% APY; Reserve Account 0.60% APY from $0 to $74,999.99, effective as of 9/18/2026), the savings page ($50 to open, $3 per quarter below $100, 3 free withdrawals per quarter then $2; Reserve Account partner to Gold Checking, 6 withdrawals per cycle then $10, transfers to Gold Checking only), the online banking page (external account transfers, send money to friends and family) and the August 1, 2026 Deposit Account Agreement (joint accounts with right of survivorship; non-United Bank ATM access generally for the primary linked checking account). No changes."
    ]
  },
  {
    "institution": "primesouth-bank",
    "name": "Prime Savings",
    "url": "https://www.primesouth.com/Personal/Personal-Savings/Prime-Savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.01,
      "conditionalApy": 0.5,
      "condition": "Can only be opened with a new or existing Prime Rewards Checking or Prime Interest Checking account; each monthly cycle you must have an active Prime Rewards or Prime Interest Checking account and be enrolled in e-statements. Limit 1 per SSN.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "When qualified: 0.50% APY on daily balances up to $50,000 and 0.35% APY on the portion over $50,000; 0.01% APY on the whole balance if qualifications are not met. The page says 'APYs accurate as of 11/01/2022', so the published rate is about four years old. The standard Statement Savings account publishes no rate ('competitive interest').",
      "rateAsOf": "2022-11-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 25,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "None: page says no transaction limitations apply to this account",
      "externalTransfers": null,
      "instantTransfers": true,
      "transferNotes": "Zelle is available in the PrimeSouth mobile app. Online and mobile banking list transfers between accounts and mobile check deposit; the pages read do not mention transfers to accounts at other banks.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.primesouth.com/Personal/Personal-Savings/Prime-Savings",
        "what": "Prime Savings product page: APYs, qualifications, $25 minimum, no fees, no transaction limits, 'APYs accurate as of 11/01/2022'"
      },
      {
        "url": "https://www.primesouth.com/Personal/Personal-Savings/Statement-Savings",
        "what": "Statement Savings page (no rate published; $3 monthly charge below $100)"
      },
      {
        "url": "https://www.primesouth.com/Tools-Services/Digital-Banking/zelle",
        "what": "Zelle in the mobile app"
      },
      {
        "url": "https://www.primesouth.com/Tools-Services/Digital-Banking/personal-digital-banking",
        "what": "Online and mobile banking features"
      },
      {
        "url": "https://www.primesouth.com/About-Us/contact-us",
        "what": "Support phone number"
      },
      {
        "url": "https://www.primesouth.com/About-Us/locations-hours",
        "what": "Branch lobby hours"
      }
    ],
    "notes": [
      "The only savings rate PrimeSouth publishes carries an as-of date of 11/01/2022; confirm with the bank before relying on it.",
      "No fee schedule or truth-in-savings disclosure was found online. Joint accounts, sub-accounts and ATM access to savings are not stated.",
      "2026-12-20: read with curl (WebFetch gets 403). Prime Savings page unchanged: 0.50% APY up to $50,000 and 0.35% on the portion above when qualified, 0.01% otherwise, 'APYs accurate as of 11/01/2022', $25 to open, no recurring monthly service charges, no transaction limitations. Zelle page still offers Zelle in the PrimeSouth app.",
      "2026-12-27: read via curl (WebFetch gets 403). Prime Savings page unchanged: 0.50% APY up to $50,000 and 0.35% on the portion above when qualified (active Prime Interest or Prime Rewards Checking plus e-statements), 0.01% otherwise, 'APYs accurate as of 11/01/2022', $25 to open, no recurring monthly service charges, no transaction limitations, limit 1 per SSN. Zelle page still offers Zelle in the PrimeSouth app; the digital banking page lists transfers between accounts only. No changes."
    ]
  },
  {
    "institution": "american-pride-bank",
    "name": "High Yield Savings",
    "url": "https://www.americanpride.bank/personal/savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 4.0,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate of 4.00% APY shown, no tiers. The savings page says the APY is 'effective as of 01-15-2026'; the Open Now Account Rates page shows the same 4.00% APY under a footnote dated 12-12-2025. New accounts are opened at a branch.",
      "rateAsOf": "2026-01-15",
      "monthlyFee": 6,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "Waived with a $100 minimum average daily balance.",
      "minOpen": 100,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "Not stated",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online banking offers Bank to Bank Transfers between linked American Pride accounts and certain deposit accounts at other financial institutions (external cutoff 3:30 pm on business days). Online and mobile banking also have a pay-a-person feature: you need the recipient's phone number and email address and share a keyword they use to activate. Mobile deposit is available to customers who meet qualifications. No Zelle mention found on the pages read.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.americanpride.bank/personal/savings",
        "what": "Personal savings page: High Yield Savings 4.00% APY, $100 to open, $6 fee below $100 average daily balance, APY effective 01-15-2026"
      },
      {
        "url": "https://www.americanpride.bank/personal/open-now-account-rates",
        "what": "Open Now Account Rates page: High Yield Savings 4.00% APY"
      },
      {
        "url": "https://www.americanpride.bank/personal/services",
        "what": "Bank to Bank Transfers, mobile banking and mobile deposit"
      },
      {
        "url": "https://www.americanpride.bank/online-and-mobile-banking",
        "what": "Transfer cutoff times and person-to-person ('Pay a person') transfers"
      },
      {
        "url": "https://www.americanpride.bank/get-to-know-us/contact-us",
        "what": "Contact page: call any branch"
      },
      {
        "url": "https://www.americanpride.bank/locations",
        "what": "Branch locator with hours"
      }
    ],
    "notes": [
      "No fee schedule or truth-in-savings disclosure was found online, so withdrawal limits, excess withdrawal fees, joint and sub-account options and ATM access to savings are unverified.",
      "The two pages give different 'effective as of' dates (01-15-2026 and 12-12-2025) for the same 4.00% APY.",
      "2026-12-20: Re-read the savings page (High Yield Savings 4.00% APY effective 01-15-2026, $100 to open, $6 fee waived with a $100 average daily balance), the Open Now Account Rates page (4.00% APY, footnote dated 12-12-2025), the services page (Bank to Bank Transfers, Remote Deposit Anywhere) and the online and mobile banking page (3:30 pm external cutoff, pay a person). No changes.",
      "2026-12-27: Re-read the savings page (High Yield Savings 4.00% APY effective 01-15-2026, $100 to open, $6 monthly fee waived with a $100 average daily balance; withdrawal limits, joint accounts and ATM access still not stated), the Open Now Account Rates page (4.00% APY, footnote dated 12-12-2025), the services page (Bank to Bank Transfers, Remote Deposit Anywhere) and the online and mobile banking page (3:30 pm external cutoff, pay a person; no Zelle). No changes."
    ]
  },
  {
    "institution": "delta-community-credit-union",
    "name": "Personal Savings Account",
    "url": "https://www.deltacommunitycu.com/personal/banking/savings/savings-accounts.html",
    "asOf": "2026-12-13",
    "facts": {
      "apy": 0.25,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Flat 0.25% dividend rate / 0.25% APY on all balances ($0.01 and up). Savings Account Disclosure Supplement effective 12/01/26; rates page says rates are accurate as of the first business day of the current month. Dividends compound and credit monthly.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 5,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "Not stated",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online banking can transfer funds to accounts you own outside the credit union, and Zelle in the Delta Community app works with an eligible checking or savings account. Savings is excluded from Online Bill Pay and Online Deposit.",
      "atmAccess": true,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.deltacommunitycu.com/home/dividend-rates.html",
        "what": "Dividend rates page: Savings 0.25% rate / 0.25% APY, $5 minimum deposit"
      },
      {
        "url": "https://www.deltacommunitycu.com/personal/banking/savings/savings-accounts.html",
        "what": "Personal Savings product page: $5 to open, $0 monthly fee, Additional Savings Accounts, ATM card access, joint owners"
      },
      {
        "url": "https://www.deltacommunitycu.com/content/dam/deltacommunitycreditunionprogram/documents/home/forms/disclosure-supplement-savings.pdf",
        "what": "Savings Account Disclosure Supplement effective 12/01/26: rate tiers, fees, transaction limitations"
      },
      {
        "url": "https://www.deltacommunitycu.com/personal/banking/personal-banking-overview/online-banking.html",
        "what": "Online banking: transfers to accounts you own outside the credit union"
      },
      {
        "url": "https://www.deltacommunitycu.com/personal/banking/personal-banking-overview/zelle.html",
        "what": "Zelle with eligible checking or savings account"
      },
      {
        "url": "https://www.deltacommunitycu.com/home/contact-us.html",
        "what": "Member phone line"
      },
      {
        "url": "https://www.deltacommunitycu.com/personal/eligibility.html",
        "what": "Membership eligibility: 20 metro Atlanta counties, partner companies, associations, relatives"
      },
      {
        "url": "https://www.deltacommunitycu.com/home/atm-and-branch-locations.html",
        "what": "Branch locator used for branch counts and hours"
      }
    ],
    "notes": [
      "GA count of 32 includes three branches behind security (Hartsfield-Jackson airport Concourse A, Technical Operations Center, General Offices) and two Kroger in-store branches; it excludes the Conference Center, which the locator lists under Administrative Office Locations. The locator also lists one branch each in Florence KY, Salt Lake City UT and Southlake TX.",
      "2026-12-06: the locator lists 32 Georgia branches, one more than the 31 counted on 2026-11-29. No branch is flagged as new on the page; two separate reads today returned the same 32 Georgia entries.",
      "The savings disclosure lists a $5.00 minimum balance but the rate tier starts at $0.01, so minBalanceForApy is left null. The disclosure reserves a right to 60 days notice before withdrawals but sets no monthly withdrawal count.",
      "Joint ownership: the savings page names joint owners on Youth Savings Accounts and says an Additional Savings Account's ownership mirrors the primary savings; it does not separately describe adding a joint owner to an adult Personal Savings Account.",
      "2026-12-20: Re-read the dividend rates page (0.25% / 0.25% APY, $5 minimum), the Savings Account Disclosure Supplement effective 12/01/26 (flat 0.250% / 0.25% on all tiers, $5 minimum opening deposit and balance, 60 days notice reserved, no monthly withdrawal count), the savings page ($5 to open, $0 monthly fee, Additional Personal Savings Accounts), the fee schedule, online banking (transfers to accounts you own outside the credit union) and the Zelle page (checking or savings). The savings page text returned today does not mention joint owners or ATM card access, so atmAccess and jointAccounts were not re-seen and are kept.",
      "2026-12-27: Re-read the dividend rates page (Savings 0.25% / 0.25% APY from $0.01, $5 minimum deposit), the Savings Account Disclosure Supplement effective 12/01/26 (0.250% / 0.25% on every tier, $5 minimum opening deposit and balance, monthly compounding, 60 days notice reserved, no monthly withdrawal count; $2.00 Non-Network ATM Fee per withdrawal and $15 NSF listed for savings), the savings page ($5 to open, $0 monthly fee, Additional Personal Savings Account), the fee schedule, online banking (transfers to accounts you own outside the credit union) and the Zelle page (checking or savings). No changes. No page read today describes adding a joint owner to an adult Personal Savings Account, so jointAccounts was not re-seen and is kept."
    ]
  },
  {
    "institution": "robins-financial-credit-union",
    "name": "Savings Account",
    "url": "https://www.robinsfcu.org/savings-accounts",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.35,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate: 0.350% dividend rate, 0.35% APY, with a $100 minimum balance required to earn the stated APY. 'Rates effective as of December 1, 2026.'",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 3,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "Charged only if the average daily balance drops below $100; waived with direct deposit, a Prestige, Advantage Checking, certificate or IRA account, a current loan, or if age 18 and under or 55 and up.",
      "minOpen": 25,
      "minBalanceForApy": 100,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "6 per month by preauthorized, automatic, internet or phone transfer, check or debit card; going over may bring a fee or account closure",
      "externalTransfers": true,
      "instantTransfers": null,
      "transferNotes": "Digital banking lets members link accounts at other financial institutions with two micro-deposits and transfer to and from them (members must meet qualifications), plus member-to-member transfers. Mobile apps are on the App Store and Google Play; no Zelle mention found on the pages read.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.robinsfcu.org/rates/dividend/savings-accounts",
        "what": "Savings rates page: 0.350% / 0.35% APY, rates effective as of December 1, 2026; $3 fee below $100 and waivers"
      },
      {
        "url": "https://www.robinsfcu.org/savings-accounts",
        "what": "Savings product page: $25 to open, $100 minimum balance, account limitations"
      },
      {
        "url": "https://www.robinsfcu.org/rates/fees/consumer",
        "what": "Consumer fee schedule: savings below minimum balance fee $3 per month and qualifiers"
      },
      {
        "url": "https://www.robinsfcu.org/become-member",
        "what": "Membership eligibility"
      },
      {
        "url": "https://www.robinsfcu.org/robins-financial-history",
        "what": "List of 45 eligible Georgia counties"
      },
      {
        "url": "https://www.robinsfcu.org/contact",
        "what": "Call center numbers and hours"
      },
      {
        "url": "https://www.robinsfcu.org/guide/1/en/topic/manage-external-accounts",
        "what": "External account transfers"
      },
      {
        "url": "https://www.robinsfcu.org/guide/1/en/topic/manage-joints",
        "what": "Joint owners on shares"
      },
      {
        "url": "https://www.robinsfcu.org/locations-list",
        "what": "Branch list used for branch counts"
      }
    ],
    "notes": [
      "The fee schedule lists a $15 excessive withdrawal fee only for the Prestige Money Market; the savings account terms say only that going over the limit may bring a fee, so excessWithdrawalFee is null.",
      "ATM access to savings and sub-accounts are not stated on the pages read.",
      "2026-12-20: read with curl (WebFetch gets 403). Savings rates page: 0.350% dividend rate, 0.35% APY, $3.00 monthly fee below the minimum average balance with the same waivers, rates effective as of December 1, 2026. Savings page: $25 to open, $100 minimum balance for the APY, no more than six transfers and withdrawals a month. Consumer fee schedule: Savings Below Minimum Balance Fee $3.00 per month. Digital Banking: transfers to accounts at other financial institutions.",
      "2026-12-27: read via curl (WebFetch gets 403). Savings rates page: 0.350% dividend rate, 0.35% APY, $3.00 monthly fee below a $100 minimum average daily balance with the same waivers, rates effective as of December 1, 2026. Savings page: $25 to open, $100 minimum balance for the APY, no more than six transfers and withdrawals a month. Consumer fee schedule: Savings Below Minimum Balance Fee $3.00 per month; the $15 excessive withdrawal fee is listed only for Prestige Money Market. Digital Banking guide: link accounts at other financial institutions for transfers (qualifications apply); Manage Joints adds or removes joint owners on shares. No changes; the rates page source description now gives the December 1, 2026 date."
    ]
  },
  {
    "institution": "georgias-own-credit-union",
    "name": "Primary Savings",
    "url": "https://www.georgiasown.org/savings/primary-savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Tiered: 0.10% APY from $5.01 to $49,999.99, 0.15% APY from $50,000 to $99,999.99, 0.20% APY at $100,000 or more. Truth-in-Savings Disclosure effective October 01, 2026 through December 31, 2026. Dividends compound and credit quarterly.",
      "rateAsOf": "2026-10-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No monthly fee, but a $5 per mailed statement fee applies unless you enroll in eStatements.",
      "minOpen": 5,
      "minBalanceForApy": 5.01,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": 5,
      "withdrawalLimit": "6 withdrawals or transfers per month, $5 fee per item after",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "One-time or recurring account-to-account transfers to your checking, savings or money market accounts at other institutions, typically arriving the next business day. Zelle is available in online banking and the mobile app.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.georgiasown.org/rates-checking-savings",
        "what": "Checking and savings rates page: savings tiers and $5 excess withdrawal fee (rate table loads from the site's own rates feed)"
      },
      {
        "url": "https://www.georgiasown.org/pdf/disclosures/tis_sav_ck.pdf",
        "what": "Consumer Truth-in-Savings Disclosure effective Oct 1 to Dec 31, 2026: rates, $5 minimum, account limitations"
      },
      {
        "url": "https://www.georgiasown.org/savings/primary-savings",
        "what": "Primary Savings product page: $5 opening deposit, no monthly fee with eStatements"
      },
      {
        "url": "https://www.georgiasown.org/about-us/membership",
        "what": "Membership eligibility and county list"
      },
      {
        "url": "https://www.georgiasown.org/contact-us",
        "what": "Member Services numbers and hours"
      },
      {
        "url": "https://www.georgiasown.org/support/digital-banking/transfers",
        "what": "Internal and external (A2A) transfers"
      },
      {
        "url": "https://www.georgiasown.org/support/digital-banking/zelle",
        "what": "Zelle"
      },
      {
        "url": "https://www.georgiasown.org/locations",
        "what": "Branch list used for branch counts"
      },
      {
        "url": "https://www.georgiasown.org/pdf/disclosures/tis_fee_schedule.pdf",
        "what": "Consumer Truth-in-Savings Fee Schedule (version 1.01.25): $5.00 per item savings excess withdrawal fee above six per month, $5.00 mailed statement fee, $5.00 monthly inactive fee (savings inactive after 12 months with no transactions and balance below $250), external account to account transfers free"
      }
    ],
    "notes": [
      "GA count of 30 is every entry under 'Georgia's Own Branches', including the self-service-only Engagement Center and the North Fulton Commercial Center.",
      "Joint accounts, sub-accounts and ATM access to savings are not stated on the pages read.",
      "2026-11-29: the rates page's rate and Service Fees tables did not render in the fetch tool and no fee schedule PDF was found, so the $5 excess withdrawal fee is kept from 2026-11-26. The Truth-in-Savings Disclosure read today confirms the tiers, the 6 per month limit and that a per-item fee from the separate fee schedule applies above it.",
      "2026-12-06: the Truth-in-Savings Disclosure (October 1 to December 31, 2026) again confirms the tiers, the $5 minimum and the 6 per month limit. The rates page's rate and Service Fees tables still did not render and no Truth-in-Savings Fee Schedule was found (georgiasown.org/disclosures returns 404), so the $5 excess withdrawal fee was not re-seen today.",
      "2026-12-13: the Consumer Truth-in-Savings Fee Schedule PDF (georgiasown.org/pdf/disclosures/tis_fee_schedule.pdf, version 1.01.25) was found and read; it confirms the $5.00 per item excess withdrawal fee above six per month and the $5.00 mailed statement fee. The Truth-in-Savings Disclosure (October 1 to December 31, 2026) again shows 0.10% / 0.10% APY for $5.01 to $49,999.99. The rates page tables still do not render in the fetch tool. The disclosure's rate period ends December 31, 2026, so a new quarterly disclosure is expected for January.",
      "2026-12-20: Re-read the Truth-in-Savings Disclosure (October 1 to December 31, 2026: 0.10% / 0.10% APY for $5.01 to $49,999.99, $5 minimum, quarterly compounding, 6 transfers or withdrawals per month), the Truth-in-Savings Fee Schedule 1.01.25 ($5 per item above six a month, $5 mailed statement fee, free external transfers), the Primary Savings page ($5 deposit, no monthly fee with eStatements) and the transfers and Zelle pages. No changes. The disclosure's rate period ends December 31, 2026.",
      "2026-12-27: Re-read the Truth-in-Savings Disclosure (Primary Savings rate period October 01, 2026 through December 31, 2026: 0.10% for $5.01 to $49,999.99, $5.00 minimum, quarterly compounding, full-balance tier method, six transfers or withdrawals a month), the Truth-in-Savings Fee Schedule 1.01.25 (Excess Withdrawal Fee $5.00 per item above six a month; the extracted text groups it with Resolution, Coindexter Club and Non-Dividend savings, and the disclosure says Primary Savings over the limit is charged the fee schedule's per-item fee; external and person-to-person transfers free; Mailed Statement Fee shown as $4.00, while the product pages say $5), the Primary Savings page ($5 deposit, no monthly fee with eStatements) and the transfers and Zelle pages (checking or savings, no fee). No changes. The disclosure's rate period ends December 31, 2026."
    ]
  },
  {
    "institution": "seacoast-bank",
    "name": "Seacoast Premier Savings",
    "url": "https://www.seacoastbank.com/switch600",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.5,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Tiered: 0.50% APY on $0.10 to $49,999.99; 2.00% APY on $50,000 to $349,999.99; 3.25% APY on $350,000 and up. Rates as of 8/10/26, published only in the disclosure footnote of Seacoast's $600 bundle offer pages (the $200 savings bonus needs $15,000 of new money, but the tiered APY itself has no new-money condition). Seacoast does not publish a rate for its standard Seacoast Savings or Sail Into Savings accounts. The same promo pages also say 'up to 3.35% APY', which conflicts with the 3.25% top tier in the dated footnote.",
      "rateAsOf": "2026-08-10",
      "monthlyFee": 15,
      "waive": "balance",
      "waiveBalance": 2500,
      "feeWaiver": "Keep a minimum daily balance of $2,500",
      "minOpen": 50,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": 3,
      "withdrawalLimit": "Transaction limitations apply (count not stated for Premier Savings; Seacoast's other savings accounts allow 6 withdrawals per quarter, $3 each after)",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Personal customers can transfer between Seacoast checking or savings and their accounts at other financial institutions through Manage External Accounts in online and mobile banking. Zelle is offered in online and mobile banking, with send limits of $500 per transaction and $1,000 per day.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.seacoastbank.com/switch600",
        "what": "Premier Savings tiered APY as of 8/10/26, $15 monthly fee, $2,500 waiver, $50 minimum opening deposit (offer footnote 3)"
      },
      {
        "url": "https://www.seacoastbank.com/home600",
        "what": "Same Premier Savings APY disclosure on the mortgage-customer offer page"
      },
      {
        "url": "https://www.seacoastbank.com/personal/banking/savings/compare-savings-accounts",
        "what": "Savings comparison: withdrawal limits, excess fees and ATM access for the other Seacoast savings accounts"
      },
      {
        "url": "https://www.seacoastbank.com/personal/savings/seacoast-savings",
        "what": "Seacoast Savings product page (no rate published)"
      },
      {
        "url": "https://www.seacoastbank.com/hubfs/Consumer_Account_Fees_and_Service_Charges_Rev09-25.pdf",
        "what": "Consumer fee schedule: $3 per excess savings transaction"
      },
      {
        "url": "https://www.seacoastbank.com/hubfs/Deposit%20Account%20Agreement_010126_FINAL.pdf",
        "what": "Deposit Account Agreement (joint and multiple-party ownership)"
      },
      {
        "url": "https://www.seacoastbank.com/contact-us",
        "what": "Support hours, external transfers and Zelle FAQ"
      }
    ],
    "notes": [
      "2026-12-20: re-read the $600 offer page footnote (Premier Savings 0.50% APY on $0.10 to $49,999.99, 2.00% and 3.25% higher tiers, as of 8/10/26; $15 monthly fee waived with a $2,500 minimum daily balance; $50 to open; 'up to 3.35% APY' headline still shown), the savings comparison page (6 per quarter, $3 each, on the other savings accounts; Premier Savings not listed), the fee schedule effective August 1, 2025 ($3 per excess savings transaction) and the contact page (Manage External Accounts, Zelle $500 per transaction and $1,000 per day). No changes. The Deposit Account Agreement was not re-read; jointAccounts is kept.",
      "2026-12-27: Re-read the $600 offer page footnote (Premier Savings 0.50% APY on $0.10 to $49,999.99, 2.00% on $50,000 to $349,999.99, 3.25% on $350,000 and up, as of 8/10/26; $15 monthly fee avoided with a $2,500 minimum daily balance; $50 to open; 'Transaction limitations apply'; 'up to 3.35% APY' headline still shown), the savings comparison page (Premier Savings still not listed; other savings accounts 6 per quarter, $3 each), the fee schedule effective August 1, 2025 ($3 per excess savings transaction), the contact page (Manage External Accounts, Zelle $500 per transaction and $1,000 per day) and the Deposit Account Agreement effective January 1, 2026 (single-party and multiple-party accounts). No changes. atmAccess and subAccounts are still not stated for Premier Savings."
    ]
  },
  {
    "institution": "amerant-bank",
    "name": "Savings",
    "url": "https://www.amerantbank.com/personal/personal-savings/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.05,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Tiered: 0.05% APY from $50 to $24,999.99 (so $10,000 earns 0.05%); 0.75% APY from $25,000 and up. Rates accurate as of 12/01/2026.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 300,
      "feeWaiver": "Average balance of $300 per statement cycle, or keep $1 in an Amerant Checking, Interest Checking or Money Market account on the last business day of the statement cycle",
      "minOpen": 50,
      "minBalanceForApy": 50,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "6 preauthorized, automatic, telephone or online transfers per statement cycle (EFT disclosure). The December 2026 account grid shows no excess withdrawal fee in the Savings column; the $12 fee per withdrawal or transfer over 6 is shown under Relationship Money Market.",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and mobile banking can transfer funds to your own or third-party accounts at other U.S. banks; transfers out of savings count toward the 6 per statement cycle limit. Zelle works with an eligible checking or savings account, and the account can receive FedNow and RTP payments.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.amerantbank.com/personal/personal-savings/",
        "what": "Savings APY tiers as of 12/01/2026, $5 fee, $300 average balance and $1 checking or money market waivers, $50 minimum, 6 per cycle limit"
      },
      {
        "url": "https://www.amerantbank.com/products/personal/personal-savings/savings/",
        "what": "Savings product page: $5 monthly fee waived with a $1 balance in checking, interest checking or money market; $50 to open online"
      },
      {
        "url": "https://media.amerantbank.com/wp-content/uploads/2023/01/AMTB_Personal_CASA_Grid_Current.pdf",
        "what": "Personal account grid dated December 2026 (Savings Account Options): Savings $50 to open, $5 fee, $300 average balance or $1 checking/money market waiver, $50 minimum daily balance for APY, no excess fee in the Savings column ($12 excess fee and $35,000 waiver shown under Relationship Money Market)"
      },
      {
        "url": "https://www.amerantbank.com/zelle/",
        "what": "Zelle with an eligible checking or savings account"
      },
      {
        "url": "https://media.amerantbank.com/wp-content/uploads/2022/12/AMTB-EFT-Format-Eng.pdf",
        "what": "EFT disclosure (version 11/6/2023): ATM card withdrawals from savings, transfers to own and third-party accounts at other U.S. banks, 6 per statement cycle limit on savings and money market transfers"
      },
      {
        "url": "https://media.amerantbank.com/wp-content/uploads/2023/09/AMTB-Deposit-Agreement.pdf",
        "what": "Deposit Agreement effective June 15, 2026 (joint accounts)"
      },
      {
        "url": "https://www.amerantbank.com/contact-us/",
        "what": "Customer service hours"
      }
    ],
    "notes": [
      "2026-12-13: on the personal savings comparison table, the 'Other Ways to Avoid Monthly Service Fees' row has two cells under the two fee-bearing columns (Savings, then Relationship Money Market): the $1 in checking or money market option comes first and the '$35,000 combined monthly average balance in Amerant deposit and/or investment accounts' option second, so the $35,000 option reads as belonging to Relationship Money Market. The Savings product page lists only the $300 average balance and the $1 checking or money market balance waivers, so the $35,000 option was dropped from feeWaiver.",
      "2026-12-20: the savings page still shows 0.05% APY up to $24,999.99 and 0.75% from $25,000 (accurate as of 12/01/2026), $5 fee, $300 average balance and $1 checking or money market waivers, $50 to open; the EFT disclosure still limits savings to 6 transfers per statement cycle. Changed: the personal account grid PDF (dated December 2026, modified 2026-12-15) shows a dash for Savings in the 'Excess or Early Withdrawal/ Transfer Fee' row and places the $12 per withdrawal over 6 under Relationship Money Market, the same column misalignment as the $35,000 waiver on the web table, so excessWithdrawalFee 12 -> null. The web comparison table's flattened text still reads the $12 cell first, so the main session may want to confirm. The Deposit Agreement was not re-read; jointAccounts is kept.",
      "2026-12-27: The personal savings page still shows 0.05% APY up to $24,999.99 and 0.75% from $25,000 (accurate as of 12/01/2026), $50 to open and no more than six preauthorized withdrawals per statement cycle. The Savings product page still shows the $5 fee waived with $1 in checking, interest checking or money market, and $50 to open online. The personal account grid (December 2026) still shows Savings at $50 to open, $5 fee, $300 average balance waiver, $50 minimum daily balance for APY, surcharge-free ATM access, and a dash for the excess withdrawal fee (the $12 fee and $35,000 waiver sit under Relationship Money Market). The EFT disclosure (version 11/6/2023) still lets the ATM card or debit card withdraw cash from, deposit to and transfer between checking and savings, lets online banking transfer to your own or third-party accounts at other U.S. banks and send Zelle, and limits savings to six preauthorized, automatic or telephone transfers per statement cycle (online and mobile transfers included). The Deposit Agreement provides joint ownership (owners treated as joint tenants with rights of survivorship). The Zelle page still says an eligible checking or savings account works and personal accounts pay no fee. No changes."
    ]
  },
  {
    "institution": "ocean-bank",
    "name": "Ocean Personal Savings",
    "url": "https://www.oceanbank.com/personal/personal-banking/savings.html",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Tiered: 0.10% APY on $0 to $99,999.99; 0.20% APY on $100,000 and above. The rate sheet linked from the savings page says 'APYs are accurate as of 10/6/2025', more than a year before access; no newer rate sheet was found.",
      "rateAsOf": "2025-10-06",
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 250,
      "feeWaiver": "Maintain a $250 average daily balance",
      "minOpen": 250,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": 5,
      "withdrawalLimit": "6 per month, $5 per excessive transaction (fee schedule); the savings page FAQ says there is no limit on withdrawals",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and mobile banking can transfer funds between Ocean accounts and accounts at other banks, and send domestic and international wires. Zelle is offered in Ocean online and mobile banking; the pages do not say whether savings can be the Zelle funding account.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.oceanbank.com/content/dam/documents-en/deposit-account-rates.pdf",
        "what": "Deposit Account Rates (APYs accurate as of 10/6/2025)"
      },
      {
        "url": "https://www.oceanbank.com/content/dam/documents-en/personal-accounts-overview.pdf",
        "what": "Personal Checking and Savings Account Guide and Schedule of Fees (effective December 1, 2026): $250 minimum, $5 fee, $250 waiver, $5 excess transaction fee, six per month limit"
      },
      {
        "url": "https://www.oceanbank.com/personal/personal-banking/savings.html",
        "what": "Savings product page, FAQ, ATM access, support hours"
      },
      {
        "url": "https://www.oceanbank.com/digital-banking/online-banking-mobile-banking.html",
        "what": "Online banking: Zelle, transfers to accounts at other banks"
      }
    ],
    "notes": [
      "The Deposit Account Rates sheet (APYs accurate as of 10/6/2025) labels its 0.20% row ($100,000.00 and above) 'Ocean Personal Savings for Young Savers'; this row treats it as the upper Personal Savings tier. A $10,000 balance earns 0.10% either way.",
      "2026-12-06: the Schedule of Fees effective December 1, 2026 lists Ocean Personal Savings for Young Savers as its own account for holders 17 and younger (no minimum to open, no monthly fee), so it is not confirmed that adult Personal Savings balances of $100,000 and above earn 0.20%. The rate sheet is still dated 10/6/2025.",
      "2026-12-13: the Deposit Account Rates sheet still says 'APYs are accurate as of 10/6/2025' (0.10% on $0 to $99,999.99; 0.20% row labeled for Young Savers). The Schedule of Fees effective December 1, 2026 (rev 10.9.26) still lists Personal Savings at $250 to open, $5 fee waived with a $250 average daily balance, $5 per excessive transaction over six per month.",
      "2026-12-20: the Deposit Account Rates sheet still says 'APYs are accurate as of 10/6/2025' (Personal Savings 0.10% on $0 to $99,999.99; 0.20% row labeled for Young Savers). The Schedule of Fees effective December 1, 2026 (rev 10.9.26) still lists Personal Savings at $250 to open, $5 fee waived with a $250 average daily balance, no minimum balance to earn interest, and $5 per excessive transaction over six per month. The savings page still shows the $5 fee and $250 waiver, the FAQ line about no withdrawal limit, Ocean and Presto! ATM access, and joint ownership; the online banking page still lists transfers to other banks and Zelle for checking, savings or money market holders.",
      "2026-12-27: The Deposit Account Rates sheet still says 'APYs are accurate as of 10/6/2025' (Ocean Personal Savings 0.10% / 0.10% on $0 to $99,999.99; 0.20% row labeled 'for Young Savers'). The Schedule of Fees effective December 1, 2026 (rev 10.9.26) still lists Personal Savings at $250 to open, $5 fee waived with a $250 average daily balance, no minimum balance to earn interest, and $5 per excessive transaction above six per month (footnote 6). The savings page still shows the same fee, waiver and opening deposit, Ocean and Presto! ATM access, the FAQ line that there is no limit on withdrawals alongside 'Excessive transaction limitations apply', and FDIC coverage per co-owner. The online banking page still lists transfers to accounts at other banks and Zelle for checking, savings or money market holders. No changes."
    ]
  },
  {
    "institution": "suncoast-credit-union",
    "name": "High Yield Savings",
    "url": "https://www.suncoast.com/For-You/Checking-and-Savings/Savings/High-Yield-Savings-Account",
    "asOf": "2026-11-26",
    "facts": {
      "apy": 0.25,
      "conditionalApy": 0.46,
      "condition": "Requires an open High Yield Checking account and at least $2,000 in combined monthly deposits into High Yield Checking and High Yield Savings (cash, check, external transfer or direct deposit; internal transfers do not count). The 4.50% APY applies only to the first $500.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Qualified: 4.50% APY on $0 to $500, 0.25% dividend rate on the portion above $500 (APY range 4.50% to 0.26%). Not qualified: 0.25% APY on the whole balance. Truth-in-Savings disclosure 'Last dividend declaration date: 03-04-25 rev 11-25-25'; the savings page shows 'APY accurate as of 03/18/2024'. conditionalApy 0.46 is our blended figure for a $10,000 balance from the published tiers, not a number printed by Suncoast. Regular Share savings also pays 0.25% APY (Share Rate Schedule, last dividend declaration 09/02/2025).",
      "rateAsOf": "2025-11-25",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 0,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No account limitations (Truth-in-Savings disclosure)",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Digital banking offers external account-to-account transfers to and from other U.S. institutions, and Pay a Person sends money to anyone by mobile number or email. Suncoast's pages do not mention Zelle.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://edge.sitecorecloud.io/suncoastcre57dd-suncoast-suncoastprod-d848/media/Project/suncoast/Files/Documents/Fees/High-Yield-Share-Rate-Schedule-English.pdf",
        "what": "High Yield Truth-in-Savings disclosure: tiers, qualification rules, no account limitations"
      },
      {
        "url": "https://edge.sitecorecloud.io/suncoastcre57dd-suncoast-suncoastprod-d848/media/Project/suncoast/Files/Documents/Fees/Share-Rate-Schedule.pdf",
        "what": "Share Rate Schedule: Regular Share 0.25% APY, $5 par share"
      },
      {
        "url": "https://www.suncoast.com/For-You/Checking-and-Savings/Savings/High-Yield-Savings-Account",
        "what": "High Yield Savings product page and FAQ: $0 to open, no monthly fees, $2,000 monthly deposit requirement"
      },
      {
        "url": "https://www.suncoast.com/For-You/Checking-and-Savings/Savings",
        "what": "Savings overview (APY accurate as of 03/18/2024)"
      },
      {
        "url": "https://www.suncoast.com/Why-Suncoast/About-Us/Rates-and-Fees",
        "what": "Rates and Fees page linking the rate schedules and fee schedule"
      },
      {
        "url": "https://www.suncoast.com/Why-Suncoast/Membership-Eligibility",
        "what": "Membership eligibility, joint accounts, 78 branches"
      },
      {
        "url": "https://www.suncoast.com/Contact-Us",
        "what": "Member Care Center hours"
      },
      {
        "url": "https://www.suncoast.com/Why-Suncoast/Digital-Banking",
        "what": "Pay a Person service"
      }
    ],
    "notes": [
      "2026-11-29: the High Yield Savings product page, read by direct HTTP request, still shows 4.50% APY on the first $500, no monthly fees, $0 to open and the $2,000 monthly deposit rule; the other suncoast.com pages (Savings overview, Rates and Fees, Membership Eligibility, Contact Us, Digital Banking) returned HTTP 403. The High Yield Truth-in-Savings disclosure (last dividend declaration 03-04-25 rev 11-25-25) and the Share Rate Schedule (last dividend declaration 09/02/2025) were read and match the row: 4.50% APY on $0 to $500 and 0.25% dividend rate above when qualified, 0.25% APY when not, an open High Yield Checking account plus $2,000 aggregated monthly deposits with internal transfers excluded, no account limitations, Regular Share 0.25% APY with a $5 par share. The 'APY accurate as of 03/18/2024' page date, external transfers, Pay a Person and joint accounts were not seen today and are kept from 2026-11-26.",
      "2026-12-06: the High Yield Truth-in-Savings disclosure (last dividend declaration 03-04-25 rev 11-25-25) was read again and still matches the row. suncoast.com pages (Membership Eligibility, sitemap) returned HTTP 403 to automated fetches; the product page was not re-read, so the no-monthly-fee and $0 opening facts were not seen today.",
      "2026-12-13: the High Yield Truth-in-Savings disclosure (last dividend declaration 03-04-25 rev 11-25-25) still shows 4.40% dividend rate / 4.50% APY on $0 to $500 and 0.25% above when qualified, 0.25% / 0.25% when not, an open High Yield Checking account plus $2,000 aggregated monthly deposits (internal transfers excluded), no minimum opening deposit or service-fee balance listed, and no account limitations. The High Yield Savings product page returned HTTP 403, so the no-monthly-fee and $0 opening facts were not seen on the product page today.",
      "2026-12-20: the High Yield Truth-in-Savings disclosure (last dividend declaration 03-04-25 rev 11-25-25) still shows 4.40% dividend rate / 4.50% APY on $0 to $500 and 0.25% above when qualified, 0.25% / 0.25% when not, an open High Yield Checking account plus $2,000 aggregated monthly deposits (internal transfers excluded), each rate applied only to the portion in its range, no minimum opening deposit or service-fee balance listed, and no account limitations. The Share Rate Schedule (last dividend declaration 09/02/2025) still shows Regular Share 0.25% / 0.25% with a $5 par share. The High Yield Savings product page returned HTTP 403, so the no-monthly-fee and $0 opening facts and the transfer and joint account facts on suncoast.com were not seen today.",
      "2026-12-27: The High Yield Truth-in-Savings disclosure (last dividend declaration 03-04-25 rev 11-25-25) still shows 4.40% / 4.50% APY on $0.00 to $500.00 and 0.25% on the portion above when qualified, 0.25% / 0.25% when not, an open High Yield Checking account plus $2,000 aggregated monthly deposits (internal transfers excluded), each rate applied only to its balance range, no minimum opening deposit or service-fee balance listed, a $5 par share, one account per primary member and no account limitations. The Share Rate Schedule text still shows 09/02/2025 and 0.25%. The High Yield Savings product page and the other suncoast.com pages returned HTTP 403 to both the fetch tool and the main session's curl, so the no-monthly-fee and $0 opening facts and the transfer and joint account facts on suncoast.com were not seen today and are kept. No changes."
    ]
  },
  {
    "institution": "vystar-credit-union",
    "name": "Primary Savings (membership share savings)",
    "url": "https://vystarcu.org/personal/bank/savings-accounts",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.05,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "0.05% dividend rate and APY on balances of $50 or more (Regular Savings pays the same). The rates page carries a Truth-in-Savings disclosure with 'Effective Date 1/22/2026'; no separate rates-as-of date is shown.",
      "rateAsOf": "2026-01-22",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 5,
      "minBalanceForApy": 50,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "6 withdrawals or transfers per month (savings FAQ); no excess fee listed",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online Banking External Transfers move money between VyStar and accounts at other financial institutions, and the fee schedule lists Person to Person (P2P) payments with no fee. VyStar's pages read for this row do not mention Zelle.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://vystarcu.org/personal/rates/savings-ira-hsa-rates",
        "what": "Savings rates: Primary and Regular Savings 0.05% APY, $50 minimum to earn dividends; disclosure effective 1/22/2026"
      },
      {
        "url": "https://vystarcu.org/personal/bank/savings-accounts",
        "what": "Savings product page: $5 to open, no fees, 6 withdrawals per month"
      },
      {
        "url": "https://assets.ctfassets.net/kw2oi7dtt7lh/15GlunYoDyqOCbdajKbm8L/ead2cd63d36e69dc275729c8722cba40/Fee_Schedule.pdf",
        "what": "Fee Schedule effective February 1, 2026"
      },
      {
        "url": "https://assets.ctfassets.net/kw2oi7dtt7lh/4rVJLccxdYZxNGMakFbiY7/7590f1a0c6541271199a194b4a5cc011/Member_Account_Disclosure.pdf",
        "what": "Membership Agreement and Disclosures (joint accounts, transaction limits, debit card)"
      },
      {
        "url": "https://vystarcu.org/why-join/become-a-member",
        "what": "Who can join, eligible FL and GA counties"
      },
      {
        "url": "https://vystarcu.org/contact-us",
        "what": "Contact Center hours, external transfers FAQ"
      }
    ],
    "notes": [
      "2026-11-29: the savings product page, the rates hub and the contact page redirected to a bot check (validate.perfdrive.com), and the Savings, IRA and HSA rates page loaded without its rate table. The 0.05% APY, the $50 minimum to earn dividends and the external transfers FAQ were not seen today and are kept from 2026-11-26. The rates page's Truth-in-Savings disclosure still shows 'Effective Date 1/22/2026'.",
      "2026-11-29: the Fee Schedule (effective February 1, 2026) lists Primary Savings with a $5 minimum deposit, no savings maintenance or excess withdrawal fee, and free Person to Person (P2P) payments. The Membership Agreement and Disclosures (July 1, 2025) offers joint accounts, limits savings to six transfers and withdrawals per month (reclassification or closure if exceeded, no fee), and says the Visa Debit Card can withdraw from savings at ATMs, so atmAccess is now true.",
      "2026-12-06: the savings product page again redirected to a bot check (validate.perfdrive.com) and the Savings, IRA and HSA rates page again loaded without its rate table (Truth-in-Savings 'Effective Date 1/22/2026' still shown). The Fee Schedule (effective February 1, 2026) still lists a $5 minimum deposit in Primary Savings, no savings fees and free P2P. The 0.05% APY is kept from 2026-11-26.",
      "2026-12-13: the savings product page redirected to a bot check (validate.perfdrive.com) and the Savings, IRA and HSA rates page loaded without its rate table (Truth-in-Savings 'Effective Date 1/22/2026' still shown). The Fee Schedule (effective February 1, 2026) still lists a $5 minimum deposit in Primary Savings, no savings maintenance or excess withdrawal fee, and free Person to Person (P2P) payments. The 0.05% APY is kept from 2026-11-26.",
      "2026-12-20: the savings product page redirected to a bot check (validate.perfdrive.com) and the Savings, IRA and HSA rates page loaded without its rate table (Truth-in-Savings 'Effective Date 1/22/2026' and 'Open a free savings account with as little as $5' still shown). The Fee Schedule (effective February 1, 2026) still lists a $5 minimum deposit in Primary Savings, no savings maintenance or excess withdrawal fee, and free Person to Person (P2P) payments. The 0.05% APY, $50 minimum to earn dividends and 6 per month limit were not seen today and are kept from 2026-11-26.",
      "2026-12-27: Read through the main session's curl fetches (the fetch tool still gets the validate.perfdrive.com bot check). The Savings, IRA and HSA rates page data shows Primary Savings and Regular Savings at 0.05% dividend rate / 0.05% APY with 'Effective Date 1/22/2026'. The savings page still says 'Open a fee-free account with as little as $5', 'Earn competitive dividends on balances of $50 or more', access to 55,000+ no-fee ATMs, and that savings is limited to six withdrawals or transfers per month. The contact page FAQ still describes External Transfers between VyStar and other financial institutions in online and mobile banking. The Fee Schedule (effective February 1, 2026) still lists a minimum $5 deposit in Primary Savings, Person to Person (P2P) payments, and no savings maintenance or excess withdrawal fee. The Membership Agreement and Disclosures still limit savings to six transfers and withdrawals per month, let the card make deposits to and withdraw from savings, and provide joint accounts. No changes."
    ]
  },
  {
    "institution": "midflorida-credit-union",
    "name": "High Five Savings",
    "url": "https://www.midflorida.com/personal/savings/high-five-savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.99,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Tiered: 5.00% APY (4.889% dividend rate) on balances up to $2,000, and 0.01% on the portion above $2,000. apy 0.99 is the blended APY for a $10,000 balance, computed with the blended-rate formula printed on the product page, not a number MIDFLORIDA prints. Product page APY accurate as of December 1, 2026; the Account Rates page shows the same rates with an effective date equal to the date it is read.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 10,
      "waive": "balance",
      "waiveBalance": 100,
      "feeWaiver": "Maintain an average daily balance of at least $100",
      "minOpen": 100,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "Not stated",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Linked Accounts in online and mobile banking moves money to and from accounts at other financial institutions (usually 1 to 3 business days; holds may apply). Zelle is available in online banking and the MIDFLORIDA app.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.midflorida.com/rates/accounts",
        "what": "Account Rates (effective date shown equals the read date): High Five, High Yield Savings, Extreme Yield, Regular Savings"
      },
      {
        "url": "https://www.midflorida.com/personal/savings/high-five-savings",
        "what": "High Five Savings product page: tiers, APY accurate as of December 1, 2026, blended-APY formula, $100 minimum, $10 fee, one per member, online only"
      },
      {
        "url": "https://www.midflorida.com/personal/savings/high-yield-savings",
        "what": "High Yield Savings (alternative): 3.00% APY, $25,000 to open, $30 fee"
      },
      {
        "url": "https://www.midflorida.com/resources/account-details/consumer-fees",
        "what": "Consumer fee schedule effective October 1, 2026"
      },
      {
        "url": "https://www.midflorida.com/about-us/service-area",
        "what": "Field of membership: 59 Florida counties"
      },
      {
        "url": "https://www.midflorida.com/locations",
        "what": "Branch locator; individual branch pages listed in midflorida.com/sitemap.xml"
      },
      {
        "url": "https://www.midflorida.com/services/online-banking/linked-and-external-accounts",
        "what": "Linked Accounts transfers to other institutions"
      },
      {
        "url": "https://www.midflorida.com/services/online-banking/zelle",
        "what": "Zelle"
      }
    ],
    "notes": [
      "2026-12-06: the Account Rates page's 'Rates effective' date matched the date of each read (11/29/2026 on 2026-11-29, 12/06/2026 on 2026-12-06), so rateAsOf uses the product page's 'APY accurate as of December 1, 2026'.",
      "2026-12-13: the Account Rates page again showed 'Rates effective 12/13/2026', the date of the read, with the same High Five rates (4.889% / 5.00% to $2,000, 0.010% above).",
      "2026-12-20: the High Five Savings page still shows 4.89% dividend rate / 5.00% APY up to $2,000 and 0.01% above, APY accurate as of December 1, 2026, the blended-APY formula, $100 to open, $10 monthly fee waived with a $100 average daily balance and one account per primary member. The Account Rates page again showed 'Rates effective 12/20/2026', the date of the read, with the same rates (4.889% / 5.00%, 0.010% above). Blended at $10,000 is still 0.99%. The consumer fee schedule (effective October 1, 2026) still lists the $10 High Five fee and no excess withdrawal fee; Linked Accounts still moves money to and from other institutions in 1 to 3 business days.",
      "2026-12-27: The High Five Savings page still shows 4.89% dividend rate / 5.00% APY on balances up to $2,000 and 0.01% above, APY accurate as of December 1, 2026, the blended-APY formula, $100 to open, the $10 monthly fee waived with a $100 average daily balance, one account per primary member and online-only opening. The Account Rates page showed 'Rates effective 12/27/2026', the date of the read, with the same rates (4.889% / 5.00% to $2,000, 0.010% above). The consumer fee schedule (effective October 1, 2026) still lists the $10 High Five fee and no excess withdrawal fee. Linked Accounts still moves money to and from other institutions in 1 to 3 business days; Zelle works with checking or savings. Blended at $10,000 is still 0.99%. No changes."
    ]
  },
  {
    "institution": "founders-federal-credit-union",
    "name": "Regular Savings Account",
    "url": "https://www.foundersfcu.com/savings-accounts",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.10% dividend rate and 0.10% APY on the dividend rates page, rates effective as of December 24, 2026. Dividends compound and credit monthly. Loyalty Select pays 4.07% APY but cannot take member deposits (it is funded only by Founders loyalty programs, with Edge Up round-ups capped at $100 a month), so it is excluded. Money Market Plus is a money market and is excluded.",
      "rateAsOf": "2026-12-24",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No monthly service fee with eStatements; accounts without eStatements are charged $2 for each periodic statement by mail. Fee schedule lists a $25 monthly dormant fee after 21 months with no member activity.",
      "minOpen": 5,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No savings withdrawal limit or excess withdrawal fee stated on the pages read; the product page says withdrawals at Founders ATMs are unlimited at no charge",
      "externalTransfers": true,
      "instantTransfers": null,
      "transferNotes": "Founders Online lets members link external accounts for electronic transfers. Founders Pay sends money only to other Founders members by account number; no Zelle mention found on the pages read.",
      "atmAccess": true,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.foundersfcu.com/dividend-rates",
        "what": "Dividend rates page: Regular Savings 0.10% APY, $5 opening deposit, monthly compounding, Rates Effective November 25, 2026, Loyalty Select and Money Market Plus rates"
      },
      {
        "url": "https://www.foundersfcu.com/savings-accounts",
        "what": "Product page: $5 minimum deposit, no monthly fee with eStatements, $2 mailed statement charge, unlimited Founders ATM withdrawals, CO-OP ATMs, joint owner, additional savings accounts"
      },
      {
        "url": "https://www.foundersfcu.com/loyalty-products-terms-and-conditions",
        "what": "Loyalty Select terms: members cannot make deposits into the account"
      },
      {
        "url": "https://www.foundersfcu.com/truth-savings-rates-and-fees-schedule",
        "what": "Rates and fees schedule as of November 24, 2026: dormant fee, statement by mail fee, ATM fees"
      },
      {
        "url": "https://www.foundersfcu.com/founders-online",
        "what": "Online banking: external transfers, mobile deposit, Founders Pay"
      },
      {
        "url": "https://www.foundersfcu.com/founders-pay",
        "what": "Founders Pay sends money only to other Founders members"
      },
      {
        "url": "https://www.foundersfcu.com/contact-information",
        "what": "Member Care phone, Call 24 line, Rock Hill Center has no teller or ATM services"
      },
      {
        "url": "https://www.foundersfcu.com/founders-locations-county",
        "what": "Branch list by county and office hours"
      },
      {
        "url": "https://www.foundersfcu.com/locations",
        "what": "Locations page: 49 offices across the Carolinas"
      }
    ],
    "notes": [
      "Membership eligibility is not published on the Founders site (the Become a Member link goes to an application app that did not render), so membership is left null.",
      "The Regular Savings Account is the primary share account that establishes membership; the product page says it requires a credit evaluation.",
      "Withdrawal limits and any excess withdrawal fee for savings are not stated on the pages read.",
      "Cash deposits are inferred from the branch offices offering teller service (the contact page names Rock Hill Center as the one site without teller service); no page states cash deposits to savings directly.",
      "Membership is taken from the field of membership in Founders' federal charter, as reported in RAVEN's Founders deep dive (/blog/founders-credit-union-mill-town); foundersfcu.com's membership pages refused automated reads on 2026-11-26.",
      "2026-12-13: the dividend rates page, savings product page and truth-in-savings schedule returned HTTP 403 to automated fetches; all facts are kept from 2026-12-06.",
      "2026-12-20: read with curl (WebFetch gets 403). Dividend rates page: Regular Savings 0.10% dividend rate and 0.10% APY, $5.00 to open, effective as of December 17, 2026 (was December 11). Savings page: no monthly service fees with eStatements, unlimited withdrawals at Founders ATMs, additional savings accounts. Truth-in-savings and fee schedule: $2 per statement by mail, $25 monthly dormant fee, $32 savings insufficient funds fee for items over $3.",
      "2026-12-27: foundersfcu.com returned HTTP 403 to the fetch tool (dividend rates page); no facts could be re-read here, so all facts are kept from 2026-12-20 pending a curl read.",
      "2026-12-27: main session read the dividend rates page with curl (rates effective as of December 24, 2026: Regular Savings 0.10% APY, $5.00 to open), the savings page ($5 minimum, no monthly service fees with eStatements, unlimited withdrawals at Founders ATMs, additional savings accounts in Founders Online) and the truth-in-savings rates and fees schedule (as of December 24, 2026). Rate unchanged; rateAsOf 2026-12-17 -> 2026-12-24."
    ]
  },
  {
    "institution": "allsouth-federal-credit-union",
    "name": "Membership Savings",
    "url": "https://www.allsouth.org/membership-savings/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.2,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.20% dividend rate and 0.20% APY on the rates page, Rates effective as of December 1, 2026, with a $100 minimum average daily balance to earn the APY. Super Saver and Savings (Secondary) pay the same 0.20%. Premium Checking pays more but is a checking account; Money Market is a money market. Both are excluded.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No monthly maintenance fee. Fee schedule lists a $10 monthly dormant fee after 12 months with no activity and a $10 fee if the membership savings account is closed within 90 days of opening.",
      "minOpen": 10,
      "minBalanceForApy": 100,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No more than six preauthorized, automatic or telephone transfers per month (Truth-in-Savings disclosure); the limits do not apply at a branch, by mail or at any ATM. Going over may bring a fee or account closure, but the fee schedule lists no amount.",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and Mobile Banking can transfer between AllSouth accounts and accounts at other financial institutions. Zelle is available in Online and Mobile Banking; the Zelle page says you choose a deposit account at enrollment but does not say whether savings can be used.",
      "atmAccess": null,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.allsouth.org/rates/",
        "what": "Rates page: Membership Savings 0.20% APY, $100 minimum average daily balance, rates effective as of December 1, 2026"
      },
      {
        "url": "https://www.allsouth.org/membership-savings/",
        "what": "Product page: $10 opening deposit and minimum balance, 0.20% APY at $100 average daily balance, no monthly maintenance fee, joint members"
      },
      {
        "url": "https://www.allsouth.org/bank/savings/",
        "what": "Savings comparison: Membership Savings, Super Saver, Christmas Club, Cookie Jar Club"
      },
      {
        "url": "https://www.allsouth.org/fee-schedule/",
        "what": "Fee schedule effective January 28, 2026: dormant savings fee, early closing fee, ATM fees"
      },
      {
        "url": "https://www.allsouth.org/wp-content/uploads/2022/06/Membership_Disclosure_Booklet.pdf",
        "what": "Membership disclosure booklet: six-transfer limit, $10 membership share, joint accounts, dividend rate may change quarterly"
      },
      {
        "url": "https://www.allsouth.org/bank/online-and-mobile-banking/",
        "what": "Online and Mobile Banking: transfers to accounts at other financial institutions"
      },
      {
        "url": "https://www.allsouth.org/bank/zelle/",
        "what": "Zelle in Online and Mobile Banking"
      },
      {
        "url": "https://www.allsouth.org/faqs/",
        "what": "Night deposit for cash and checks at branches with a drive-thru"
      },
      {
        "url": "https://www.allsouth.org/contact-us/",
        "what": "Call Center phone numbers and 24/7 lost card line"
      },
      {
        "url": "https://www.allsouth.org/open-new-account/",
        "what": "Membership eligibility and partner associations"
      },
      {
        "url": "https://www.allsouth.org/locations/",
        "what": "Branch locator: 21 South Carolina branches"
      }
    ],
    "notes": [
      "Membership requires the Membership Savings account with a $10 deposit, and $10 must stay in it.",
      "Call Center hours are labeled business hours on the contact page, but the times are not published.",
      "2026-12-06: the disclosure booklet sits under a 2022 upload path, but its back cover is marked 2-2025; it is the only Truth-in-Savings text linked from the disclosures page.",
      "ATM access to savings is not stated directly; the booklet only says transfer limits do not apply at an ATM.",
      "No excess withdrawal fee amount is listed in the fee schedule.",
      "2026-12-20: Re-read the rates page, Membership Savings page, fee schedule (effective January 28, 2026) and online and mobile banking page. 0.20% APY at a $100 average daily balance (rates effective December 1, 2026), $10 to open, no maintenance fee, $10 dormant and early closing fees, and external transfers unchanged. Corrected the rates page source description, which said November 1.",
      "2026-12-27: Re-read the rates page, Membership Savings page, fee schedule (effective January 28, 2026), online and mobile banking page and Zelle page. 0.20% APY at a $100 average daily balance (rates effective December 1, 2026), $10 to open, no maintenance fee, joint members, $10 dormant and early closing fees, no excess withdrawal fee listed, external transfers and Zelle unchanged. The Membership Disclosure Booklet PDF could not be read as text, so the six-transfer limit was not re-confirmed.",
      "2026-12-27: main session read the Membership Disclosure Booklet PDF: savings and money market accounts allow no more than six preauthorized, automatic, telephone or Internet transfers and withdrawals per month, and going over may bring a fee or account closure. Unchanged."
    ]
  },
  {
    "institution": "palmetto-citizens-federal-credit-union",
    "name": "Prime Share (Savings)",
    "url": "https://www.palmettocitizens.org/personal/savings/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.25,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.25% dividend rate and 0.25% APY on balances of $100 or more; the rates page says savings APYs and dividend rates are accurate as of October 1, 2026. Dividends are paid quarterly. Money Market and Premium Money Market are money markets and are excluded.",
      "rateAsOf": "2026-10-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No minimum balance fee on Prime Share (the rates page shows a $0 minimum balance to avoid a fee). The fee schedule lists a $3 monthly statement mailing fee for personal accounts (no cost for ages 17 and under or 65 and older), a $5 monthly dormant fee after 12 months inactive, and a $15 fee for closing within 90 days.",
      "minOpen": 5,
      "minBalanceForApy": 100,
      "withdrawalsPerMonth": 2,
      "excessWithdrawalFee": 3,
      "withdrawalLimit": "Excessive withdrawal fee of $3 for each withdrawal over 2 per month",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Digital banking transfers between Palmetto Citizens accounts, to your accounts at other financial institutions, to other members, and to anyone else by email address or mobile phone number. The pages read do not name the person-to-person service.",
      "atmAccess": true,
      "subAccounts": true,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.palmettocitizens.org/rates/",
        "what": "Rates page: Prime Share 0.25% APY at $100+, accurate as of October 1, 2026; fee schedule: $5 par value, excessive withdrawal fee, dormant fee, early closing fee, statement mailing fee, ATM fees"
      },
      {
        "url": "https://www.palmettocitizens.org/personal/savings/",
        "what": "Savings page: $5 to open, additional savings accounts, quarterly dividends on $100+, phone hours"
      },
      {
        "url": "https://www.palmettocitizens.org/accounts/",
        "what": "Account access: external transfers, member transfers, transfers by email or mobile number, ATM and branch access"
      },
      {
        "url": "https://www.palmettocitizens.org/other/",
        "what": "Free coin counting machines for members at each office"
      },
      {
        "url": "https://www.palmettocitizens.org/locations/",
        "what": "Branch list (15 SC, 4 GA), branch and drive-thru hours, phone numbers"
      },
      {
        "url": "https://www.palmettocitizens.org/team/",
        "what": "Membership eligibility"
      }
    ],
    "notes": [
      "Membership requires the share savings account with $5 par value, which must stay in savings.",
      "Joint ownership is not stated on the pages read.",
      "Cash deposits are inferred from the branches and the free coin counting machines at each office; no page states cash deposits to savings directly.",
      "2026-12-20: Re-read the rates and fee page, savings page and account access page. Prime Share 0.25% APY at $100 or more (accurate as of October 1, 2026), $5 par value, $3 fee over 2 withdrawals a month, $3 statement mailing fee, $5 dormant fee, $15 early closing fee and external and email/mobile transfers unchanged.",
      "2026-12-27: Re-read the rates and fee page, savings page and account access page. Prime Share 0.25% APY at $100 or more (accurate as of October 1, 2026), $5 par value, $3 fee over 2 withdrawals a month, $3 statement mailing fee, $5 dormant fee, $15 early closing fee, additional savings accounts and external and email/mobile transfers unchanged."
    ]
  },
  {
    "institution": "sharonview-federal-credit-union",
    "name": "High-Yield Savings Account",
    "url": "https://www.sharonview.org/banking/savings/high-yield-savings-account",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.05,
      "conditionalApy": 3.2,
      "condition": "Each calendar month, keep a $100 average daily balance and receive at least $100 in aggregate ACH deposits into the account",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "3.15% dividend rate and 3.20% APY on average daily balances from $100 to $100,000 when the monthly requirements are met; 0.05% APY if they are not. A $10,000 balance sits in the $100 to $100,000 tier, so no blending is needed. The rates page says dividend rates and APYs are accurate as of December 1, 2026 (its footnote still says APY current as of November 18, 2026); the product page says accurate as of August 1, 2026, with the same rates. The Regular Share pays 0.05% APY with no condition.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No monthly maintenance fee. The fee schedule lists a $10 monthly paper statement fee, a $20 monthly inactivity fee after 12 months without activity, and a $5 fee for closing within 90 days.",
      "minOpen": 100,
      "minBalanceForApy": 100,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": 25,
      "withdrawalLimit": "$25 fee for each withdrawal over six per month",
      "externalTransfers": true,
      "instantTransfers": null,
      "transferNotes": "The fee schedule lists external transfers in and out (free under $2,500 standard delivery, $3 outgoing over $2,500, $5 next business day). No Zelle or person-to-person service found on the pages read.",
      "atmAccess": false,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": null
    },
    "sources": [
      {
        "url": "https://www.sharonview.org/resources/rates-fees/savings-rates-checking-rates",
        "what": "Rates page: High-Yield Savings tiers and APYs, requirements, $100 to open, current as of November 18, 2026, Regular Share rate"
      },
      {
        "url": "https://www.sharonview.org/banking/savings/high-yield-savings-account",
        "what": "Product page: 3.20% APY, ACH deposit requirement, no monthly maintenance fee, $100 minimum, no debit card access, excess withdrawal fee"
      },
      {
        "url": "https://www.sharonview.org/banking/savings/savings-accounts",
        "what": "Regular share: $5 deposit opens membership"
      },
      {
        "url": "https://www.sharonview.org/resources/rates-fees/fee-schedule",
        "what": "Fee schedule effective November 1, 2025: excessive withdrawal, paper statement, inactivity, early closure, external transfer fees"
      },
      {
        "url": "https://www.sharonview.org/resources/join-us/eligibility",
        "what": "Membership eligibility"
      },
      {
        "url": "https://www.sharonview.org/about/locations",
        "what": "Branch locator: 15 branches (5 SC, 10 NC)"
      },
      {
        "url": "https://www.sharonview.org/about/get-in-touch/contact-us",
        "what": "Phone numbers and weekday hours"
      }
    ],
    "notes": [
      "Membership is opened with a Regular Share savings account and a $5 deposit; the High-Yield Savings Account needs its own $100 opening deposit.",
      "The account does not permit debit card access, so atmAccess is false.",
      "Joint accounts, sub-accounts and cash deposits are not stated on the pages read.",
      "2026-12-20: Re-read the rates page, High-Yield Savings product page and fee schedule (effective November 1, 2025). 3.20% APY from $100 to $100,000 with the $100 average balance and $100 ACH requirements, 0.05% otherwise (accurate as of December 1, 2026), $100 to open, no debit card access, $25 fee over six withdrawals a month, and external transfer fees unchanged.",
      "2026-12-27: Re-read the rates page, High-Yield Savings product page and fee schedule (effective November 1, 2025). 3.20% APY from $100 to $100,000 with the $100 average balance and $100 ACH requirements, 0.05% otherwise (accurate as of December 1, 2026; footnote still November 18, 2026), $100 to open, no maintenance fee, no debit card access, $25 fee over six withdrawals a month, and external transfer fees unchanged."
    ]
  },
  {
    "institution": "state-employees-credit-union",
    "name": "Share Account",
    "url": "https://www.ncsecu.org/accounts/savings/share.html",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.25,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.25% dividend rate and 0.25% APY on the Share and Deposit Account Rates page and rate summary PDF, rates as of 10/1/26. Variable; may change daily. Dividends accrue when the balance is greater than zero, compound daily and are paid monthly.",
      "rateAsOf": "2026-10-01",
      "monthlyFee": 1,
      "waive": "easy",
      "waiveBalance": null,
      "feeWaiver": "$1 monthly maintenance fee if the balance is below $25 on the statement cut-off date; a $25 balance must be kept to retain membership.",
      "minOpen": 25,
      "minBalanceForApy": 0.01,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No count limit stated; the product page advertises unlimited transfers between SECU accounts and the fee schedule lists no excess-withdrawal fee",
      "externalTransfers": true,
      "instantTransfers": false,
      "transferNotes": "Share Accounts are not eligible for ACH withdrawals or debits. Member Access transfers move money between SECU accounts and to other SECU members in real time (Member-to-Member). Outgoing wires can be sent from a Share Account at a branch or through Member Services ($15 domestic). No Zelle or external ACH transfer service found on the pages read.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.ncsecu.org/rates-fees/account-rates.html",
        "what": "Rates page: Share 0.25% / 0.25% APY, rates as of 10/1/26, accrual and minimum balance disclosures"
      },
      {
        "url": "https://www.ncsecu.org/content/dam/ncsecu/pdfs/rates/SECUShareAndDepositAccountRateSummary.pdf",
        "what": "Rate summary PDF as of October 1, 2026: Share $25 minimum, 0.25% APY"
      },
      {
        "url": "https://www.ncsecu.org/accounts/savings/share.html",
        "what": "Product page: $25 opening deposit, $1 fee below $25, unlimited internal transfers, ATM and branch access, no ACH withdrawals"
      },
      {
        "url": "https://www.ncsecu.org/rates-fees/account-fees.html",
        "what": "Fee schedule: $1 Share monthly maintenance fee charged if below minimum on statement date, outgoing domestic wire $15"
      },
      {
        "url": "https://www.ncsecu.org/accounts/services/transfer-funds.html",
        "what": "Transfers between SECU accounts and to other members, no fee"
      },
      {
        "url": "https://www.ncsecu.org/services/member-access.html",
        "what": "Member-to-Member real-time transfers in Member Access"
      },
      {
        "url": "https://www.ncsecu.org/accounts/services/wire-transfer.html",
        "what": "Wires can be sent from a Share Account via branch or Member Services"
      },
      {
        "url": "https://www.ncsecu.org/content/dam/ncsecu/pdfs/account-disclosures/AccountRulesAndRegulations.pdf",
        "what": "Account Rules and Regulations: joint accounts"
      },
      {
        "url": "https://www.ncsecu.org/join.html",
        "what": "Membership eligibility, in-person or mail joining, $25 share deposit, 275 branch locations"
      },
      {
        "url": "https://www.ncsecu.org/contact-us.html",
        "what": "Member Services Support 24/7 helpline, branch hours, live chat"
      },
      {
        "url": "https://www.ncsecu.org/accounts/savings/summer-cash.html",
        "what": "Summer Cash Account limited to certain school system employees via payroll"
      },
      {
        "url": "https://locations.ncsecu.org/",
        "what": "Branch locator: 275 locations in North Carolina"
      }
    ],
    "notes": [
      "Membership is limited to the field of membership described on the join page; new members open the Share Account at a branch or by mail.",
      "The $25 opening deposit is the membership share; a $25 balance must stay in the Share Account.",
      "Summer Cash (3.75% APY) was not used: it is open only to school system employees paid 9, 10 or 11 months a year and is funded by payroll. Holiday Cash Club pays the same 0.25% as the Share Account. Money Market Share and Share Term Certificates are excluded by the method.",
      "instantTransfers set to false: SECU offers real-time Member-to-Member transfers only within SECU; no Zelle, RTP or FedNow service found.",
      "externalTransfers true only because outgoing wires can be sent from a Share Account; there are no online or ACH transfers to other banks from this account.",
      "subAccounts not stated on the pages read.",
      "2026-12-20: rates page still shows Share Account 0.25% / 0.25% APY, rates as of 10/1/26. Product page unchanged ($25 to open, $1 fee below $25 on the statement cut-off date, unlimited transfers between SECU accounts, ATM and branch access, not eligible for ACH withdrawals). Fee page still lists $1 Share fee, $15 outgoing domestic wire and no excess-withdrawal fee.",
      "2026-12-27: rates page still shows Share Account 0.25% / 0.25% APY, rates as of 10/1/26. Product page unchanged ($25 to open, $1 fee below $25 on the statement cut-off date, unlimited transfers between SECU accounts, ATM and branch access, not eligible for ACH withdrawals). Fee page still lists $1 Share fee, $15 outgoing domestic wire and no excess-withdrawal fee. Transfer page: Funds Transfer Service only to SECU accounts, real-time transfers to other members, external accounts only by wire; wire page still allows wires from a Share Account at a branch or through Member Services."
    ]
  },
  {
    "institution": "civic-federal-credit-union",
    "name": "Select Savings Account",
    "url": "https://www.civicfcu.org/bank/savings/select-savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.25,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.25% rate and 0.25% APY on the rates page, personal savings section Effective Date: 11/03/2026. APY applies to a minimum balance of $1; dividends compound daily and are paid monthly.",
      "rateAsOf": "2026-11-03",
      "monthlyFee": 1,
      "waive": "easy",
      "waiveBalance": null,
      "feeWaiver": "$1 fee each month the balance falls below $5. Fee schedule also lists a $5 monthly inactive account fee after 18 months of inactivity, which does not apply if you have logged into online banking within the last 18 months.",
      "minOpen": 5,
      "minBalanceForApy": 1,
      "withdrawalsPerMonth": 10,
      "excessWithdrawalFee": 1,
      "withdrawalLimit": "Fee schedule charges $1 per transaction starting with the 11th transaction in a calendar month on Savings and Money Market accounts; the product page says funds are available with no restrictions",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Product page: you can use Zelle and make external transfers from your Select Savings Account in the Civic app. No external transfer fee listed. Overdraft transfers from savings cost $0.50.",
      "atmAccess": true,
      "subAccounts": true,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.civicfcu.org/rates",
        "what": "Rates page: Select Savings 0.25% / 0.25% APY, Steady Save 0.40%, effective 11/03/2026"
      },
      {
        "url": "https://www.civicfcu.org/bank/savings/select-savings",
        "what": "Product page: $5 opening deposit, $1 fee below $5, Zelle and external transfers, debit card on request, multiple accounts, joint holder"
      },
      {
        "url": "https://www.civicfcu.org/fees",
        "what": "Fee schedule: $1 below $5, $1 per transaction from the 11th per month, inactive fee, ATM fee reimbursement"
      },
      {
        "url": "https://www.civicfcu.org/bank/savings/steady-save-savings-account",
        "what": "Steady Save terms: funds held until set distribution dates"
      },
      {
        "url": "https://www.civicfcu.org/bank/savings/savings-overview",
        "what": "Savings FAQ: debit card access for savings-only members, multiple account types"
      },
      {
        "url": "https://www.civicfcu.org/why-civic",
        "what": "Field of membership"
      },
      {
        "url": "https://www.civicfoundationnc.org/friends",
        "what": "Friend of the Civic Foundation: $15 annual donation plus $25 membership deposit"
      },
      {
        "url": "https://www.civicfcu.org/faq-library",
        "what": "Experience Center available 24/7, chat hours, membership FAQs, conflicting $5 and $25 minimums"
      },
      {
        "url": "https://www.civicfcu.org/contact-us",
        "what": "Experience Center phone number"
      },
      {
        "url": "https://www.civicfcu.org/locations/raleigh-branch",
        "what": "Branch hours"
      },
      {
        "url": "https://www.civicfcu.org/services/transfers-payments/add-cash-barcode",
        "what": "Fee-free cash deposits to Civic accounts at retailers"
      },
      {
        "url": "https://www.civicfcu.org/locations/branches",
        "what": "Branch list: 11 branches, all in NC"
      }
    ],
    "notes": [
      "Select Savings is the membership account. The product page and some FAQs give a $5 minimum opening deposit, while other FAQs and the Civic Foundation page give $25; $5 is used for minOpen.",
      "Steady Save Savings (0.40% APY) was not used: funds are held until fixed distribution dates in March and October, and other withdrawals require contacting Civic, so it works like a club account rather than a regular savings account. Money Market and Choice Money Market accounts are excluded by the method.",
      "withdrawalsPerMonth is 10 based on the fee schedule's per-transaction fee from the 11th transaction; the fee schedule says transaction, not only withdrawal.",
      "Support: Civic's FAQ library says the Experience Center and its representatives are available 24/7, including holidays; the contact page itself lists no hours.",
      "jointAccounts true: the product page requires an adult joint account holder on minor accounts; adult joint ownership terms were not read in an account agreement.",
      "Fee schedule shows no effective date.",
      "2026-12-20: rates page still shows Select Savings 0.25% / 0.25% APY, effective 11/03/2026, $5 to open. Product page unchanged ($1 fee below $5, Zelle and external transfers, debit card on request, multiple accounts allowed); fee schedule unchanged ($1 per transaction from the 11th per month, $5 inactive fee after 18 months, $0.50 overdraft transfer). The $1 minimum balance to obtain the APY did not appear in the rendered rates page text today, so minBalanceForApy is kept from the prior read.",
      "2026-12-27: rates page loaded today and still shows Select Savings 0.25% / 0.25% APY, $5 to open, effective 11/03/2026. Product page unchanged ($5 to open, $1 fee each month below $5, APY applies to a minimum balance of $1, funds available with no restrictions, Zelle and external transfers in the Civic app, debit card on request for savings-only members, multiple accounts allowed, adult joint holder on minor accounts). Fee schedule unchanged ($1 per transaction from the 11th in a calendar month, $5 inactive fee after 18 months, $0.50 overdraft transfer, no external transfer fee). Savings overview still allows a debit card for savings-only members and as many savings accounts as needed; barcode cash deposits at retailers still fee-free."
    ]
  },
  {
    "institution": "self-help-credit-union",
    "name": "Savings Account",
    "url": "https://www.self-help.org/personal/checking-savings-loans/savings/personal-savings",
    "asOf": "2026-11-26",
    "facts": {
      "apy": 0.3,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate, 0.30% APR and 0.30% APY for Savings Account on the account rates page, rates effective as of November 1, 2026. No minimum balance to earn dividends per the product page.",
      "rateAsOf": "2026-11-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 5,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": 1,
      "withdrawalLimit": "Up to 6 preauthorized, automatic, telephone or online banking transfers per statement period; $1 each after 6 per month, not to exceed $10. Transfers to your own Self-Help accounts and ATM, mail or in-person withdrawals do not count.",
      "externalTransfers": true,
      "instantTransfers": false,
      "transferNotes": "The new online and mobile banking platform lists external transfers and member-to-member transfers among its features. Zelle is described as coming soon, not yet available. Outgoing domestic wire $15.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.self-help.org/rates/account-rates",
        "what": "Account rates: Savings Account 0.30% / 0.30% APY, effective November 1, 2026"
      },
      {
        "url": "https://www.self-help.org/rates",
        "what": "Charter split: Self-Help Credit Union serves FL, GA, NC, SC and VA; Self-Help FCU serves CA, CT, IL, WA and WI"
      },
      {
        "url": "https://www.self-help.org/personal/checking-savings-loans/savings/personal-savings",
        "what": "Product page: $5 opening deposit, no minimum balance, nationwide ATM access"
      },
      {
        "url": "https://www.self-help.org/getContentAsset/54a573f7-6a4b-4bbe-9795-2f5190f257ee/c03b315a-46e9-462a-9072-f0e24631b193/SHCU-Fee-Schedule-October-2025_ENG.pdf?language=en",
        "what": "Self-Help CU fee schedule effective October 1, 2025: no savings monthly fee, $1 excess transactions after 6 (max $10), dormant fee, wire fee"
      },
      {
        "url": "https://www.self-help.org/getContentAsset/00789b44-704d-4d21-bdcd-1a28350ccecb/c03b315a-46e9-462a-9072-f0e24631b193/SHCU-Consumer-Account-Agreement-7-1-2025.pdf?language=en",
        "what": "Self-Help CU account agreement and Truth-in-Savings: $5 par value share, savings transfer limitations, joint accounts"
      },
      {
        "url": "https://www.self-help.org/disclosures/fees",
        "what": "Web fee schedule (same savings fees)"
      },
      {
        "url": "https://www.self-help.org/personal/checking-savings-loans/savings/safe-home-savings",
        "what": "SAFE Home Savings limited to Equity Boost home loan borrowers"
      },
      {
        "url": "https://www.self-help.org/digital-experience-upgrades-cu",
        "what": "New digital banking for FL, GA, NC, SC and VA members: external and member-to-member transfers, Zelle coming soon"
      },
      {
        "url": "https://www.self-help.org/personal/join-us/how-to-become-a-member",
        "what": "Membership eligibility, join at a branch, member service center 24/7 statement"
      },
      {
        "url": "https://www.self-help.org/member-services-contacts",
        "what": "Member Support phone (800) 966-7353 for GA, FL, SC, NC and VA"
      },
      {
        "url": "https://www.self-help.org/personal/services-support/member-support-center/banking-faqs",
        "what": "24/7 automated audio banking"
      },
      {
        "url": "https://www.self-help.org/personal/services-support/branch-atm-locations/north-carolina-branches",
        "what": "NC branch list and hours"
      },
      {
        "url": "https://www.self-help.org/personal/services-support/branch-atm-locations/south-carolina-branches",
        "what": "SC branch list: 5"
      },
      {
        "url": "https://www.self-help.org/personal/services-support/branch-atm-locations/georgia-branches",
        "what": "GA branch list: 1"
      },
      {
        "url": "https://www.self-help.org/personal/services-support/branch-atm-locations/florida-branches",
        "what": "FL branch list: 10"
      }
    ],
    "notes": [
      "Charter: Self-Help Credit Union (state-chartered, routing 253184841) is the charter that serves North Carolina consumers; Self-Help Federal Credit Union serves CA, CT, IL, WA and WI. Rates, fee schedule and account agreement used here are Self-Help Credit Union documents.",
      "Membership requires a $5 par value share, which can be held in any savings, checking or certificate account; the $5 Savings Account opening deposit covers it.",
      "Dormant account fee: $10 quarterly after 12 months of inactivity unless the combined balance is $100 or more and there is activity; not counted as a monthly fee.",
      "supportLevel unknown: the join page says the member service center is available 24/7, but the only 24/7 service described elsewhere is automated audio banking; live-agent hours are not stated.",
      "Club Account (0.30%) and Youth Savings (0.30%) pay the same rate; Money Market, IRA savings and certificates are excluded by the method.",
      "The site blocks automated fetches; pages were read in a browser.",
      "subAccounts not stated on the pages read.",
      "2026-12-13: the account rates page returned HTTP 403 to automated fetches (the site blocks automated access), so the 0.30% APY and terms could not be re-read; facts kept from 2026-11-26.",
      "2026-12-20: the account rates page and the Savings product page returned HTTP 403, so the 0.30% APY, rate date, opening deposit and ATM terms could not be re-read; facts kept from 2026-11-26. The fee schedule PDF (effective October 1, 2025) was read and is unchanged: no savings monthly fee, $1 per ACH or transfer after 6 per month (not to exceed $10), $10 quarterly dormant fee, $15 outgoing domestic wire.",
      "2026-12-27: the account rates page and the Savings product page still return HTTP 403, so the 0.30% APY, rate date, $5 opening deposit and ATM terms could not be re-read; facts kept from 2026-11-26. The fee schedule PDF effective October 1, 2025 (decoded) is unchanged: no savings monthly fee, $1 per ACH or transfer after 6 per month (not to exceed $10), $10 quarterly dormant fee after 12 months of inactivity (avoided with activity and a $100 combined balance), $15 outgoing domestic wire, no NSF fee."
    ]
  },
  {
    "institution": "skyla-credit-union",
    "name": "Purpose Savings",
    "url": "https://www.skylacu.com/bank/savings/purpose",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": 4.1,
      "condition": "Deposit at least $25 into the Purpose Savings account each calendar month (the Truth-in-Savings disclosure words this as at least one direct deposit of $25 or more) and enroll in eStatements.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Qualified tiers: 4.889% rate / 5.00% APY on the first $1,000, 3.928% / 4.00% APY on $1,000.01 to $10,000, 0.10% on balances above $10,000. Each rate applies only to the portion of the balance in its tier. Blended at $10,000: $48.89 + $353.52 = $402.41 a year, a 4.024% rate, or 4.10% APY with monthly compounding; this blended figure is our calculation, and it matches the low end of the 4.10% to 5.00% APY range Skyla prints for that tier. Non-qualifying accounts earn 0.10% APY on the whole balance. Rates as of 12/01/2026.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 2,
      "waive": "easy",
      "waiveBalance": null,
      "feeWaiver": "No monthly maintenance fee. A $2 monthly paper statement fee applies unless you enroll in eStatements, which is also required for the qualified rate.",
      "minOpen": 25,
      "minBalanceForApy": 0,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No limit stated; the rates page shows no account limitation for Purpose Savings, unlike Holiday Savings and IRA accounts",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Digital Banking can link accounts at other financial institutions for transfers. Zelle is available free in the Skyla Mobile App; the Zelle page does not say which Skyla accounts can send. Mobile deposit is available.",
      "atmAccess": true,
      "subAccounts": false,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.skylacu.com/rates",
        "what": "Rates page: Primary Savings 0.10%, Purpose Savings up to 5.00%, Holiday Savings 0.05%, Purpose tier footnote, rates as of 12/01/2026, account limitations column"
      },
      {
        "url": "https://www.skylacu.com/bank/savings/purpose",
        "what": "Product page: tiers, $25 monthly deposit and eStatements requirement, $25 opening deposit, no monthly fee, $2 paper statement fee, 6 free foreign ATM withdrawals, one account per member"
      },
      {
        "url": "https://www.skylacu.com/hubfs/Website/PDFs/TIS.pdf",
        "what": "Truth-in-Savings, effective 12.01.2026: Purpose rate schedule and qualification rules, tier method, $5 par value share, paper statement and inactivity fees"
      },
      {
        "url": "https://www.skylacu.com/bank/digital-banking/account-linking",
        "what": "Linking external accounts for transfers"
      },
      {
        "url": "https://www.skylacu.com/zelle",
        "what": "Zelle in the Skyla Mobile App, no fee"
      },
      {
        "url": "https://www.skylacu.com/about-skyla/overview",
        "what": "Membership eligibility, including the American Consumer Council option"
      },
      {
        "url": "https://www.skylacu.com/resources/insured-savings/",
        "what": "NCUA $250,000 plus $250,000 Excess Share Insurance (ESI)"
      },
      {
        "url": "https://www.skylacu.com/about-skyla/contact-us/",
        "what": "Contact center hours and phone numbers"
      },
      {
        "url": "https://www.skylacu.com/locations/",
        "what": "Branch list: 16 NC, 1 SC"
      }
    ],
    "notes": [
      "Membership requires a Primary Savings account; the Truth-in-Savings disclosure sets the par value of one share at $5 and the rates page gives a $5 Primary Savings opening deposit.",
      "The product page says the $25 monthly requirement is a deposit; the Truth-in-Savings disclosure says a direct deposit of $25 or more. The condition text gives both.",
      "The product page and rates page give a $25 minimum opening deposit for Purpose Savings; the Truth-in-Savings rate table layout is hard to read for this account, so the web pages were used.",
      "Excess share insurance above $250,000 is private coverage through ESI, not federal insurance.",
      "Inactivity fee of $5 a month after six months with no activity applies to Primary Savings, Checking and Holiday Savings with aggregate balance under $250; Purpose Savings is not named in it.",
      "subAccounts false: only one Purpose Savings account per primary member; savings goals can be tracked in Digital Banking.",
      "jointAccounts not stated for this account on the pages read.",
      "Brand name is Skyla Credit Union; the insured savings page says Skyla is federally chartered.",
      "2026-12-06: the product page headline shows 4.00% APY for the $1,000.01 to $10,000 tier, while its fine print, the rates page and the Truth-in-Savings disclosure (effective 12.01.2026) show 3.928% APR with a 4.10% to 5.00% APY range for that tier. The blended 4.10% figure is unchanged.",
      "2026-12-13: rates page still shows Purpose Savings tiers 4.889% / 5.00% APY to $1,000, 3.928% APR with 4.10% to 5.00% APY on $1,000.01 to $10,000, 0.10% above $10,000, non-qualifying 0.10%, rates as of 12/01/2026; the account limitations column shows '-' for Purpose Savings. Product page unchanged ($25 monthly deposit plus eStatements, $25 to open, no monthly fee, $2 paper statement fee, 6 free foreign ATM withdrawals, one account per primary member). The Truth-in-Savings PDF could not be read as text today.",
      "2026-12-20: rates page and Truth-in-Savings (effective 12.01.2026) re-read: Purpose Savings 4.889% / 5.00% APY to $1,000, 3.928% on $1,000.01 to $10,000, 0.10% rate above $10,000, non-qualifying 0.10%, rates as of 12/01/2026; no account limitations for Purpose Savings. Product page unchanged ($25 monthly deposit plus eStatements, $25 to open, no monthly fee, $2 paper statement fee, 6 free foreign ATM withdrawals, one account per primary member); Zelle still free in the app.",
      "2026-12-27: rates page re-read: Purpose Savings 4.889% / 5.00% APY to $1,000, 3.928% with 4.10% to 5.00% APY on $1,000.01 to $10,000, 0.10% rate above $10,000, non-qualifying 0.10%, rates as of 12/01/2026; $25 to open; no account limitations for Purpose Savings. Product page unchanged ($25 monthly deposit plus eStatements, no monthly fee, $2 paper statement fee, no minimum monthly balance, 6 free foreign ATM withdrawals, one account per primary member). Account linking page still allows transfers with other institutions; Zelle still free in the app. Truth-in-Savings (decoded, effective 12.01.2026) matches: Purpose Savings 4.889 / 5.00, 3.928 / 4.10 to 5.00, 0.10 / 0.50 to 4.10, non-qualifying 0.10 / 0.10; qualification is at least one direct deposit of $25 or more in the month plus eStatements; each rate applies only to its tier; no account limitations listed for Purpose Savings; $2 paper statement fee; inactivity fee names Primary Savings, Checking and Holiday Savings, not Purpose Savings."
    ]
  },
  {
    "institution": "georgia-united-credit-union",
    "name": "High Earning Savings",
    "url": "https://gucu.org/bank/savings/high-earning-savings-account",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 1.75,
      "conditionalApy": 3.15,
      "condition": "Make net deposits totaling $100 or more during the monthly qualification cycle; balances up to $25,000 then earn 3.15% APY.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Without qualifying deposits, the $10,000.00 to $24,999.99 tier pays a 1.74% dividend rate (1.75% APY); the Truth-in-Savings disclosure says the rate for the balance range reached applies to the full balance, so $10,000 earns 1.75% APY. Balances under $10,000 earn 0.10% APY. With $100 or more in net deposits in the month, balances under $25,000 earn a 3.11% dividend rate (3.15% APY). The rates page shows a 'Rates current as of' label with no date; the Truth-in-Savings disclosure lists the same rates with a last dividend declaration date of 2/26/2026.",
      "rateAsOf": null,
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 100,
      "minBalanceForApy": 10000,
      "withdrawalsPerMonth": 2,
      "excessWithdrawalFee": 5,
      "withdrawalLimit": "Two free withdrawals per month, then a $5.00 fee per withdrawal",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online Banking supports one-time or recurring transfers to and from accounts at other financial institutions with no Georgia United fee (setup can take up to 5 business days). Zelle is offered; the pages read do not say whether Zelle can draw on this savings account.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://gucu.org/bank/savings/high-earning-savings-account",
        "what": "Product page: tiers, APY, $100 opening deposit, two free withdrawals, qualifying deposit footnote"
      },
      {
        "url": "https://gucu.org/rates",
        "what": "Rates page: High Earning Savings and Share Savings rates, withdrawal fee, membership share and fee"
      },
      {
        "url": "https://gucu.org/docs/default-source/account-disclosures/truth-in-savings.pdf?sfvrsn=b34b0591_419",
        "what": "Truth-in-Savings disclosure and fee schedule: full-balance tier method, qualification cycle, no service fee, inactive and dormant fees, declaration date"
      },
      {
        "url": "https://gucu.org/open-an-account",
        "what": "Membership share requirement and joint owners on new accounts"
      },
      {
        "url": "https://gucu.org/open-an-account/become-a-member",
        "what": "Membership eligibility"
      },
      {
        "url": "https://gucu.org/about-us/locations",
        "what": "Branch locator: 14 open Georgia branches"
      },
      {
        "url": "https://gucu.org/about-us/contact-us",
        "what": "Member Care Center phone numbers and hours"
      },
      {
        "url": "https://gucu.org/bank-on-the-go/online-banking/transfers",
        "what": "External account transfers"
      },
      {
        "url": "https://gucu.org/bank-on-the-go/online-banking/zelle",
        "what": "Zelle offered"
      },
      {
        "url": "https://gucu.org/learn/faqs",
        "what": "ATM network cash and check deposits, branch services"
      }
    ],
    "notes": [
      "Membership requires a Prime Share Savings account with a $5 opening deposit plus a $5 one-time, nonrefundable membership fee.",
      "The $100 net deposit requirement is treated as a condition, so the no-condition 1.75% is used as apy and 3.15% as conditionalApy. The product page notes that withdrawals can reduce the month's net deposit total.",
      "The fee schedule lists a $5.00 monthly inactive account fee between 6 and 12 months of inactivity and a dormant fee after 60 months, with combined fees capped at $60.00 for the life of the membership.",
      "atmAccess null: the FAQ says members can withdraw at network ATMs, but ATM access to this specific account is not stated.",
      "subAccounts null: not stated whether more than one High Earning Savings account can be opened.",
      "2026-12-13: rates page and product page now list balances of $25,000 or more at a 3.11% dividend rate (3.15% APY) alongside the qualified rate for balances under $25,000; this does not change the $10,000 figures (1.75% APY without qualifying deposits, 3.15% APY with $100 or more in monthly net deposits). Both pages still show a 'Rates current as of' / 'Rates effective as of' label with no date.",
      "2026-12-20: Re-read the product page, rates page and Truth-in-Savings disclosure (last dividend declaration 2/26/2026): 1.74% / 1.75% APY for $10,000 to $24,999.99 without qualifying deposits, 3.11% / 3.15% APY up to $25,000 with $100 or more in monthly net deposits, $100 to open, two free withdrawals then $5. Also re-read external transfers (no fee, up to 5 business days to set up) and the open-an-account page (joint owners). No changes; the rates page still shows 'Rates current as of' with no date.",
      "2026-12-27: Re-read the product page and rates page (1.74% / 1.75% APY for $10,000 to $24,999.99 without qualifying deposits, 3.11% / 3.15% APY up to $25,000 with $100 or more in monthly net deposits, 0.10% under $10,000, $100 to open, two free withdrawals then $5; 'Rates current as of' still has no date), the Truth-in-Savings disclosure (same rates, last dividend declaration 2/26/2026, full-balance tier method, no minimum balance to avoid a service fee for High Earning Savings; its account limitations section lists High Earning Savings among accounts with no limitations, and the fee schedule lists no High Earning Savings withdrawal fee, while the product and rates pages state two free withdrawals then $5), the external transfers page (no Georgia United fee, setup up to 5 business days, $2,500 daily ACH cap), the open-an-account page (joint owners), the Zelle page and the FAQ (cash and check deposits at over 100,000 surcharge-free ATMs). No changes."
    ]
  },
  {
    "institution": "lge-community-credit-union",
    "name": "Savings",
    "url": "https://www.lgeccu.org/bank/personal-accounts/savings-and-certificates.html",
    "asOf": "2026-12-20",
    "facts": {
      "apy": 0.25,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "The Savings tier starting at a $100.00 minimum balance pays a 0.250% dividend rate (0.25% APY); the next tier starts at $25,000.00, so $10,000 earns 0.25% APY. Savings rates effective 4/1/2025 per the deposit rates page. A $100 minimum balance is required to earn dividends.",
      "rateAsOf": "2025-04-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "No monthly maintenance fee while the account is active. The account becomes inactive after 12 months with no activity and a balance of $250 or less; the public fee schedule (as of November 20, 2023) lists the inactive savings fee as $5 per month.",
      "minOpen": null,
      "minBalanceForApy": 100,
      "withdrawalsPerMonth": 5,
      "excessWithdrawalFee": 5,
      "withdrawalLimit": "5 withdrawals per month, then $5 each (public Fee Schedule - Personal, as of November 20, 2023; LGE says the current fee schedule is in online and mobile banking)",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "The External Transfer Service Agreement covers transfers between linked LGE personal deposit accounts and accounts at other financial institutions. Zelle is available in the LGE app; the pages read do not say whether Zelle can draw on a savings account. Access also through Memberline 24-hour automated phone banking, online and mobile banking, and LGE locations.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.lgeccu.org/bank/personal-accounts/savings-and-certificates.html",
        "what": "Savings product details: no monthly fee when active, withdrawal limit, $100 balance to earn dividends, account access"
      },
      {
        "url": "https://www.lgeccu.org/rates/deposit-rates.html",
        "what": "Deposit rates page: Savings tiers and APY, effective 4/1/2025; Nest rate and terms"
      },
      {
        "url": "https://www.lgeccu.org/content/docs/FeeSchedule_Personal.pdf",
        "what": "Fee Schedule - Personal (as of November 20, 2023): excess savings withdrawal $5 each after 5 per month, inactive savings account $5 per month"
      },
      {
        "url": "https://www.lgeccu.org/bank/personal-accounts/savings-and-certificates/nest.html",
        "what": "Nest account opening deposit and funding limits"
      },
      {
        "url": "https://www.lgeccu.org/join/membership.html",
        "what": "Membership eligibility, joint owners"
      },
      {
        "url": "https://www.lgeccu.org/locations/branch-locations.html",
        "what": "Branch locator: 17 Georgia branches"
      },
      {
        "url": "https://www.lgeccu.org/connect/about-lge-community-credit-union/contact-us.html",
        "what": "Contact Center hours and phone, Memberline"
      },
      {
        "url": "https://www.lgeccu.org/content/docs/ExternalTransferAgreement.pdf",
        "what": "External Transfer Service Agreement (ETSA 08.24.2026): transfers to and from accounts at other financial institutions"
      },
      {
        "url": "https://www.lgeccu.org/bank/digital-services/mobile-banking/pay-it-safe-with-zellesupsup.html",
        "what": "Zelle in the LGE app"
      },
      {
        "url": "https://www.lgeccu.org/planned-partnership.html",
        "what": "Merger with Ascend Federal Credit Union"
      }
    ],
    "notes": [
      "The Nest account (3.00% APY) was not used: it opens with a one-time deposit of $1 to $1,000 and can only be added to through transferred dividends, credit card cash back rewards and debit card round-ups, so it cannot be funded to $10,000.",
      "Youth and Young Adult Savings were not used: they are limited to members through age 22 and pay the higher rate only on the first $1,000.",
      "LGE members approved a merger with Ascend Federal Credit Union, expected to be legally effective January 1, 2027; LGE will become a division of Ascend and eventually operate under the Ascend name.",
      "minOpen null: no opening deposit for Savings is stated on the public pages read.",
      "excessWithdrawalFee null: the fee schedule is only available in online and mobile banking.",
      "atmAccess null: ATM access to the savings account is not stated.",
      "subAccounts null: not stated whether more than one Savings account can be opened.",
      "2026-12-20: Re-read the deposit rates page (Savings 0.250% / 0.25% APY from $100, next tier at $25,000, effective 4/1/2025), the savings page (no monthly fee when active, 5 withdrawals a month, $100 to earn dividends), the External Transfer Service Agreement and the Zelle page; rate unchanged. excessWithdrawalFee null -> $5: the public Fee Schedule - Personal PDF (the same document the Flex Checking row uses) lists excess savings withdrawals at $5 each after 5 per month for members age 23 and up; it is dated November 20, 2023 and LGE says the current schedule is in online banking.",
      "2026-12-27: Re-read the deposit rates page (Savings 0.250% / 0.25% APY from $100, next tier 0.50% at $25,000, effective 4/1/2025), the savings page (no monthly fee when active, inactive after 12 months with no activity and $250 or less, excessive withdrawal fees over 5 per month, $100 to earn dividends, Ascend merger approved), the membership page (joint owner required under 16), the Zelle page (Zelle in the LGE app) and the External Transfer Service Agreement (ETSA 08.24.2026: transfers between LGE deposit accounts and certain deposit accounts at other financial institutions). Rate unchanged. The Fee Schedule - Personal PDF decoded to only one line (a $5.00 returned item convenience fee, as of November 20, 2023), so the $5 excess withdrawal fee and $5 inactive fee were not re-seen and are kept."
    ]
  },
  {
    "institution": "banksouth",
    "name": "Added Advantage Savings",
    "url": "https://banksouth.com/checking-savings-account-rates",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.7,
      "conditionalApy": 2.22,
      "condition": "Each statement cycle: have a BankSouth Complete, Simple or Young Adult consumer checking account, be enrolled in eStatements for this account, receive at least $500 in direct deposits, make at least 10 debit card transactions (ATM withdrawals do not count) and at least 3 online bill pay transactions.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Rates page footnote: if qualifications are not met, the rate is 0.70% (0.70% APY). With qualifications met, the $0.01 to $499,999.99 tier pays a 2.20% interest rate (2.22% APY), so $10,000 earns 2.22%. Rates are listed as 'Effective and Revised 12/21/2026'. The Personal Savings account pays 0.20% APY with no conditions.",
      "rateAsOf": "2026-12-21",
      "monthlyFee": null,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": "Not published: the rates page is the only BankSouth page that describes this account, and neither it nor the fee schedule lists a maintenance fee for it.",
      "minOpen": 50,
      "minBalanceForApy": 0.01,
      "withdrawalsPerMonth": 5,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "The rates page says withdrawal restrictions are the same as Regular Savings; the Personal Savings page allows 15 free withdrawals per quarterly statement cycle",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online banking External Transfers move money between BankSouth and your accounts at other U.S. banks, typically posting the next business day. Pay a Person is a free service to send money to anyone in the U.S., instant to BankSouth customers and next business day otherwise. The pages do not say whether savings accounts can be used for either.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": null
    },
    "sources": [
      {
        "url": "https://banksouth.com/checking-savings-account-rates",
        "what": "Rates page: Added Advantage Savings tiers, APY, qualifications, unqualified rate, opening deposit, effective and revised 12/21/2026"
      },
      {
        "url": "https://banksouth.com/personal/savings/",
        "what": "Personal Savings withdrawal limit (15 per quarterly statement cycle), $50 minimums"
      },
      {
        "url": "https://banksouth.com/wp-content/uploads/2025/02/20250401-BankSouth-Schedule-of-Fees-With-Message-V2.pdf",
        "what": "Schedule of fees effective April 1, 2025: no savings maintenance or excess-withdrawal fee listed"
      },
      {
        "url": "https://banksouth.com/help/",
        "what": "Customer care phone numbers and hours, 24-hour telephone banking"
      },
      {
        "url": "https://banksouth.com/help/banking-support/online-banking-faqs/external-transfers-faqs/",
        "what": "External transfers to accounts at other U.S. banks"
      },
      {
        "url": "https://banksouth.com/help/banking-support/online-banking-faqs/person-to-person-faqs/",
        "what": "Pay a Person service"
      }
    ],
    "notes": [
      "BankSouth has no product page for Added Advantage Savings; every account fact comes from the rates page.",
      "monthlyFee null: no maintenance fee or waiver is published for this account. The fee schedule lists no savings maintenance fee, but it does not say it is complete for this account.",
      "2026-12-06: rechecked the rates page, the savings page and the schedule of fees (last updated April 1, 2025). None states a monthly maintenance fee for Added Advantage Savings, and none says the account has no fee, so monthlyFee stays null.",
      "The qualifications list checking as one of the requirements for the premium rate, so 0.70% is used as apy. The rates page does not say whether the account can be opened without a BankSouth checking account.",
      "excessWithdrawalFee null: the fee for withdrawals over the limit is not published.",
      "atmAccess, subAccounts, jointAccounts and cashDeposit null: not stated for this account. The fee schedule lists a $2 fee for checking or savings transfers at ATMs not owned by BankSouth, but does not say Added Advantage Savings can be reached by ATM.",
      "2026-12-20: Re-read the rates page (2.20% / 2.22% APY qualified, 0.70% / 0.70% unqualified, $50 to open, same qualifications), the savings page (15 free withdrawals per quarterly cycle), the April 1, 2025 fee schedule (no savings maintenance or excess withdrawal fee) and the external transfer and Pay a Person FAQs. Rates unchanged; the rates page date changed from 9/28/2026 to 'Effective and Revised 12/21/2026', so rateAsOf 2026-09-28 -> 2026-12-21.",
      "2026-12-27: Re-read the rates page (Added Advantage Savings 2.20% / 2.22% APY on $0.01 to $499,999.99 when qualified, 0.70% / 0.70% APY otherwise, $50 to open, same qualifications, effective and revised 12/21/2026; withdrawal restrictions now worded as 'the same as Regular Savings'), the Personal Savings page (15 free withdrawals per quarterly statement cycle, $50 minimums), the schedule of fees page and the April 1, 2025 fee schedule PDF (no savings maintenance or excess withdrawal fee listed; $2 for checking or savings transfers at ATMs not owned by BankSouth) and the external transfer and Pay a Person FAQs. Rates unchanged; withdrawalLimit text reworded to match the rates page."
    ]
  },
  {
    "institution": "center-parc-credit-union",
    "name": "Kasasa Saver",
    "url": "https://www.mycenterparc.com/personal/savings/kasasa-saver/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.05,
      "conditionalApy": 4.0,
      "condition": "Hold a linked Kasasa Cash or Kasasa Cash Back Checking account (required to have Kasasa Saver) and, each monthly qualification cycle, make at least 12 debit card purchases, have at least one direct deposit or ACH credit and be enrolled in eStatements on the checking account.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "When the linked Kasasa checking qualifications are met, daily balances up to $100,000 earn a 3.930% dividend rate (4.00% APY), so $10,000 earns 4.00%; when they are not met, the entire balance earns 0.050% (0.05% APY). The rates page lists these Kasasa Saver rates as effective December 1, 2026 and the consumer rate sheet lists Kasasa rates 'For December 1, 2026'; the product page says the APY is accurate as of 03/31/2025 and shows the same figures.",
      "rateAsOf": "2026-12-01",
      "monthlyFee": 0,
      "waive": "none-needed",
      "waiveBalance": null,
      "feeWaiver": null,
      "minOpen": 1,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "The rate sheet says account transfer and withdrawal limitations apply but gives no number for Kasasa Saver",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Checking earnings and ATM fee refunds transfer automatically into Kasasa Saver. The fee schedule lists External Transfer Services (account to account, standard and next-day, in and out) and Zelle person-to-person transfers at $0.00. The pages do not say whether Zelle can draw on Kasasa Saver.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.mycenterparc.com/personal/savings/kasasa-saver/",
        "what": "Product page: 4.00% and 0.05% APY, qualifications, $1 opening deposit, no monthly fee, checking requirement"
      },
      {
        "url": "https://www.mycenterparc.com/resources/rates/",
        "what": "Rates page: Kasasa Saver rates effective December 1, 2026; Primary Savings and Round Up Savings rates"
      },
      {
        "url": "https://www.mycenterparc.com/wp-content/uploads/Rates-Consumer-Account.pdf",
        "what": "Consumer rate sheet (Kasasa rates for December 1, 2026) and disclosures: tier method, unqualified rate on entire balance, Round Up Savings funding rules"
      },
      {
        "url": "https://www.mycenterparc.com/wp-content/uploads/FeeSchedule.pdf",
        "what": "Fee schedule effective April 15, 2026: $0 Kasasa Saver service charge, inactive fee, external transfer and Zelle fees"
      },
      {
        "url": "https://www.mycenterparc.com/about-us/membership/",
        "what": "Membership eligibility, $1 Primary Savings share"
      },
      {
        "url": "https://www.mycenterparc.com/about-us/locations",
        "what": "Branch locator: 9 Georgia branches, deposit services"
      },
      {
        "url": "https://www.mycenterparc.com/about-us/contact-us",
        "what": "Member service phone numbers and hours"
      }
    ],
    "notes": [
      "Membership requires a Primary Savings (Share) account opened with $1 or more; the Kasasa Cash Checking account also opens with $1.",
      "apy is the 0.05% Kasasa Saver base rate paid when the checking qualifications are not met; holding the account requires a Kasasa checking account. Primary Savings shows its 4th quarter 2026 rate as Not Yet Declared (0.10% APY for the 3rd quarter).",
      "Round Up Savings (7.00% APY on the first $1,000, 0.10% above) was not used: it is funded only by debit card round-ups and deposits or transfers into it are not allowed, so it cannot be funded to $10,000.",
      "The fee schedule lists a $5.00 monthly inactive account fee (up to $60.00) after 12 months without member-initiated activity, unless the member has a Center Parc credit card, IRA, CD or $250 or more in deposits.",
      "withdrawalsPerMonth and excessWithdrawalFee null: the fee schedule's $10.00 fee for more than six withdrawals per month is listed under Money Market fees, and no Kasasa Saver limit is stated.",
      "atmAccess, subAccounts and jointAccounts null: not stated for this account.",
      "2026-12-20: Re-read the rates page (Kasasa Saver 3.930% / 4.00% APY up to $100,000 when qualified, 0.05% APY otherwise, $1 to open, effective December 1, 2026), the product page (same figures, qualifications, no monthly fee, Kasasa checking required, APY accurate as of 03/31/2025) and the fee schedule effective April 15, 2026 ($0 Kasasa Saver service charge, $0 external transfers and Zelle, $10 excess withdrawal fee listed under Money Market only). No changes.",
      "2026-12-27: Re-read the rates page (Kasasa Saver 4.00% APY up to $100,000 and 0.25% above when qualified, 0.05% APY otherwise, $1 to open, effective December 1, 2026; Primary Savings 4th quarter 2026 still Not Yet Declared), the product page (same figures and qualifications, no monthly fee, Kasasa checking required, APY accurate as of 03/31/2025) and the fee schedule effective April 15, 2026 (Kasasa Saver, Cash and Cash Back monthly service charge $0.00; external account to account transfers and Zelle $0.00; the $10.00 fee for more than six withdrawals a month sits in the Money Market section; $5 inactive fee up to $60). No changes."
    ]
  },
  {
    "institution": "first-federal-bank-lake-city",
    "name": "Statement Savings",
    "url": "https://www.ffbf.com/personal/savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.01,
      "conditionalApy": 0.16,
      "condition": "Cash Management Account, a separate savings account that requires keeping a First Federal Bank checking account: 0.16% APY on the $10,000 to $49,999.99 tier. It carries a $14 monthly service charge waived with a $2,500 daily balance and allows 6 telephone, preauthorized or customer-ordered transfers per month ($10 each after).",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Single rate: the rates page lists Personal or Business Savings at 0.01% APY for $1,000 and up, and the product page says Statement Savings earns interest on daily balances over $1,000. Rates & APY Last Updated: October 25, 2025. The rates page calls the account Personal Savings; both pages say this account credits interest quarterly, which identifies it as Statement Savings.",
      "rateAsOf": "2025-10-25",
      "monthlyFee": 4.33,
      "waive": "balance",
      "waiveBalance": 500,
      "feeWaiver": "$13 service charge per quarter (4.33 a month), waived by keeping a $500 daily balance.",
      "minOpen": 50,
      "minBalanceForApy": 1000,
      "withdrawalsPerMonth": 3,
      "excessWithdrawalFee": 6,
      "withdrawalLimit": "9 withdrawals per quarter including in-person withdrawals, $6 for each withdrawal after",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online banking External Transfers move money between your accounts at different institutions. Zelle is in the mobile app and online banking (Bill Pay or Transfer and Pay tab); the pages do not say whether Zelle can be funded from a savings account. Mobile eDeposit limit is $2,500 per day.",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.ffbf.com/personal/savings",
        "what": "Savings comparison: Statement Savings eligibility, $50 opening deposit, $13 quarterly charge and $500 waiver, interest over $1,000, withdrawal limit and fee; Cash Management Account checking requirement, $14 charge, $2,500 waiver and transfer limit"
      },
      {
        "url": "https://www.ffbf.com/rates",
        "what": "Rates page: Personal or Business Savings 0.01% APY, Cash Management Account tiers (0.16% at $10,000 to $49,999.99), last updated October 25, 2025"
      },
      {
        "url": "https://www.ffbf.com/miscellaneous-fees?hsLang=en",
        "what": "Miscellaneous fee schedule, last updated December 4, 2026: no savings excess-withdrawal fee beyond the product page, $25 account closing fee within 90 days"
      },
      {
        "url": "https://www.ffbf.com/personal/online-banking",
        "what": "Online banking: External Transfers to accounts at other institutions, Zelle"
      },
      {
        "url": "https://www.ffbf.com/zelle",
        "what": "Zelle enrollment in mobile app and online banking"
      },
      {
        "url": "https://www.ffbf.com/contact-us",
        "what": "Customer Care phone number, hours and chat"
      }
    ],
    "notes": [
      "The Cash Management Account is labeled a savings account (not a money market) on the bank's savings page, so its rate is used as the conditional rate. It is a different account from Statement Savings.",
      "The rates were last updated October 25, 2025 according to the rates page, more than a year before this read.",
      "The rates page does not say whether Cash Management tier rates apply to the whole balance; $10,000 falls in the $10,000 to $49,999.99 tier.",
      "atmAccess, subAccounts and jointAccounts are not stated on the pages read.",
      "Vacation and Christmas Club savings also pay 0.01% and require an Elite or Enhanced checking account; Student Savers is limited to ages 0 to 24.",
      "2026-12-20: the savings page still shows Statement Savings at $50 to open, $13 per quarter waived with a $500 daily balance, interest on daily balances over $1,000 credited quarterly, $6 per withdrawal over 9 per quarter, and the Cash Management Account at $14 a month waived with $2,500, a required First Federal checking account and 6 transfers per month ($10 each after). The rates page still says 'Rates & APY Last Updated: October 25, 2025' with Personal Savings 0.01% and Cash Management 0.16% at $10,000 to $49,999.99. The fee schedule (now last updated December 4, 2026) lists no savings excess fee. No changes to facts.",
      "2026-12-27: The savings page still shows Statement Savings for ages 18 and older at $50 to open, $13 per quarter waived with a $500 daily balance, interest on daily balances above $1,000 credited quarterly, and $6 per withdrawal over 9 per quarter including in-person withdrawals; the Cash Management Account still requires a First Federal checking account, charges $14 a month waived with $2,500, and allows 6 transfers a month ($10 each after). The rates page still says 'Rates & APY Last Updated: October 25, 2025' with Personal or Business Savings 0.01% at $1,000 and up and Cash Management 0.16% at $10,000 to $49,999.99. The fee page (last updated December 04, 2026) lists no savings excess fee. Online banking still offers External Transfers and Zelle (checking or savings). No changes."
    ]
  },
  {
    "institution": "crews-bank-and-trust",
    "name": "Personal Savings",
    "url": "https://crews.bank/personal/banking/savings",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.07,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Deposit rate sheet, Effective: 12/10/26: Personal Savings pays 0.04% rate and APY at $200.00 to $2,499.99, 0.07% rate and APY at $2,500.00 to $49,999.99, 2.70% rate (2.74% APY) at $50,000.00 to $499,999.99 and 3.05% rate (3.10% APY) at $500,000.00 or higher. A $10,000 balance falls in the 0.07% tier. The sheet says its rates apply to accounts located in Central and Southwest Florida.",
      "rateAsOf": "2026-12-10",
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 200,
      "feeWaiver": "$5 Maintenance Charge avoided by keeping a $200 minimum daily balance; a separate $3 Maintenance Charge is avoided by enrolling in Online Statements. No Maintenance Charges for account holders under 18.",
      "minOpen": 0,
      "minBalanceForApy": 200,
      "withdrawalsPerMonth": null,
      "excessWithdrawalFee": null,
      "withdrawalLimit": null,
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "Online and mobile banking transfer funds to and from another bank. Zelle (no Crews fee, $1,500 rolling seven-day send limit) is in the mobile app. Rapid Transfer sends to or pulls from an external account by debit card for a fee (1.75% out, 0.75% in, $0.50 minimum).",
      "atmAccess": null,
      "subAccounts": null,
      "jointAccounts": null,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://crews.bank/personal/banking/savings",
        "what": "Product page: no minimum opening deposit, $5 and $3 Maintenance Charges and how to avoid them, interest on balances of $200 or more, online opening, mobile deposit"
      },
      {
        "url": "https://www.crews.bank/hubfs/_CBT/PDFs/Deposits%20Rate%20Sheet.pdf",
        "what": "Deposit rate sheet effective 12/10/26: Personal Savings tiers and APYs, minimum to obtain interest, Central and Southwest Florida scope"
      },
      {
        "url": "https://www.crews.bank/contact",
        "what": "Phone number and hours, automated telephone banking"
      },
      {
        "url": "https://www.crews.bank/personal/online-banking",
        "what": "Online banking: transfers to and from another bank, Zelle"
      },
      {
        "url": "https://www.crews.bank/personal/online-banking/mobile-banking",
        "what": "Mobile app: external transfers, Zelle pay-a-person"
      },
      {
        "url": "https://www.crews.bank/zelle",
        "what": "Zelle: no Crews fee, delivery in minutes"
      },
      {
        "url": "https://www.crews.bank/personal/online-banking/rapid-transfer",
        "what": "Rapid Transfer fees and timing"
      },
      {
        "url": "https://www.crews.bank/faq",
        "what": "FAQ: Zelle send limit, mobile banking transfers to other institutions, ATM network"
      }
    ],
    "notes": [
      "The product page does not say how often the $5 and $3 Maintenance Charges apply, and no fee schedule or deposit agreement is linked from the site. monthlyFee records the $5 charge as printed, not converted to a monthly figure.",
      "The rate sheet lists tier ranges but does not say whether a tier rate applies to the whole balance. If 0.04% applied to the first $2,499.99 and 0.07% only to the rest, a $10,000 balance would earn about 0.06%.",
      "Withdrawal limits for Personal Savings are not stated on the pages read.",
      "atmAccess, subAccounts and jointAccounts are not stated on the pages read.",
      "Personal Money Market (0.75% APY at $2,500 to $24,999.99) and the HSA (3.05% APY) were excluded as a money market and a health savings account.",
      "2026-12-13: a new deposit rate sheet (Effective: 12/10/26) replaced the 10/05/26 sheet. The $10,000 tier is unchanged at 0.07%; the $50,000 to $499,999.99 tier rose from 2.55% (2.58% APY) to 2.70% (2.74% APY) and the $500,000 and higher tier changed from 2.85% (2.89% APY) to 3.05% (3.10% APY). The product page still shows no minimum opening deposit, the $5 charge avoided with a $200 minimum daily balance, the $3 charge avoided with Online Statements, and interest on balances of $200 or more.",
      "2026-12-20: the deposit rate sheet is still the one effective 12/10/26 (Personal Savings 0.04% at $200 to $2,499.99, 0.07% at $2,500 to $49,999.99, 2.70% / 2.74% APY and 3.05% / 3.10% APY higher tiers; Central and Southwest Florida). The product page still shows no minimum opening deposit, the $5 charge avoided with a $200 minimum daily balance, the $3 charge avoided with Online Statements, and interest on balances of $200 or more. The FAQ ($1,500 rolling seven-day Zelle limit, transfers to other institutions) and Rapid Transfer page (1.75% out, 0.75% in, $0.50 minimum) are unchanged. The source list now cites the 12/10/26 sheet.",
      "2026-12-27: The deposit rate sheet is still the one effective 12/10/26 (Personal Savings no minimum to open, $200.00 minimum to obtain interest, 0.04% at $200 to $2,499.99, 0.07% at $2,500 to $49,999.99, 2.70% / 2.74% APY and 3.05% / 3.10% APY higher tiers; Central and Southwest Florida). The product page still shows no minimum opening deposit, the $5 charge avoided with a $200 minimum daily balance, the $3 charge avoided with Online Statements, no charges under 18 and interest on balances of $200 or more. The FAQ ($1,500 rolling seven-day Zelle limit, external transfers in online and mobile banking) and the Rapid Transfer page (1.75% out, 0.75% in, $0.50 minimum) are unchanged. No changes."
    ]
  },
  {
    "institution": "fairwinds-credit-union",
    "name": "Emergency Savings",
    "url": "https://www.fairwinds.org/personal/savings-accounts/emergency-savings-account",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.59,
      "conditionalApy": 3.1,
      "condition": "Save Smart Savings, which must be opened and kept together with a Spend Smart Checking account (no monthly service charge, $25 to open): 3.10% APY on the first $100,000 and 0.10% APY above it.",
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Emergency Savings pays 5.00% APY (4.89% dividend rate) on the portion of the balance up to $1,000 and 0.10% APY (0.10% dividend rate) on the portion above $1,000, per the Truth-in-Savings disclosure. At $10,000 that blends to 0.59% (5.00% on $1,000 and 0.10% on $9,000); the blended figure is our calculation, not one FAIRWINDS prints. Truth-in-Savings: Last Dividend Declaration Date: 11/23/2026. The standard Freedom Savings pays 0.10% APY.",
      "rateAsOf": "2026-11-23",
      "monthlyFee": 5,
      "waive": "balance",
      "waiveBalance": 300,
      "feeWaiver": "$5 monthly service charge waived with any one of: a $300 average monthly balance, $25 or more deposited or transferred into the account each month, a $10,000 average monthly combined savings balance (excluding checking), a Signature Checking account, or at least one Change it Up round-up deposit a month.",
      "minOpen": 10,
      "minBalanceForApy": null,
      "withdrawalsPerMonth": "unlimited",
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No withdrawal or deposit transaction limitations apply (Truth-in-Savings); every FAIRWINDS savings account lists no withdrawal fee",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "FAIRWINDS Online and the mobile app can request account-to-account transfers with accounts at other financial institutions. Zelle is free in the mobile app and online banking. Emergency Savings cannot be used for overdraft transfers to checking.",
      "atmAccess": null,
      "subAccounts": false,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://www.fairwinds.org/personal/savings-accounts/emergency-savings-account",
        "what": "Product page: 5.00% APY on the first $1,000, rate above $1,000, $10 opening deposit, $5 charge and waivers, limit one per member, no overdraft transfers"
      },
      {
        "url": "https://www.fairwinds.org/rates",
        "what": "Rates page: Emergency, Freedom, Signature, Save Smart and Investor Savings APYs"
      },
      {
        "url": "https://assets.ctfassets.net/dmzde5ytz0gs/1UKjsCJCxACIKZ73qqZsQj/bf439c01aab7e9db031e66ecbdccc9e2/Consumer_TIS_11.23.2026.pdf",
        "what": "Truth-in-Savings disclosure, last dividend declaration 11/23/2026: dividend rates and APYs, tier method, $5 membership share, Save Smart and Spend Smart pairing, no transaction limitations"
      },
      {
        "url": "https://www.fairwinds.org/personal/savings-accounts",
        "what": "Savings comparison: service charges, account requirements, no withdrawal fee"
      },
      {
        "url": "https://www.fairwinds.org/personal/smart-bundle",
        "what": "Smart Bundle: Save Smart Savings 3.10% on the first $100,000, required Spend Smart Checking, no monthly charges"
      },
      {
        "url": "https://assets.ctfassets.net/dmzde5ytz0gs/5Yf7BTz8TNI6Tt3YsgrLEW/7819b31e14c682ffc6fac836ad2df1a5/26-MKT-1203_Update_Service_Charge_Schedule_9.18.26_Update.pdf",
        "what": "Consumer Service Charge Schedule effective January 30, 2026: Emergency Savings $5 charge and waivers, $10 monthly dormant fee after 12 months under $500"
      },
      {
        "url": "https://www.fairwinds.org/move-money",
        "what": "Transfers with other financial institutions, branch cash deposits and withdrawals"
      },
      {
        "url": "https://www.fairwinds.org/personal/zelle",
        "what": "Zelle in the mobile app and online banking"
      },
      {
        "url": "https://assets.ctfassets.net/dmzde5ytz0gs/5Z6hCspIg61WyFq7bX9ZRH/c52d4ef38797ab8c6ed6c48c6a1466f1/Member_Handbook_Reg_CC_Revisions_9.10.26-_MS-011_PROOF.pdf",
        "what": "Member Handbook (Membership and Account Agreement): joint accounts"
      },
      {
        "url": "https://www.fairwinds.org/support/knowledge-base/5ce2aa5324c06747be090fc9",
        "what": "Membership requirements: U.S. resident, age 18 or older"
      },
      {
        "url": "https://www.fairwinds.org/locations",
        "what": "Branch locator: 30 Florida locations"
      },
      {
        "url": "https://www.fairwinds.org/support/contact-us",
        "what": "Member Services phone numbers, 24/7 availability, chat"
      }
    ],
    "notes": [
      "Membership requires a $5 Membership Share in addition to the $10 Emergency Savings opening deposit.",
      "Each savings rate on the rates page shows 'Last updated 11/27/2026', which matched the server's UTC date at the time of the read, so the Truth-in-Savings dividend declaration date (11/23/2026) is used as rateAsOf.",
      "The conditional rate is from Save Smart Savings, a different account from Emergency Savings; it has no monthly service charge and no minimum balance.",
      "Signature Savings (2.15% at $10,000) requires Signature Checking; Investor Savings (3.10%) requires $25,000 in LPL investments; My First Home Savings (3.57%) is a 12-month certificate. All were excluded.",
      "subAccounts false: Emergency Savings is limited to one per member.",
      "atmAccess null: ATM access to this savings account is not stated.",
      "Member Services is labeled 24/7 on the contact page; the page does not say whether live agents, rather than the virtual assistant, answer at all hours.",
      "2026-12-13: the Emergency Savings product page showed placeholders where the APYs should be; the Truth-in-Savings disclosure (Last Dividend Declaration Date 11/23/2026) and the rates page (5.00% APY up to $1,000, Freedom 0.10%, Save Smart 3.10% up to $100,000, 'Last updated 12/13/2026', the date of the read) were used for the rate.",
      "2026-12-20: the Truth-in-Savings disclosure (Last Dividend Declaration Date 11/23/2026) still shows Emergency Savings 4.89% / 5.00% up to $1,000 and 0.10% on the portion above, Save Smart Savings 3.06% / 3.10% up to $100,000 (requires Spend Smart Checking), Freedom Savings 0.10%, $10 to open, $5 membership share and no transaction limitations. The rates page shows the same APYs with 'Last updated 12/20/2026', the date of the read; the product page again shows placeholders where the APYs should be. The product page and the Consumer Service Charge Schedule (effective January 30, 2026) still list the $5 monthly charge and the same five waivers, one account per member and no overdraft transfers. Blended at $10,000 is still 0.59%.",
      "2026-12-27: The Truth-in-Savings disclosure (Last Dividend Declaration Date 11/23/2026) still shows Emergency Savings 4.89% / 5.00% up to $1,000 and 0.10% on the portion above, Save Smart Savings 3.06% / 3.10% up to $100,000 (requires Spend Smart Checking), Freedom Savings 0.10%, $10 to open, $5 membership share and no withdrawal or deposit transaction limitations. The rates page shows the same APYs with 'last updated 12/27/2026', the date of the read; the product page again shows placeholders where the APYs should be. The product page and the Consumer Service Charge Schedule (effective January 30, 2026) still list the $5 monthly charge with the same five waivers, one account per member and no overdraft transfers; the savings comparison page still says no withdrawal fee. The move money page still offers account-to-account transfers with other institutions and branch cash deposits; Zelle is still free. Blended at $10,000 is still 0.59%. The Member Handbook (Membership and Account Agreement) still defines joint accounts owned by two or more persons, with rights of survivorship unless stated otherwise. No changes."
    ]
  },
  {
    "institution": "campus-usa-credit-union",
    "name": "Savings",
    "url": "https://campuscu.com/personal/banking/savings/",
    "asOf": "2026-12-27",
    "facts": {
      "apy": 0.1,
      "conditionalApy": null,
      "condition": null,
      "conditionMonthlyCost": 0,
      "noRateWithoutCondition": false,
      "apyNote": "Savings rate table: $5.00 to $1,999 earns 0.00%; $2,000 to $24,999 earns a 0.10% dividend rate and 0.10% APY; higher tiers pay 0.15% to 0.25%. A $10,000 balance falls in the 0.10% tier, and the Truth-in-Savings disclosure says the rate for the balance range reached applies to the full balance. Rates page: Effective as of 12/22/2026 (Gainesville table read on 2026-12-27). On 2026-11-26 the same savings tiers showed for every market area on the rates page (Gainesville, Ocala, Lake City, Tallahassee, Crawfordville, The Villages, Leesburg and Outside Market Area).",
      "rateAsOf": "2026-12-22",
      "monthlyFee": 8,
      "waive": "balance",
      "waiveBalance": 250,
      "feeWaiver": "$8.00 a month if the cumulative average daily balance in your deposit accounts is less than $250. No fee if you are under 18, 55 or over, have an active loan or credit card balance, or have Free Checking.",
      "minOpen": 5,
      "minBalanceForApy": 2000,
      "withdrawalsPerMonth": 6,
      "excessWithdrawalFee": null,
      "withdrawalLimit": "No more than 6 preauthorized, automatic, internet, telephone, check, draft or debit card transfers and withdrawals per month; going over may bring a fee or account closure. ATM cash withdrawals are not limited in number.",
      "externalTransfers": true,
      "instantTransfers": true,
      "transferNotes": "The Online Banking External Funds Transfer Service moves money by ACH between eligible CAMPUS accounts and verified accounts at other institutions (requests after 3 p.m. Eastern process the next business day). Zelle is in the CAMPUS mobile app; the pages do not say whether Zelle can be funded from savings. The ATM card can deposit to, withdraw from and transfer from savings.",
      "atmAccess": true,
      "subAccounts": null,
      "jointAccounts": true,
      "cashDeposit": true
    },
    "sources": [
      {
        "url": "https://campuscu.com/rates/?market_area=Gainesville",
        "what": "Rates page: savings tiers, dividend rates and APYs, effective 12/15/2026; club, Kids and money market rates"
      },
      {
        "url": "https://campuscu.com/fee-schedule/",
        "what": "Fee schedule effective 12/2026: $8 monthly savings fee, $250 balance waiver and other waivers, $15 monthly dormant fee, $7.50 per withdrawal check after the first"
      },
      {
        "url": "https://campuscu.com/media/apyhjdh1/tis-sav-05-15-2024.pdf",
        "what": "Truth-in-Savings disclosure form (rates left blank): tier rate applies to the full balance once a range is met, $5 par share, no account limitations listed for Savings"
      },
      {
        "url": "https://campuscu.com/online-disclosures/",
        "what": "EFT and online services disclosures: 6 transfers per month limit, ATM card access to savings, External Funds Transfer Service"
      },
      {
        "url": "https://campuscu.com/personal/banking/savings/",
        "what": "Banking page: savings, club, Kids and money market account descriptions, Zelle"
      },
      {
        "url": "https://campuscu.com/campus-online-mobile-banking/faq/",
        "what": "Online banking FAQ: external transfer cut-off, Zelle, live chat hours"
      },
      {
        "url": "https://campuscu.com/contact/",
        "what": "Phone numbers"
      },
      {
        "url": "https://campuscu.com/atmslocations/",
        "what": "Locations: 23 locations, service center hours"
      }
    ],
    "notes": [
      "Membership requires credit approval and a $5 initial deposit to a savings account.",
      "No truth-in-savings disclosure was found on the site, so the method for applying tier rates is not stated. If 0.10% applied only to the portion above $2,000, a $10,000 balance would earn 0.08%.",
      "excessWithdrawalFee null: the disclosure says excess transfers may be subject to a fee but the fee schedule lists no amount. The fee schedule separately lists $7.50 for each withdrawal check after the first.",
      "Holiday and Vacation Club accounts (1.00%) pay out once a year on a fixed date and CAMPUS Kids (1.00%) is for ages 17 and under, so they were excluded; Money Market Checking was excluded as a money market.",
      "subAccounts and jointAccounts are not stated for this account on the pages read.",
      "2026-12-13: the rates page effective date moved from 12/1/2026 to 12/8/2026 with the same savings tiers. The fee schedule (effective 01/2025) still lists the $8 monthly savings fee below a $250 cumulative average daily balance with the same age, loan and Free Checking waivers, and $7.50 per withdrawal check after the first.",
      "2026-12-20: the rates page effective date moved from 12/8/2026 to 12/15/2026 with the same savings tiers (0.10% at $2,000 to $24,999). A new fee schedule (Effective 12/2026, was 01/2025) lists the same $8 monthly savings fee below a $250 cumulative average daily balance, the same age, loan and Free Checking waivers, and $7.50 per withdrawal check after the first. A Truth-in-Savings form found on the site (rates left blank) says tier rates apply to the full balance, which settles the tier-method question; it lists no account limitations for Savings, while the online disclosures still say no more than 6 transfers and withdrawals per month, so withdrawalsPerMonth stays 6.",
      "2026-12-27: The rates page effective date moved from 12/15/2026 to 12/22/2026 with the same savings tiers (0.00% to $1,999, 0.10% at $2,000 to $24,999, 0.15% to 0.25% above), so rateAsOf 2026-12-15 -> 2026-12-22. The fee schedule (Effective 12/2026) still lists the $8 monthly savings fee below a $250 cumulative average daily balance with the same age, loan and Free Checking waivers, a $15 monthly dormant fee and $7.50 per withdrawal check after the first, with no excess withdrawal fee amount. The online disclosures still limit savings to six transfers and withdrawals per month (fee or closure if exceeded), let the ATM card deposit to, withdraw from and transfer from savings, and list transfers to external accounts at other institutions; the online banking FAQ still gives the 3 p.m. Eastern cut-off and Zelle with an eligible checking or savings account. Changed: the EFT agreement in the online disclosures has a Joint Accounts section ('Each joint account owner, without the consent of any other account owner, may' make permitted transactions), and the banking pages require adult joint owners on Kids Savings, so jointAccounts null -> true."
    ]
  }
];

export const SAVINGS_UNPUBLISHED: UnpublishedRate[] = [
  {
    "name": "Southern First Bank",
    "kind": "community-bank",
    "state": "SC",
    "fdicCert": 35295,
    "url": "https://www.southernfirst.com/personal/savings",
    "checked": "2026-12-13",
    "note": "Savings page lists FIRST Savings with only Competitive Rates and Call us at 877-679-9646 for more info; no rate or APY and no rates page link. Homepage shows only a Rates: phone label; /rates returns 404."
  },
  {
    "name": "Coastal States Bank",
    "kind": "community-bank",
    "state": "SC",
    "fdicCert": 57756,
    "url": "https://www.coastalstatesbank.com/personal/personal-savings/savings-account",
    "checked": "2026-12-13",
    "note": "Savings account page says only competitive interest rates, no rate or APY; no rates page link on the page or homepage; /rates returns 404."
  },
  {
    "name": "First Community Bank",
    "kind": "community-bank",
    "state": "SC",
    "fdicCert": 34047,
    "url": "https://www.firstcommunitybankers.com/personal/savings-cds",
    "checked": "2026-12-13",
    "note": "Savings and CDs page describes products in general terms (for example Personal Premium Savings earns a higher rate on balances $2,500+) with no rate or APY; no rates page link on the page or homepage; /rates returns 404."
  },
  {
    "name": "South Atlantic Bank",
    "kind": "community-bank",
    "state": "SC",
    "fdicCert": 58689,
    "url": "https://southatlantic.bank/personal/savings/personal-savings/",
    "checked": "2026-12-13",
    "note": "Personal Savings page says competitive rate of interest, all balances earn interest, compounded daily and credited monthly; no rate or APY and no rates page link on the page or homepage."
  },
  {
    "name": "Security Federal Bank",
    "kind": "community-bank",
    "state": "SC",
    "fdicCert": 31100,
    "url": "https://www.securityfederalbank.com/personal/savings/compare-savings-accounts",
    "checked": "2026-12-13",
    "note": "Compare savings page says competitive interest (Regular earns on balances of $100 or more) with no rate or APY; homepage shows only a checking APY (up to 4.00% on Premium and High Yield Checking) and no rates page link."
  },
  {
    "name": "First Capital Bank",
    "kind": "community-bank",
    "state": "SC",
    "fdicCert": 34966,
    "url": "https://www.bankwithfirstcapital.com/savings/",
    "checked": "2026-12-13",
    "note": "Savings page comparison table only says Earns Interest: Yes for Capital Savings and First Savings; no rate or APY and no rates page link on the page or homepage."
  },
  {
    "name": "First Bank",
    "kind": "community-bank",
    "state": "NC",
    "fdicCert": 15019,
    "url": "https://localfirstbank.com/personal/savings-accounts-cds/everywhere-savings/",
    "checked": "2026-11-26",
    "note": "localfirstbank.com shows no savings rate: the Everywhere Savings, compare-accounts, money market and CD pages list fees and minimums but no APY, the site has no deposit rates page (/rates/ redirects to an image), and the fee sheet carries no rates."
  },
  {
    "name": "The Fidelity Bank",
    "kind": "community-bank",
    "state": "NC",
    "fdicCert": 11507,
    "url": "https://www.fidelitybanknc.com/personal-banking/savings/personal-savings/",
    "checked": "2026-12-13",
    "note": "2026-12-13: Personal Savings page says only 'Earns interest' and 'a competitive interest rate'; no rate or APY and no rates page linked (fidelitybanknc.com/rates/ returns 404)."
  },
  {
    "name": "Southern Bank and Trust Company",
    "kind": "community-bank",
    "state": "NC",
    "fdicCert": 15359,
    "url": "https://www.southernbank.com/personal/savings/",
    "checked": "2026-12-13",
    "note": "2026-12-13: savings page and the accounts overview page describe daily compounded interest and balance-based money market rates but show no rate or APY for any savings account; no rates page linked."
  },
  {
    "name": "HomeTrust Bank",
    "kind": "community-bank",
    "state": "NC",
    "fdicCert": 27677,
    "url": "https://htb.com/personal-banking/accounts/savings/",
    "checked": "2026-12-13",
    "note": "2026-12-13: savings page says Super Savers 'Earn interest at competitive market rates' with tiered interest, but publishes no rate or APY; no rates page linked (htb.com/rates/ returns 404)."
  },
  {
    "name": "Metro City Bank",
    "kind": "community-bank",
    "state": "GA",
    "fdicCert": 58181,
    "url": "https://www.metrocitybank.bank/personal/products/gold-diamond-and-premium-installment-savings",
    "checked": "2026-12-13",
    "note": "Page still gives no rate or APY: Personal Savings 'Earn competitive interest', Gold 'enhanced rates', Diamond 'special interest rates' tiered by balance, 'Rates are subject to change.' No rates page is linked; metrocitybank.bank/rates returns 404."
  },
  {
    "name": "Vallant Bank",
    "kind": "community-bank",
    "state": "GA",
    "fdicCert": 14065,
    "url": "https://vallant.bank/personal/savings-plans/simple-savings/",
    "checked": "2026-12-13",
    "note": "Simple Savings page still gives no rate: 'Interest compounds daily and is paid quarterly', earned on any balance. Other savings products say only 'competitive' or 'higher rates'. No rates page is linked; vallant.bank/rates/ returns 404."
  },
  {
    "name": "Colony Bank",
    "kind": "community-bank",
    "state": "GA",
    "fdicCert": 22257,
    "url": "https://colony.bank/personal/savings/regular-savings/",
    "checked": "2026-12-13",
    "note": "Regular Savings page still gives no rate: interest earned on average daily balance and credited quarterly; the comparison table lists Savings interest as 'N/A' and Money Market as 'Tiered'. No rates page is linked; colony.bank/rates/ returns 404."
  },
  {
    "name": "Queensborough National Bank & Trust",
    "kind": "community-bank",
    "state": "GA",
    "fdicCert": 2138,
    "url": "https://www.qnbtrust.bank/Personal/Accounts/Savings",
    "checked": "2026-12-13",
    "note": "Savings page still gives no rate figures or dates: Q Young Savers and Q Savings pay interest quarterly, Q Money Market pays tiered rates monthly with no tiers listed. No rates page is linked; qnbtrust.bank/Rates returns 404."
  },
  {
    "name": "Associated Credit Union",
    "kind": "credit-union",
    "state": "GA",
    "fdicCert": null,
    "url": "https://www.acuonline.org/home/rates/personal/savings-iras",
    "checked": "2026-12-13",
    "note": "Rates page shows the third quarter 2026 Regular Share rates (0.250% / 0.25% APY for $50 to $49,999, good through September 30, 2026) and lists every fourth quarter 2026 rate, good through December 31, 2026, as 'Not Yet Decided'. No rate is published for the current quarter."
  },
  {
    "name": "Thomasville National Bank",
    "kind": "community-bank",
    "state": "GA",
    "fdicCert": 34068,
    "url": "https://tnbank.com/personal-banking/savings-accounts",
    "checked": "2026-12-13",
    "note": "Savings page still lists the interest rate for Personal Savings and the Personal Gold Investment Money Market as 'variable' with no figure or date. No rates page is linked; tnbank.com/rates returns 404."
  },
  {
    "name": "PeoplesSouth Bank",
    "kind": "community-bank",
    "state": "GA",
    "fdicCert": 21292,
    "url": "https://www.peoplessouth.com/products-and-services/checking-savings-and-time-deposits",
    "checked": "2026-12-13",
    "note": "Page still gives no rate: Personal Savings requires a $200 minimum daily balance 'to obtain the annual percentage yield' but no APY is stated; customers are told to ask a representative for the Truth-In-Savings Disclosure. No rates page is linked; peoplessouth.com/rates returns 404."
  },
  {
    "name": "Capital City Bank",
    "kind": "community-bank",
    "state": "FL",
    "fdicCert": 9622,
    "url": "https://www.ccbg.com/personal/savings",
    "checked": "2026-12-13",
    "note": "The savings page still publishes no savings rate or APY: Everyday Savings says only 'Tiered higher-yield interest rates', and the money market products say 'competitive market rates' or 'tiered higher-yield money market rates'. No rate sheet is linked; www.ccbg.com/rates returns 404."
  },
  {
    "name": "The Bank of Tampa",
    "kind": "community-bank",
    "state": "FL",
    "fdicCert": 21031,
    "url": "https://www.bankoftampa.com/personal/personal-banking/",
    "checked": "2026-12-13",
    "note": "The personal banking page still publishes no rate. Minaret Savings is described as 'A tiered interest-bearing savings account' and each account says 'For current interest rates and other account information, please speak with a personal banker.' No rate page is linked; www.bankoftampa.com/rates/ returns 404."
  }
];
