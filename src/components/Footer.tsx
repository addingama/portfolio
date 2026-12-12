import type { ProfileContent } from "@/types/profile";

export function Footer({ profile }: { profile: ProfileContent }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="container-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--muted)]">
          © {year} {profile.hero.name}. {profile.ui.footer.rights}
        </p>
        <p className="font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[var(--muted)]">
          {profile.ui.footer.builtWith}
        </p>
      </div>
    </footer>
  );
}
