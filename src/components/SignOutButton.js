"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

// Red outline sign out button on the profile page.
export default function SignOutButton() {
  const router = useRouter();

  async function signOut() {
    await authClient.signOut();
    toast.success("সাইন আউট হয়েছে");
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="btn btn-sm border border-down bg-transparent text-down hover:bg-down/10 sm:btn-md"
    >
      ↩ সাইন আউট
    </button>
  );
}
