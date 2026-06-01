import './StepIndicator.css';

const steps = ['Dates', 'Summary', 'Pay'];

export default function StepIndicator({ current }) {
  // current: 0, 1, or 2
  return (
    <div className="step-bar" aria-label="Booking steps">
      {steps.map((label, i) => (
        <div key={label} className="step-item">
          <div className={`step-dot ${i < current ? 'done' : i === current ? 'active' : ''}`}>
            {i < current ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            ) : (
              i + 1
            )}
          </div>
          <span className={`step-label ${i === current ? 'active' : ''}`}>{label}</span>
          {i < steps.length - 1 && (
            <div className={`step-line ${i < current ? 'done' : ''}`} />
          )}
        </div>
      ))}
    </div>
  );
}
