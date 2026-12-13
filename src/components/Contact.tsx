import Link from "next/link";
import type { Locale, ProfileContent } from "@/types/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function Contact({
  locale,
  profile,
}: {
  locale: Locale;
  profile: ProfileContent;
}) {
  const { contact } = profile;
  const { availability } = contact;

  return (
    <section id="contact" className="section-space">
      <div className="container-shell">
        <div className="availability-panel soft-panel p-6 sm:p-8">
          <p className="eyebrow">06</p>
          <h2 className="display-title mt-3 text-2xl sm:text-3xl">
            {availability.title}
          </h2>
          <div className="availability-grid mt-6">
            <div>
              <p className="availability-label">{availability.labels.location}</p>
              <p className="mt-1 leading-7">{availability.location}</p>
            </div>
            <div>
              <p className="availability-label">{availability.labels.hours}</p>
              <p className="mt-1 leading-7">{availability.hours}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="availability-label">{availability.labels.overlap}</p>
              <p className="mt-1 leading-7 text-[var(--muted)]">
                {availability.overlap}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="availability-label">{availability.labels.style}</p>
              <p className="mt-1 leading-7 text-[var(--muted)]">
                {availability.asyncNote}
              </p>
            </div>
          </div>
        </div>

        <div className="soft-panel mt-6 p-6 sm:p-10">
          <p className="eyebrow">07</p>
          <h2 className="display-title mt-3 text-3xl sm:text-4xl">
            {profile.ui.sections.contact}
          </h2>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-7 text-[var(--muted)]">
            {contact.note}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="btn btn-primary no-underline"
            >
              {contact.email}
            </a>
            <CopyEmailButton
              email={contact.email}
              copyLabel={contact.copyEmail}
              copiedLabel={contact.copiedEmail}
            />
            <a
              href={contact.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary no-underline"
            >
              {contact.linkedInLabel}
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary no-underline"
            >
              {contact.githubLabel}
            </a>
            <Link
              href={`/${locale}/resume/`}
              className="btn btn-ghost no-underline"
            >
              {contact.resumeCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
