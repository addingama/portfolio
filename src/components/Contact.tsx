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

  return (
    <section id="contact" className="section-space">
      <div className="container-shell">
        <div className="soft-panel p-6 sm:p-10">
          <p className="eyebrow">06</p>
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
