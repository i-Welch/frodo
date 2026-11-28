# Multifamily credit quality from SEC filings: group B

Banks: Merchants Bancorp (MBIN), Banc of California (BANC), The Bancorp (TBBK), Valley National (VLY), WaFd (WAFD), Columbia Financial (CLBK), Provident Financial Services (PFS).

Sources: primary EDGAR filings only. Raw HTML is saved in `research/raw_b/`, plain-text conversions in `research/txt_b/`, and scripts in `research/scripts_b/`. All dollar figures are in thousands unless stated otherwise. Percentages are my own arithmetic on the filed figures.

Definitions used throughout:
- **Criticized** = special mention + substandard + doubtful. A "watch" grade counts as pass wherever the bank says it is not criticized; WaFd and Merchants both say this.
- **Classified** = substandard + doubtful (+ loss, where reported).
- **Nonaccrual %** = multifamily nonaccrual / multifamily loans.
- **FDM** = modifications to borrowers experiencing financial difficulty, as disclosed under ASU 2022-02.

"NOT DISCLOSED" means I searched the filing and found no multifamily-specific figure. It does not mean the figure is zero.

---

## Summary table (Sept 30, 2026; WaFd at its FY-end Sept 30, 2026)

| Bank (MF label) | MF balance | MF % of loans | Criticized % MF | Classified % MF | Nonaccrual % MF | Classified ÷ nonaccrual | MF FDMs, 9M 2026 | Share of MF FDMs that are term extensions | ACL % MF |
|---|---|---|---|---|---|---|---|---|---|
| MBIN ("Multi-family financing", MF FIN) | $6,088,475 | 49.6% | 6.18% | 3.68% | 2.06% | 1.8x | $129,455 (2.1% of MF) | 100% combine term extension and payment delay; none is a pure term extension | 0.91% |
| BANC ("Multi-family" RE mortgage) | $5,376,885 | 21.9% | 4.32% | 2.77% | 0.13% | 22.0x | $137,450 (2.6% of MF) | 100% term extension (WA 31 months) | NOT DISCLOSED (segment level only) |
| TBBK ("Real estate bridge lending", REBL; "primarily" apartments) | $2,427,108 | 33.5% | 2.64% | 1.50% | 0.52% | 2.9x | $0 | n/a | 0.29% |
| VLY (only "Commercial real estate", which includes MF; MF itself is $9,024,673, 17.0% of loans) | CRE $28,034,157 | (MF 17.0%) | CRE 10.23% | CRE 6.52% | CRE 0.90% | CRE 7.2x | CRE $194,038 | CRE: 6% term extension, 73% payment delay, 21% rate reduction | CRE 0.90% (MF NOT DISCLOSED) |
| WAFD ("Multi-family") | $4,097,872 | 21.3% | 9.26% | 4.26% | 0.93% | 4.6x | $16,020 (12 months to 9/30/26, 0.39%) | 45% term extension, 55% payment deferral | 0.52% |
| CLBK ("Multifamily"; risk table excludes PCD) | $3,704,346 excl. PCD ($3,758,256 incl. PCD) | 32.0% | 0.94% | 0.88% | 0.34% | 2.6x | $0 | n/a | 0.94% |
| PFS ("Multi-family" mortgage) | $3,841,754 | 19.0% | 0.64% | 0.09% | 0.05% | 1.8x | $0 | n/a | NOT DISCLOSED (segment level only) |

Prior year (Sept 30, 2025) for trend:

| Bank | MF balance | Criticized % | Classified % | Nonaccrual % | MF FDMs, 9M 2025 | ACL % MF |
|---|---|---|---|---|---|---|
| MBIN | $4,877,477 | 8.12% | 6.31% | 4.34% | $98,930 (59% pure term extension, 41% term extension + payment delay) | 1.20% |
| BANC | $6,124,673 | 5.48% | 2.98% | 0.01% | $67,446 (100% term extension) | NOT DISCLOSED |
| TBBK (REBL) | $2,131,689 | 8.69% | 6.11% | 1.72% | $0 (9M 2024: $87,836 rate reduction + payment deferral) | 0.29% |
| VLY (CRE) | $26,166,116 | 12.52% | 7.84% | 0.90% | CRE $165,010 | CRE 1.14% |
| WAFD | $4,631,321 | 6.35% | 3.39% | 0.41% | $21,762 (FY2025, 100% term extension) | 0.56% |
| CLBK | $1,612,105 | 0.57% | 0.00% | 0.00% | $0 | 0.63% |
| PFS | $3,534,751 | 1.16% | 0.22% | 0.01% | $0 | NOT DISCLOSED |

Not disclosed for any of the seven banks at the multifamily level: interest reserves, interest-only balances, loans past maturity that are still accruing, and extensions or renewals made *outside* the FDM framework. The exceptions are TBBK's description of REBL extension options and Merchants' note that vintage is reset on extension, both covered below. MF-specific LTV/DSCR distributions are also not disclosed; TBBK gives origination LTV by state, and Valley gives one combined CRE LTV/DSCR.

---

## 1. Merchants Bancorp (MBIN), Carmel, IN

Filings:
- 10-Q Q3 2026: https://www.sec.gov/Archives/edgar/data/1629019/000110465926123854/mbin-20260930x10q.htm
- 10-Q Q3 2025: https://www.sec.gov/Archives/edgar/data/1629019/000110465925108470/mbin-20250930x10q.htm

**Segment definition (Note 4).** "Multi-Family Financing (MF FIN): The Company specializes in originating multi-family financing that can be Market Rate or Affordable. The portfolio includes loans for construction, acquisition, refinance, or permanent financing. Loans are typically secured by real estate mortgages, assignment of LIHTCs, and/or equity interest in the underlying properties." The filing does not split the book into affordable and market-rate, or into construction, bridge and permanent.

**1. Balance.** Multi-family financing was $6,088,475 of $12,266,753 loans receivable (49.6%), up from $5,332,680 at 12/31/25 (Note 4 loan table). MD&A: "an increase of $755.8 million, or 14%, in multi-family financing loans... reflecting higher origination volume for construction and other loans generated through multi-family segment that will remain on our balance sheet until they convert to permanent financing or are otherwise paid off typically within two to five years."
- Geography (MD&A): Indiana $1,780,926 (29%), New York $908,886 (15%), Texas 5%, Florida 4%, California 4%, and other states 43%.
- $2,834,607 of the MF book sits in the "Revolving Loans" vintage column of the risk-rating table.
- MD&A: "approximately 97% of total loans reprice within three months." This is a bank-wide figure.

**2. Risk ratings, MF FIN at 9/30/26** (Note 4, "credit risk profile... based on internal risk rating category and origination year"):

| Grade | Amount | % of MF |
|---|---|---|
| Pass | 5,712,490 | 93.8% |
| Special mention | 151,849 | 2.49% |
| Substandard | 224,136 | 3.68% |
| Doubtful | — | 0% |
| Total | 6,088,475 | |

This gives criticized of $375,985 (6.18%) and classified of $224,136 (3.68%).
- At 12/31/25 the figures were SM $165,636 and substandard $213,289.
- At 9/30/25 they were SM $88,180 and substandard $307,977, so criticized was 8.12% and classified 6.31%.
- Pass includes "Watch loans, which represent loans that remain sound and collectible but exhibit characteristics that warrant closer ongoing monitoring." The amount of watch loans is not disclosed.
- Vintage note, verbatim: "Year of origination is originally based on the origination date of a loan and updated when the maturity date is amended due to extension or modification." The 2026 vintage column therefore can include extended loans. That column carries MF special mention of $57,450 and substandard of $16,099. The filing does not say how much of the 2026 column is extensions.

**3. Delinquency and nonaccrual, MF FIN at 9/30/26** (Note 4 aging and nonperforming tables):
- 30-59 DPD: $21,734.
- 60-89 DPD: $11,313, so 30-89 DPD totals $33,047 (0.54%).
- 90+ DPD: $120,944 (1.99%).
- Nonaccrual: $125,259 (2.06%). None is 90+ and accruing.
- At 9/30/25, nonaccrual was $211,567 (4.34%) and 90+ DPD was $203,870.
- Gap: substandard of $224,136 against nonaccrual of $125,259 leaves about $98.9M of substandard MF on accrual.
- The collateral-dependent MF balance equals the whole substandard balance ($224,136), with an ACL allocation of $6,696.

**4. FDMs, MF FIN** (Note 4, "Modifications to Borrowers Experiencing Financial Difficulty"):

| Period | Amount | Type | % of MF | Financial effect |
|---|---|---|---|---|
| Q3 2026 | $114,693 | All "Combination - Term Extension and Payment Delay" | 2% | "Added a weighted average of 5 months" |
| 9M 2026 | $129,455 | All the same combination type | 2% | "Added a weighted average of 6 months" |
| 9M 2025 | $98,930 | $58,695 term extension and $40,235 combination | 2% | Term extension added a WA of 10 months |

Performance of loans modified in the prior 12 months, at 9/30/26: MF current $122,030, 30-89 DPD $0, 90+ DPD $18,798, out of a total of $140,828. At 9/30/25, all $98,930 was current.
- Verbatim: "During the nine months ended September 30, 2026 two healthcare and one multi-family loans totaling $44.1 million defaulted after receiving payment delay and/or term extension modifications, within the previous twelve months."
- Specific reserves on all FDMs (all segments) were $1.2M.

**5. ACL, charge-offs and other**
- **ACL.** ACL on MF FIN was $55,408 (0.91% of MF) at 9/30/26, against $58,494 (1.20%) at 9/30/25 (Note 4 ACL rollforward).
- **Charge-offs and provision.**
  - 9M 2026: MF charge-offs $29,993, recoveries $3,100, net $26,893. MF provision for 9M 2026 was $39,260.
  - Q3 2026: charge-offs $3,800, recoveries $149.
  - 9M 2025: charge-offs $76,333. Full year 2025: $114,281.
  - By vintage, 9M 2026 MF charge-offs fell mostly in the 2022 vintage ($23,831).
- **Credit default swaps.** Verbatim: "As of September 30, 2026, 6% of the criticized loans were covered by credit default swaps." The CDS notional was $135,972, and loans protected by CDS had UPB of $2.1B.
- **LIHTC exposure (Note 5).** LIHTC investments were $288,849, of which $54,906 was held for future syndication, with unfunded commitments of $106,659. Advances to LIHTC funds were $101.7M. Up to about $31.7M of acquisition fees remained fully constrained.
- **Not disclosed:** construction/bridge split, interest reserves, interest-only balances, past-maturity accruing loans, extensions outside FDM, and MF LTV/DSCR.

**6. MD&A language** (all bank-wide):
- "Overall, criticized loans receivable of $460.1 million decreased $122.1 million, or 21%, compared to $582.2 million at September 30, 2025... These declines are consistent with the Company's expectation that migration to criticized status would stabilize and eventually subside, and workout efforts would yield an increase in resolutions."
- "Loans receivable classified as Special Mention, which often serve as an earlier-stage indicator of potential credit deterioration, declined to $181.4 million... increasing $25.7 million, or 16%, compared to $155.7 million at September 30, 2025."

I found no mention of Pedcor or United Fidelity in the Q3 2026 10-Q.

---

## 2. Banc of California (BANC)

Filings:
- 10-Q Q3 2026: https://www.sec.gov/Archives/edgar/data/1169770/000162828026071683/banc-20260930.htm
- 10-Q Q3 2025: https://www.sec.gov/Archives/edgar/data/1169770/000162828025050892/banc-20250930.htm

**1. Balance.** Real estate mortgage "Multi-family" was $5,376,885 of $24,590,523 HFI (21.9%), down from $6,089,417 (24%) at 12/31/25 and $6,124,673 at 9/30/25.
- Multi-family construction loans are not in this class; they sit in real estate construction and land.

**2. Risk ratings, Multi-family at 9/30/26** (Note 4 credit risk table):
- Classified: $148,748 (2.77%).
- Special mention: $83,573 (1.55%).
- Pass: $5,144,564.
- Criticized: $232,321 (4.32%).
- Vintage table: "1-2 High pass" $385,060, "3-4.5 Pass" $4,759,504, "5 Special mention" $83,573 and "6-8 Classified" $148,748. Of the classified amount, $83,725 is 2022 vintage and $33,061 is prior.
- At 12/31/25: classified $166,385 and SM $216,286.
- At 9/30/25: classified $182,431 and SM $153,360.

**3. Delinquency and nonaccrual, 9/30/26:**
- 30-89 DPD: $0.
- 90+ DPD: $6,755.
- Nonaccrual: $6,755 (0.13%), all "With No Related Allowance."
- At 9/30/25, nonaccrual was $841 and there were no past-dues.
- **Gap:** classified MF of $148.7M against nonaccrual of $6.8M, a ratio of about 22x. About $142M of classified MF is accruing.

**4. FDMs, Multi-family** (Note 4, "Loan Modifications"):
- 9M 2026: $137,450, all term extension, 2.6% of the class. WA term extension "31" months.
- Q3 2026: $33,725 term extension, WA 3 months.
- 9M 2025: $67,446, all term extension, WA 12 months.
- Payment status of loans modified in the prior 12 months, at 9/30/26: MF $137,450 current, $0 past due.
- The table of modifications that subsequently defaulted has no MF row.

**5. ACL, charge-offs and other**
- **ACL:** NOT DISCLOSED for MF. The ALLL is given only for the "Real Estate Mortgage" segment: $132,861 for the whole $13.48B segment.
- **MF gross charge-offs (MD&A charge-off table).**
  - Q3 2026: $1,752.
  - Q2 2026: $68,249.
  - 9M 2026: $70,001, against $3,275 for 9M 2025.
  - MF recoveries for 9M 2026 were $692, so net charge-offs were about $69,309.
  - By vintage, 9M 2026 MF charge-offs were $51,970 from 2022 and $18,031 from prior years.
- **Q2 2026 loan sale.** Verbatim: "During the second quarter of 2026, the Company executed several strategic balance sheet actions, including... (ii) the transfer of $827.0 million of selected commercial real estate and multi-family construction loans from HFI to HFS as part of a targeted loan sale process". The remaining targeted sales closed October 21, 2026. The Q3 10-Q does not attribute the Q2 MF-mortgage charge-off to a specific event.
- **Nonperforming loan flows.** "Nonperforming loans and leases HFI increased by $18.1 million... due mainly to additions of $515.5 million, offset partially by transfers to loans HFS of $303.0 million, charge-offs of $114.9 million..." These figures are bank-wide.
- **Not disclosed:** MF LTV/DSCR, interest-only balances, rent-regulated exposure, and extensions outside FDM.

**6. MD&A:** "Special mention loans and leases decreased by $106.5 million... primarily reflecting the targeted loan sale transfer in the second quarter of 2026. The largest decreases occurred in multi-family real estate mortgage loans, which declined by $132.7 million." Separately: "Loans and leases accruing and 30-89 days past due decreased... due mainly to decreases of $32.9 million in multi-family real estate mortgage delinquent loans."

---

## 3. The Bancorp (TBBK): real estate bridge lending (REBL)

Filings:
- 10-Q Q3 2026: https://www.sec.gov/Archives/edgar/data/1295401/000162828026070894/tbbk-20260930.htm
- 10-Q Q3 2025: https://www.sec.gov/Archives/edgar/data/1295401/000129540125000004/tbbk-20250930x10q.htm

**Segment definition.**
- Q3 2026: "REBL loans are primarily collateralized by apartment buildings, or other commercial real estate"; REBL is "comprised primarily of apartment building rehabilitation loans."
- Q3 2025: "These loans generally have three-year terms with two one-year extensions to allow for the rehabilitation work to be completed and rentals stabilized for an extended period, before being refinanced at lower rates through U.S. Government Sponsored Entities or other lenders." Also: "Real estate bridge lending is comprised of workforce housing."
- I did not find the extension-option language in the Q3 2026 10-Q.

**1. Balance.** REBL was $2,427,108 of $7,243,183 loans (33.5%), up from $2,188,952 at 12/31/25. A further $53,730 of REBL is carried at fair value, and "Other loans" includes $109.9M of warehouse financing of REBL sales to third parties.
- Contractual maturity (MD&A): $958,969 within one year and $1,468,139 in one to five years.
- Origination-date LTV by state (MD&A):

| State | Balance | Origination LTV |
|---|---|---|
| Texas | $619,508 | 71% |
| Georgia | $366,388 | 72% |
| Florida | $277,044 | 67% |
| Missouri | $105,780 | 74% |
| Michigan | $98,499 | 64% |
| Ohio | $97,380 | 71% |
| Other | $862,509 | 70% |

These are origination LTVs; no current LTV or DSCR is disclosed.

**2. Risk ratings, REBL at 9/30/26:**
- Pass: $2,362,986. Non-rated: $71.
- Special mention: $27,594 (1.14%).
- Substandard: $36,457 (1.50%).
- Criticized: $64,051 (2.64%). Classified: 1.50%.
- At 12/31/25: SM $9,576 and substandard $73,900.
- At 9/30/25: SM $55,096 and substandard $130,206, so criticized was 8.69% and classified 6.11%.

**3. Delinquency and nonaccrual, 9/30/26:**
- 30-59 DPD: $8,234. 60-89 DPD: $19,360.
- 90+ accruing: $0.
- Nonaccrual: $12,700 (0.52%), with a related ACL of $796.
- The SM amounts by vintage ($8,234 in 2024 and $19,360 in 2022) equal the 30-59 and 60-89 DPD amounts exactly.
- At 9/30/25: 60-89 DPD $19,372, 90+ accruing $17,942 and nonaccrual $36,677 (1.72%).
- MD&A: "The $11.3 million decrease is primarily driven by a $14.5 million REBL loan that left 90 days or more past due status after we entered into a loan agreement with a new borrower with greater financial capacity."

**4. FDMs.** There were none on REBL in 9M 2026 or 9M 2025. In 9M 2024 there were $87,836 of REBL "Interest rate reduction and payment deferral" modifications (4.01% of REBL), per the Q3 2025 10-Q.

**5. ACL, charge-offs and other**
- **ACL:** REBL ACL was $7,018, 0.29% of REBL. This comes from the Note 5 ACL rollforward; the MD&A ACL table shows the same $7,018 against $2,427,108 of REBL, which is 33.51% of total loans.
- **Charge-offs:** 9M 2026 REBL charge-offs were $0.
- **ACL method (Q3 2025).** "As charge-offs have generally not been experienced for multifamily (apartment building loans) which comprise the REBL portfolio, the ACL is determined by qualitative factors." Also: "On the basis of 'as is' and 'as stabilized' LTVs, increases to the allowance were not required."
- **OREO.** OREO was $70,734 at 9/30/26, against $60,695 at 12/31/25. The Q3 2025 10-Q says "the majority of the Bank's 'Other Real Estate Owned' property is comprised of an apartment complex," with a balance of $43.0M at 9/30/25. The 2026 10-Q does not break OREO down by property type.
- **Interest rate caps (Q3 2025 10-Q).** REBL borrowers "are required to purchase interest rate caps that will partially limit the increase in borrowing costs during the term of the loan."
- **Not disclosed:** interest reserves, how many extension options have been exercised, and past-maturity loans.

**6. MD&A:** "At September 30, 2026, there were $166.5 million of loans classified as special mention and substandard in total, a decrease of $27.9 million... primarily driven by a $19.4 million decrease in criticized Real estate bridge loans."

---

## 4. Valley National Bancorp (VLY)

Filings:
- 10-Q Q3 2026: https://www.sec.gov/Archives/edgar/data/714310/000071431026000049/vly-20260930.htm
- 10-Q Q3 2025: https://www.sec.gov/Archives/edgar/data/714310/000071431025000157/vly-20250930.htm

**Important limitation.** Valley breaks out multifamily only in the MD&A loan-composition table. Every credit table (risk rating, past due, nonaccrual, FDM, ACL, charge-offs) is at the "Commercial real estate" class, which combines non-owner occupied, multifamily and owner occupied. **No MF-specific credit metrics are disclosed.** The CRE figures below are context only and should not be read as multifamily figures.

**1. Balance.** Multifamily was $9,024,673 (17.0% of $53,189,984 loans), against $8,394,694 at 9/30/25.
- Footnote: "Includes loans collateralized by properties that are greater than 50 percent rent regulated totaling approximately $535 million." The figure was $651 million at 9/30/25.
- CRE overall: "combined weighted average loan-to-value ratio of 59 percent and debt service coverage ratio of 1.64 at September 30, 2026."

**2. Risk ratings, total CRE at 9/30/26** ($28,034,157):
- Pass: $25,165,696.
- Special mention: $1,041,205 (3.71%).
- Substandard: $1,783,590 (6.36%).
- Doubtful: $43,666 (0.16%).
- Criticized: 10.23%. Classified: 6.52%.
- At 9/30/25: SM $1,223,983, substandard $2,009,672 and doubtful $42,935 on $26,166,116, so criticized was 12.52% and classified 7.84%.
- **MF-specific grades are NOT DISCLOSED.**

**3. Delinquency and nonaccrual, total CRE at 9/30/26:**
- 30-59 DPD: $72,568. 60-89 DPD: $10,869. 90+ accruing: $10,295.
- Nonaccrual: $253,088 (0.90%), against $235,754 (0.90%) at 9/30/25.
- CRE classified is 7.2x CRE nonaccrual.
- MF-specific: NOT DISCLOSED.

**4. FDMs, total CRE, 9M 2026:**

| Type | Amount |
|---|---|
| Interest rate reduction | $41,227 |
| Term extension | $11,698 |
| Other-than-insignificant payment delay | $141,113 |
| Total | $194,038 (0.69% of CRE) |

- Q3 2026 alone: $140,665 of CRE payment delay, with a WA deferral of 5 months.
- At 9/30/26, CRE loans modified in the prior 12 months: $210,655 current and $4,454 90+ DPD.
- 9M 2025 CRE FDMs: $165,010, of which $108,497 was payment delay and $34,949 term extension.
- MF-specific: NOT DISCLOSED.

**5. ACL and charge-offs**
- ACL on "Commercial real estate" (excluding construction) was $252,903 (0.90%), against $297,685 (1.14%) at 9/30/25.
- 9M 2026 CRE net charge-offs were $43,428, or 0.21% annualized.
- MF-specific: NOT DISCLOSED.

**6. MD&A.** The Q3 provision "was mainly impacted by increases in (i) the economic forecast component... (ii) non-economic qualitative reserves and (iii) specific reserves associated with certain collateral dependent loans, partially offset by (iv) a decline in quantitative reserves largely within certain commercial real estate loan categories." There is no MF-specific discussion of criticized loans.

---

## 5. WaFd Inc (WAFD): FY ended Sept 30, 2026 (10-K)

Filings:
- 10-K FY2026: https://www.sec.gov/Archives/edgar/data/936528/000093652826000079/wfsl-20260930.htm
- 10-K FY2025: https://www.sec.gov/Archives/edgar/data/936528/000093652825000117/wfsl-20250930.htm

**1. Balance.**
- Multi-family amortized cost was $4,097,872 of $19,240,856 (21.3%), per the Note D/E tables.
- The gross balance was $4,147,922, 20.1% of gross loans.
- At 9/30/25, amortized cost was $4,631,321.
- "the reclassification of $428,944,000 of multi-family loans to held for sale." Those loans are excluded from all HFI credit tables.
- Underwriting: "multi-family residential loans are originated in amounts up to 75% of the appraised value."
- Maturity or repricing: $1,999,431 less than 1 year, $1,090,387 in 1-5 years and $987,527 in 5-15 years. This combines maturity and repricing.

**2. Risk ratings, Multi-family at 9/30/26** (Note E):

| Grade | Amount | % of MF |
|---|---|---|
| Pass | 3,606,290 | |
| Watch | 112,257 | 2.74% (not criticized) |
| Special mention | 204,641 | 4.99% |
| Substandard | 172,348 | 4.21% |
| Doubtful | 2,336 | 0.06% |
| Loss | — | |

This gives criticized of $379,325 (9.26%) and classified of $174,684 (4.26%).
- At 9/30/25 (no watch column): SM $136,817, substandard $154,807 and doubtful $2,350, so criticized was 6.35% and classified 3.39%.
- The watch definition includes "(3) construction delays or delays in lease up/stabilization, (4) declining market trends" and "A loan designated as a 'watch' is not considered criticized."

**3. Delinquency and nonaccrual, 9/30/26:**
- 30 DPD: $11. 60 DPD: $2,982. 90+ DPD: $30,070.
- Nonaccrual: $38,095 (0.93%), with no ACL and none 90+ accruing.
- At 9/30/25: nonaccrual $19,121 (0.41%).
- Gap: classified $174.7M against nonaccrual $38.1M, a ratio of 4.6x.
- Bank-wide MD&A, verbatim: "the Bank had $414,349,000 of loans that were less than 90 days delinquent at September 30, 2026 but were classified as substandard for one or more reasons. If these loans were deemed non-performing, the Company's ratio of total non-performing assets as a percent of total assets would have increased to 1.84%."

**4. FDMs, Multi-family, 12 months to 9/30/26:**
- Term extension: $7,244.
- Payment deferral: $8,776.
- Total: $16,020 (0.39% of MF). WA term extension: 24 months.
- All $16,020 was current at 9/30/26. "None of the loans modified in the twelve months ended September 30, 2026 have defaulted after modification."
- FY2025: $21,762, all term extension, WA 15 months.
- Policy language: "Often a term extension is needed in the short term in order to evaluate the need for further corrective action. Payment delays and interest-only payments may also be approved during the modification period." Also: "Renewals of commercial lines to borrowers experiencing financial difficulty are included within the disclosures below though many of these are made in the normal course of business."

**5. ACL, charge-offs and other**
- **ACL.** MF ACL was $21,507 (0.52%), against $25,953 (0.56%) at 9/30/25. MD&A: "The allowance for multi-family decreased as $428,944,000 of the portfolio was reclassified as held for sale and was no longer subject to the ACL."
- **Charge-offs.** FY2026 MF charge-offs were $803 with $0 recoveries; FY2025 charge-offs were $555.
- **Originations.** MF originations were $464,991 in FY2026, against $104,035 in FY2025.
- **Not disclosed:** interest reserves, MF interest-only balances, past-maturity loans, and MF LTV/DSCR distributions.

---

## 6. Columbia Financial (CLBK)

Columbia Financial filed under a new CIK after its second-step conversion.

Filings:
- 10-Q Q3 2026: https://www.sec.gov/Archives/edgar/data/2115119/000211511926000037/clbk-20260930.htm
- Q3 2025 10-Q, filed under the old CIK 1723596: https://www.sec.gov/Archives/edgar/data/1723596/000172359625000365/clbk-20250930.htm

**Context.** Columbia "completed its acquisition of Northfield Bancorp, Inc." on July 20, 2026, and MF rose by $2.0B. The Q3 2026 credit tables therefore reflect acquired loans about 2.5 months after they were marked to fair value. The acquisition also brought:
- A "day 1 Northfield CECL adjustment of $47.1 million". Of that, the initial allowance on MF PSL (purchased seasoned loans) was $23,812 and on MF PCD $523.
- A bargain purchase gain of $25.7M.

**1. Balance.** Multifamily excluding PCD was $3,704,346 of $11,586,427 gross loans (32.0%). Including PCD MF of $53,910, it was $3,758,256. At 12/31/25 it was $1,677,613, and at 9/30/25 $1,612,105.

**2. Risk ratings, Multifamily at 9/30/26, excluding PCD loans:**
- Pass: $3,669,348.
- Special mention: $2,493 (0.07%).
- Substandard: $32,505 (0.88%).
- Criticized: $34,998 (0.94%).
- **The risk-rating table excludes the $53,910 of PCD multifamily.**
- At 9/30/25: SM $9,120, substandard $0.
- Columbia's pass grades include "4w" watch loans.

**3. Delinquency and nonaccrual, 9/30/26** (ex-PCD):
- 30-59 DPD: $2,230. 60-89 DPD: $0. 90+ DPD: $11,494.
- Nonaccrual: $12,542 (0.34%), against $0 at both 12/31/25 and 9/30/25.
- Individually analyzed MF: $11,698, with no specific allowance.

**4. FDMs.** There were no multifamily FDMs in 9M 2026 or 9M 2025; the only rows are CRE ($985) and commercial business.

**5. ACL and charge-offs**
- MF ACL was $35,306 (0.94% of $3,758,256), against $10,182 (0.63%) at 9/30/25.
- 9M 2026 MF charge-offs were $0.
- **Not disclosed:** rent-regulated share, LTV/DSCR, interest-only balances, and extensions.

**6. MD&A.** The MD&A has no MF-specific discussion of criticized loans. Its one-to-four family and construction nonperforming-loan discussion does not cover MF.

---

## 7. Provident Financial Services (PFS)

Filings:
- 10-Q Q3 2026: https://www.sec.gov/Archives/edgar/data/1178970/000162828026071762/pfs-20260930.htm
- 10-Q Q3 2025: https://www.sec.gov/Archives/edgar/data/1178970/000162828025050020/pfs-20250930.htm

**1. Balance.** Multi-family mortgage was $3,841,754 of $20,184,393 gross loans (19.0%). The MD&A CRE concentration table, which is on a collateral basis and includes construction, shows multi-family of $4,182,698 (34.5% of CRE).
- Footnote: "Within the multi-family portfolio above, rent-stabilized loans totaled less than 1% of the portfolio."

**2. Risk ratings, Multi-family at 9/30/26:**
- Special mention: $21,418 (0.56%), all 2023 vintage.
- Substandard: $3,327 (0.09%).
- Doubtful and loss: $0.
- Criticized: $24,745 (0.64%).
- Pass/Watch: $3,817,009. The watch grade (rating 5) is folded into "Pass/Watch" and not reported separately.
- At 9/30/25: SM $33,081 and substandard $7,838, so criticized was 1.16%.

**3. Delinquency and nonaccrual, 9/30/26:**
- 30-59 and 60-89 DPD: $0.
- Nonaccrual: $1,831 (0.05%), with no related allowance.
- At 9/30/25: nonaccrual $424.

**4. FDMs.** There were no multi-family FDMs in 9M 2026. The 12-month aging table shows a multi-family row of $0.

**5. ACL and charge-offs**
- **ACL:** NOT DISCLOSED for MF. It is reported only for "Mortgage loans": $132,763 on $14.05B.
- **Charge-offs:** 9M 2026 MF gross charge-offs were $687 ($201 from 2025 vintage and $486 from prior years). MF recoveries are not disclosed.

**6. MD&A.** There is no MF-specific discussion of criticized loans. The large nonaccrual increase was in commercial loans: "four commercial loans on senior housing properties totaling $81.2 million that are the subject of related bankruptcy filings."

---

## Notes on method and caveats

- For BANC, PFS and Valley, MF ACL is not separable from the filings. Valley's MF credit quality is not separable at all.
- WaFd's figures are fiscal-year, from its 10-K; its FDM figures cover 12 months, not 9.
- Merchants' MF FIN includes construction and bridge loans; the split is not disclosed.
- TBBK's REBL is "primarily" apartments, so it is not a pure MF figure.
- Ratios use the bank's own MF class balance as the denominator. Columbia's criticized ratio uses the ex-PCD balance, because the risk table excludes PCD.
