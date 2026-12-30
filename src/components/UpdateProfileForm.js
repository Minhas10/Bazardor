"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { translateError } from "@/lib/authErrors";
import { Spinner } from "./AuthButtons";

export default function UpdateProfileForm({ initialName }) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();

    const trimmed = name.trim();
    if (!trimmed) {
      setError("নাম লিখুন");
      toast.error("নাম লিখুন");
      return;
    }

    setError("");
    setLoading(true);
    const { error: updateError } = await authClient.updateUser({
      name: trimmed,
    });
    setLoading(false);

    if (updateError) {
      const message = translateError(updateError.message);
      setError(message);
      toast.error(message);
      return;
    }

    toast.success("তথ্য আপডেট হয়েছে");
    router.push("/profile");
    router.refresh(); // so the header shows the new name
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          নাম
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(error)}
          className="input w-full rounded-lg border border-[#1d271f33] bg-surface px-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        />
        {error && <p className="text-xs text-down">{error}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full border border-brand-border text-on-brand hover:bg-brand-hover"
      >
        {loading && <Spinner />}
        তথ্য আপডেট করুন
      </button>
    </form>
  );
}
