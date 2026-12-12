"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale, ProfileContent, TimelineFocus } from "@/types/profile";

export function Timeline({
  locale,
  profile,
}: {
  locale: Locale;
  profile: ProfileContent;
}) {
  const [filter, setFilter] = useState<TimelineFocus>("all");
  const [openId, setOpenId] = useState<string | null>(profile.timeline[0]?.id ?? null);

  const filters: TimelineFocus[] = [
    "all",
    "mobile",
    "leadership",
    "webBackendIot",
  ];

  const items = useMemo(() => {
    if (filter === "all") {
      return profile.timeline;
    }
    return profile.timeline.filter((item) => item.focus.includes(filter));
  }, [filter, profile.timeline]);

  return (
    <section id="experience" className="section-space">
      <div className="container-shell">
        <div className="mb-8 max-w-3xl">
          <p className="eyebrow">02</p>
          <h2 className="display-title mt-3 text-3xl sm:text-4xl">
            {profile.ui.sections.timeline}
          </h2>
          <p className="mt-4 text-[1.05rem] leading-7 text-[var(--muted)]">
            {profile.ui.sections.timelineIntro}
          </p>
        </div>

        <div className="timeline-filters" role="group" aria-label="Timeline filters">
          {filters.map((key) => (
            <button
              key={key}
              type="button"
              className="filter-btn"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {profile.ui.timeline.filters[key]}
            </button>
          ))}
        </div>

        <div className="timeline-list">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className="timeline-item">
                <button
                  type="button"
                  className="timeline-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--muted)]">
                    {item.period}
                  </span>
                  <span>
                    <span className="block font-[family-name:var(--font-source-serif)] text-xl tracking-tight">
                      {item.company}
                    </span>
                    <span className="mt-1 block text-sm text-[var(--muted)]">
                      {item.title}
                    </span>
                  </span>
                  <span className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--accent)]">
                    {isOpen
                      ? profile.ui.timeline.collapse
                      : profile.ui.timeline.expand}
                  </span>
                </button>

                {isOpen ? (
                  <div className="timeline-panel">
                    <p className="pt-4 text-sm text-[var(--muted)]">
                      {item.location}
                    </p>
                    <p className="mt-3 leading-7 text-[var(--fg)]">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2 text-[0.95rem] leading-7 text-[var(--muted)]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    {item.relatedProjectSlug ? (
                      <Link
                        href={`/${locale}/projects/${item.relatedProjectSlug}/`}
                        className="mt-5 inline-flex font-[family-name:var(--font-ibm-plex-mono)] text-xs tracking-wide text-[var(--accent)]"
                      >
                        {profile.ui.timeline.viewCaseStudy} →
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
