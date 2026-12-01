/** Fixed, slowly drifting background. Blobs shift a little with every chapter (via --chap). */
export default function Background() {
  return (
    <div className="bg-scene" aria-hidden>
      <div className="bg-blob b1" style={{ transform: "translate(calc(var(--chap, 0) * 7vw), calc(var(--chap, 0) * 4vh))" }}>
        <span />
      </div>
      <div className="bg-blob b2" style={{ transform: "translate(calc(var(--chap, 0) * -6vw), calc(var(--chap, 0) * 6vh))" }}>
        <span />
      </div>
      <div className="bg-blob b3" style={{ transform: "translate(calc(var(--chap, 0) * -4vw), calc(var(--chap, 0) * -5vh))" }}>
        <span />
      </div>
      <div className="bg-blob b4" style={{ transform: "translate(calc(var(--chap, 0) * -8vw), calc(var(--chap, 0) * 3vh))" }}>
        <span />
      </div>
      <div className="bg-grid" />
      <div className="bg-grain" />
    </div>
  );
}
