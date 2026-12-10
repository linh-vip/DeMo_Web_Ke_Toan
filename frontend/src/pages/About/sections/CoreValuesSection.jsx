import SectionHeader from '../../../components/ui/SectionHeader';
import { coreValuesData } from '../../../data/aboutData';

export default function CoreValuesSection() {
  return (
    <section
      id="gia-tri-cot-loi"
      aria-labelledby="core-values-heading"
      className="bg-bg-paper py-24 max-[900px]:py-[78px] max-[620px]:py-16"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <SectionHeader
          eyebrow="Chuẩn mực vận hành"
          title="4 giá trị cốt lõi tại MK"
          description="Mỗi bộ hồ sơ kế toán và tờ khai thuế tại MK đều tuân theo nguyên tắc chính xác pháp lý, bảo mật thông tin và đồng hành giải trình đến cùng."
          titleId="core-values-heading"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {coreValuesData.map((valueItem) => (
            <article
              key={valueItem.id}
              className="reveal flex flex-col rounded-md border border-border-subtle bg-bg-cream p-6 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-md sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center justify-center rounded-sm border border-border-subtle bg-bg-tint px-3 py-1 font-heading text-xs font-extrabold leading-[1.3] tracking-[0.06em] text-brand-primary [font-variant-numeric:tabular-nums] dark:text-brand-lime">
                  {valueItem.number}
                </span>
              </div>

              <h3 className="mt-4 mb-2.5 font-heading text-xl font-bold leading-[1.35] text-brand-primary dark:text-text-primary">
                {valueItem.title}
              </h3>
              <p className="m-0 text-base leading-[1.7] text-text-secondary">
                {valueItem.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
