/** A generic maker-checker approval flow. Drawn from scratch: no client screens. */
export default function MakerChecker() {
  const box = "fill-bg stroke-ink";
  return (
    <figure className="my-8">
      <svg
        viewBox="0 0 760 250"
        role="img"
        aria-labelledby="mc-title mc-desc"
        className="h-auto w-full max-w-[760px] text-ink"
      >
        <title id="mc-title">Maker-checker approval flow</title>
        <desc id="mc-desc">
          A maker proposes a sensitive change. It waits as pending until a checker with a different role approves or
          rejects it. Only approved changes go live, and every step is written to an audit log.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="fill-ink" />
          </marker>
        </defs>

        <g fontFamily="inherit" fontSize="15" className="fill-ink">
          {/* Maker */}
          <rect x="10" y="40" width="150" height="70" strokeWidth="2" className={box} />
          <text x="85" y="70" textAnchor="middle" fontWeight="800">Maker</text>
          <text x="85" y="92" textAnchor="middle" className="fill-grey" fontSize="13">proposes change</text>

          {/* Pending */}
          <rect x="215" y="40" width="150" height="70" strokeWidth="2" className={box} strokeDasharray="6 4" />
          <text x="290" y="70" textAnchor="middle" fontWeight="800">Pending</text>
          <text x="290" y="92" textAnchor="middle" className="fill-grey" fontSize="13">not live yet</text>

          {/* Checker */}
          <rect x="420" y="40" width="150" height="70" strokeWidth="2" className={box} />
          <text x="495" y="70" textAnchor="middle" fontWeight="800">Checker</text>
          <text x="495" y="92" textAnchor="middle" className="fill-grey" fontSize="13">different role</text>

          {/* Outcomes */}
          <rect x="625" y="10" width="125" height="50" className="fill-accent" />
          <text x="687" y="41" textAnchor="middle" fontWeight="800" className="fill-on-accent">Live</text>
          <rect x="625" y="90" width="125" height="50" strokeWidth="2" className={box} />
          <text x="687" y="121" textAnchor="middle" fontWeight="800">Rejected</text>

          <line x1="160" y1="75" x2="212" y2="75" strokeWidth="2" className="stroke-ink" markerEnd="url(#arrow)" />
          <line x1="365" y1="75" x2="417" y2="75" strokeWidth="2" className="stroke-ink" markerEnd="url(#arrow)" />
          <path d="M570,65 L598,65 L598,35 L622,35" fill="none" strokeWidth="2" className="stroke-ink" markerEnd="url(#arrow)" />
          <path d="M570,85 L598,85 L598,115 L622,115" fill="none" strokeWidth="2" className="stroke-ink" markerEnd="url(#arrow)" />
          <text x="592" y="48" fontSize="12" textAnchor="end" className="fill-grey">approve</text>
          <text x="592" y="110" fontSize="12" textAnchor="end" className="fill-grey">reject</text>

          {/* Audit log */}
          <rect x="10" y="185" width="740" height="50" strokeWidth="2" className="fill-board" />
          <text x="380" y="215" textAnchor="middle" fontWeight="800" className="fill-on-board">
            Audit log: who proposed, who approved, when
          </text>
          {[85, 290, 495].map((x) => (
            <line key={x} x1={x} y1="110" x2={x} y2="182" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-grey" />
          ))}
        </g>
      </svg>
      <figcaption className="label mt-3">
        Simplified, generic maker-checker pattern. Not the client&apos;s system.
      </figcaption>
    </figure>
  );
}
