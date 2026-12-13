import { withBasePath } from "@/lib/i18n";

const PROFILE_IMAGE = "/images/profile.webp";

export function ProfilePhoto({
  alt,
  size = "hero",
}: {
  alt: string;
  size?: "hero" | "resume";
}) {
  const dimension = size === "hero" ? 220 : 112;
  // Prefix explicitly so static export always emits `/portfolio/images/...`
  // when GITHUB_PAGES=true (and `/images/...` otherwise). Avoid next/image
  // here so basePath is never applied twice.
  const src = withBasePath(PROFILE_IMAGE);

  return (
    <div
      className={
        size === "hero"
          ? "profile-photo profile-photo--hero"
          : "profile-photo profile-photo--resume"
      }
      style={{ width: dimension, height: dimension }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={dimension}
        height={dimension}
        decoding="async"
        fetchPriority={size === "hero" ? "high" : "auto"}
        className="profile-photo__img"
      />
    </div>
  );
}
