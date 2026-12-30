"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

// Toasts that come from URL parameters.
// Each one uses a fixed toast id, then only THAT parameter is removed
// from the URL, so the toast does not repeat and callbackUrl stays.
const MESSAGES = {
  auth: {
    id: "auth-required",
    type: "error",
    text: "এই পেজ দেখতে আগে সাইন ইন করুন",
  },
  "social-success": {
    id: "social-success",
    type: "success",
    text: "সাইন ইন হয়েছে",
  },
  "social-error": {
    id: "social-error",
    type: "error",
    text: "সোশ্যাল সাইন ইন ব্যর্থ হয়েছে",
  },
};

export default function UrlToasts() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    let key = null;
    let message = null;

    if (params.get("reason") === "auth") {
      key = "reason";
      message = MESSAGES.auth;
    } else if (params.get("social") === "success") {
      key = "social";
      message = MESSAGES["social-success"];
    } else if (params.get("social") === "error") {
      key = "social";
      message = MESSAGES["social-error"];
    }

    if (!key || !message) return;

    toast[message.type](message.text, { id: message.id });

    params.delete(key); // remove only this parameter; keep callbackUrl
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [searchParams, pathname, router]);

  return null;
}
