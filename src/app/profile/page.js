import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UserAvatar from "@/components/UserAvatar";
import SignOutButton from "@/components/SignOutButton";

export const metadata = { title: "আমার প্রোফাইল" };

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin?reason=auth&callbackUrl=/profile");

  const user = session.user;

  return (
    <div className="mx-auto flex w-full max-w-[736px] flex-col gap-6 px-4 pt-2">
      <div>
        <h1 className="text-2xl font-bold">আমার প্রোফাইল</h1>
        <p className="mt-1 text-sm text-ink/70">
          আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
        </p>
      </div>

      {/* Avatar + name + email + sign out */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-6">
        <div className="flex items-center gap-4">
          <UserAvatar user={user} size={80} className="rounded-2xl" />
          <div className="flex flex-col">
            <p className="text-xl font-semibold">{user.name}</p>
            <p className="text-base text-ink/70">{user.email}</p>
          </div>
        </div>
        <SignOutButton />
      </div>

      {/* তথ্য card */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold">তথ্য</h2>

        <dl className="flex flex-col">
          <div className="flex items-center justify-between border-b border-line py-3">
            <dt className="text-sm text-ink/70">নাম</dt>
            <dd className="text-sm font-medium">{user.name}</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-sm text-ink/70">ইমেইল</dt>
            <dd className="text-sm font-medium">{user.email}</dd>
          </div>
        </dl>

        <Link
          href="/profile/update"
          className="btn btn-primary self-start border border-brand-border text-on-brand hover:bg-brand-hover"
        >
          আপডেট
        </Link>
      </div>
    </div>
  );
}
