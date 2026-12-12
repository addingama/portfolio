import type { ProfileContent } from "@/types/profile";

export function SkillsMatrix({ profile }: { profile: ProfileContent }) {
  return (
    <section id="capabilities" className="section-space">
      <div className="container-shell">
        <div className="mb-8 max-w-3xl">
          <p className="eyebrow">03</p>
          <h2 className="display-title mt-3 text-3xl sm:text-4xl">
            {profile.ui.sections.capabilities}
          </h2>
          <p className="mt-4 text-[1.05rem] leading-7 text-[var(--muted)]">
            {profile.ui.sections.capabilitiesIntro}
          </p>
        </div>

        <div className="skills-grid">
          {profile.skills.map((group) => (
            <div key={group.category} className="skill-group">
              <h3 className="font-[family-name:var(--font-source-serif)] text-xl tracking-tight">
                {group.category}
              </h3>
              <div className="tag-cloud">
                {group.items.map((item) => (
                  <span key={item} className="mono-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
