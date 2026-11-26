
// The shipped redesign, rebuilt as DOM: marketplace header, claim card,
// Q&A, the Important callout and the prevention list. Sections are grouped
// so they can reveal in order (data-g 1..4).
const Sofa = () => (
  <svg width="100%" height="100%" viewBox="0 0 70 60" aria-hidden="true">
    <rect width="70" height="60" fill="#efe9e1" />
    <rect x="0" y="46" width="70" height="14" fill="#ddd3c6" />
    <rect x="6" y="12" width="16" height="12" fill="#fff" stroke="#c9bfb2" />
    <rect x="26" y="14" width="12" height="9" fill="#fff" stroke="#c9bfb2" />
    <rect x="46" y="8" width="2" height="38" fill="#444" />
    <path d="M10 40 Q10 28 22 28 H52 Q62 28 62 40 V48 H10 Z" fill="#b8693a" />
    <rect x="14" y="32" width="38" height="10" rx="3" fill="#c97b4a" />
    <rect x="14" y="48" width="3" height="6" fill="#3a2a20" />
    <rect x="55" y="48" width="3" height="6" fill="#3a2a20" />
  </svg>
)

export const BULLETS = [
  'Respond to customer messages within 24 hours',
  'Approve customer return requests within 48 hours, when appropriate',
  'Refund customers proactively, when appropriate',
  'Confirm shipments within 48 hours, and provide valid tracking information',
  'Promptly cancel any out-of-stock orders',
  'Ensure products match the website description',
]

type K = 'head' | 'card' | 'is' | 'now' | 'imp' | 'avoid'
export const PAGES: Record<'wide' | 'compact', K[][]> = {
  wide: [['head', 'card'], ['card', 'is', 'now', 'imp'], ['avoid']],
  compact: [['head'], ['card', 'is'], ['now', 'imp'], ['avoid']],
}

export function Email({ page, n, show, compact }: { page: number; n: number; show: boolean; compact: boolean }) {
  const keys = PAGES[compact ? 'compact' : 'wide'][page]
  const rank: Record<string, number> = { head: 1, card: 2 }
  const on = (k: K) => (show && (page > 0 || n >= (rank[k] ?? 1))) || undefined
  const has = (k: K) => keys.includes(k)
  const pad = (k: K, node: JSX.Element) => has(k) && <div className="em-pad em-g" data-on={on(k)} key={k}>{node}</div>
  return (
    <div className="em" data-compact={compact || undefined} data-page={page}>
      {has('head') && (
        <div className="em-g" data-on={on('head')}>
          <div className="em-top">
            <div className="em-logo">
              <span className="em-a">amazon</span>
              <svg className="em-smile" width="62" height="12" viewBox="0 0 62 12" aria-hidden="true"><path d="M3 3 Q30 17 58 2" fill="none" stroke="#ff9900" strokeWidth="3" strokeLinecap="round" /></svg>
              <span className="em-m">marketplace</span>
            </div>
            <div className="em-date">13 October 2017</div>
          </div>
          <div className="em-band"><b>New A-to-z claim for <u>order ID 111-111111-111111</u></b></div>
          <div className="em-pad">
            <div className="em-hello">Hello Jerry Smith,</div>
            <p>The customer, Karry Markman has created an A-to-z claim for <u>order ID 111-111111-111111</u>.</p>
          </div>
        </div>
      )}
      {pad('card', (
        <div className="em-card">
          <div className="em-card-h">
            <div><div className="em-claim">Claim: Item not as described</div><div>Amount: $378.98</div></div>
            <div className="em-btn">View claim</div>
          </div>
          <div className="em-prod">
            <div className="em-thumb"><Sofa /></div>
            <div>
              <div>Divano Roma Furniture - Mid Century Modern…</div>
              <div><b>Estimated delivery date:</b> 12/07/2017 - 12/11/2017</div>
              <span className="em-ok">Delivered on time</span>
            </div>
          </div>
        </div>
      ))}
      {pad('is', (<><h4>What is an A-to-z claim?</h4><p>Customers can create an A-to-z claim for orders that aren’t delivered or not as described when you don’t respond to their message within 24 hours.</p></>))}
      {pad('now', (<><h4>What happens now?</h4><p>This claim will count towards your account’s Order Defect Rate (ODR). You need to keep your ODR below 1% to continue selling on Amazon. Orders with A-to-z claims are refunded to the customer from your account.</p></>))}
      {pad('imp', (<div className="em-imp"><b>Important:</b> Because this is your first claim, Amazon will refund the customer’s order for $24.98. Future claims will be refunded from your account.</div>))}
      {pad('avoid', (<><h4>How can I avoid more A-to-z claims?</h4><p>To avoid future claims, improve your ODR, and reduce potential disruptions to your selling privileges, we recommend you follow these best practices:</p><ul>{BULLETS.map((b) => <li key={b}>{b}</li>)}</ul></>))}
    </div>
  )
}
