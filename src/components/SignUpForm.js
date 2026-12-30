"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { translateError } from "@/lib/authErrors";
import { SocialButton, Spinner } from "./AuthButtons";

function validate(name, email, password, confirm) {
  const errors = {};

  if (!name.trim()) errors.name = "নাম লিখুন";

  if (!email.trim()) errors.email = "ইমেইল লিখুন";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = "সঠিক ইমেইল লিখুন";

  if (!password) errors.password = "পাসওয়ার্ড লিখুন";
  else if (password.length < 8)
    errors.password = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষর হতে হবে";

  if (!confirm) errors.confirm = "পাসওয়ার্ড আবার লিখুন";
  else if (confirm !== password) errors.confirm = "পাসওয়ার্ড দুটি মিলছে না";

  return errors;
}

export default function SignUpForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();

    const fieldErrors = validate(name, email, password, confirm);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      toast.error(Object.values(fieldErrors)[0]);
      return;
    }

    setLoading(true);

    // Do NOT use autoSignIn: false — Better Auth would then return a plain
    // success for an email that is already registered, with no error to show.
    const { error } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
    });

    if (error) {
      setLoading(false);
      const message = translateError(error.message);
      setErrors({ form: message });
      toast.error(message);
      return; // stop, keep the typed values
    }

    // Success: sign out again, then go to the login page.
    await authClient.signOut();
    setLoading(false);
    toast.success("অ্যাকাউন্ট তৈরি হয়েছে, এখন সাইন ইন করুন");
    router.push("/signin");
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
  }

  const fields = [
    {
      id: "name",
      label: "নাম",
      type: "text",
      placeholder: "যেমন: রহিম উদ্দিন",
      value: name,
      setValue: setName,
      autoComplete: "name",
      error: errors.name,
    },
    {
      id: "email",
      label: "ইমেইল",
      type: "email",
      placeholder: "you@example.com",
      value: email,
      setValue: setEmail,
      autoComplete: "email",
      error: errors.email,
    },
    {
      id: "password",
      label: "পাসওয়ার্ড",
      type: "password",
      placeholder: "কমপক্ষে ৮ অক্ষর",
      value: password,
      setValue: setPassword,
      autoComplete: "new-password",
      error: errors.password,
    },
    {
      id: "confirm",
      label: "পাসওয়ার্ড নিশ্চিত করুন",
      type: "password",
      placeholder: "আবার লিখুন",
      value: confirm,
      setValue: setConfirm,
      autoComplete: "new-password",
      error: errors.confirm,
    },
  ];

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      {fields.map((field) => (
        <div key={field.id} className="flex flex-col gap-1.5">
          <label htmlFor={field.id} className="text-sm font-medium">
            {field.label}
          </label>
          <input
            id={field.id}
            name={field.id}
            type={field.type}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
            value={field.value}
            onChange={(event) => field.setValue(event.target.value)}
            aria-invalid={Boolean(field.error)}
            className="input w-full rounded-lg border border-[#1d271f33] bg-surface px-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
          />
          {field.error && <p className="text-xs text-down">{field.error}</p>}
        </div>
      ))}

      {errors.form && <p className="text-sm text-down">{errors.form}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full border border-brand-border text-on-brand hover:bg-brand-hover"
      >
        {loading && <Spinner />}
        অ্যাকাউন্ট তৈরি করুন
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
        অ্যাকাউন্ট আছে?{" "}
        <Link
          href="/signin"
          className="font-medium text-brand hover:text-link-hover"
        >
          সাইন ইন করুন
        </Link>
      </p>
    </form>
  );
}
