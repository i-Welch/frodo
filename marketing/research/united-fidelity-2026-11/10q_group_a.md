# 10-Q multifamily credit detail, Group A (FLG, DCOM, KRNY, CNOB, PGC, HNVR)

Source rule: every figure below comes from an SEC EDGAR filing (10-Q, 10-Q/A or 10-K). No news or aggregator sites were used. Raw filings are saved in `research/raw_a/`, text conversions in `research/txt_a/`, and scripts in `research/scripts_a/`.

Conventions:
- Dollar amounts are in the units each filing uses: Flagstar reports in **$ millions**; the other five report in **$ thousands**. I note the unit in each section.
- **Criticized** = special mention + substandard + doubtful (for Flagstar, + "non-accrual", which it uses as a separate risk grade). **Classified** = substandard + doubtful (for Flagstar, substandard + non-accrual, which is how Flagstar itself defines "Classified Loans"). Both are shown as a % of the multifamily (MF) balance in the same table. I computed the percentages; the filings did not report them.
- "FDM" = modifications to borrowers experiencing financial difficulty (ASU 2022-02 disclosures).
- "NOT FOUND" or "NOT DISCLOSED" means I searched the filing and the item is not there. I did not estimate any of these.
- Kearny's fiscal year ends June 30, so its Sept 30, 2026 10-Q covers **three months** (Q1 of fiscal 2027), not nine months.

---

## Summary table (as of Sept 30, 2026)

| Bank (MF label) | MF balance | MF % of loans | Criticized % MF | Classified % MF | Nonaccrual % MF | 30-89 DPD % MF | MF FDMs, 9M 2026 (% of MF) | Term-extension share of MF FDMs | MF ACL (% of MF) |
|---|---|---|---|---|---|---|---|---|---|
| Flagstar (Multi-family) | $25,948M | 41.9% | 36.8% | 25.3% (accruing substandard alone: 17.1%) | 8.19% | 1.51% | $459M (1.77%) | 34% pure term extension; 37% including combination | $424M (1.63%) |
| Dime (Multifamily residential and residential mixed-use) | $2,951,993K | 27.0% | 6.82% | 4.10% | 1.62% | 0.73% | $88,866K (3.0%) | 0% pure; 10.6% term extension + payment delay; 89.4% payment delay only | $16,275K (0.55%) |
| Kearny (Multi-family mortgage) | $2,436,745K | 40.7% | 2.90% (special mention: 0) | 2.90% | 1.67% | 0.51% (plus 90+: 1.30%) | None in Jul-Sep 2026. Calendar Jan-Sep 2026: $24,678K, all in Jan-Mar 2026 (FY basis) | about 38% (term extension + payment delay; derived, see section) | $21,156K (0.87%) |
| ConnectOne (Multifamily, inside the CRE segment) | $3,061,501K (before FV adjustment) | 26.8% | NOT DISCLOSED for MF (CRE segment: 2.23%) | NOT DISCLOSED for MF (CRE: 1.20%) | NOT DISCLOSED for MF (CRE: 0.63%) | NOT DISCLOSED for MF | NOT DISCLOSED for MF (CRE: $30,220K, all term extension) | CRE: 100% term extension | NOT DISCLOSED for MF |
| Peapack-Gladstone (Multifamily property) | $1,832,595K | 25.9% | 3.86% | 2.24% | 2.12% | 1.65% | $8,503K (0.46%) | 0% (all are rate reduction + significant payment delay) | $9,895K (0.54%) |
| Hanover (Multifamily) | $573,391K | 27.5% | 1.26% (special mention: 0) | 1.26% | 0.08% | 0.00% | $6,756K (1.18%) | 0% (all payment delay) | $3,823K (0.67%) |

Trend: the same ratios one year earlier, at Sept 30, 2025 (Kearny's prior period is also Sept 30, 2025)

| Bank | Criticized % MF | Classified % MF | Nonaccrual % MF | MF ACL % | MF FDMs, 9M 2025 |
|---|---|---|---|---|---|
| Flagstar | 31.0% | 24.0% | 8.01% | 1.83% | $0 (no MF row) |
| Dime | 6.24% | 2.92% | 0.00% | 0.37% | $73,988K |
| Kearny | 2.54% | 2.54% | 1.20% | 0.93% | none in Jul-Sep 2025 |
| ConnectOne (CRE segment) | 2.84% | 1.08% | n/a | n/a | CRE: $0 |
| Peapack | 4.63% | 3.72% | 2.45% | 0.98% | $97,310K |
| Hanover | 0.08% | 0.08% | 0.08% | 0.72% | MF: none |

---

## 1. Flagstar (FLG). Files as "Flagstar Bank, National Association" (CIK 910073)

Filings:
- 10-Q, Sept 30, 2026: https://www.sec.gov/Archives/edgar/data/910073/000091007326000084/fbc-20260930.htm
- 10-Q, Sept 30, 2025 (filed as Flagstar Financial, Inc.): https://www.sec.gov/Archives/edgar/data/910073/000091007325000181/fbc-20250930.htm
- The holding company merged into the bank in Oct 2025; the 2026 filing says: "Following the Bank's holding company merger in October 2025…"

Units: $ millions.

**1. Balance and share.** "Multi-family | 25,948 | 41.9% | 28,983 | 47.7%" (MD&A loan composition table; Sept 30, 2026 vs Dec 31, 2025). Rent regulation: "$14.0 billion or 54 percent … secured by properties in New York State… Of these amounts, $12.3 billion or 88 percent … were subject to rent regulation laws to varying degrees… $8.5 billion … were secured by properties in which at least 50 percent of the units were rent-regulated." So $12.3B is 47% of MF, and $8.5B is 33% of MF (my calculation). NYC: $12,857M, 50% of MF (geographic table).

**2. Risk ratings** (Note 5, credit rating by vintage; MF total):

| | 9/30/26 | 12/31/25 | 9/30/25 |
|---|---|---|---|
| Pass | 16,394 | 19,632 | 21,007 |
| Special Mention | 3,001 | 2,065 | 2,145 |
| Substandard | 4,428 | 5,025 | 4,874 |
| Non-accrual (used as a risk grade) | 2,125 | 2,261 | 2,440 |
| Total | 25,948 | 28,983 | 30,466 |
| Criticized % | 36.8% | 32.3% | 31.0% |
| Classified % (Sub + NA) | 25.3% | 25.1% | 24.0% |

- Special mention rose $936M (+45%) in nine months while the MF book shrank $3.0B. SM went from 7.1% to 11.6% of MF.
- The filing defines the grade: "non-accrual loans, which based on existing circumstances, have weaknesses that make collection or liquidation in full highly questionable and improbable." No separate "doubtful" line.
- Bank-wide (all loan types): "Classified Loans at September 30, 2026 and December 31, 2025 were $8.7 billion and $9.7 billion, respectively. The decrease … is primarily attributable to the par payoffs of multi-family and CRE substandard loans and the resolution of a single borrower relationship undergoing bankruptcy proceedings."
- MD&A language explaining the special mention increase: NOT FOUND. The filing discusses only the decline in classified loans.

**3. Delinquency** (Note 5 delinquency table, 9/30/26): "Multi-family | 23,381 | 392 | 50 | 2,125 | 25,948". That is current / 30-89 DPD / 90+ DPD still accruing / non-accrual / total.
- At 12/31/25: 30-89 was 588, 90+ accruing 0, non-accrual 2,261.
- "Approximately 42 percent of our non-accrual loans are current on their contractual payment terms" (bank-wide).
- 90+ still accruing, bank-wide: "$107 million of loans 90 days or more past due that were still accruing interest compared to none as of December 31, 2025." Of this, $50M is MF.
- MF non-accrual with no related allowance: $1,110M; related allowance on MF non-accrual: $76M.

**4. FDMs** (Note 5, "Modifications to Borrowers Experiencing Financial Difficulty"):
- 9M 2026, MF: "Multi-family | 289 | 156 | 14 | 459 | 1.77%". Columns: interest rate reduction $289M, term extension $156M, combination (rate reduction + term extension) $14M, total $459M, 1.77% of class.
- Q3 2026 alone, MF: 66 / — / 13, total 79.
- 9M 2025: no MF modifications (the comparative rows show only CRE, 1-4 family and other).
- Financial effect, 9M 2026 MF: weighted-average rate "From 9.01% | To 5.19%"; weighted-average term extension 1.1 years.
- Subsequent defaults (≥30 DPD within 12 months of modification), 9M 2026 MF: "Multi-family | 84 | 57 | 2 | 143".
- Status of MF loans modified in the prior 12 months, 9/30/26: "Multi-family | 264 | — | 207 | 471". That is current / 30-89 / 90+ / total, so 44% of modified MF are 90+ DPD.

**5. Other.**
- Interest-only: "Our multi-family loan portfolio had $5.3 billion outstanding with interest-only payments at September 30, 2026. Of this, $4.6 billion consisted of term loans that may have contained an initial interest-only period … weighted average interest-only period remaining was 24.7 months… The remaining $0.7 billion relates to loans originated in 2026 secured by non rent-regulated multi-family collateral that were originated on a full interest-only basis."
- Repricing schedule (MD&A table, unpaid principal balance), MF option loans by repricing year: 2026 $1,385M; 2027 $6,938M; 2028 $3,393M; 2029 $2,226M. Non-option MF by maturity: 2026 $461M; 2027 $1,581M.
  - Footnote: "Includes $8.5 billion is secured by rent-regulated properties located in New York State, of which $3.0 billion is scheduled to reprice within the next twelve months."
  - Repriced loans: "$2.3 billion of multifamily loans have reached their repricing date. Approximately 95 percent of the loans that repriced during 2026 are current on their contractual payments or paid off during the year."
- Past maturity: "Excludes $119 million of loans past their contractual maturity date that are in the process of modification or foreclosure." (MF + CRE.)
- DSCR policy: "Loans that do not have a DSCR of 1.0 or greater are evaluated for a potential downgrade to substandard or non-accrual risk rating." The analysis uses "the lowest contractual rate reset option available under the loan terms." An MF DSCR distribution is NOT DISCLOSED.
- LTV distribution for MF: NOT DISCLOSED.
- Rent freeze: "The rent freeze applicable to rent-regulated multi-family apartment buildings in New York City … became effective on October 1, 2026, could increase credit risk…"
- Extensions or renewals that are not counted as FDMs: no quantified disclosure. The filing notes only that appraisals "may be ordered for performing loans when a borrower requests … a modification in loan terms, or an extension of a maturing loan." Renewal policy: "We are focusing originations and renewal retention on borrowers with whom we will have broader customer relationships."
- Interest reserves: NOT FOUND.
- MF ACL: "Multi-family loans | 424 | 1.63%" (12/31/25: 549, 1.89%; 9/30/25: 558, 1.83%).
- MF net charge-offs: 9M 2026, "Multi-family | 202 | 27,416 | 0.98%" (annualized); Q3 2026: $50M (0.76%); 9M 2025: $222M (0.91%). Year-to-date MF gross charge-offs: $214M.
- Payoffs: "$2.6 billion of par payoffs since December 31, 2025, with 42 percent of the payoffs from substandard loans."

**6. MD&A on the provision:** "Increases in the allowance were related to … the impact of the higher interest rate environment including on the New York City rent-regulated multi-family portfolio. These increases were offset by volume reductions in our multi-family portfolio."

---

## 2. Dime (DCOM). Renamed "Dime Commercial Bancshares, Inc." (CIK 846617)

Filings:
- 10-Q, Sept 30, 2026: https://www.sec.gov/Archives/edgar/data/846617/000084661726000052/dcom-20260930x10q.htm
- 10-Q, Sept 30, 2025: https://www.sec.gov/Archives/edgar/data/846617/000084661725000053/dcom-20250930x10q.htm

Units: $ thousands.

**1. Balance.** "Multifamily residential and residential mixed-use | 2,951,993 | 3,424,522" (Note 7; 9/30/26 vs 12/31/25). That is 27% of loans held for investment (MD&A: "represented 27% and 32% of total loans held for investment").
- Rent regulation (MD&A, NYC MF, composition based on revenue): "100% rent regulated | 463,499 | 62%" and "Majority rent regulated | 536,888 | 59". Together that is $1,000,387K, 33.9% of MF (my calculation; the second number in each quote is the weighted average LTV).
- Total MF weighted average LTV is 56%.

**2. Risk ratings** (Note 7 credit risk profile, MF):

| | 9/30/26 | 12/31/25 | 9/30/25 |
|---|---|---|---|
| Pass | 2,750,719 | 3,190,307 | 3,290,940 |
| Special mention | 80,238 | 136,627 | 116,206 |
| Substandard | 121,036 | 97,588 | 102,648 |
| Doubtful | — | — | — |
| Total | 2,951,993 | 3,424,522 | 3,509,794 |
| Criticized % | 6.82% | 6.84% | 6.24% |
| Classified % | 4.10% | 2.85% | 2.92% |

- Substandard by vintage: 2022: 28,032; 2021 and prior: 93,004.
- MD&A explanation of the change in criticized/classified MF: NOT FOUND.

**3. Delinquency** (Note 7 aging, 9/30/26): "Multifamily residential and residential mixed-use | 3,896 | 17,658 | — | 47,773 | 69,327 | 2,882,666 | 2,951,993". That is 30-59 / 60-89 / 90+ accruing / non-accrual / total past due + non-accrual / current / total.
- MF non-accrual was **zero** at 12/31/25 and at 9/30/25.
- 12/31/25: 30-59 was 3,667 and 60-89 was 27,608. 9/30/25: 5,201 and 27,607.
- MF non-accrual with no allowance: 24,918; with allowance: 22,855; related allowance: 5,954.

**4. FDMs.** Column order was verified against the HTML: interest rate reduction / term extension / significant payment delay / term extension + payment delay / payment delay + rate reduction / term extension + rate reduction / total / % of class.
- 9M 2026 MF: "— | — | 79,423 | 9,443 | — | — | 88,866 | 3.0". Q3 2026: 31,651 payment delay + 4,868 term extension + payment delay, total 36,519.
- 9M 2025 MF: 59,196 payment delay + 14,792 payment delay + rate reduction, total 73,988 (2.1%).
- Financial effect, 9M 2026 MF: weighted-average term extension 17 months. Weighted-average "Payment Delay" is 419. The table is captioned "(Dollars in thousands)", so the unit is not stated clearly.
- Performance of MF loans modified in the prior 12 months (9/30/26): "Multifamily … | 41,094 | — | — | — | 47,772 | 88,866". That is current / 30-59 / 60-89 / 90+ / non-accrual / total.
  - So 53.8% of modified MF loans are on non-accrual. That $47,772K equals essentially all MF non-accrual ($47,773K).
  - Text: "there were nine multifamily loans and seven business loans totaling $62.4 million that were modified to borrowers experiencing financial difficulty during the prior 12 months that are on non-accrual status."
  - At 9/30/25 the same table showed MF modified loans of 46,381 current and **27,607 60-89 days past due**. The MF 60-89 bucket also held $27.6M at 12/31/25. Both dates show $0 MF non-accrual.

**5. Other.**
- MF ACL: "Multifamily residential and residential mixed-use | 16,275 | 27.03" (allocated amount, % of loans in category). That is 0.55% of MF (my calculation). 12/31/25: 14,053 (0.41%); 9/30/25: 12,851 (0.37%).
- MF net charge-offs: 9M 2026 gross 20,556, recoveries 108. MD&A ratio: "Multifamily residential and residential mixed-use | 0.85 | —" (9M 2026 vs 9M 2025). Q3 2026 MF charge-offs were 8,337.
- LTV: weighted average by rent type is disclosed (above). A DSCR distribution is NOT DISCLOSED.
- Interest-only, interest reserves, MF repricing schedule, and extensions or renewals not counted as FDMs: NOT FOUND. The only related language is that the company "has enhanced its stress testing and loan review activities to mitigate interest rate reset risk."
- Accruing 90+: "There were no accruing loans 90 days or more past due at September 30, 2026 or at December 31, 2025."
- Context: Dime announced a merger with ES Bancshares (Empire State Bank) on Oct 20, 2026.

**6. MD&A:** provision "attributable to charge-offs, provisioning for individually analyzed loans and growth in the business loan portfolio." There is no MF-specific explanation of the criticized trend.

---

## 3. Kearny Financial (KRNY), CIK 1617242. Fiscal year ends June 30

Filings:
- 10-Q, Sept 30, 2026 (Q1 FY2027): https://www.sec.gov/Archives/edgar/data/1617242/000161724226000033/krny-20260930.htm
- 10-Q, Sept 30, 2025: https://www.sec.gov/Archives/edgar/data/1617242/000161724225000073/krny-20250930.htm
- 10-K, June 30, 2026 (for FY FDM detail): https://www.sec.gov/Archives/edgar/data/1617242/000161724226000020/krny-20260630.htm
- 10-Q, Mar 31, 2026 (for Jan-Mar 2026 FDMs): https://www.sec.gov/Archives/edgar/data/1617242/000161724226000009/krny-20260331.htm

Units: $ thousands.

**1. Balance.** "Multi-family mortgage | 2,436,745 | 2,499,894" (Note 5; 9/30/26 vs 6/30/26). That is 40.7% of total loans (my calculation).
- Rent-regulated share: NOT DISCLOSED.
- MF LTV: "Multi-family mortgage | 2,436,745 | 61%". The filing says LTV is "based on current period loan balances and original appraised values at the time of origination unless a current appraisal has been obtained…"

**2. Risk ratings** (Note 5, MF):

| | 9/30/26 | 6/30/26 | 9/30/25 |
|---|---|---|---|
| Pass | 2,365,972 | 2,430,530 | 2,573,549 |
| Special Mention | — | — | — |
| Substandard | 70,773 | 69,364 | 67,188 |
| Doubtful | — | — | — |
| Total | 2,436,745 | 2,499,894 | 2,640,737 |
| Criticized = Classified % | 2.90% | 2.77% | 2.54% |

- Kearny reports **zero** MF special mention at all three dates.
- Substandard sits almost entirely in the "Prior" vintage: 70,730.

**3. Delinquency** (9/30/26): "Multi-family mortgage | 9,339 | 3,201 | 31,783 | 44,323 | 2,392,422 | 2,436,745". That is 30-59 / 60-89 / 90+ / total past due / current / total.
- Nonaccrual: "Multi-family mortgage | — | 9,582 | 31,036 | 40,618". That is 90+ accruing / nonaccrual with ACL / nonaccrual without ACL / total nonperforming.
- 6/30/26: nonaccrual 36,880; 9/30/25: 31,615.
- MD&A: "The increase in nonperforming assets was largely attributable to an increase in nonperforming multi-family mortgage loans."
- In process of foreclosure: "14 commercial loans with aggregate carrying values … $33.5 million." Loan type is not split out.

**4. FDMs.**
- Jul-Sep 2026: "No loan modifications were made to borrowers experiencing financial difficulty during the three months ended September 30, 2026 and 2025."
- Jan-Mar 2026 (March 10-Q): "Multi-family mortgage | — | — | 24,678 | 24,678 | 0.97%". The whole amount sits in the column "Payment Delay, Term Extension, and Interest Rate Reductions".
- FY ended 6/30/26 (10-K): "Multi-family mortgage | 2,404 | — | 9,339 | 15,339 | — | 27,082 | 1.08%". Columns: payment delay / term extension / term extension + payment delay / payment delay + rate reduction / term extension + rate reduction / total / %.
  - The FY total ($27,082K) is about equal to the nine months to March ($27,091K), which implies no new MF FDMs in Apr-Jun 2026. That is my inference.
  - 9,339 + 15,339 = 24,678, the Jan-Mar amount. That suggests the Jan-Mar modifications split as $9,339K term extension + payment delay and $15,339K payment delay + rate reduction. That is about 38% involving term extension. This split is derived, not stated.
- Status of MF modified in the last 12 months (9/30/26): "Multi-family mortgage | 15,298 | 11,734 | — | 11,734 | 2,395". That is current / 30-89 / 90+ / total past due / non-accrual. So 43% of modified MF (by balance) were 30-89 DPD at 9/30/26, vs 2,404 at 6/30/26.
- Subsequent defaults: the 10-K says none in FY2026. The 9/30/26 10-Q has no updated statement: NOT FOUND.

**5. Other.**
- MF ACL: "Multi-family mortgage | … | 21,156" (Note 6). That is 0.87% of MF. 6/30/26: 22,561 (0.90%); 9/30/25: 24,644 (0.93%).
- MF net charge-offs, Q3 calendar 2026: gross 248, recoveries 0.
- Interest-only, interest reserves, repricing/reset schedule, DSCR, rent regulation, and extensions or renewals outside FDMs: NOT FOUND.

**6. MD&A:** no explanation of the MF substandard trend beyond the nonperforming sentence above.

---

## 4. ConnectOne (CNOB), CIK 712771

Filings:
- 10-Q, Sept 30, 2026: https://www.sec.gov/Archives/edgar/data/712771/000143774926034207/cnob20260930_10q.htm
- 10-Q, Sept 30, 2025: https://www.sec.gov/Archives/edgar/data/712771/000143774925032796/cnob20250930_10q.htm
- A 10-Q/A for June 30, 2026 was filed "solely to correct a clerical error on the cover page regarding the reported number of common shares outstanding." It has no credit content.

Units: $ thousands.

Important limit: ConnectOne reports risk ratings, nonaccrual, past-due, FDM and ACL tables by **segment**. Multifamily sits inside "Commercial real estate," so most MF-specific items are NOT DISCLOSED. CRE-segment figures are shown for context only.

**1. Balance.** "Multifamily | 3,061,501 | 59% | 3,477,302 | 58%" (MD&A CRE disaggregation, before fair value adjustment; the second number is weighted average LTV "typically determined at loan origination"). That is 26.8% of gross loans (my calculation).
- Geography: NJ 1,708,030; NY 870,914.
- Held for sale: "loans held-for-sale consisted of multifamily commercial real estate loans with an unpaid principal balance of $753.7 million, which were carried at a fair value of $678.9 million." These are excluded from all loan and credit tables.
- Rent-stabilized: "Exposure to New York City rent-stabilized loans would decline by 59% to approximately $271.0 million proforma at September 30, 2026 from approximately $656.4 million at June 30, 2026." Also: "Loans secured by New York City rent-stabilized properties represented approximately 61% of the pool."

**2. Risk ratings.** MF: NOT DISCLOSED. CRE segment (which includes MF) at 9/30/26: special mention 82,286; substandard 95,605; doubtful 0; total 7,981,622. That is 2.23% criticized and 1.20% classified. At 12/31/25: 2.82% / 1.31%. At 9/30/25: 2.84% / 1.08%.
- Renewal policy (relevant to item 5): "We evaluate whether a modification, extension or renewal of a loan is a current period origination in accordance with GAAP. Generally, loans up for renewal are subject to a full credit evaluation before the renewal is granted and such loans are considered current period originations for purposes of the table below." So renewed loans appear in the 2026 vintage column (CRE 2026 vintage: $1,177,062K).

**3. Delinquency.** MF: NOT DISCLOSED.
- CRE segment 9/30/26: 30-59 —; 60-89 3,061; 90+ accruing —; nonaccrual 49,990.
- MD&A: "The increase was primarily driven by a group of New York City multifamily loans secured by rent-stabilized properties, which added $29.9 million (net of charge-offs) to nonaccrual loans during the second quarter of 2026 and remained on nonaccrual as of September 30, 2026." Also: "None of the loans transferred to loans held-for-sale were on nonaccrual status."

**4. FDMs.** MF: NOT DISCLOSED by type.
- CRE 9M 2026: "Commercial real estate | 30,220 | - | - | 30,220 | 7,981,622 | 0.38", all term extension, weighted average 23 months.
- CRE status: 30,220 current, 2,371 90+ DPD.
- MF-specific: "The loan was a $2.4 million multifamily loan modified in November 2025 through a term extension" (a payment default via partial charge-off).

**5. Other.**
- HFS transfer and sale: "$23.0 million pretax loss on loans held-for-sale … The recognized loss on the pool is attributed to increases in market interest rates since the loans were originated. In connection with the transfer, the Company charged off $22.2 million of allowance for credit losses previously established on PCD loans in the pool."
  - Sale completed Oct 29, 2026: $690.2M UPB for $621.7M.
- MF net charge-offs: not tabulated by MF, but the MD&A says: "Of the $29.9 million in charge-offs, $27.0 million related to New York City multifamily loans secured by rent-stabilized properties". That is in addition to the $22.2M PCD charge-offs on the MF pool moved to HFS.
- MF ACL: NOT DISCLOSED. CRE ACL is 87,506, 1.10% of CRE.
- PCD rent-stabilized NYC MF: $28.1M at 9/30/26, vs $146.3M at 6/30/26.
- Rent Guidelines Board: "approved 0% rent adjustments for both one-year and two-year leases on rent-stabilized apartments commencing between October 1, 2026 and September 30, 2027."
- Interest-only, interest reserves, MF reset schedule and DSCR distribution: NOT FOUND.

**6. MD&A:** quoted above (nonaccrual driver; HFS rationale: "reduces the Company's concentrations in CRE and New York City rent-stabilized loans").

---

## 5. Peapack-Gladstone (PGC), CIK 1050743

Filings:
- 10-Q, Sept 30, 2026: https://www.sec.gov/Archives/edgar/data/1050743/000119312526451100/pgc-20260930.htm
- 10-Q, Sept 30, 2025: https://www.sec.gov/Archives/edgar/data/1050743/000119312525271685/pgc-20250930.htm

Units: $ thousands.

**1. Balance.** "Multifamily mortgage | 1,832,595 | 25.9 | 1,862,592 | 29.8" (Note 3).
- Concentration: "Multifamily real estate loans as a percent of total regulatory capital of the Bank | 223%".
- Rent-regulated share: NOT DISCLOSED. The filing lists only "changes in New York City rent regulation" as a risk factor.

**2. Risk ratings** (Note 3, "Multifamily property"):

| | 9/30/26 | 12/31/25 | 9/30/25 |
|---|---|---|---|
| Pass | 1,761,912 | 1,792,138 | 1,713,304 |
| Special mention | 29,552 | 14,087 | 16,422 |
| Substandard | 41,131 | 56,367 | 66,807 |
| Doubtful | — | — | — |
| Total | 1,832,595 | 1,862,592 | 1,796,533 |
| Criticized % | 3.86% | 3.78% | 4.63% |
| Classified % | 2.24% | 3.03% | 3.72% |

MD&A explanation: "Classified loans declined primarily due to the upgrade of four multifamily loans totaling $22.7 million, the liquidation of one multifamily loan totaling $7.2 million, the payoff of one multifamily loan totaling $2.3 million … partially offset by the downgrade of five multifamily loans totaling $17.8 million." Also: "The increase in special mention loans was primarily due to five multifamily loans totaling $28.3 million…"

**3. Delinquency.**
- Nonaccrual: "Multifamily property | 34,070 | 38,884 | 200". That is nonaccrual with no ACL / nonaccrual / 90+ still accruing.
- Past due excluding nonaccrual: "Multifamily property | 4,944 | 25,326 | 200 | 30,470".
- MD&A: "The increase in past due loans at September 30, 2026 was primarily due to six multifamily loans with an aggregate outstanding balance of $30.3 million… operating expenses, including insurance, utilities and maintenance costs continue to rise faster than revenue streams." Also: "Multifamily loans represented approximately 68 percent of nonperforming assets."

**4. FDMs.**
- 9M 2026 MF: "Combination Interest Rate Reduction and Significant Payment Delay … Multifamily property | 8,503 | 0.46%". There were no MF term extensions. Text: "three multifamily loans … totaling $8.5 million."
- 9M 2025 MF: 46,749 significant payment delay + 50,561 rate reduction + payment delay = 97,310.
- Payment status of modified loans at 9/30/26: "Multifamily property | 36,126 | — | —" (current / 30-89 / 90+).
- Subsequent defaults, 9M 2026: no MF. 9M 2025: MF 29,599 + 16,477 + 2,882 = 48,958.
- **Disclosure roll-off:** "The decrease in performing modifications was primarily related to ten multifamily loans totaling $52.8 million that had performed in accordance with their modified terms for at least twelve consecutive months and accordingly no longer meet the reporting criteria for loan modifications. Additionally, $15.5 million in multifamily loans … were placed on nonaccrual status."
- Performing modifications (all loan types) fell from 95,266 at 12/31/25 to 28,388. Footnote: "Excludes modifications included in nonaccrual loans of $24.7 million at September 30, 2026."

**5. Other.**
- MF ACL: "Multifamily property | 38,884 | 1,434 | 1,793,711 | 8,461 | 1,832,595 | 9,895". That is 0.54% of MF. 12/31/25: 12,458 (0.67%); 9/30/25: 17,611 (0.98%).
- MF charge-offs, 9M 2026: 10,043 gross, no recoveries. MD&A: "$10.0 million related to four multifamily loans."
- MF originations, 9M 2026: 137,220 closed.
- Interest-only, interest reserves, reset schedule, LTV and DSCR distributions for MF, and extensions or renewals outside FDMs: NOT FOUND.

**6. MD&A:** quoted above.

---

## 6. Hanover Bancorp (HNVR), CIK 1828588

Filings:
- 10-Q, Sept 30, 2026: https://www.sec.gov/Archives/edgar/data/1828588/000110465926123839/hnvr-20260930x10q.htm
- 10-Q, Sept 30, 2025: https://www.sec.gov/Archives/edgar/data/1828588/000110465925108453/hnvr-20250930x10q.htm

Units: $ thousands.

**1. Balance.** "Multifamily | 573,391 | 541,083" (Note 4). That is 27.5% of total loans.
- Rent type (MD&A): "Market | 146 | 380,631 | 66% … Stabilized | 92 | 192,760 | 34% | 2,095 | 60.8% | 1.43 | 12". Stabilized LTV is 60.8% and current DSCR is 1.43. Market LTV is 60.8% and DSCR is 1.38.

**2. Risk ratings** (Note 4, MF):

| | 9/30/26 | 12/31/25 | 9/30/25 |
|---|---|---|---|
| Pass | 566,179 | 540,634 | 536,884 |
| Special Mention | — | — | — |
| Substandard | 7,212 | 449 | 449 |
| Total | 573,391 | 541,083 | 537,333 |
| Criticized = Classified % | 1.26% | 0.08% | 0.08% |

MD&A explanation of the MF substandard increase: NOT FOUND. Bank-wide: "Total loans having credit risk ratings of Special Mention and Substandard were $59.6 million at September 30, 2026."

**3. Delinquency.**
- Nonaccrual: "Multifamily | — | 456 | —". Aging: "Multifamily | — | — | 456 | 456 | 572,935 | 573,391".
- At 12/31/25: 30-59 was 1,413 and 60-89 was 856.

**4. FDMs.**
- 9M 2026: "Multifamily | — | 6,756 | — | — | — | 1.18%". All payment delay, weighted average 14 (months is not stated for this column).
- None in Q3 2026. None for MF in 9M 2025.
- "No such loans that have been modified in the last twelve-month periods preceding September 30, 2026 … were past due."
- Note: the $6,756K MF payment-delay modification equals the gap between MF substandard ($7,212K) and MF nonaccrual ($456K). The filing does not state that these are the same loans.

**5. Other.**
- Reset schedule: "12% of the loan balances in these combined portfolios will either have a scheduled rate reset or mature in 2026, with another 51% with scheduled rate resets or maturing in 2027."
  - MF market-rent resets or maturities: 2026 52,999 (3.59% average rate); 2027 182,428 (4.40%).
  - MF stabilized: 2026 24,390 (3.97%); 2027 126,803 (4.32%).
  - So $309.2M of MF, 54% of MF, resets or matures in 2027 (my calculation).
- Stress test on the stabilized book (rate recast to 6.75%, 30-year amortization; LTV at a 6.25% cap rate): "< 1.0 | 8 | 21,739 | 4% | 62% | 98%". At 9/30/25 the same bucket was 9 loans, $13,946K, projected LTV 96%.
- Renewal language: "Matured loans that qualified for renewal have been retained while others have paid off in full through refinances. The majority of the rate resetting loans remain as performing loans at the new higher interest rate." The amount of renewals is NOT DISCLOSED.
- Guarantees: "72% of the rent stabilized loans and 74% of the entire multifamily portfolio are further enhanced with personal guarantees."
- MF ACL: ending balance 3,823, 0.67% of MF. 12/31/25: 3,387; 9/30/25: 3,886 (0.72%).
- MF charge-offs, 9M 2026: 104 gross, 1 recovery.
- Interest-only and interest reserves: NOT FOUND.

**6. MD&A:** "Based on the maturities and rate resets in the previous 12 months, we believe the overall demand for multifamily housing in our market will allow our borrowers to address any adverse impact proactively."

---

## Items not found in any Group A filing

- Interest reserves on MF loans: none of the six filings mention them.
- Quantified extensions or renewals granted to borrowers who are **not** classified as experiencing financial difficulty: none of the six quantify these. ConnectOne (renewals are treated as current-period originations in the vintage table) and Hanover (matured loans "that qualified for renewal have been retained") describe the practice but give no amounts.
- MF DSCR distributions: only Hanover discloses one, and only as a stress test of its stabilized book.
