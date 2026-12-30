---
title: "Finxact Implementation: One Year at Live Oak, Two Waves at Flagstar"
description: "Live Oak took a year to move its deposits to Finxact and has grown from $8.2 billion to $16.9 billion in assets since. Flagstar plans two waves, in 2027 and 2028. Woodforest picked Finxact in 2020, then signed Jack Henry in 2026. What a Finxact implementation involves."
publishedOn: 2026-12-31
readTime: 6 min read
category: bank
status: published
---
# Finxact Implementation: One Year at Live Oak, Two Waves at Flagstar

*Published December 31, 2026*

On November 3, Fiserv told investors that Finxact, its cloud-native core, "continues to see customer wins and has passed 50 million accounts." In May it said Finxact accounts and positions were up more than 70%.

What Fiserv does not publish is how long it takes to get a bank onto it. The public record has three answers. Live Oak Bank moved its deposits in about a year. Flagstar Bank, announced in August, has scheduled two waves, in the summers of 2027 and 2028. And Woodforest National Bank picked Finxact in early 2020, was still converting three years later, and in May 2026 signed Jack Henry as its core provider.

Together they show what a Finxact implementation actually involves: running two cores at once, moving data in waves, and planning the exit as carefully as the entrance.

## What Finxact Is

Finxact was founded in 2016. Fiserv completed its acquisition on April 1, 2022, describing a SaaS platform "engineered to support the scale and regulatory requirements of the largest U.S.-based financial institutions," with "100% accessibility to all data and functions via a robust set of modern APIs." It posts in real time rather than in an overnight batch.

Fiserv does not sell it as a forklift replacement. Its own description says Finxact "uses an incremental, smaller-scope approach that minimizes risk" and "can work alongside" a large bank's traditional core, with the option to move all processing over later. Fiserv says the same about core changes generally: it wants banks to modernize "without going through a 'big bang' conversion that can require considerable time and resources," and it has built "migration engines that automate key portions of the data mapping and conversion."

That is the first thing to understand about a Finxact project. The plan usually starts with two cores, not one.

## Running Alongside the Old Core

[Live Oak Bank](/bank-snapshot/58665-live-oak-banking-company) in Wilmington, North Carolina, is the clearest case. Finxact was ready early in 2020 for Live Oak to originate nearly $2 billion of Paycheck Protection Program loans. In September 2020 the bank launched new commercial savings and term deposit products on it. A year after starting the core conversion, it moved all of its retail and commercial deposit accounts over. American Banker reported on September 7, 2021, that the project had finished on time, with the $8.2 billion bank running on Finxact hosted on Amazon Web Services.

Then the loans waited. In May 2024, Fiserv wrote that Live Oak "first moved its deposits to Finxact and is now in a position to migrate its loans as well." Deposits on the new core, loans on the old one, for years.

:::stat
**$16.9 billion**
Live Oak Banking Company's total assets at September 30, 2026 (FDIC call report), against $8.2 billion when its deposits moved to Finxact in 2021. The bank has roughly doubled on the new core.
:::

[Primis Bank](/bank-snapshot/57968-primis-bank) in Virginia took the alongside idea further. Instead of starting with a conversion, it announced in 2021 that it would build a new digital bank on Finxact. Fiserv says the initiative extended Primis's reach "from 26 to all 50 states" and brought in "nearly $1 billion in customer deposits in just six weeks." That is the vendor's figure, and it describes new money on a new platform, not a conversion.

## Data Conversion and Cutover

[Flagstar Bank](/bank-snapshot/32541-flagstar-bank-national-association) is the opposite end of the scale. The $87.4 billion bank (as of September 30) runs two cores, Fiserv's DNA and one from FIS, a patchwork left by New York Community Bank's purchase of Flagstar and its 2023 takeover of much of failed Signature Bank. On August 17 it said it would consolidate onto Finxact "in a phased approach."

Its chief technology officer, Jason Pope, described the plan to Banking Dive. The move is sequenced by portfolio, so the bank will run multiple environments while groups of products and customer segments move across, in two migrations, one in summer 2027 and one in summer 2028. "If something surprises us in wave one, it doesn't affect the entire ecosystem or the entire population," he said. "The trade-off is that you carry the cost of those environments, and we think that's the right trade-off for a bank of our size."

The payoff Flagstar named is concrete. Its chief financial officer, Lee Smith, put core consolidation at $40 million to $45 million in annualized savings at a May investor conference.

:::pullquote
Core conversions most often fail not because of the technical architecture, but from a change management layer.
:::

That line is Pope's, and it is the honest summary of data conversion. Mapping fields from an old core to a new one is mechanical. Balancing every account, retraining every branch and back-office user, and re-pointing every vendor connection by cutover weekend is not. Flagstar's answer is time: about two years from announcement to the second wave.

## What Woodforest Shows

[Woodforest National Bank](/bank-snapshot/23220-woodforest-national-bank) in The Woodlands, Texas, is the cautionary case, and the facts need care.

Banking Dive reported in May 2023 that Woodforest "selected cloud banking platform Finxact to replace its legacy stack in early 2020," and that the conversion begun three years earlier was still under way. The bank had just signed the fintech Savana amid that upgrade, and Savana's chief executive said the large conversion put the work "on the outer edges of our typical implementation time frame." Woodforest's chief information officer, Richard Ferrara, said: "I've been beating the drum on how our core needs to be replaced because of aging technology."

On May 28, 2026, Jack Henry announced that Woodforest had chosen it for core, digital banking and treasury management, calling it Jack Henry's largest new core signing by number of accounts. The bank had $9.1 billion in assets and 741 offices at September 30.

Two caveats, in fairness. Neither the Jack Henry release nor any Woodforest statement we found mentions Finxact or explains the change, so we cannot say what went wrong, or whether anything did. And a bank with 741 offices is a far harder conversion than Live Oak's single office. What the record does show is a bank that chose Finxact in early 2020 and, six years later, chose a different core.

:::pullquote
Every core contract is also an exit plan, whether the bank writes it down or not.
:::

## What a Community Bank Should Take From It

Finxact is not only for the largest banks. [Thread Bank](/bank-snapshot/9499-thread-bank), a $1.2 billion Tennessee bank, picked it in August 2025 to run its embedded banking business, with Infinant's platform layered on top. Its chief executive, Chris Black, said the bank "did extensive due diligence to find a core that could meet the breadth of our product requirements." We found no announced go-live. For most community banks, whether on [Fiserv's other cores](/blog/fiserv-premier-digital-lending) or a competitor's, the question arrives at contract renewal.

The regulators have already written the checklist for the hard part. The 2023 interagency guidance on third-party relationships tells banks to weigh "the time frame required to transition the activity to another third party or bring in-house," and to consider contract terms with "reasonable time frames to allow for the orderly transition of the activity, when desired or necessary, without prohibitive expense." A core conversion is that transition, twice: out of one contract and into another. Every core contract is also an exit plan, whether the bank writes it down or not.

The questions to settle before signing:

1. Which products move first, and how long will both cores run?
2. Who staffs the parallel run, and what does the second environment cost?
3. How are balances reconciled, and who signs off on cutover weekend?
4. Which of our current vendors already connect to the new core, and which need rebuilding?
5. What does our current contract say about deconversion fees and the return of our data?

The fix is the same whichever core wins: choose the platform that fits the bank's products, map and test every integration before cutover, and plan the exit, data return and parallel-run costs before the contract is signed, with the documentation an examiner will ask to see.

Live Oak moved its deposits in a year. Its loans were still waiting three years later.
