"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { safeCallbackUrl, translateError } from "@/lib/authErrors";
import { SocialButton, Spinner } from "./AuthButtons";

function validate(email, password) {
  const errors = {};
  if (!email.trim()) errors.email = "ইমেইল লিখুন";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = "সঠিক ইমেইল লিখুন";

  if (!password) errors.password = "পাসওয়ার্ড লিখুন";

  return errors;
}

export default function SignInForm({ callbackUrl }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();

    const fieldErrors = validate(email, password);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      toast.error(Object.values(fieldErrors)[0]);
      return;
    }

    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      const message = translateError(error.message);
      setErrors({ form: message });
      toast.error(message);
      return; // keep the typed values
    }

    toast.success("সাইন ইন হয়েছে");
    router.push(safeCallbackUrl(callbackUrl));
    router.refresh();
  }

  async function social(provider) {
    setSocialLoading(provider);
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: "/?social=success",
      errorCallbackURL: "/signin?social=error",
    });
    setSocialLoading(null);

    if (error) {
      toast.error(translateError(error.message));
    }
    // on success the browser leaves for the provider page
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium">
          ইমেইল
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(errors.email)}
          className="input w-full rounded-lg border border-[#1d271f33] bg-surface px-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        />
        {errors.email && (
          <p className="text-xs text-down">{errors.email}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-medium">
          পাসওয়ার্ড
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="কমপক্ষে ৮ অক্ষর"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(errors.password)}
          className="input w-full rounded-lg border border-[#1d271f33] bg-surface px-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        />
        {errors.password && (
          <p className="text-xs text-down">{errors.password}</p>
        )}
      </div>

      {errors.form && <p className="text-sm text-down">{errors.form}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full border border-brand-border text-on-brand hover:bg-brand-hover"
      >
        {loading && <Spinner />}
        সাইন ইন
      </button>

      <div className="flex items-center gap-3 text-xs text-ink/70">
        <span className="h-px flex-1 bg-line" />
        অথবা
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <SocialButton
          provider="google"
          label="Google দিয়ে চালিয়ে যান"
          loading={socialLoading === "google"}
          onClick={() => social("google")}
        />
        <SocialButton
          provider="github"
          label="GitHub দিয়ে চালিয়ে যান"
          loading={socialLoading === "github"}
          onClick={() => social("github")}
        />
      </div>

      <p className="text-center text-sm text-ink/70">
        অ্যাকাউন্ট নেই?{" "}
        <Link
          href="/signup"
          className="font-medium text-brand hover:text-link-hover"
        >
          সাইন আপ করুন
        </Link>
      </p>
    </form>
  );
}
