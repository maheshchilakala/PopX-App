export default function StepNavigation({ step, setStep, total = 4 }) {
  const goHome = () => setStep(1);
  const goPrev = () => setStep((s) => Math.max(1, s - 1));
  const goNext = () => setStep((s) => Math.min(total, s + 1));

  return (
    <div className="nav-bottom">
      <div className="step-numbers">
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={`step-num-btn ${step === n ? 'active' : 'inactive'}`}
            onClick={() => setStep(n)}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="step-nav">
        {/* Home */}
        <button className="nav-icon-btn" onClick={goHome} title="Home">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
        </button>

        {/* Prev */}
        <button className="nav-icon-btn" onClick={goPrev} disabled={step === 1}>
          ‹
        </button>

        <span className="step-indicator">{step} of {total}</span>

        {/* Next */}
        <button className="nav-icon-btn" onClick={goNext} disabled={step === total}>
          ›
        </button>
      </div>
    </div>
  );
}
