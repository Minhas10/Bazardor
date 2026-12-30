import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UpdateProfileForm from "@/components/UpdateProfileForm";

export const metadata = { title: "তথ্য আপডেট" };

export default async function ProfileUpdatePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin?reason=auth&callbackUrl=/profile/update");

  return (
    <div className="mx-auto flex w-full max-w-[736px] flex-col gap-6 px-4 pt-2">
      <div>
        <h1 className="text-2xl font-bold">তথ্য আপডেট</h1>
        <p className="mt-1 text-sm text-ink/70">
          আপনার নাম এখানে পরিবর্তন করুন।
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-6">
        <UpdateProfileForm initialName={session.user.name} />
      </div>
    </div>
  );
}
