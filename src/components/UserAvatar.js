import Image from "next/image";

// Avatar: user image if present (Google/GitHub hosts only),
// otherwise the first letter of the name on primary.
const AVATAR_HOSTS = [
  "https://lh3.googleusercontent.com/",
  "https://avatars.githubusercontent.com/",
];

export default function UserAvatar({
  user,
  size = 36,
  className = "rounded-[10px]",
}) {
  const src = user?.image ?? "";
  const allowed = AVATAR_HOSTS.some((host) => src.startsWith(host));

  if (allowed) {
    return (
      <Image
        src={src}
        alt={user?.name ?? "প্রোফাইল ছবি"}
        width={size}
        height={size}
        className={`${className} object-cover`}
      />
    );
  }

  const letter = String(user?.name ?? "?").trim().charAt(0);
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`${className} flex items-center justify-center bg-brand font-semibold text-on-brand`}
    >
      <span style={{ fontSize: Math.max(14, Math.round(size / 2.2)) }}>
        {letter}
      </span>
    </span>
  );
}
