import { useState } from 'react';
import SectionHeader from '../../../components/ui/SectionHeader';
import { leadershipTeamData } from '../../../data/aboutData';

function MemberAvatar({ member }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(member.avatar) && failedSrc !== member.avatar;

  if (showImage) {
    return (
      <img
        src={member.avatar}
        alt={`Chân dung ${member.name} - ${member.role}`}
        onError={() => setFailedSrc(member.avatar)}
        className="h-14 w-14 shrink-0 rounded-full border border-brand-primary/15 object-cover object-top dark:border-brand-lime/30"
      />
    );
  }

  return (
    <div
      className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-brand-primary/15 bg-bg-tint font-heading text-sm font-extrabold leading-none text-brand-primary dark:border-brand-lime/30 dark:text-brand-lime"
      aria-hidden="true"
    >
      {member.initials}
    </div>
  );
}

export default function LeadershipTeamSection() {
  return (
    <section
      id="doi-ngu-chuyen-gia"
      aria-labelledby="leadership-heading"
      className="bg-bg-cream py-24 max-[900px]:py-[78px] max-[620px]:py-16"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <SectionHeader
          eyebrow="Đội ngũ phụ trách"
          title="Chuyên gia kế toán & đại lý thuế chủ chốt"
          description="Mỗi doanh nghiệp khách hàng được theo dõi trực tiếp bởi chuyên gia có chứng chỉ hành nghề Đại lý thuế và Kiểm toán viên CPA Việt Nam."
          titleId="leadership-heading"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {leadershipTeamData.map((member) => (
            <article
              key={member.id}
              className="reveal flex flex-col rounded-md border border-border-subtle bg-bg-paper p-6 shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <MemberAvatar member={member} />
                <div className="min-w-0">
                  <h3 className="m-0 font-heading text-lg font-bold leading-[1.35] text-text-primary">
                    {member.name}
                  </h3>
                  <span className="mt-0.5 block text-sm font-semibold leading-[1.4] text-brand-green">
                    {member.role}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid gap-2 border-t border-border-subtle pt-4">
                <div className="inline-flex w-fit items-start gap-1.5 rounded-sm border border-border-subtle bg-bg-tint px-2.5 py-1.5 text-xs font-bold leading-[1.45] text-brand-primary dark:text-brand-lime">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  >
                    <path
                      d="M12 2L15 8L22 9L17 14L18 21L12 17.5L6 21L7 14L2 9L9 8L12 2Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{member.credentials}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold leading-[1.45] text-text-muted">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-brand-primary dark:text-brand-lime"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                    <path
                      d="M12 7V12L15 14"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>{member.experience}</span>
                </div>
              </div>

              <p className="mt-4 mb-0 text-base leading-[1.7] text-text-secondary">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
