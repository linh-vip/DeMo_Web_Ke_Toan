import SectionHeader from '../../../components/ui/SectionHeader';
import { PROCESS_HEADER, PROCESS_STEPS } from '../../../data/processData';

export default function ProcessSection() {
  return (
    <section
      className="bg-bg-paper py-24 max-[900px]:py-[78px] max-[620px]:py-16"
      id="quy-trinh"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <SectionHeader
          eyebrow={PROCESS_HEADER.eyebrow}
          title={PROCESS_HEADER.title}
          description={PROCESS_HEADER.subtitle}
          titleId="process-heading"
        />

        <div className="relative grid grid-cols-4 gap-5 before:absolute before:top-[26px] before:right-[10%] before:left-[10%] before:border-t before:border-dashed before:border-border-strong before:content-[''] max-[900px]:grid-cols-2 max-[900px]:gap-6 max-[900px]:before:hidden max-[620px]:grid-cols-1 max-[620px]:gap-[22px]">
          {PROCESS_STEPS.map((step) => (
            <div
              className="reveal relative z-[1] pr-3 max-[620px]:grid max-[620px]:grid-cols-[52px_1fr] max-[620px]:items-start max-[620px]:gap-x-[14px] max-[620px]:pr-0"
              key={step.id}
            >
              <div className="mb-4 grid h-[54px] w-[54px] place-items-center rounded-full border border-border-strong bg-bg-tint text-xs font-extrabold leading-[1.2] text-accent-eyebrow shadow-[0_0_0_7px_var(--color-bg-paper)] max-[620px]:row-span-2 max-[620px]:m-0 max-[620px]:h-[52px] max-[620px]:w-[52px] max-[620px]:shadow-none">
                {step.stepLabel}
              </div>
              <h3 className="mt-0 mb-2 font-heading text-base font-bold leading-[1.45] text-brand-primary dark:text-text-primary max-[620px]:mt-0 max-[620px]:mb-1.5">
                {step.title}
              </h3>
              <p className="m-0 text-sm leading-[1.65] text-text-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
