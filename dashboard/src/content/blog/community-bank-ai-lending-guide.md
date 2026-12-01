---
title: "How Community Banks Can Use AI in Lending Without the Risk"
description: "Bank generative AI adoption tripled going into 2026, and in April regulators replaced SR 11-7 with new model risk guidance that leaves generative AI out of scope. What the rules now say, where AI fits in lending, and how to stay out of exam findings."
publishedOn: 2026-06-26
updatedOn: 2026-10-22
listedOn: 2026-10-22
listMonth: October 2026
readTime: 6 min read
category: guide
status: published
---
# How Community Banks Can Use AI in Lending Without the Risk

*Published June 26, 2026*

Forty-nine percent of banks had deployed generative AI going into 2026, triple the share a year earlier, according to Cornerstone Advisors' What's Going On in Banking 2026 survey of 416 bank and credit union executives. Credit unions were further along, at 59%. Of the banks that had not deployed it, three in ten planned to invest in 2026.

The adoption wave is not theoretical. The question for a community bank is not whether to use AI. It is how to do it without handing examiners a finding.

:::stat
**49%**
The share of banks that had deployed generative AI going into 2026, triple the year before, according to Cornerstone Advisors.
:::

## What the Regulations Actually Say

For fifteen years the governing framework was SR 11-7, issued by the Federal Reserve and OCC in 2011 and adopted by the FDIC in 2017. That changed on April 17, 2026, when the three agencies issued revised interagency guidance on model risk management: SR 26-2 at the Fed, OCC Bulletin 2026-13, and FIL-15-2026 at the FDIC. It supersedes SR 11-7, and the FDIC rescinded its 2017 adoption.

Three things in the new guidance matter most to a community bank.

**It is explicitly proportional.** The guidance is risk-based and scaled to a bank's model risk profile, size and complexity, and its most detailed expectations are aimed at the largest institutions. It builds on OCC Bulletin 2025-26, issued in October 2025, which told community banks that OCC guidance does not require annual model validation and that examiners will not criticize a reasonable choice of validation frequency or scope.

**Vendor models are still your models.** Nothing in the revision lets a bank disclaim a model because a fintech built it. If you license it and it influences a decision, you are expected to understand it, monitor it and govern it at a level that fits the risk.

**Generative and agentic AI are outside its scope.** The agencies left those to a separate process, a planned request for information on how banks use AI. For a bank evaluating an AI tool that reads documents or drafts credit memos, that means there is no single checklist to satisfy yet. Examiners will fall back on general safety-and-soundness and third-party risk expectations, which reward documentation.

:::pullquote
The question is not whether to use AI. It is how to do it without handing examiners a finding.
:::

There is one hard floor that does not bend for size: adverse action. Regulation B requires a creditor to give an applicant the specific principal reasons for a denial. That requirement does not loosen because an algorithm influenced the decision, and "the model scored you low" is not a reason. Black-box models are not just a model risk problem. They are a fair lending and compliance liability.

## Where AI Actually Fits Today

Because the new guidance leaves generative AI to a later process, the safest approach is to build the artifacts an examiner would ask for anyway. For any AI that touches a loan file, three are worth requiring from day one: a citation back to the source page for every figure the AI extracts, a preserved history of every override when an underwriter changes an AI-generated value, and a named model risk owner inside the bank. Ask every vendor whether its system produces the first two automatically.

With that in mind, the low-risk entry points are narrow.

**Fraud detection** is the most common first deployment. Fraud models flag applications and transactions for human review rather than deciding credit, so they do not trigger adverse action notices, and the value shows up in fewer false positives for staff to clear. The model risk questions are about monitoring and drift, not explainability to a declined borrower.

**Document processing and data extraction** is the other clear entry point. A typical narrow implementation watches an inbox for customer-submitted financial statements, extracts the key figures, runs the spreading calculations, and routes a summary to the underwriter with each number linked to its page in the source document. No credit decision is made until a person reviews it.

That architecture is deliberately boring. The AI did not decide anything. It extracted data from a PDF and did arithmetic, and the underwriter made the call with the evidence in front of them. That is a structure an examiner can follow.

**Credit underwriting support** is where things get more complicated. ICBA's policy position is that AI can help community banks automate compliance and loan underwriting but "cannot replace the personal relationships and local knowledge integral to the community banking model." That is not anti-AI. It describes where AI belongs: supporting the underwriter, not replacing them. Banks that use AI as a recommendation engine with documented human override are in a far better position than those pitching AI as autonomous credit decisioning.

## How to Implement Without Getting in Trouble

Start with a use case that does not touch credit decisions. Fraud detection, statement extraction, document classification and customer routing are all AI applications where the risk questions are simpler and the value is visible within a quarter.

When you move toward underwriting, build the paper trail before you go live. Name your model risk owner. Document how you tested the model before deployment and how you will monitor it after. Preserve override history when underwriters adjust AI outputs. Keep the adverse action reasons traceable to factors a person can explain.

For vendor selection, apply the same standard you would apply to any LOS vendor: ask which community banks in your asset range run the system, whether it has been through an exam at a bank like yours, and what documentation it produces for your model inventory. An AI vendor that cannot produce exam-ready documentation is not ready for community banking.

The banks that will benefit most from AI over the next three years are not the ones that adopt it fastest. They are the ones that build a defensible governance structure from day one, then iterate as regulators fill in the generative AI piece.

:::pullquote
The banks that will benefit most from AI over the next three years are not the ones that adopt it fastest.
:::

ICBA launched an AI Task Force in 2026, published an AI security readiness guide for community bankers in June, and told the Senate Banking Committee the same month that AI policy should account for community banks. Regulators have signaled proportionality in both the October 2025 OCC bulletin and the April 2026 interagency guidance. The window for careful early adoption is open, and the rules for generative AI are still being written.
