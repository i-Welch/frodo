# United Fidelity Bank, fsb (FDIC cert 29566, RSSD 391575): why the loans went bad

Research date: 2026-11-28 (the day after the failure). Raw downloads are in `research/raw_c/`. Dollar figures from call reports are in thousands ($K) unless stated otherwise.

Labels used below:
- **[PRIMARY]**: read in a primary document I downloaded. Each one has a URL and a short verbatim quote.
- **[REPORTED]**: reported by a named outlet. Each one has a URL.
- **[NOT FOUND]**: searched for and not located.
- **[DERIVED]**: my own arithmetic on primary figures, labeled as such.

---

## 0. Corrections to the "already known" brief

1. **EA 2013-152 is not a 2013 OCC formal agreement.** It is the OCC's *termination* of the 2010 OTS Supervisory Agreement. [PRIMARY] https://occ.gov/static/enforcement-actions/ea2013-152.pdf: "the Comptroller directs that the Agreement between the Bank and the Comptroller be, and it hereby is, TERMINATED." The OCC enforcement database records the 2010 agreement as complete 2010-08-13 and terminated 2013-08-05 (termination document 2013-152). Source: https://apps.occ.gov/EASearch/api/WebSearch/Actions?q=United+Fidelity
2. **The consent order is dated Oct 31, 2023.** It was announced Nov 16, 2023, and the OCC document number is #2023-031. [PRIMARY] https://www.occ.gov/static/enforcement-actions/ea2023-031.pdf: "Digitally Signed, Dated: 2023.10.31".
3. **The immediate parent is Fidelity Federal Bancorp.** On its failed-bank page, the FDIC names the bank's immediate shareholder as Fidelity Federal Bancorp, not Pedcor Financial LLC. [PRIMARY] https://www.fdic.gov/bank-failures/failed-bank-list/united-fidelity-bank-fsb: "All shares of United Fidelity Bank, fsb are owned by its holding company, Fidelity Federal Bancorp, Evansville, IN." The chain above it (Pedcor Financial, LLC → Pedcor Financial Bancorp → Fidelity Federal Bancorp → bank) is set out in the Fed agreement (§1.C below).
4. **There was a third enforcement action in 2026 that the brief did not list: a Prompt Corrective Action Directive.** See §1.D.

---

## 1. Findings: the enforcement record [PRIMARY]

### A. 2010 OTS Supervisory Agreement (Aug 13, 2010)
https://occ.gov/static/ots/enforcement/97445.pdf

- **Affiliate transactions.** "the Association shall take specific steps to resolve the affiliate transaction violations identified in the 2009 ROE and to comply with the express terms and conditions of each written agreement covering a derivative transaction with an affiliate." Every new or amended affiliate transaction required prior notice under 12 C.F.R. §563.41 and Regulation W.
- **Concentrations.** The bank had to set stratification categories "such as real estate investments, multifamily Government National Mortgage Association (GNMA) securities, counterparty risk, and transactions with affiliates".
- **Interest rate risk.** The bank had to bring its NPV ratios within limits "without consideration of the affiliate derivative agreements."
- **Real estate investment.** A real estate investment policy was required, covering "valuation methodologies" and "appraisal standards".
- **Signatories** included directors Bruce A. Cordingley and Donald R. Neel.

### B. OCC Consent Order AA-CE-2023-40 (#2023-031), signed Oct 31, 2023
https://www.occ.gov/static/enforcement-actions/ea2023-031.pdf (announced in https://occ.gov/news-issuances/news-releases/2023/nr-occ-2023-126.html)

- **Findings (Art. II).** "unsafe or unsound practices, including those related to its board and management oversight; strategic planning; capital planning; stress testing; ... concentration risk management; credit review; credit analysis; risk assessment; allowance for credit losses methodology; data management; internal audit; and internal controls."
- **Capital (Art. IV).** Required minimums were CET1 8%, leverage 9%, tier 1 10% and total capital 12%. The capital plan had to "include appropriate capital stress testing, including for commercial real estate concentrations." If the bank failed these requirements, it had to submit a Disposition Plan "to sell or merge the Bank, or implement a voluntary liquidation plan".
- **Concentrations (Art. VII).** The order names the concentration as "the Bank's concentration in commercial real estate, including multifamily affordable housing". It required "portfolio-level stress tests ... consistent with the size, characteristics, and risk profile of the multifamily affordable housing portfolio".
- **Legal lending limit and LTV breaches (Art. X(2)(g)).** "a plan to address the Bank's current exposure to loans exceeding the Bank's legal lending limit and supervisory LTV limits, with concrete strategies and associated timelines".
- **Credit derivatives (Art. XIII).** "a plan to address the Bank's current exposure to loans exceeding its legal lending limit inappropriately supported by the diminished credit derivatives' structure". The order also required "the inclusion of gross loan balances of loans with credit derivatives to calculate credit concentrations, the ACL, and capital stress tests".
- **Annual reviews (Art. XI).** Reviews had to "address refinance risk and the potential impact of significant changes in terms upon maturity or refinance".
- **Allowance (Art. XII).** The ACL had to segment assets "including the multi-family housing portfolio".
- **Underwriting (Art. X).** Required "consistent and accurate debt service coverage calculations".
- **What the order does not contain.** It has no provisions on affiliate or related-party lending, Regulation W or §23A/23B, insiders, or appraisals. The words "Pedcor", "appraisal", "insider" and "23A" do not appear.
- **Signatories.** The board members who signed include Bruce A. Cordingley, Gerald K. Pedigo and Donald R. Neel.

### C. Federal Reserve Written Agreement, Docket 24-014-WA/RB-HC, executed June 18, 2024
https://www.federalreserve.gov/newsevents/pressreleases/files/enf20240625a1.pdf

- **Ownership chain.** "Pedcor Financial, LLC ... owns and controls Pedcor Financial Bancorp ... that owns and controls Fidelity Federal Bancorp ... that owns and controls United Fidelity Bank, FSB".
- **How the Fed describes the OCC order.** It "address[es] unsafe or unsound practices related to capital planning, risk management, contingency funding planning, and oversight by senior management and the Bank's board of directors".
- **Requirements.** The holding companies must act as a source of strength. They need prior approval for dividends and for any "interest payments due on subordinated debentures", and the Companies "shall not, directly or indirectly, incur, increase, prepay, or guarantee any debt without the prior written approval of the Reserve Bank."
- **What it does not contain.** There are no loan-level or affiliate-transaction provisions. Bruce Cordingley signed for Pedcor Financial, LLC and Pedcor Financial Bancorp, and Donald R. Neel signed for Fidelity Federal Bancorp.

### D. OCC Prompt Corrective Action Directive AA-ENF-2026-42 (effective Sept 17, 2026), superseded by the First Amended PCA Directive AA-ENF-2026-42A (Sept 29, 2026)
Original (scanned image, page 1 read): https://www.occ.gov/static/enforcement-actions/eaAA-ENF-2026-42.pdf
Amended (text): https://www.occ.gov/static/enforcement-actions/eaAA-ENF-2026-42A.pdf

- **Capital category.** The original directive is stamped "Effective September 17, 2026" and states "the Bank's Prompt Corrective Action ('PCA') capital category is critically undercapitalized". The amended directive (signed "Dated 2026.09.29" by Leslie Chumbley, Director for Special Supervision) was issued "in response to the Bank's request in writing pursuant to 12 C.F.R. § 6.24".
- **Required plans.** A Capital Restoration Plan and a "sale of shares plan" were both due "By no later than October 4, 2026".
- **Lending freeze.** No new lending without prior OCC non-objection, including "make, increase, renew, or extend any commercial loan" and any investment "secured by commercial real estate".
- **Pedcor ring-fence.** Asset transfers and any "extension of credit" or "acceptance or transference of risk" were barred with "Non-Independent Parties". The definition of those parties includes "any director, officer, or employee of any subsidiary or affiliate of Pedcor Financial, LLC, or Pedcor Investments, LLC" and their relatives. The bank also had to comply with 12 U.S.C. §371c (Section 23A) "as if the exception in 12 U.S.C. § 371c(d)(1) does not apply".
- **Deposit monitoring.** The bank had to deliver weekly reports of deposit accounts of subsidiaries, affiliates, insiders and insiders of affiliates, starting with balances as of September 11, 2026.
- **Deposit cap.** "the Bank may not allow its total deposits ... to exceed the total deposits held by the Bank as of the close of business September 17, 2026".
- **Status.** The OCC enforcement database records both directives as terminated 2026-11-27.

### E. Closure (Nov 27, 2026)
- **OCC.** https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-106.html: the bank "was in an unsafe or unsound condition to transact business and was likely to be unable to pay its obligations or meet its depositors' demands in the normal course of business."
- **FDIC.** https://www.fdic.gov/news/press-releases/2026/first-citizens-bank-trust-company-raleigh-north-carolina-assumes: "approximately $5.9 billion in total assets and $5.4 billion in total deposits ... cost to the Deposit Insurance Fund (DIF) ... will be $1.83 billion." The release mentions no loss-share agreement.
- **First Citizens.** https://newsroom.firstcitizens.com/2026-11-27-First-Citizens-Bank-Enters-into-Whole-Bank-Purchase-of-United-Fidelity-Bank,-fsb: "assets of $5.9 billion, deposits of $4.5 billion and loans of $3.1 billion ... winning bid provided for an asset discount of approximately $2.6 billion and no deposit premium." It also says "The agreement also includes UFB's subsidiaries, including Pedcor Homes Corporation real estate development and management subsidiary."

---

## 2. Findings: who the borrowers and counterparties were [PRIMARY unless marked]

### A. Pedcor is the bank's owner and markets the bank as its financing partner
- **Ownership (2021).** Fidelity Federal Bancorp's 2021 Reg A offering circular (SEC CIK 910492) says "Pedcor Financial owns 100% of Pedcor Financial Bancorp, which owns 97.7% of FFED". It also says Pedcor Financial is "100% beneficially owned by three individuals: Gerald Pedigo, Bruce Cordingley, and Philip Stoffregen". https://www.sec.gov/Archives/edgar/data/910492/000110465921128946/tm2121328d2_partiiandiii.htm
- **Pedcor's banking page.** https://www.pedcorcompanies.com/our-services/banking/ says: "our bank affiliate work side-by-side with Pedcor and many others to propel affordable housing financing"; "Our banking affiliate partners with Pedcor to create unique financial tools to create affordable housing communities"; and "UFB also provides property management software and accounting services to affiliates of Pedcor Investments."
- **ICB merger.** Pedcor's announcement (https://www.pedcorcompanies.com/international-city-bank-merger-with-united-fidelity-bank/) says International City Bank (Long Beach, CA) merged into UFB "at the close of business on November 30, 2021". It quotes ICB's former CEO: "for over two decades ICB has partnered with UFB on many real estate and related transactions due to the common ownership held by the Pedcor Companies."

### B. Before the boom, the bank's affordable-housing exposure to Pedcor partnerships was mostly securities, and it was documented as related-party (FFED audited FY2020 statements, Note 24, in the 2021 offering circular, same URL as above)
- **Construction draw-up GNMA securities.** "UFB has purchased construction draw-up GNMA securities that have underlying mortgage loans to partnerships, which are owned in part by, or by an affiliate of, the Pedigo-Cordingley Group. These GNMA securities have a total carrying value of $416,107 and $311,777 at December 31, 2020 and 2019".
- **Municipal bonds.** UFB also bought "municipal bonds that have underlying mortgage loans to partnerships that will convert into the GNMA securities", carried at $63,098 (2020).
- **Further commitments.** UFB had committed to buy more construction draw-up GNMA issues for Pedcor-affiliated partnerships totaling $46,598 (2020) and $66,955 (2019).
- **Put options with Pedcor.** UFB entered "put option agreements with Pedcor Investments, LLC (PILLC), a related party, and PFB" to hedge fixed-rate GNMA securities on Pedcor-affiliated projects.
- **Embedded derivatives booked as capital.** "the initial values of the premiums, host debt instruments and derivative assets issued relative to the GNMA transactions ... have been recorded as capital contributions to FFED from PFB."
- **Structuring fee.** "in 2016 FFED agreed to pay a one-time structuring fee as compensation to PILLC for creating the structure of these underlying transactions. During 2016, FFED paid to PILLC $3,877."
- **Guarantees of the bank's LP stakes.** PILLC agreed to "guarantee UFB's return of capital in specific limited partnerships", and FFED "paid a one time 3% fee on UFB's capital contribution to PILLC". The named partnerships were BH Village Green Apartments, BH Grammercy, BH Emerson II, BH Northlake, Naples SI and BH Millstone, totaling $19,414 of LP investment.
- **Development fees owed by Pedcor partnerships.** "real estate development and construction fees receivable were $40,540 and $33,679, of which $40,115 and $33,679 was due from various partnerships developed by PILLC".
- **Related-party loans.** These were small at the time: the year-end 2020 balance was $44,061. Related-party deposits were $119,397.
- **Land deals with Pedcor partnerships.** UFB subsidiary Village Capital Corporation (VCC) bought land and sold or optioned it to Pedcor partnerships. For example: "In March 2020, VCC sold a portion of the Spring Water property to Pedcor Investments-2018-CLXIII, L.P., a related party, for approximately $3,870"; and VCC held "a purchase option contract related to Grand Station with Pedcor Investments-2018- CLXXI, L.P., a related party."

### C. The bank directly owned and operated apartments through subsidiaries
- **Pedcor Homes portfolio.** https://www.pedcorhomes.com/about: "PHC is a wholly-owned subsidiary of United Fidelity Bank, fsb ... The current Pedcor Homes apartment portfolio consists of 53 properties, totaling over 9,400 units located in IN, IL, TN, FL, NC, SC, and GA." It also says "In 2020 and 2021, Pedcor's acquisition activity expanded with the acquisition of twelve communities in Georgia, North and South Carolina."
- **Acquisition vehicles.** https://www.pedcorhomes.com/acquisitions: "Pedcor Housing Corporation and Village Capital Corporation are service corporation subsidiaries of United Fidelity Bank ... All acquisitions by these companies are all cash purchases".
- **On the balance sheet.** The call report line "Direct and indirect investments in real estate ventures" (RC item 9, RCFD3656) was: $425,385 (12/2021), $614,782 (12/2022), $808,578 (12/2023), $974,866 (12/2024), $1,021,899 (12/2025), $1,063,161 (6/2026) and $1,032,027 (9/2026). Total assets at 9/30/2026 were $5,915,451. [PRIMARY, FFIEC call reports; links in §3]

### D. One named 2026 deal: the bank as private-placement bond buyer for a Pedcor partnership
MSHDA Board Docket, July 16, 2026 (Inducement Resolution #44c-249): https://www.michigan.gov/mshda/-/media/Project/Websites/mshda/about/board/dockets/07162026-Board-Docket_approved_accessible.pdf
- **Project.** Whispering Pines Apartments, City of Coldwater, Branch County, MI. 156 family units, acquisition and rehabilitation.
- **Borrower.** "Pedcor Investments-2025-CCXI, Limited Dividend Housing Association Limited Partnership".
- **Sponsor.** Whispering Pines Housing Company, LLC, 770 3rd Avenue SW, Carmel, IN. This is the same street address the Fed agreement gives for Pedcor Financial.
- **Loan.** "Total Loan Amount: $12,876,399 (55.12% of aggregate basis)". Total development cost is $25,268,561 (estimated).
- **Bank's role.** "United Fidelity Bank, fsb (the 'Bond Purchaser') will purchase the bonds as a 'qualified institutional buyer' or an 'accredited investor'".
- **Related-party acquisition.** "Acquisition is not an arms-length transaction."
- **Other Pedcor entities on the deal.** The general contractor is Pedcor Construction Management, LLC and the property manager is Pedcor Management Corporation.
- **Outcome.** [NOT FOUND] whether the bonds closed, especially given that the September 2026 PCA directive barred new commercial credit.

### E. What the call reports attribute to insiders
- **RC-M item 1.a.** Aggregate credit to executive officers, directors, principal shareholders and their related interests (RCFD6164) was $11,323 (12/2021), $11,916 (12/2022), $97,503 (12/2023), $129,787 (12/2024), $117,992 (12/2025), $86,094 (6/2026) and $85,738 (9/2026). The FDIC series (LNEXAMT) shows $171,601 at 6/30/2023. The number of insiders over the reporting threshold (RCFD6165) was 4 at 9/30/2026.
- **What this implies.** The call reports do **not** classify the ~$2.7B multifamily book as credit to insiders' related interests. The only insider exposure reported is $85.7M.

### F. Who the $2.7B multifamily borrowers were
- **Bank's own statement (Jan 25, 2023).** Its press release, still hosted at https://www.bankofstcroix.com/united-fidelity-bank-finances-over-2-7-billion-in-affordable-housing-loans-and-investments-in-2022/, says the bank "financed or developed over $2.7 billion in affordable housing loans and investments in 2022 ... nationwide". It quotes CEO Neel: "The bank and its holding company recently raised or have commitments for approximately $34 million in new capital to assist United Fidelity Bank and its housing-related subsidiaries".
- **[NOT FOUND]** Any public list of the 2021–2022 multifamily loan borrowers, or any document showing what share were Pedcor partnerships versus third parties. Sources checked without a loan-level hit:
  - MSRB EMMA quick search for "Pedcor" (fuzzy issuer match only; privately placed bonds bought by a bank are often not posted)
  - CourtListener/RECAP searches for "United Fidelity Bank" and "Pedcor Investments" (2023+ filings)
  - Wayback captures of unitedfidelity.com
  - Web searches of state housing finance agency sites. Only MSHDA hit.
  - HUD's LIHTC database was not useful: it does not record lenders.

---

## 3. Findings: call report detail (FFIEC CDR) [PRIMARY]

**Sources.**
- Call report facsimiles were retrieved as `https://cdr.ffiec.gov/public/ViewFacsimileDirect.aspx?ds=call&idType=fdiccert&id=29566&date=MMDDYYYY` for 12/31/2021–12/31/2025, 6/30/2026 and 9/30/2026. The bank files the FFIEC 031 form (it has foreign offices in the USVI).
- The 9/30/2026 report shows "Last Updated on 10/30/2026".
- The FDIC series come from https://api.fdic.gov/banks/financials?filters=CERT:29566.

### A. Q3 2026: how ~$2.1B became noncurrent
- **The loans were current, not delinquent.** The 9/30/2026 report, Schedule RI-E, item 7 ("other explanations"), says: "Included in nonaccrual loans reported in Schedule RC-N 'Secured by multifamily (5 or more) residential properties in domestic offices' are loans of $2.14 billion accounted for on a nonaccrual cash-basis method. Although reported as nonaccrual, interest income is recognized when cash payments are received. **These loans were current prior to being placed on nonaccrual status** and may continue to contribute interest income to the Consolidated Report of Income through cash collections."
- **RC-N at 9/30/2026.**
  - Multifamily nonaccrual (RCON3501) was $2,143,246, up from $121 at 6/30/2026.
  - Multifamily 30–89 days past due (RCON3499) was $0, and 90+ days past due (RCON3500) was $0.
  - Total nonaccrual loans (RCFD1403) were $2,159,092.
- **No reported modifications.** Multifamily loan modifications to borrowers in financial difficulty were $0, both for performing loans (RC-C Memo 1.c) and for past due or nonaccrual loans (RC-N Memo 1.c).
- **Charge-offs (YTD 9/30/2026, RI-B Part I).**
  - Multifamily (RIAD3588): $362,453.
  - All loans (RIAD4635): $362,608.
  - Recoveries: $15.
- **Allowance roll-forward (RI-B Part II).** $81,846 opening + $15 recoveries − $362,608 charge-offs + $287,070 provision = $6,323 ending.
- **Provisions (YTD).** Total provision for credit losses (RIADJJ33) was $319,000. That includes $31,930 for "other financial assets measured at amortized cost" (RIADJJ02). The ending allowance on those other assets (RCFDJJ03) was $0.
- **Net loss.**
  - Pre-tax loss (RIAD4301): −$338,880.
  - Taxes (RIAD4302): −$89,239.
  - YTD net loss: −$249,641. FDIC NETINCQ puts the Q3 loss at −$246,851.
- **Equity.**
  - Equity capital was $389,667 at 9/30, versus $652,530 at 6/30.
  - Other comprehensive income was −$20,097 YTD.
  - "Other transactions with stockholders" was +$10,635 YTD: cash-equivalent capital contributions of $2,541 and non-cash-equivalent capital contributions of $8,094.
- **Capital ratios as filed (RC-R, 9/30/2026).**

  | Measure | 9/30/2026 | 6/30/2026 |
  |---|---|---|
  | Leverage ratio | 5.8188% | 10.1619% |
  | CET1 ratio | 4.7392% | 11.0824% |
  | Tier 1 risk-based ratio | 6.6431% | 13.2615% |
  | Total capital ratio | 7.2647% | 15.0851% |

  Tier 1 capital was $367,726, of which CET1 was $262,335 and additional tier 1 was $105,391 (RC item 23 shows $105,391 of perpetual preferred stock). These filed ratios are not the ratios of a critically undercapitalized bank. That conflicts with the OCC's Sept 17 classification; see Open Questions.

### B. The maturity wall: the multifamily cohort's maturity or repricing dates sit in a narrow window
RC-C Memo 2.b covers all loans other than closed-end first-lien 1-4 family, **excluding nonaccrual**, by remaining maturity or next repricing date:

| Date | ≤3 mo (A570) | 3–12 mo (A571) | 1–3 yr (A572) | 3–5 yr (A573) | 5–15 yr (A574) | >15 yr (A575) |
|---|---|---|---|---|---|---|
| 12/31/2021 | 83,193 | 18,527 | 47,420 | 113,251 | 686,623 | 39,099 |
| 12/31/2022 | 95,814 | 29,071 | 57,410 | 118,171 | **3,011,158** | 27,850 |
| 12/31/2023 | 88,539 | 36,956 | 84,925 | **2,835,452** | 579,452 | 12,817 |
| 12/31/2024 | 85,271 | 37,159 | 103,524 | **3,228,513** | 47,841 | 12,466 |
| 12/31/2025 | 82,649 | 23,763 | **2,691,635** | 529,340 | 35,086 | 7,024 |
| 6/30/2026 | 66,536 | 22,318 | **3,090,201** | 80,725 | 31,771 | 6,838 |
| 9/30/2026 | 69,319 | 18,894 | 638,669 | 14,208 | 32,396 | 6,344 |

- **[DERIVED]** The 1–3 year bucket fell by $2,451,532 in Q3 2026 because nonaccrual loans are excluded from this memo item. So the loans moved to nonaccrual in Q3 were, at 6/30/2026, loans whose maturity or next repricing was 1–3 years out.
- **[DERIVED]** Intersecting the year-end buckets for the large block (>5 yrs at 12/2022; 3–5 yrs at 12/2023 and 12/2024; 1–3 yrs at 12/2025) puts its maturity or repricing dates roughly between 12/31/2027 and 12/31/2028. This bounds the date; it is not a reported figure.
- **Net interest income** (RIAD4074) was negative: −$18,385 (2023), −$49,451 (2024), −$40,230 (2025) and −$23,864 (9M 2026). Interest expense (RIAD4073) was $239,062 in 2024 against interest income (RIAD4107) of $189,611.

### C. Where the earnings came from: noninterest income detail (Schedule RI and RI-E)

| Item ($K) | 2021 | 2022 | 2023 | 2024 | 2025 | 9M 2026 |
|---|---|---|---|---|---|---|
| Total noninterest income (RIAD4079) | 51,046 | 210,825 | 163,875 | 150,219 | 118,791 | 73,468 |
| Net gains on sales of other assets (RIADB496) | 1,303 | 63,925 | 43,460 | −63 | 14,197 | 5,209 |
| Other noninterest income (RIADB497) | 47,096 | 145,741 | 119,024 | 149,113 | 102,677 | 67,017 |
| of which "Pass through [income from] investment on LP's" (RI-E) | 9,525 | 70,025 | 69,222 | 116,319 | 69,489 | 26,504 |
| of which "Development and Construction Fees" (RI-E) | 11,470 | 12,475 * | 27,280 | 19,743 | 22,717 | 10,344 |
| of which FMV change of "variable portion of derivative" (RI-E) | 4,251 * | 29,466 | NR | NR | −12,246 | 10,842 |
| of which net rent income (RI-E) | 9,907 | NR | — | — | — | (rent and lease income 6.9M, per RI-E note) |

\* Disclosed in the RI-E free-text note (TEXT4769), not in an itemized line.

- **Text quoted.** RI-E labels are quoted from the filings, for example "(TEXT4463) Pass through income from investment on LP's".
- **Fee receivable.** Other assets (RC-F) carry a "Development & Construction Mgmt Fee Receivable" line every year.
- **Real-estate expense.** "Expenses related with investment in real estate" were $7,379 (2021), $6,375 (2022), $3,051 (2023), $3,970 (2024), $8,738 (2025) and $7,569 (9M 2026).
- **[NOT FOUND]** What the $63.9M (2022) and $43.5M (2023) "net gains on sales of other assets" were, and who the buyers were.

### D. Capital contributions from the parent every year (RI-E item 5: other transactions with stockholders)

| Year | Cash-equivalent contributions | Non-cash-equivalent contributions |
|---|---|---|
| 2021 | 1,344 | 6,079 |
| 2022 | 20,067 | 10,735 |
| 2023 | 59,196 | 3,865 |
| 2024 | 29,003 | 3,654 |
| 2025 | 15,704 | 20,422 |
| 9M 2026 | 2,541 | 8,094 |

### E. Credit derivatives (relevant to consent order Art. XIII)
- **Purchased credit protection.** CDS purchased protection notional (RC-L 7.a.1, column B, RCFDC969) was $263,796 (12/2021), $868,685 (12/2022), $586,722 (12/2023) and $0 (12/2024 onward).
- **Capital treatment.** In 2022 and 2023, the full amount was reported as "purchased protection that is recognized as a guarantee for regulatory capital purposes" (RCFDG404).
- **Off-balance-sheet derivatives.** The FDIC series (OBSDIR) fell from $1,539,787 (12/2022) to $370,574 (9/2024).
- **[NOT FOUND]** The identity of the protection seller.

### F. Securities
At 9/30/2026, commercial mortgage pass-throughs "Issued or guaranteed by FNMA, FHLMC, or GNMA" were:
- HTM: amortized cost $642,855, fair value $550,091.
- AFS: amortized cost $625,486, fair value $556,256.

State and political subdivision securities (AFS) were $113,358 at amortized cost and $103,438 at fair value. The filing does not identify the underlying projects. The 2021 offering (§2.B) shows that, at that time, the bank's GNMA holdings were largely backed by loans to Pedcor-affiliated partnerships.

### G. Growth and funding (FDIC API)

| Date | Total assets | Multifamily loans | Brokered deposits |
|---|---|---|---|
| 6/30/2021 | 1,780,310 | 52,805 | 53,643 |
| 12/31/2021 | 2,879,591 | 717,615 | 223,952 |
| 12/31/2022 | 5,651,849 | 3,007,994 | 1,998,280 |
| 6/30/2023 | 6,207,959 | 3,392,881 | 2,068,091 |
| 12/31/2023 | 6,353,355 | 3,304,334 | 2,525,903 |
| 9/30/2026 | 5,915,451 | 2,721,595 | 1,006,510 |

---

## 4. Reported by named outlets [REPORTED]

- **Reuters, via Yahoo Finance, Nov 28, 2026.** https://finance.yahoo.com/economy/policy/articles/feds-shut-down-united-fidelity-115157249.html
  - The biggest US bank failure "since Philadelphia-based Republic Bank closed in April 2024".
  - The asset discount was about $2.6B with no deposit premium.
  - The deal includes "its real estate development and management unit, Pedcor Homes".
  - "Reuters could not reach United Fidelity for comment".
- **American Banker, via Yahoo Finance, Nov 27, 2026, byline Ebrima Santos Sanneh.** https://finance.yahoo.com/economy/policy/articles/regulators-shutter-indiana-based-united-031616874.html
  - The seventh U.S. bank failure of 2026.
  - "acquisition of eight other banks since 2014".
  - Note: this article has two errors. It calls UFB "the Illinois firm" (the bank is Indiana-based), and it says the Fed "hit the Illinois firm with a cease-and-desist order" in June 2024, when the June 2024 Fed action was a written agreement.
- **Current (Carmel), Nov 28, 2026.** https://youarecurrent.com/2026/11/28/united-fidelity-bank-owned-by-carmel-based-pedcor-closed-by-federal-regulators/
  - "Pedcor Companies declined to comment on the closure."
  - UFB "directed media questions about the closure to the FDIC".
  - It re-quotes the bank's 2024 statement: "The bank was highly successful in its affordable housing finance activities and as a result, the bank grew very quickly."
- **Evansville Courier & Press (Jon Webb), via Yahoo Finance.** https://finance.yahoo.com/economy/policy/articles/federal-government-closes-evansville-based-014150824.html
  - "Neither the OCC nor United Fidelity has said what brought about the bank's failure."
  - "United Fidelity is the first Evansville bank to fail since Integra suffered a similar downfall in 2011."
- **No outlet explains the Q3 trigger.** No outlet I found reports what triggered the Q3 2026 nonaccrual reclassification or names any borrower.
- **Not a news source.** Rebel Cole's Substack analysis (https://rebelcole.substack.com/p/united-fidelity-bank-a-failure-hiding) is commentary based on call reports. I did not rely on it for any figure.

## 5. Not found / not yet available
- **First Citizens 8-K.** The newest filing on EDGAR for CIK 798941 is a Form 4 dated 2026-11-23, so no 8-K about UFB had been filed yet. Checked via https://data.sec.gov/submissions/CIK0000798941.json.
- **FDIC receivership or asset-sale information.** None was published for UFB beyond the failed-bank page. The FDIC failures API had not yet listed cert 29566 (index dated 2026-11-24).
- **Borrower defaults.** I found no EMMA material-event notices, bankruptcy dockets or lawsuits showing borrower defaults on UFB multifamily loans.
- **County recorder filings.** I found none naming UFB as mortgagee on a specific property. I did not search individual county recorders.
- **2024–2026 Fed actions.** The Fed's enforcement JSON (ea-cms-recent.json, ea-old.json) has no Pedcor entries after the 2024 agreement.
- **Original PCA directive.** Only page 1 of the scanned Sept 17 directive was read, as an image. The amended directive "fully replaces and supersedes" it.

---

## 6. Sample of individual properties and loans (all primary)

| Property or obligor | Location | Amount ($) | Date | Bank's role | What happened |
|---|---|---|---|---|---|
| Whispering Pines Apartments; borrower Pedcor Investments-2025-CCXI, LDHA LP | Coldwater, Branch Co., MI (156 units) | 12,876,399 bond loan | MSHDA inducement, July 16, 2026 | Private-placement bond purchaser | Docket notes "Acquisition is not an arms-length transaction"; closing status not found |
| Spring Water (portion); buyer Pedcor Investments-2018-CLXIII, L.P. | not stated | ~3,870,000 sale by UFB sub VCC | March 2020 | Seller of land to Pedcor partnership | VCC recognized a ~$273K capital contribution, net of tax, "as a result of the amount received being in excess of book value" |
| Grand Station; option holder Pedcor Investments-2018-CLXXI, L.P. | not stated | land cost 4,054,000 | 2019–2021 | VCC owned land, optioned to Pedcor partnership | Sale described as closing in 2021 (FFED Note 30, not read) |
| Ivy Ridge; option holder Pedcor Investments-2017-CLXVI, L.P. | not stated | land cost 4,390,000 | 2018–2021 | Same structure | "expected to close in 2021" |
| BH Village Green Apts; BH Grammercy; BH Emerson II; BH Northlake; Naples SI; BH Millstone | not stated | UFB LP investments 881K; 2,287K; 4,186K; 7,560K; 2,800K; 1,700K | 2020 | Equity investor; return of capital guaranteed by PILLC for a 3% fee | Not reported later |
| Pedcor Investments-2006-XCII, L.P. (ground lease) | not stated | land 1,740,000; rent 122K/yr for 50 yrs | 2007; conveyed to UFB Dec 31, 2008 | Ground lessor to Pedcor partnership | Ongoing as of 2020 |
| Delaware Trace Phase II, LLC (related party) | not stated | note 765K | 2020 | Lender | Matures Feb 2047 |
| Pedcor Investments, LLC (PILLC) | Carmel, IN | note 803K; put options on GNMA FV 3,716K | 2020 | Lender; put-option counterparty | — |

Sources: rows 2–8 are from FFED's FY2020 audited statements, Note 24, in the 2021 Reg A circular (URL in §2.A). Row 1 is from MSHDA (URL in §2.D).

**The sample is thin for the loans that actually failed.** I could not identify any individual loan in the $2.14B that went to nonaccrual in Q3 2026.

---

## 7. Open questions and hypotheses (not findings)

1. **Why do the PCA classification and the filed call report disagree?** The OCC deemed the bank critically undercapitalized effective Sept 17, 2026, which by regulation means tangible equity ≤2% of assets. But the 9/30 call report, filed Oct 30, shows a 5.8% leverage ratio and $389.7M of equity. Possibilities:
   - (a) The OCC used examination-determined losses or valuations well beyond what the bank booked. The $2.6B asset discount and $1.83B DIF cost against $390M of reported equity are consistent with that.
   - (b) There was a regulatory deduction or reclassification. For example, savings associations must deduct certain investments in subsidiaries engaged in activities not permissible for national banks, and the real estate ventures were $1.03B.
   - (c) Something else.

   The OCC's reasoning is not public.
2. **What triggered a cash-basis nonaccrual designation on $2.14B of loans the bank itself says were current?** Hypotheses:
   - Exam-driven reclassification: full repayment no longer expected, given negative NII, the maturity or repricing wall around 2028, and debt-service-coverage problems the OCC flagged in 2023.
   - Loss of borrower or sponsor support.
   - Loans to Pedcor-related partnerships reclassified under the PCA ring-fence.

   Each would need confirmation, for example from a material loss review by the Treasury OIG, which is typically required for losses of this size, or from First Citizens' 8-K or 10-K purchase accounting.
3. **What share of the ~$2.7B multifamily book was lent to Pedcor partnerships (Pedcor Investments-YYYY-xxx LPs) versus third-party sponsors?**
   - Evidence pointing toward heavy Pedcor exposure: the 2020 GNMA structure, Pedcor's own website, the July 2026 MSHDA deal, and the PCA directive's Pedcor-specific ring-fence.
   - Evidence pointing the other way: insider and related-interest credit was reported at only $85.7M.

   Unresolved.
4. **Did the 2021–2022 loan boom grow out of the 2016–2020 GNMA construction draw-up program?** For example, the bank may have shifted from holding GNMA securities to holding the underlying construction or permanent loans directly. That would explain the multifamily jump from $52.8M (6/2021) to $3.0B (12/2022).
5. **Who sold the credit protection** (notional $868.7M in 2022) that the OCC said "inappropriately supported" loans above the legal lending limit? Was it a Pedcor affiliate? This would bear on Section 23A.
6. **What were the 2022 and 2023 "net gains on sales of other assets" ($63.9M and $43.5M)?** Were the counterparties Pedcor partnerships?
7. **Was the "Pass through income from investment on LP's" ($116M in 2024) cash or accrual?** Did its decline in 2025–2026 reflect the same deterioration in the underlying properties?
8. **Where to look next:** First Citizens' 8-K and Q4 2026 10-K (purchase accounting for the UFB loans); any OIG material loss review; FDIC receivership loan sales; county recorder searches for "United Fidelity Bank" as mortgagee in Pedcor's markets (Marion and Hamilton Co., IN, and the TX, CO, FL, GA and Carolinas counties where Pedcor Homes lists properties); and state HFA dockets in states beyond Michigan.

---

## Raw files (in `research/raw_c/`)
- **Enforcement:** occ_ea2023-031.pdf/.txt, occ_eaAA-ENF-2026-42.pdf, occ_pcad_amended_42A.pdf/.txt, fed_wa_2024.pdf/.txt, occ_ea2013-152.pdf/.txt, ots_97445.pdf/.txt, ea_ufb.json, occ_nr2023-126.html, occ_nr2026-106.html/.txt
- **Failure releases:** fdic_ufb_page.html/.txt, fdic_pr.html/.txt, fc_pr_ufb.html/.txt
- **Call reports:** ffiec_call_{12312021,12312022,12312023,12312024,12312025,06302026,20260930}.pdf plus layout and raw text versions; fdic_fin_ts.json, fdic_fin_annual.json, fdic_inst.json
- **Pedcor, SEC and MSHDA:** sec_910492_regA_2021.htm/.txt, mshda_20260716.pdf/.txt, pedcor_banking/history/icb_merger, pedcorhomes_about/acquisitions, bsc_2022pr
- **News:** yahoo_feds (Reuters), yahoo_shutter (American Banker), yahoo_evv (Courier & Press), current_20261128
