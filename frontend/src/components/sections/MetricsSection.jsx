import { useEffect, useRef, useState } from 'react';
import { METRICS_DATA } from '../../data/metricsData';
import './MetricsSection.css';

function MetricCounter({ target, suffix }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window));

  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion || target === 0 ? target : 0
  );
  const elRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || target === 0) {
      return undefined;
    }

    let frameId = null;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const durationMs = 1400;
          const startTime = performance.now();

          const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * target));

            if (progress < 1) {
              frameId = requestAnimationFrame(step);
            } else {
              setDisplayValue(target);
            }
          };

          frameId = requestAnimationFrame(step);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    if (elRef.current) {
      observer.observe(elRef.current);
    }

    return () => {
      observer.disconnect();
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [target]);

  return (
    <span ref={elRef} className="counter">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function MetricsSection() {
  return (
    <section
      className="metrics-section"
      id="nang-luc"
      aria-label="Chỉ số uy tín và năng lực"
    >
      <div className="container">
        <div className="metrics-grid">
          {METRICS_DATA.map((metric) => (
            <div className="metric-card reveal" key={metric.id}>
              <div className="metric-number">
                <MetricCounter target={metric.target} suffix={metric.suffix} />
              </div>
              <div className="metric-label">{metric.label}</div>
              <p className="metric-desc">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
