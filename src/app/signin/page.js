import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { safeCallbackUrl } from "@/lib/authErrors";
import SignInForm from "@/components/SignInForm";

export const metadata = { title: "সাইন ইন" };

export default async function SignInPage({ searchParams }) {
  const params = await searchParams;
  const callbackUrl = params.callbackUrl;

  // Server-side check only: already-signed-in visitors leave this page.
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(safeCallbackUrl(callbackUrl));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4">
      <div className="flex w-full max-w-[416px] flex-col items-center pt-2 pb-10">
        <h1 className="text-2xl font-bold">সাইন ইন</h1>
        <p className="mt-1 mb-6 text-center text-sm text-ink/70">
          বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে অ্যাকাউন্টে ঢুকুন।
        </p>

        <div className="w-full rounded-2xl border border-line bg-surface p-6">
          <SignInForm callbackUrl={callbackUrl} />
        </div>

        <Link
          href="/"
          className="mt-6 text-sm text-ink/70 hover:text-link-hover"
        >
          ← হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
}
