import "../../(content)/caddybook/caddybook.css";

export default function NavBar({ pages, current, onPrev, onNext, notes }) {
  const prev = pages[current - 1];
  const next = pages[current + 1];

  return (
    <nav className="nav-bar" aria-label="Caddy Book pages">
      <button
        type="button"
        className="nav-btn"
        onClick={onPrev}
        disabled={!prev}
        aria-label={prev ? `Previous page: ${prev.title}` : "Previous page"}
      >
        <div className="nav-arrow" aria-hidden="true">←</div>
        {prev && (
          <div className="nav-label-block" aria-hidden="true">
            <span className="nav-direction">Previous</span>
            <span className="nav-title">{prev.title}</span>
            <span className="nav-sub">{prev.sub}</span>
          </div>
        )}
      </button>

      <div className="nav-dots" aria-hidden="true">
        {pages.map((_, i) => (
          <div key={i} className={`nav-dot ${i === current ? "active" : ""}`} />
        ))}
      </div>

      <button
        type="button"
        className="nav-btn"
        onClick={onNext}
        disabled={!next}
        aria-label={next ? `Next page: ${next.title}` : "Next page"}
      >
        {next && (
          <div className="nav-label-block right" aria-hidden="true">
            <span className="nav-direction">Next</span>
            <span className="nav-title">{next.title}</span>
            <span className="nav-sub">{next.sub}</span>
          </div>
        )}
        <div className="nav-arrow" aria-hidden="true">→</div>
      </button>
    </nav>
  );
}
