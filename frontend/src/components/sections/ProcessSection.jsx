import { PROCESS_HEADER, PROCESS_STEPS } from '../../data/processData';
import SectionHeader from '../common/SectionHeader';
import './ProcessSection.css';

export default function ProcessSection() {
  return (
    <section
      className="workflow-section section-padding"
      id="quy-trinh"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={PROCESS_HEADER.eyebrow}
          title={PROCESS_HEADER.title}
          description={PROCESS_HEADER.subtitle}
          titleId="process-heading"
        />

        <div className="workflow-grid">
          {PROCESS_STEPS.map((step) => (
            <div className="workflow-step reveal" key={step.id}>
              <div className="step-badge">{step.stepLabel}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
