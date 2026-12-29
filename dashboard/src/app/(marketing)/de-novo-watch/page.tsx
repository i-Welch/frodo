import type { Metadata } from 'next';
import { SiteShell } from '../site-shell';
import { LeadCapture } from '../lead-capture';
import {
  CHARTER_MOVES,
  DE_NOVO_BANKS,
  FDIC_PENDING,
  PROFILED_BANKS,
  STATUS_LABELS,
  TRACKER_SUMMARY,
  deNovoSlug,
  type DeNovoStatus,
} from './de-novo-data';
import { trackerFaqs } from './tracker-faq';
import { FDIC_CERTS } from './fdic-certs';
import { bankSlug } from '../bank-snapshot/peer-data';

export const metadata: Metadata = {
  title: 'De Novo Bank Tracker: 2026 Charters and Applications',
  description:
    'A free tracker of de novo bank activity: FDIC deposit insurance applications, conditional approvals, new charters, and openings, with capital raises and technology choices. Updated monthly.',
  alternates: { canonical: 'https://reportraven.tech/de-novo-watch' },
  openGraph: {
    title: 'De Novo Watch: New Bank Charters and Applications',
    description:
      'Who is starting a bank, where, with how much capital, and what technology. Tracked from FDIC filings and state regulator records.',
    url: 'https://reportraven.tech/de-novo-watch',
    siteName: 'RAVEN',
    type: 'website',
  },
};

// Rows added or with a status change within two weeks of the last update get a badge.
function isRecent(changed: string | undefined): boolean {
  if (!changed) return false;
  return Date.parse(TRACKER_SUMMARY.updated) - Date.parse(changed) <= 14 * 86_400_000;
}

const STATUS_ORDER: DeNovoStatus[] = ['chartered', 'conditional-approval', 'application-pending', 'open'];

const faqs = trackerFaqs();

function Coverage({ name, articleSlug }: { name: string; articleSlug?: string }) {
  const cert = FDIC_CERTS[name];
  if (!articleSlug && !cert) return <>–</>;
  return (
    <>
      {articleSlug && <a href={`/blog/${articleSlug}`}>Deep dive</a>}
      {articleSlug && cert && <br />}
      {cert && <a href={`/bank-snapshot/${cert}-${bankSlug(name)}`}>FDIC peer data</a>}
    </>
  );
}
const TRACKED = new Set(DE_NOVO_BANKS.map((b) => b.name));
const PROFILED = new Set(PROFILED_BANKS.map((b) => b.name));
const pending = [...FDIC_PENDING.rows].sort((a, b) => b.received.localeCompare(a.received));
const byState = Object.entries(
  FDIC_PENDING.rows.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.state]: (acc[r.state] ?? 0) + 1 }), {}),
)
  .filter(([, n]) => n > 1)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([st, n]) => `${st} ${n}`)
  .join(', ');
const fmtDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Dataset',
      '@id': 'https://reportraven.tech/de-novo-watch#dataset',
      name: 'RAVEN De Novo Watch: US De Novo Bank Tracker',
      description:
        'Tracker of de novo bank formation activity in the United States: FDIC deposit insurance applications, conditional approvals, state charters, and openings, with capital raises, leadership, and technology signals.',
      url: 'https://reportraven.tech/de-novo-watch',
      creator: { '@id': 'https://reportraven.tech/#organization' },
      dateModified: TRACKER_SUMMARY.updated,
      isAccessibleForFree: true,
      temporalCoverage: '2025/..',
      spatialCoverage: { '@type': 'Place', name: 'United States' },
      license: 'https://reportraven.tech/de-novo-watch#citation',
      keywords: ['de novo bank', 'bank charter', 'FDIC application', 'new bank', 'community bank'],
      distribution: {
        '@type': 'DataDownload',
        encodingFormat: 'text/csv',
        contentUrl: 'https://reportraven.tech/de-novo-watch/data.csv',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://reportraven.tech' },
        { '@type': 'ListItem', position: 2, name: 'De Novo Watch', item: 'https://reportraven.tech/de-novo-watch' },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://reportraven.tech/de-novo-watch',
      url: 'https://reportraven.tech/de-novo-watch',
      name: 'De Novo Bank Tracker: 2026 Charters and Applications',
      dateModified: TRACKER_SUMMARY.updated,
      mainEntity: { '@id': 'https://reportraven.tech/de-novo-watch#dataset' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

const styles = `
  .dnw-page { max-width: 860px; margin: 0 auto; padding: 4rem 1.5rem 5rem; }
  .dnw-eyebrow { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; }
  .dnw-page h1 { font-size: 2.2rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 1rem; }
  .dnw-page h2 { font-size: 1.3rem; font-weight: 700; margin: 2.5rem 0 0.9rem; }
  .dnw-page p { font-size: 0.95rem; line-height: 1.75; color: var(--gray-300); margin-bottom: 1rem; }
  .dnw-page a { color: var(--accent); text-decoration: none; }
  .dnw-page a:hover { text-decoration: underline; }
  .dnw-page p a, .dnw-note a { text-decoration: underline; text-underline-offset: 2px; text-decoration-color: rgba(108,142,255,0.5); }
  .dnw-updated { font-size: 0.78rem; color: var(--gray-500); margin-bottom: 1.75rem; }
  .dnw-stat { border: 1px solid var(--accent-border); background: var(--accent-dim); border-radius: 10px; padding: 1.1rem 1.4rem; margin: 1.5rem 0 2rem; font-size: 0.92rem; line-height: 1.65; color: var(--gray-200); }
  .dnw-stat strong { color: var(--white); }
  .dnw-table-wrap { overflow-x: auto; margin: 1.25rem 0 0.5rem; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; }
  .dnw-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; min-width: 720px; }
  .dnw-table th { text-align: left; padding: 0.7rem 0.9rem; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--gray-500); border-bottom: 1px solid rgba(255,255,255,0.1); white-space: nowrap; }
  .dnw-table td { padding: 0.8rem 0.9rem; vertical-align: top; color: var(--gray-300); line-height: 1.55; border-bottom: 1px solid rgba(255,255,255,0.06); }
  .dnw-table tr:last-child td { border-bottom: none; }
  /* Main tracker (the only six-column table): give the long status and tech text room instead of a tall sliver. */
  @media (max-width: 900px) {
    .dnw-table:has(th:nth-child(6)) { min-width: 1080px; }
    .dnw-table:has(th:nth-child(6)) td:nth-child(3) { min-width: 300px; }
    .dnw-table:has(th:nth-child(6)) td:nth-child(5) { min-width: 200px; }
  }
  .dnw-bank { font-weight: 600; color: var(--white); white-space: nowrap; }
  .dnw-bank-link { text-decoration: none; border-bottom: 1px solid var(--accent-border); }
  .dnw-bank-link:hover { border-bottom-color: var(--accent); }
  .dnw-status { display: inline-block; font-size: 0.72rem; font-weight: 600; padding: 0.2rem 0.55rem; border-radius: 999px; white-space: nowrap; }
  .dnw-status-chartered { background: rgba(108,142,255,0.16); color: #A8BDFF; }
  .dnw-status-conditional-approval { background: rgba(255,196,0,0.14); color: #FFD666; }
  .dnw-status-application-pending { background: rgba(255,255,255,0.08); color: var(--gray-300); }
  .dnw-status-open { background: rgba(74,222,128,0.13); color: #86EFAC; }
  .dnw-faq h3 { font-size: 1rem; font-weight: 600; color: var(--white); margin: 1.4rem 0 0.4rem; }
  .dnw-new { display: inline-block; margin-left: 0.5rem; font-size: 0.65rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 0.12rem 0.45rem; border-radius: 999px; background: var(--accent-dim); color: var(--accent); vertical-align: 2px; }
  .dnw-note { font-size: 0.8rem; color: var(--gray-500); line-height: 1.6; margin-top: 0.75rem; }
`;

export default function DeNovoWatchPage() {
  const banks = [...DE_NOVO_BANKS].sort(
    (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status),
  );

  return (
    <SiteShell ctaSource="de-novo-watch">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{styles}</style>
      <div className="dnw-page">
        <div className="dnw-eyebrow">De Novo Watch</div>
        <h1>De novo bank tracker</h1>
        <p className="dnw-updated">Updated {TRACKER_SUMMARY.updated} &middot; Free to cite with attribution to RAVEN (reportraven.tech)</p>
        <p>
          Who is starting a bank, where, with how much capital, and what technology. De Novo Watch
          tracks deposit insurance applications, conditional approvals, charters, and openings, from
          FDIC filings, state regulator records, and organizer announcements, and pairs the filings
          with FDIC call-report analysis of the markets these banks are entering.
        </p>
        <div className="dnw-stat">
          <strong>{TRACKER_SUMMARY.nationalApplications2026} deposit insurance applications</strong>{' '}
          have been filed nationally in 2026 through {TRACKER_SUMMARY.countsThrough}.{' '}
          <strong>{TRACKER_SUMMARY.floridaApplications2026} are Florida banks</strong>, the most in
          the Southeast, making Florida the center of the strongest community bank de novo environment
          in years.
        </div>

        <div className="dnw-table-wrap">
          <table className="dnw-table">
            <thead>
              <tr>
                <th>Bank</th>
                <th>Location</th>
                <th>Status</th>
                <th>Capital</th>
                <th>Technology signals</th>
                <th>Coverage</th>
              </tr>
            </thead>
            <tbody>
              {banks.map((b) => (
                <tr key={b.name}>
                  <td>
                    {PROFILED.has(b.name) ? (
                      <a className="dnw-bank dnw-bank-link" href={`/de-novo-watch/${deNovoSlug(b.name)}`}>{b.name}</a>
                    ) : (
                      <span className="dnw-bank">{b.name}</span>
                    )}
                    {isRecent(b.statusChanged) && <span className="dnw-new">Updated</span>}
                    {b.leadership && <div className="dnw-note">{b.leadership}</div>}
                  </td>
                  <td>{b.location}</td>
                  <td>
                    <span className={`dnw-status dnw-status-${b.status}`}>{STATUS_LABELS[b.status]}</span>
                    <div className="dnw-note">{b.statusDetail}</div>
                    <div className="dnw-note">Verified {b.asOf}</div>
                  </td>
                  <td>{b.capital ?? '–'}</td>
                  <td>{b.techNotes ?? '–'}</td>
                  <td>
                    <Coverage name={b.name} articleSlug={b.articleSlug} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="dnw-note">
          Rows are added as applications are filed and verified against a public source.
        </p>

        <h2>Charter moves: the side door</h2>
        <p>
          Not every new bank arrives through an FDIC application. Some groups buy an existing
          charter and relocate or relaunch it, skipping the de novo queue entirely. We track those
          here because they change local markets the same way a de novo does.
        </p>
        <div className="dnw-table-wrap">
          <table className="dnw-table">
            <thead>
              <tr>
                <th>Bank</th>
                <th>Charter origin</th>
                <th>The move</th>
                <th>Coverage</th>
              </tr>
            </thead>
            <tbody>
              {CHARTER_MOVES.map((m) => (
                <tr key={m.name}>
                  <td className="dnw-bank">{m.name}</td>
                  <td>{m.charterOrigin}</td>
                  <td>
                    {m.move}
                    <div className="dnw-note">Verified {m.asOf}</div>
                  </td>
                  <td><Coverage name={m.name} articleSlug={m.articleSlug} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="fdic-pending">Every pending FDIC deposit insurance application</h2>
        <p>
          The complete FDIC list of pending deposit insurance applications, every state, as published
          with data as of {fmtDate(FDIC_PENDING.asOf)}. {pending.length} applications are waiting on a
          decision. States with more than one: {byState}. The list includes applications filed before 2026 and leaves out ones already approved, so its state counts differ from the 2026 filing counts above. Banks profiled in the tracker above are marked. Source:{' '}
          <a href={FDIC_PENDING.source} rel="noreferrer">FDIC</a>.
        </p>
        <div className="dnw-table-wrap">
          <table className="dnw-table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Location</th>
                <th>Received</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((r) => (
                <tr key={r.name}>
                  <td className="dnw-bank">
                    {r.name}
                    {TRACKED.has(r.name) && <div className="dnw-note">Profiled above</div>}
                  </td>
                  <td>{r.city}, {r.state}</td>
                  <td>{fmtDate(r.received)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="dnw-faq">
          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        <h2 id="citation">Methodology and citation</h2>
        <p>
          Sources: the FDIC pending <a href="/glossary/fdic-deposit-insurance-application">deposit insurance applications</a> list, state banking regulator
          filings (for Florida, the Office of Financial Regulation), organizer press releases and
          public statements, and FDIC call reports for market analysis. Each row shows the date it
          was last verified. This tracker is free to cite with attribution to RAVEN
          (reportraven.tech). Download the data as <a href="/de-novo-watch/data.csv">CSV</a>. Corrections and tips: <a href="mailto:isaac@reportraven.tech">isaac@reportraven.tech</a>
        </p>

        <h2>Read the analysis</h2>
        <p>
          <a href="/blog/itau-bank-miami-507-million-de-novo">Itaú Bank, N.A.: A $507M De Novo Out-Capitalizing Most of Miami</a>
          <br />
          <a href="/blog/ironman-unity-bank-cobb-de-novo">Ironman Unity Bank and the $30.7B County With No Hometown Bank</a>
          <br />
          <a href="/blog/how-many-new-banks-opened-2026">How Many New Banks Opened in 2026? FDIC Records Say Nine</a>
          <br />
          <a href="/blog/private-bank-trust-gainesville-de-novo">Private Bank &amp; Trust: The 58 Days Gainesville Had No Hometown Bank</a>
          <br />
          <a href="/blog/new-south-bank-tampa-de-novo">New South Bank: A $25M Bet on a County Down to Five Banks</a>
          <br />
          <a href="/blog/fintech-bank-charter-rush-2026">PayPal, Klarna and Revolut Want Bank Charters. Here&rsquo;s the Full List</a>
          <br />
          <a href="/blog/portrait-bank-winter-park-de-novo">Portrait Bank: The $43M Bet That Orlando Wants Its Hometown Bank Back</a>
          <br />
          <a href="/blog/glades-bank-broward-de-novo">Glades Bank and Trust: A $45M Filing for the County the Banks Left Behind</a>
          <br />
          <a href="/blog/how-to-start-a-bank">How to Start a Bank: The De Novo Playbook</a>
          <br />
          <a href="/blog/de-novo-bank-day-one-fraud-program">The De Novo Bank&rsquo;s Day-One Fraud Program</a>
        </p>
        <p>
          Organizing a bank? See what a{' '}
          <a href="/solutions/de-novo-bank-technology">day-one verification stack</a> looks like, or
          read the <a href="/glossary/de-novo-bank">de novo bank</a> glossary entry.
        </p>

        <LeadCapture variant="subscribe" source="de-novo-watch" title="Get De Novo Watch updates by email" />
      </div>
    </SiteShell>
  );
}
