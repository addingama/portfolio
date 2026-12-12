import type { ProfileContent } from "@/types/profile";

export function EducationLanguages({ profile }: { profile: ProfileContent }) {
  return (
    <section id="education" className="section-space">
      <div className="container-shell grid gap-8 lg:grid-cols-2">
        <div className="soft-panel p-6 sm:p-8">
          <p className="eyebrow">04</p>
          <h2 className="display-title mt-3 text-3xl">
            {profile.ui.sections.education}
          </h2>
          <div className="mt-6 space-y-5">
            {profile.education.map((item) => (
              <div key={`${item.degree}-${item.institution}`}>
                <p className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--muted)]">
                  {item.period}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-source-serif)] text-xl tracking-tight">
                  {item.degree}
                </h3>
                <p className="mt-1 text-[var(--muted)]">{item.institution}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="soft-panel p-6 sm:p-8">
          <p className="eyebrow">05</p>
          <h2 className="display-title mt-3 text-3xl">
            {profile.ui.sections.languages}
          </h2>
          <div className="mt-6 space-y-4">
            {profile.languages.map((item) => (
              <div
                key={item.name}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-3"
              >
                <span className="font-[family-name:var(--font-source-serif)] text-xl tracking-tight">
                  {item.name}
                </span>
                <span className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--muted)]">
                  {item.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
