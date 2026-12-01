---
title: "Digital Lending on Jack Henry: What SilverLake and Symitar Actually Support"
description: "SilverLake runs at more than 500 banks and Symitar at more than 700 credit unions, but neither core is a loan origination system. What Jack Henry sells for lending today, what its forthcoming Jack Henry Origination changes, and what to ask any vendor before you buy."
publishedOn: 2026-06-26
updatedOn: 2026-10-22
listedOn: 2026-10-22
listMonth: October 2026
readTime: 5 min read
category: platform
status: published
---
If you run a community bank or credit union on a Jack Henry core, you have plenty of company. Jack Henry's annual report for fiscal 2026, which ended June 30, says SilverLake is used by more than 500 banks and its core systems serve more than 900 banks in total. Symitar runs at more than 700 credit unions, from $21 million to more than $36 billion in assets.

That makes "what does my core support for digital lending?" a common question. The short answer: the core is a system of record. The borrower-facing application, the decision and the verification come from separately licensed products, either Jack Henry's or a partner's.

:::stat
**500+**
Banks running SilverLake, alongside 700+ credit unions on Symitar, per Jack Henry's fiscal 2026 annual report.
:::

## Two Cores, Two Integration Paths

SilverLake and Symitar use different APIs. SilverLake and Jack Henry's other bank cores connect through jXchange, long a SOAP API. Jack Henry's developer site now also lists a REST version of jXchange. Symitar connects through SymXchange, which can also run PowerOn scripts on the core.

For a lending vendor, supporting both cores still means building two integrations. When a vendor says "we integrate with Jack Henry," ask three things: which core, which API, and how many institutions on your core are live with it today.

:::pullquote
Ask which core, which API and how many live clients before the demo, not after.
:::

## What Jack Henry Sells for Lending

**LoanVantage** is Jack Henry's loan origination system. Its core strength is commercial lending: C&I, commercial real estate, SBA and construction, with financial spreading, credit memos and decisioning. Jack Henry also positions it for consumer origination. It works with both SilverLake and Symitar.

Two documented results:

- **Independent Financial**, an $18.7 billion Texas bank, chose LoanVantage enterprise-wide in February 2022.
- **Killbuck Savings Bank** in Ohio, with about $827 million in assets, went live on LoanVantage in 2021. Total loan volume grew 25% in 2022, mostly in commercial, after the bank replaced spreadsheet-based processes (Independent Banker, January 2024).

**OpenAnywhere** is Jack Henry's digital account opening product. Consumer and business deposit accounts are live. Jack Henry lists consumer loans as "coming soon."

**Jack Henry Origination** is what comes next. Jack Henry describes it as a forthcoming loan and deposit origination solution, planned for the Jack Henry Platform, the public cloud-native, API-first core platform at the center of its strategy. For now, its features reach clients through OpenAnywhere and LoanVantage as they are delivered. Jack Henry's product page gives no general availability date.

Each of these is licensed separately from the core contract.

## The MeridianLink Option

In August 2025, Jack Henry and MeridianLink expanded their 15-year alliance into a reseller agreement. Jack Henry now sells MeridianLink's consumer and mortgage lending software to its own clients. The two companies said they jointly serve more than 500 banks and credit unions.

The deal says something about the market. For many Jack Henry institutions, modern consumer lending today means a partner's origination system connected to the core, sold by Jack Henry itself, while Jack Henry builds its own.

## The Partner Network Changed in 2025

On July 1, 2025, Jack Henry replaced its Vendor Integration Program with the Fintech Integration Network. Existing members had until July 1, 2026 to move over. Jack Henry says the network includes more than 850 fintechs.

Two lending-related companies joined the old program in early 2025:

- **Blend**, in February, to connect its digital account opening to both SilverLake and Symitar
- **Algebrik AI**, in March, to connect its AI-driven loan origination platform to Symitar through SymXchange

Network membership gives a vendor access to Jack Henry's APIs and a structured integration review. It is a starting point, not proof that the integration you need is live on your core.

## Where the Gap Actually Is

SilverLake and Symitar do their job as systems of record. For most Jack Henry institutions, the gap sits above the core: the borrower-facing application, income and employment verification, the decision and the documents.

A Jack Henry institution that has closed that gap usually has three layers:

- **The core** as the system of record
- **An origination system**, such as LoanVantage, MeridianLink or another partner, running the workflow
- **A verification layer** that pulls income, employment and bank data during the application, so the file reaches the loan officer complete

:::pullquote
The borrower experience is set by the origination and verification layers, not by the core.
:::

## Questions to Ask Before You Buy

1. Which core and which API does the integration use, and how many institutions on my core are live with it today?
2. Is the vendor in the Fintech Integration Network, and did it complete the move from the old program?
3. What does it write back to the core: the booked loan, the customer record, the documents?
4. Which Jack Henry Origination features will reach us through our existing LoanVantage or OpenAnywhere license, and when? Would a third-party tool overlap with them?
5. Where does income verification happen: during the application, or after a loan officer asks for documents?

The core is rarely the constraint. The integration choices around it are.
    
