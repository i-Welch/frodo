---
title: "Vesta LOS: The One Bank on It Made $3 Billion of Mortgages"
description: "Vesta, the AI-native mortgage LOS, has raised $85 million and runs Pennymac's consumer direct channel. Its one named bank, nbkc, made 6,849 mortgages worth $3.0 billion in 2025 on $1.26 billion of assets. What Vesta does, what implementation takes, where it fits."
publishedOn: 2026-12-03
readTime: 6 min read
category: bank
status: published
glossary: ["loan-origination-system","hmda"]
---
# Vesta LOS: The One Bank on It Made $3 Billion of Mortgages

*Published December 3, 2026*

On October 8, Vesta closed a $30 million Series B, bringing the mortgage software company's total funding to $85 million. Three of its own customers put money in: Pennymac, New American Funding and nbkc bank.

nbkc is the only bank among them, and the only bank among the lenders Vesta showed on its website on December 2. It is also not a typical community bank. The Leawood, Kansas, lender held [$1.24 billion in assets](/bank-snapshot/35014-nbkc-bank) at September 30 and operates four offices. In 2025 it originated 6,849 mortgages worth $3.0 billion, according to its HMDA filing. That is 2.4 times the balance sheet it reported at year-end.

That is the right frame for reviewing Vesta from a community bank. It is built for lenders that run mortgage as a production business.

## What Vesta Is

Vesta is a mortgage [loan origination system](/glossary/loan-origination-system): the system of record that carries a loan from application through underwriting, closing and funding. Mike Yu and Devon Yang founded it in 2020.

Its customers are mostly independent mortgage lenders. Pennymac selected Vesta in September 2025, starting with its consumer direct channel. New American Funding signed in July 2026, with a phased rollout scheduled for 2027. Verus Mortgage Capital, the non-QM issuer, went live in July 2026. Upstart has used Vesta for home equity lines since 2023.

The pitch is AI agents working inside the loan file. Vesta says about 40% of the tasks completed on its platform are handled by AI agents and automated workflows, and that lenders on or moving to Vesta originate more than $100 billion a year. Both are company figures. Lenders are not required to use the AI, HousingWire reported. Administrators set rules, tasks and checks "in a no-code editor," and Vesta says its document tools handle self-employed income, K-1s and non-QM files.

:::stat
**Less than 5%**
Vesta's own estimate of the mortgage market on its platform, from its October 2026 funding announcement. The rest of the market runs on other systems, including ICE Mortgage Technology's Encompass.
:::

## The Integration List

Vesta advertises more than 100 prebuilt integrations, "ready to turn on with your credentials." Its newsroom shows the list built one announcement at a time: Freddie Mac and Fannie Mae underwriting in 2022, Optimal Blue pricing in 2024, Polly and Truv in 2025, Blend and Argyle in 2026. Credit, mortgage insurance, closing documents and servicing are covered.

The newest one matters most to banks. On September 22, Vesta announced a two-way integration with nCino's Mortgage Point of Sale, so a borrower applies in nCino and the file moves into Vesta for underwriting, with documents and requests flowing both ways. Vesta says it is available to existing and new nCino customers now.

Two gaps stand out. None of the Vesta pages we reviewed on December 2 names a core banking system, and we found no public developer documentation on its site. A bank that holds mortgages on its balance sheet needs the booked loan, the customer record and the documents to land on its core. With Vesta, that connection is a project to scope, not a switch to turn on.

:::pullquote
For a bank that holds its mortgages, the integration that matters most is the one Vesta does not list: the core.
:::

## What Implementation Takes

Vesta is candid about the problem it is trying to fix. "Standing up a system of record today means translating how a lender works into thousands of settings, one at a time, by hand, and it takes the better part of a year," the company wrote in its funding announcement. It says it wants to shorten that. None of its customer releases give a go-live timeline.

Pennymac announced its selection in September 2025. By its fourth-quarter 2025 earnings call, CEO David Spector reported efficiency gains of about 50% for its loan officers, a 25% drop in end-to-end loan processing time and a 25% decrease in its operational cost to originate, all before turning on AI agents, as Vesta quotes him. New American Funding's rollout is set for the year after it signed.

In a 2022 interview with Sacra, Yu described running "two systems in parallel" while the old one drains, with few loans left in it after 90 days. "It's still a big project," he said. He described pricing then as an annual platform fee plus a fee per loan. Vesta does not publish pricing today, and those terms may have changed.

Two caveats, in fairness. The Pennymac results come from the company and its vendor, not an independent review. And Pennymac is one of the country's largest lenders, with the staff to absorb a migration that a bank of a few hundred employees would feel.

## The Math at Community Bank Scale

The Mortgage Bankers Association put production expenses at $11,615 per loan in the third quarter of 2026, and an average pre-tax production loss of $30 per loan, for independent mortgage banks and bank mortgage subsidiaries. A system that removes hours from the file attacks that number. What it is worth depends on how many files there are. Compare nbkc with five South Carolina community banks from this series, between $718 million and $2.0 billion in assets:

| | nbkc bank | Five SC banks, combined |
|---|---|---|
| Assets, Sept. 30, 2026 | $1.24 billion | $7.7 billion |
| Mortgages originated, 2025 | 6,849 | 1,687 |
| Dollar volume, 2025 | $3.0 billion | $621 million |
| Gains on loan sales, Jan.-Sept. 2026 | $32.1 million | $7.2 million |

At nbkc, mortgage is the business. In 2025 its gains on loan sales were $45.2 million, more than its $41.2 million of net interest income, and its return on assets was 2.74%. The five South Carolina banks, with six times the assets, made a quarter as many mortgages, each between 170 and 642 loans in the year.

:::stat
**6,849 vs. 1,687**
Mortgages originated in 2025 by nbkc bank, against five South Carolina community banks combined with six times its assets (HMDA). The same saving per loan adds up to four times as much at nbkc as at all five banks together.
:::

At a few hundred loans, the fixed cost of a migration lands on very few files. That is true of any system of record, Encompass included. In our [digital lending audit](/blog/digital-lending-audit-banks-credit-unions), 14 of 32 Southeast banks and credit unions sent mortgage applicants to Encompass's borrower portal. For them, Vesta is not an add-on. It is a replacement, with a parallel run.

## Where It Fits

Vesta is a strong candidate for a bank that runs mortgage as a production line: selling loans to Fannie Mae and Freddie Mac, lending across state lines, handling self-employed and non-QM files, or building a home equity product for speed, especially one already on nCino's mortgage application. It is a harder case for a bank making a few hundred loans a year, mostly held in portfolio. There, much of the delay sits in chasing and verifying borrower documents, as our look at [why closing takes 42 days](/blog/why-it-takes-42-days-to-close-a-mortgage) found, and every booked loan has to land on the core.

Either way, the AI agents change the diligence. The June 2023 interagency guidance on third-party relationships covers each stage of a vendor relationship: "planning, due diligence and third-party selection, contract negotiation, ongoing monitoring, and termination." A vendor whose agents complete underwriting tasks on live loans belongs in every one of those stages, with model documentation for what the agents decide.

:::pullquote
A vendor whose agents complete underwriting tasks on live loans belongs in every one of those stages.
:::

The questions to ask before a demo, as with [any core's lending options](/blog/jack-henry-symitar-loan-origination):

1. Which core does the booked loan write back to, and which bank is live on that connection today?
2. Which tasks do the agents perform, can each be switched off, and what does the audit log show an examiner?
3. How long does the parallel run last, and who staffs both systems?
4. At our volume, how much of the cost is platform fee and how much per loan?
5. Which of our current vendors (application, pricing, verification, documents) are already prebuilt?

The fix is the same whichever system wins: pick the origination system that fits the volume, connect it to the core properly, and govern the automation before it touches a file.

Vesta's one named bank made 6,849 mortgages last year. Every other bank has to decide whether it makes enough to need what nbkc bought.
