# ACRIS loan-level test: are NYC multifamily lenders extending and modifying at similar rates?

Every count below comes from NYC Open Data (ACRIS and PLUTO), pulled on 2026-11-28. ACRIS data runs through a recorded date of **2026-10-30** (dataset good-through date 2026-10-31), so the 2026 figures (marked *) are year to date and cover about ten months.

Files:
- `acris_lender_year.csv`: the per-lender, per-year table. Rows have `scope=all`, or `excl_coop`, which drops co-op buildings.
- `acris_sample_loans.csv`: the 25-property sample, with chains and notes.
- `raw_d/agreements_classified.csv`: every lender agreement on a multifamily lot in 2019-2026, with its classification.
- Scripts: `scripts_d/`. Raw downloads: `raw_d/`.

## Bottom line

1. **Recorded standalone modifications and extensions are rare at every lender.** These are agreements with no new money, no refinance-in and no ownership change. In 2023-2026 they ran at 0.1 to 1.9 per 100 ACRIS-implied open loan positions per year:

   | Lender | Rate 2023-26 |
   |---|---|
   | Apple | 1.0 |
   | JPMorgan | 0.8 |
   | Dime | 0.9 |
   | Valley | 0.7 |
   | Flagstar | 0.6 |
   | ConnectOne | 1.9 |
   | M&T | 1.9 |

   On this measure Apple, which reports 0.0% multifamily noncurrent, is in the same range as the others. Its rate is not elevated.

2. **Flagstar's recorded activity runs through exits and transfers, not standalone modifications.** From 2023 through Oct 2026:
   - Standalone agreements fell to near zero (2 in 2025, 0 in 2026 YTD).
   - Assignments of its mortgages out rose to 322 in 2025 and 232 in 2026 YTD. The assignees are JPMorgan (refinance-outs) and loan buyers such as Orange Owner, LLC and CF SPG Depositor, LLC.
   - In **April 2026, 82 deeds moved properties to newly named "FLGSP <address> LLC" entities.** Each was followed by a Flagstar agreement. The 78 agreements total **$323.4M**. On the 77 lots that have an earlier Flagstar/NYCB consolidated amount, the new agreements total $320.2M, against $541.7M before (**59%**). They cover 86 multifamily lots with 4,822 residential units.

3. **Signature recorded standalone agreements at the highest rate of any lender, before it failed:** 5.3 to 7.5 per 100 open positions in 2019-2022. The pattern included annual agreements on the same lots of the same borrower group. In 2024, 2,370 of its multifamily mortgage assignments went out, mostly to "SIG RCRS ... MF 2023 Venture LLC" entities and to Signature Bridge Bank.

4. **ACRIS alone cannot settle the hypothesis.** Lenders are not required to record modifications and extensions, the terms are not indexed, and nothing in ACRIS shows performance. A low recorded rate is a floor, not evidence that lenders are not extending. See the caveats.

## Method

1. **Lender documents.** I searched the Real Property Parties table (`636b-3b5g`) for `name LIKE` patterns (listed below).
   - The main pull covers document IDs 2017-2026. ACRIS document IDs start with a date, and only 1,722 documents recorded since 2019 have an ID outside that range.
   - A second pull covered pre-2017 IDs for all lenders except JPMorgan. For JPMorgan it covered 2009-2016 IDs. These pulls feed the open-position denominator.
   - Results: 306,164 party rows from 2017 on, plus 192,297 (other lenders) and 245,500 (JPMorgan) documents from 2009-2016.
   - I dropped names matching condominium boards, "BOARD OF", "MANAGERS", "MORTGAGE AGENCY" (SONYMA pass-throughs), "HUDSON VALLEY NATIONAL" (a different bank), "LAKEVIEW LOAN", "MORTGAGE TRUST" and "BUILDING" (the Apple Bank Building condominium).
2. **Document types and dates.** These come from Real Property Master (`bnx9-e6tj`).
   - I bulk-downloaded every MTGE, M&CON, AGMT, DEMM, SPRD, ASST, SAT, PSAT, AL&R, ASPM, CORRM, SMTG and CMTG recorded from 2019-01-01 to 2026-10-30: 1,306,655 rows, which matches the API's `count(*)` by type.
   - I fetched master rows by ID for the 2009-2018 lender documents.
3. **Lots.** These come from Real Property Legals (`8h5j-fqxa`): legals for 185,116 lender documents recorded since 2019 and 348,737 from 2009-2018.
4. **Multifamily filter.** I used PLUTO (`64uk-42ks`, version 26v3) and kept lots with `unitsres >= 5` and a building class starting C, D or S (S5/S9 are primarily residential with stores).
   - That leaves 65,643 lots with 2,110,859 residential units.
   - A document counts if any of its lots qualifies.
   - Co-ops (C6, C8, D0, D4; 6,667 lots) are included. The CSV has a `scope=excl_coop` version.
   - Condo unit lots do not match PLUTO billing lots, so condos drop out.
5. **Roles.**
   - **New mortgage:** MTGE with the lender as party 2 (mortgagee).
   - **Agreement:** AGMT, M&CON, DEMM or SPRD with the lender as either party.
   - **Assignment in:** ASST with the lender as party 2 but not party 1.
   - **Assignment out:** ASST with the lender as party 1 but not party 2. Assignments between a lender's own name variants (for example NYCB to Flagstar N.A.) count as neither.
   - **Satisfaction:** SAT with the lender as a party.
6. **Agreement classification.** Each agreement gets the first category that applies, testing the same lot within ±5 days unless noted:
   1. **Refi-in.** The lender also took an assignment in from another party. This is the standard NY CEMA refinance away from another lender, so it is a new loan for this lender.
   2. **Same-lender with new money.** The lender also recorded a gap MTGE.
   3. **Lender party 1 / sale-linked.** The lender appears only as party 1, or the lender assigned the mortgage out within the window. Many of these accompany loan sales.
   4. **With deed transfer.** A deed was recorded on the lot within ±7 days, which suggests an assumption or a transfer.
   5. **Standalone.** None of the above. This is the closest ACRIS gets to "modification or extension with no new money". The CSV also splits standalone agreements by whether the recorded amount is above, equal to or below the lender's previous recorded amount on the lot.
7. **Open-position denominator, ACRIS-implied.** I replayed each lender's events on each lot from 2010 onward:
   - **Entries:** MTGE/M&CON as mortgagee, assignment in, or agreement as party 2.
   - **Exits:** satisfaction or assignment out.
   - A lot is "open" on Jan 1 if its last event was an entry.

   This approximates the number of properties on which the lender holds a recorded mortgage. It misses loans made in names other than the patterns below (for example predecessor banks), and it misses loans whose last activity predates 2010. It overstates where a payoff was never recorded.

## Document codes used

These come from Document Control Codes (`7isb-wh4c`), class "MORTGAGES & INSTRUMENTS".

| Code | Description | Party 1 / Party 2 | Use here |
|---|---|---|---|
| MTGE | Mortgage | Mortgagor / Mortgagee | New mortgage, including CEMA gap mortgages |
| AGMT | Agreement | Party 1 / Party 2 | Modification, extension and consolidation agreements (most CEMAs are recorded this way) |
| M&CON | Mortgage and consolidation | Mortgagor / Mortgagee | Consolidation (CEMA) |
| DEMM | Declaration of modification of mortgage | Mortgagor / Mortgagee | Modification (none found on multifamily lots for these lenders) |
| SPRD | Mortgage spreader agreement | Mortgagor / Mortgagee | Spreads a lien to added lots |
| ASST | Assignment, mortgage | Assignor / Assignee | Refinance in or out by CEMA, and loan sales |
| SAT, PSAT | Satisfaction, partial satisfaction | Mortgagor / Mortgagee | Payoff |
| AL&R | Assignment of leases and rents | Assignor / Assignee | Companion to commercial and multifamily loans (pulled, not used in counts) |
| Deeds | Class "DEEDS AND OTHER CONVEYANCES" | Grantor / Grantee | Ownership transfer test |

## Name variants (LIKE patterns, with the main variants found)

| Lender | Patterns | Main variants (party rows, 2017+ IDs) |
|---|---|---|
| Flagstar / New York Community | `%FLAGSTAR%`, `%NEW YORK COMMUNITY BANK%`, `%NEW YORK COMMERCIAL BANK%` | NEW YORK COMMUNITY BANK (18,740); FLAGSTAR BANK, N.A. / NA / N.A / N.A., S/B/M (about 3,600); FLAGSTAR BANK, FSB / FSB (about 4,800, the legacy Michigan thrift, mostly residential and mostly removed by the multifamily filter); NEW YORK COMMERCIAL BANK (1,374); 417 distinct strings |
| Signature | `%SIGNATURE BANK%` | SIGNATURE BANK (22,836); SIGNATURE BANK, NEW YORK, NEW YORK (3,638); FDIC (AS) RECEIVER FOR SIGNATURE BANK and variants; SIGNATURE BRIDGE BANK |
| Dime | `%DIME COMMUNITY%` (pre-2017 pull adds `%DIME SAVINGS BANK OF WILLIAMSB%`) | DIME COMMUNITY BANK (8,182); "F/K/A THE DIME SAVINGS BANK OF WILLIAMSBURGH" forms; DIME COMMERCIAL BANK F/K/A DIME COMMUNITY BANK |
| Valley | `%VALLEY NATIONAL BANK%` | VALLEY NATIONAL BANK (13,034); successor-by-merger and administrative agent forms (HUDSON VALLEY NATIONAL BANK excluded) |
| Kearny | `%KEARNY BANK%`, `%KEARNY FEDERAL%`, `%KEARNY SAVINGS%` | KEARNY BANK (2,682); KEARNY FEDERAL SAVINGS BANK; successor to Atlas Bank / Clifton Savings |
| ConnectOne | `%CONNECTONE%`, `%CONNECT ONE BANK%` | CONNECTONE BANK (3,766); CONNECT ONE BANK (111) |
| M&T | `%M&T BANK%`, `%M & T BANK%`, `%MANUFACTURERS AND TRADERS%`, `%MANUFACTURERS & TRADERS%` | M&T BANK (10,500); MANUFACTURERS AND TRADERS TRUST COMPANY (9,765); M & T BANK (567) |
| Apple | `%APPLE BANK%` | APPLE BANK FOR SAVINGS (3,766); APPLE BANK (635); misspellings such as SAVNGS and SAVEINGS (condominium-board names excluded) |
| JPMorgan Chase | `%JPMORGAN CHASE%`, `%JP MORGAN CHASE%`, `%J.P. MORGAN CHASE%`, `%J P MORGAN CHASE%`, `%J. P. MORGAN CHASE%` | JPMORGAN CHASE BANK, N.A. (92,568); ... NATIONAL ASSOCIATION (27,863); ... NA (18,227); JPMORGAN CHASE BANK (11,540); 1,125 distinct strings |

## Per-lender, per-year table (5+ unit residential lots)

Notes on the columns:
- "Standalone per 100 open" divides standalone agreements by ACRIS-implied open positions on Jan 1.
- "Standalone / new MTGE" is the ratio the brief asked for. It jumps wherever originations collapse (Flagstar and Signature after 2023), so the per-100-open rate is the better comparison.
- "of which amount not above prior" counts standalone agreements whose recorded amount is at or below the lender's last recorded amount on the lot.

| Lender | Year | New MTGE | Agreements | Refi-in (CEMA w/ assignment) | Same-lender w/ gap MTGE | With deed transfer | Lender party 1 / sale-linked | Standalone (no new money recorded) | of which amount not above prior | Open positions Jan 1 | Standalone per 100 open | Standalone / new MTGE | Assigned out | Satisfied |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Flagstar / New York Community | 2019 | 508 | 573 | 239 | 244 | 6 | 6 | 78 | 59 | 3612 | 2.2 | 0.15 | 258 | 45 |
| Flagstar / New York Community | 2020 | 520 | 613 | 212 | 286 | 3 | 40 | 72 | 57 | 3627 | 2.0 | 0.14 | 222 | 31 |
| Flagstar / New York Community | 2021 | 439 | 628 | 171 | 234 | 13 | 76 | 134 | 116 | 3666 | 3.7 | 0.31 | 340 | 41 |
| Flagstar / New York Community | 2022 | 455 | 654 | 181 | 270 | 4 | 6 | 193 | 185 | 3546 | 5.4 | 0.42 | 235 | 23 |
| Flagstar / New York Community | 2023 | 58 | 140 | 30 | 24 | 7 | 17 | 62 | 58 | 3529 | 1.8 | 1.07 | 137 | 25 |
| Flagstar / New York Community | 2024 | 15 | 42 | 4 | 6 | 0 | 14 | 18 | 18 | 3416 | 0.5 | 1.20 | 145 | 30 |
| Flagstar / New York Community | 2025 | 9 | 28 | 0 | 3 | 1 | 22 | 2 | 2 | 3265 | 0.1 | 0.22 | 322 | 69 |
| Flagstar / New York Community | 2026* | 14 | 94 | 0 | 7 | 78 | 9 | 0 | 0 | 2915 | 0.0 | 0.00 | 232 | 43 |
| Signature (incl. FDIC receiver) | 2019 | 166 | 335 | 129 | 62 | 9 | 3 | 132 | 49 | 2502 | 5.3 | 0.80 | 263 | 21 |
| Signature (incl. FDIC receiver) | 2020 | 185 | 384 | 168 | 51 | 7 | 6 | 152 | 96 | 2400 | 6.3 | 0.82 | 182 | 15 |
| Signature (incl. FDIC receiver) | 2021 | 164 | 376 | 185 | 39 | 4 | 3 | 145 | 105 | 2445 | 5.9 | 0.88 | 170 | 21 |
| Signature (incl. FDIC receiver) | 2022 | 198 | 451 | 192 | 52 | 5 | 14 | 188 | 120 | 2499 | 7.5 | 0.95 | 139 | 12 |
| Signature (incl. FDIC receiver) | 2023 | 16 | 46 | 17 | 8 | 4 | 6 | 11 | 9 | 2634 | 0.4 | 0.69 | 69 | 18 |
| Signature (incl. FDIC receiver) | 2024 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 2572 | 0.0 | 1.00 | 2370 | 6 |
| Signature (incl. FDIC receiver) | 2025 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 315 | 0.3 | n/a | 10 | 7 |
| Signature (incl. FDIC receiver) | 2026* | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 308 | 0.0 | n/a | 2 | 4 |
| Dime Community | 2019 | 70 | 69 | 27 | 29 | 1 | 8 | 4 | 1 | 1298 | 0.3 | 0.06 | 162 | 21 |
| Dime Community | 2020 | 41 | 53 | 17 | 19 | 0 | 4 | 13 | 10 | 1189 | 1.1 | 0.32 | 150 | 11 |
| Dime Community | 2021 | 71 | 87 | 43 | 22 | 1 | 1 | 20 | 15 | 1082 | 1.8 | 0.28 | 158 | 20 |
| Dime Community | 2022 | 147 | 166 | 96 | 53 | 1 | 4 | 12 | 5 | 991 | 1.2 | 0.08 | 123 | 34 |
| Dime Community | 2023 | 28 | 43 | 24 | 6 | 1 | 6 | 6 | 3 | 994 | 0.6 | 0.21 | 51 | 32 |
| Dime Community | 2024 | 5 | 21 | 0 | 5 | 1 | 8 | 7 | 3 | 961 | 0.7 | 1.40 | 35 | 18 |
| Dime Community | 2025 | 8 | 16 | 0 | 7 | 3 | 1 | 5 | 2 | 931 | 0.5 | 0.62 | 53 | 37 |
| Dime Community | 2026* | 9 | 21 | 0 | 7 | 0 | 0 | 14 | 5 | 862 | 1.6 | 1.56 | 76 | 33 |
| Valley National | 2019 | 82 | 57 | 46 | 11 | 0 | 0 | 0 | 0 | 476 | 0.0 | 0.00 | 26 | 12 |
| Valley National | 2020 | 126 | 120 | 68 | 52 | 0 | 0 | 0 | 0 | 517 | 0.0 | 0.00 | 56 | 4 |
| Valley National | 2021 | 129 | 116 | 64 | 44 | 1 | 1 | 6 | 4 | 565 | 1.1 | 0.05 | 68 | 16 |
| Valley National | 2022 | 201 | 167 | 104 | 57 | 1 | 2 | 3 | 0 | 591 | 0.5 | 0.01 | 49 | 22 |
| Valley National | 2023 | 69 | 54 | 30 | 13 | 1 | 4 | 6 | 2 | 690 | 0.9 | 0.09 | 59 | 13 |
| Valley National | 2024 | 25 | 25 | 7 | 10 | 0 | 3 | 5 | 2 | 701 | 0.7 | 0.20 | 50 | 21 |
| Valley National | 2025 | 45 | 44 | 23 | 11 | 0 | 4 | 6 | 5 | 681 | 0.9 | 0.13 | 63 | 17 |
| Valley National | 2026* | 30 | 39 | 32 | 3 | 0 | 1 | 3 | 1 | 673 | 0.4 | 0.10 | 52 | 25 |
| Kearny | 2019 | 20 | 12 | 10 | 0 | 0 | 0 | 2 | 0 | 299 | 0.7 | 0.10 | 30 | 3 |
| Kearny | 2020 | 43 | 36 | 25 | 9 | 0 | 0 | 2 | 0 | 293 | 0.7 | 0.05 | 32 | 0 |
| Kearny | 2021 | 50 | 43 | 37 | 6 | 0 | 0 | 0 | 0 | 303 | 0.0 | 0.00 | 31 | 4 |
| Kearny | 2022 | 74 | 75 | 55 | 15 | 0 | 0 | 5 | 1 | 326 | 1.5 | 0.07 | 36 | 4 |
| Kearny | 2023 | 4 | 4 | 2 | 1 | 0 | 0 | 1 | 1 | 355 | 0.3 | 0.25 | 25 | 4 |
| Kearny | 2024 | 5 | 3 | 0 | 3 | 0 | 0 | 0 | 0 | 331 | 0.0 | 0.00 | 17 | 1 |
| Kearny | 2025 | 3 | 5 | 2 | 3 | 0 | 0 | 0 | 0 | 317 | 0.0 | 0.00 | 12 | 4 |
| Kearny | 2026* | 6 | 6 | 1 | 4 | 0 | 1 | 0 | 0 | 310 | 0.0 | 0.00 | 40 | 3 |
| ConnectOne | 2019 | 29 | 20 | 12 | 7 | 0 | 1 | 0 | 0 | 94 | 0.0 | 0.00 | 23 | 1 |
| ConnectOne | 2020 | 27 | 18 | 16 | 1 | 0 | 0 | 1 | 0 | 101 | 1.0 | 0.04 | 17 | 0 |
| ConnectOne | 2021 | 65 | 43 | 39 | 3 | 0 | 0 | 1 | 0 | 117 | 0.9 | 0.02 | 27 | 1 |
| ConnectOne | 2022 | 70 | 53 | 48 | 2 | 0 | 0 | 3 | 2 | 167 | 1.8 | 0.04 | 47 | 6 |
| ConnectOne | 2023 | 5 | 5 | 0 | 0 | 1 | 0 | 4 | 4 | 204 | 2.0 | 0.80 | 8 | 3 |
| ConnectOne | 2024 | 3 | 16 | 4 | 1 | 1 | 0 | 10 | 10 | 197 | 5.1 | 3.33 | 6 | 5 |
| ConnectOne | 2025 | 4 | 3 | 2 | 0 | 0 | 0 | 1 | 0 | 195 | 0.5 | 0.25 | 30 | 6 |
| ConnectOne | 2026* | 31 | 22 | 20 | 1 | 1 | 0 | 0 | 0 | 188 | 0.0 | 0.00 | 29 | 8 |
| M&T | 2019 | 35 | 31 | 16 | 10 | 0 | 0 | 5 | 5 | 269 | 1.9 | 0.14 | 27 | 13 |
| M&T | 2020 | 20 | 14 | 6 | 4 | 0 | 0 | 4 | 2 | 273 | 1.5 | 0.20 | 19 | 12 |
| M&T | 2021 | 12 | 33 | 6 | 0 | 0 | 1 | 26 | 7 | 279 | 9.3 | 2.17 | 36 | 12 |
| M&T | 2022 | 13 | 16 | 2 | 8 | 2 | 0 | 4 | 1 | 288 | 1.4 | 0.31 | 44 | 25 |
| M&T | 2023 | 13 | 14 | 4 | 3 | 2 | 0 | 5 | 2 | 270 | 1.9 | 0.38 | 33 | 13 |
| M&T | 2024 | 8 | 10 | 2 | 2 | 1 | 0 | 5 | 5 | 268 | 1.9 | 0.62 | 26 | 26 |
| M&T | 2025 | 16 | 17 | 7 | 1 | 1 | 1 | 7 | 6 | 259 | 2.7 | 0.44 | 30 | 14 |
| M&T | 2026* | 10 | 13 | 9 | 1 | 0 | 0 | 3 | 2 | 262 | 1.1 | 0.30 | 27 | 23 |
| Apple Bank | 2019 | 108 | 110 | 97 | 8 | 0 | 0 | 5 | 5 | 405 | 1.2 | 0.05 | 33 | 10 |
| Apple Bank | 2020 | 102 | 110 | 100 | 6 | 0 | 1 | 3 | 2 | 472 | 0.6 | 0.03 | 15 | 4 |
| Apple Bank | 2021 | 70 | 91 | 68 | 14 | 0 | 1 | 8 | 8 | 559 | 1.4 | 0.11 | 19 | 10 |
| Apple Bank | 2022 | 64 | 103 | 55 | 16 | 2 | 1 | 29 | 27 | 608 | 4.8 | 0.45 | 9 | 6 |
| Apple Bank | 2023 | 36 | 49 | 36 | 7 | 0 | 1 | 5 | 5 | 650 | 0.8 | 0.14 | 5 | 2 |
| Apple Bank | 2024 | 20 | 28 | 13 | 8 | 1 | 0 | 6 | 6 | 677 | 0.9 | 0.30 | 1 | 5 |
| Apple Bank | 2025 | 29 | 36 | 27 | 2 | 0 | 2 | 5 | 5 | 690 | 0.7 | 0.17 | 9 | 12 |
| Apple Bank | 2026* | 28 | 47 | 32 | 4 | 0 | 1 | 10 | 9 | 699 | 1.4 | 0.36 | 2 | 11 |
| JPMorgan Chase | 2019 | 715 | 760 | 384 | 286 | 4 | 44 | 42 | 27 | 3331 | 1.3 | 0.06 | 104 | 92 |
| JPMorgan Chase | 2020 | 468 | 509 | 244 | 225 | 0 | 23 | 17 | 7 | 3714 | 0.5 | 0.04 | 146 | 75 |
| JPMorgan Chase | 2021 | 693 | 743 | 289 | 392 | 3 | 15 | 44 | 33 | 3841 | 1.1 | 0.06 | 126 | 96 |
| JPMorgan Chase | 2022 | 791 | 858 | 413 | 365 | 4 | 23 | 53 | 42 | 4039 | 1.3 | 0.07 | 157 | 104 |
| JPMorgan Chase | 2023 | 277 | 319 | 193 | 78 | 1 | 23 | 24 | 15 | 4356 | 0.6 | 0.09 | 78 | 103 |
| JPMorgan Chase | 2024 | 231 | 328 | 193 | 65 | 4 | 38 | 28 | 14 | 4509 | 0.6 | 0.12 | 64 | 88 |
| JPMorgan Chase | 2025 | 444 | 581 | 400 | 98 | 9 | 25 | 49 | 31 | 4712 | 1.0 | 0.11 | 104 | 78 |
| JPMorgan Chase | 2026* | 528 | 691 | 463 | 151 | 9 | 16 | 52 | 26 | 5099 | 1.0 | 0.10 | 101 | 81 |

\* 2026 covers documents recorded 2026-01-01 to 2026-10-30 and is not annualized.

### Pooled comparison

The per-100 rates pool standalone agreements over open-position years. The count of standalone agreements is in parentheses.

| Lender | Standalone per 100 open, 2019-22 | 2023-26* | Standalone / new MTGE, 2019-22 | 2023-26* | Deed-transfer agreements 2023-26* | Assigned out 2023-26* | Open positions Jan 1 2023 | Standalone 2023-26* excl. co-ops |
|---|---|---|---|---|---|---|---|---|
| Flagstar / New York Community | 3.3 (477) | 0.6 (82) | 0.25 | 0.85 | 86 | 836 | 3529 | 81 |
| Signature (incl. FDIC receiver) | 6.3 (617) | 0.2 (13) | 0.87 | 0.76 | 4 | 2451 | 2634 | 12 |
| Dime Community | 1.1 (49) | 0.9 (32) | 0.15 | 0.64 | 5 | 215 | 994 | 32 |
| Valley National | 0.4 (9) | 0.7 (20) | 0.02 | 0.12 | 1 | 224 | 690 | 16 |
| Kearny | 0.7 (9) | 0.1 (1) | 0.05 | 0.06 | 0 | 94 | 355 | 1 |
| ConnectOne | 1.0 (5) | 1.9 (15) | 0.03 | 0.35 | 3 | 73 | 204 | 15 |
| M&T | 3.5 (39) | 1.9 (20) | 0.49 | 0.43 | 4 | 116 | 270 | 16 |
| Apple Bank | 2.2 (45) | 1.0 (26) | 0.13 | 0.23 | 1 | 17 | 650 | 22 |
| JPMorgan Chase | 1.0 (156) | 0.8 (153) | 0.06 | 0.10 | 23 | 347 | 4356 | 152 |

Counting Flagstar's 86 deed-transfer agreements as modifications, its 2023-26 rate becomes 168 per 13,125 open-position years, or **1.3 per 100**.

## What stands out

- **No-new-money modifications vs. consolidations with new money.** Most agreements at every lender are refinances: either a CEMA from another lender, or a same-lender consolidation with a gap mortgage. In 2019-2026, refi-in plus new-money agreements make up 89% of JPMorgan's agreements, 86% of Apple's, 75% of Dime's and 69% of Flagstar's. Standalone agreements usually restate the loan at or below the last recorded amount: 495 of Flagstar's 559 standalones in 2019-2026, and 67 of Apple's 71. That is consistent with an extension or modification of an amortized balance, not an upsizing.
- **Flagstar.** Recorded standalone agreements peaked in 2021-2022 (134 and 193; 5.4 per 100 open in 2022) and fell to 2 in 2025 and 0 in 2026 YTD. Over the same period:
  - New multifamily mortgages fell from 455 (2022) to 9 (2025).
  - Assignments out rose to 322 (2025) and 232 (2026 YTD). Assignees include JPMorgan (106 in 2025, 92 in 2026), Orange Owner, LLC (38 in 2025), CF SPG Depositor, LLC (20 in 2025), Greystone, Arbor and other banks.
  - Implied open positions fell from 3,666 (Jan 2021) to 2,654 (Oct 31, 2026).
  - The April 2026 FLGSP set (82 deeds, 78 agreements, 5 new mortgages for $20.1M) is the largest single cluster of modification-type documents in the data. Its recorded agreement amounts are 59% of the prior consolidated amounts on the same lots. The documents themselves would show whether this was an assumption with a principal reduction. The index shows only the amounts.
- **Signature (pre-failure).** It had the highest standalone rate of the group: 6.3 per 100 open in 2019-22. It also showed repeated agreements on the same lots, sometimes one a year in the same weeks for a borrower group (see the sample). 97 lots carry two or more Signature standalone agreements in 2019-2026, against 43 for Flagstar, 13 for JPMorgan and 3 for Apple.
- **Apple.** Its standalone rate is 1.0 per 100 open in 2023-26, against 0.6 to 1.9 elsewhere, and was 2.2 in 2019-22, driven by 29 agreements in 2022. The 2022 agreements cluster by borrower group: four Berdar Equities documents and several "Y. Zevzal" LLCs. Apple's book in ACRIS is still growing through CEMA refinance-ins (implied open positions went from 405 to 699, 2019-2026), with few exits (17 assignments out in 2023-26). Its recorded modification rate is in line with JPMorgan's and Dime's. Nothing in ACRIS distinguishes these agreements from routine renewals.
- **Spikes elsewhere.**
  - ConnectOne 2024: 10 standalone agreements, 9 of them recorded on 2024-10-15 for Bronx/Manhattan LLCs, all at amounts below the prior record.
  - M&T 2021: 26 standalone agreements, 21 of them on two dates, 18 with no earlier M&T record on the lot.
  - Both look like portfolio-level documents, not one-by-one modifications.

## 25-property sample

The full fields are in `acris_sample_loans.csv`: BBL, address, units, building class, the lender's first recorded entry (date, how and amount), each later agreement with date, type and amount, gap mortgages, assignments out (to whom), satisfactions, deeds and a note. All amounts are ACRIS index amounts.

| # | BBL | Address | Units | Lender | Pattern |
|---|---|---|---|---|---|
| 1 | 1021680001 | 281 Wadsworth Ave, MN | 84 | Flagstar/NYCB | CEMA from Fannie Mae 2012; upsized 2015, 2020 ($7.5M); Apr 2026 deed to FLGSP entity + agreement $4.11M (55%) |
| 2 | 1021700112 | 25 Hillside Ave, MN | 142 | Flagstar/NYCB | Same pattern; $13.49M (2019) to $7.97M (2026) |
| 3 | 3051850016 | 426 East 22 St, BK | 66 | Flagstar/NYCB | Same pattern; $6.31M (2021) to $3.63M (2026) |
| 4 | 4012490033 | 76-09 34 Ave, QN | 83 | Flagstar/NYCB | Upsized 2015, 2020, 2021 ($13.50M); 2026 FLGSP deed + $7.25M agreement |
| 5 | 2028450062 | 1535 Walton Ave, BX | 48 | Signature | Agreements Jan 2020, Mar 2021, Jan 2022; assigned to SIG RCRS C MF 2023 Venture LLC, Jul 2024 |
| 6 | 1021760144 | 703 West 180 St, MN | 20 | Signature | Same annual dates as #5; flat $3.05M in 2021-22; to Signature Bridge Bank 2024 |
| 7 | 1014550012 | 417 East 60 St, MN (co-op) | 24 | Signature | $8.0M 2017; agreements at $8.0M in 2019, 2021, 2022; to Signature Bridge Bank 2024 |
| 8 | 3051530031 | 428 Stratford Rd, BK | 23 | Signature | Four M&CONs Oct-Dec 2022; two assignments to SIG RCRS D, Oct 2024 |
| 9 | 3054210001 | 679 Ocean Pkwy, BK | 59 | Flagstar/NYCB | Four standalone agreements Jan 2020-Oct 2022, flat or lower amounts; no exit recorded |
| 10 | 1013400001 | 884 2nd Ave, MN | 251 | Flagstar/NYCB | $121.15M 2015; agreements 2019 and 2023 at $115.57M; assigned to Athene Annuity & Life, Jul 2025 |
| 11 | 4015560001 | 87-40 Elmhurst Ave, QN | 58 | Flagstar/NYCB | Standalone agreements 2019, 2021 at declining amounts; no exit |
| 12 | 3009490068 | 689 Sackett St, BK | 6 | JPMorgan | Three agreements in 8 months of 2026 at the same $6.89M |
| 13 | 1004490001 | 118 2nd Ave, MN | 23 | Signature | Sold Jan 2024; mortgage assigned to SIG RCRS A/B MF 2023 Venture LLC the same day |
| 14 | 1009230039 | 346 East 18 St, MN | 24 | Flagstar/NYCB | Assigned to Orange Owner, LLC, Nov 2025 |
| 15 | 1021220001 | 505 West 162 St, MN | 60 | Flagstar/NYCB | Upsized 2010, 2013, 2018 ($21.45M); assigned to CF SPG Depositor, LLC, Jan 2025 |
| 16 | 3013830055 | 1257 Lincoln Pl, BK | 10 | Flagstar/NYCB | Chase to NYCB by CEMA 2018; back to Chase Jan 2026 |
| 17 | 2024270035 | 1255 Webster Ave, BX | 29 | Dime | Chase to Dime 2020; back to Chase Apr 2025 |
| 18 | 3031970012 | 78 Starr St, BK | 6 | Kearny | CEMA from Customers Bank 2020 with gap mortgages; assigned to Valley, Aug 2026 |
| 19 | 2024870010 | 1065 Gerard Ave, BX | 126 | ConnectOne | CEMA from NYCB 2019 ($22.1M); Oct 2024 agreement $20.04M (one of 9 that day); Jan 2026 deed adds an HDFC + $0 agreement |
| 20 | 3025930001 | 239 Banker St, BK | 69 | M&T | CEMA from Customers Bank 2019 ($24.0M); agreements Jan 2023 ($22.56M), Jan 2025 ($22.11M) |
| 21 | 1018850029 | 1080 Amsterdam Ave, MN | 96 | Apple | $10.0M 2015; standalone agreement Jan 2026 at $10.0M; no exit |
| 22 | 1010390062 | 714 9th Ave, MN | 16 | JPMorgan | $6.3M 2017; standalone agreement Jan 2025 at $5.315M |
| 23 | 4008720003 | 23-33 Astoria Blvd, QN | 29 | Valley | $8.0M 2022; two agreements Feb 2025; assigned to JPMorgan, Jun 2026 |
| 24 | 1004050010 | 504 East 12 St, MN | 28 | JPMorgan | Took Signature loan from FDIC receiver Nov 2023 ($14.18M) at a sale; upsized to $22.8M with $8.93M gap mortgage, Jan 2026 |
| 25 | 2057890015 | 3206 Fairfield Ave, BX (co-op) | 56 | Apple | CEMA from Wells Fargo 2015 ($1.5M); satisfied Mar 2025 |

The sample was chosen to illustrate patterns, not drawn at random. It covers:
- Repeated agreements on the same loan: #5-#12, #20.
- Loans sold or assigned away: #5-#8, #10, #13-#18, #23.
- An ownership transfer with a lower restated amount: #1-#4.
- A payoff: #25.
- A same-lender upsizing: #24.

## Caveats (what ACRIS cannot show)

1. **Recording is optional for many modifications.** An extension or modification binds borrower and lender whether or not it is recorded. Lenders record mainly when new money brings mortgage tax, or when lien priority or a CEMA structure requires it. None of the following show up in ACRIS:
   - unrecorded extensions;
   - forbearance letters;
   - rate resets or extension options exercised under the original note.

   The counts here are a floor, and recording practice may differ by lender. A lender that records less will look like it modifies less.
2. **The terms are not in the index.** The ACRIS index gives the document type, the parties, the dates and one amount. It does not give the new maturity, rate, interest-only period, payment, or any principal forgiveness. AGMT is a generic code that also covers non-loan agreements. The deed-transfer and amount-vs-prior splits are inferences from the index, not from the documents. The document images in ACRIS would be needed to confirm what any agreement did.
3. **ACRIS shows nothing about borrower difficulty or loan performance.** There are no delinquency, TDR/modification-to-borrowers-in-financial-difficulty flags, or payment data. A standalone agreement may be a routine maturity extension of a performing loan. ACRIS cannot test the call-report figures given in the brief (Flagstar 8.4% noncurrent, Apple 0.0% on $4.4B) directly.
4. **The open-position denominator is ACRIS-implied, not a loan count.** It is built from recorded entries since 2010 and from recorded exits. It misses loans held in predecessor-bank names (for example Leumi or Oritani at Valley, People's United at M&T, and loans not re-papered after a merger). It misses loans untouched since before 2010. It can overstate positions where a satisfaction was never recorded. One lot can carry more than one loan, and one loan can cover several lots: lots are keyed on the first multifamily lot of each document.
5. **Name matching.** The LIKE patterns catch misspellings that contain the pattern, but not names outside it, such as predecessor names, abbreviations like "NYCB", or MERS nominee mortgages that name only MERS. "FLAGSTAR BANK, FSB" is the legacy residential thrift, kept in the Flagstar group. The multifamily filter removes most of its documents.
6. **Multifamily filter.** PLUTO 26v3 reflects building classes today, not at origination. Mixed-use buildings classed outside C, D and S, and any lot whose BBL changed through apportionment, are excluded.
7. **Window choices.** The refinance and new-money tests use ±5 days and the deed test uses ±7 days on the same lot. Documents recorded further apart are classified as standalone. Under-counting a refinance only moves agreements into "standalone", so the standalone counts lean high, not low.
8. **Signature after March 2023.** Signature documents after the March 2023 failure were executed by the FDIC as receiver or by the bridge bank. The 2024 assignments reflect the receivership loan sales, not borrower activity.
