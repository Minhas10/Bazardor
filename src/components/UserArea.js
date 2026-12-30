"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import UserAvatar from "./UserAvatar";

// Right side of the header: sign in/up buttons when logged out,
// avatar + name + menu when logged in.
export default function UserArea() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the menu on outside click and on Escape.
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close the menu when the route changes (adjust-during-render pattern).
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  async function signOut() {
    await authClient.signOut();
    toast.success("সাইন আউট হয়েছে");
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  // While the session loads, show a small skeleton so buttons do not flash.
  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-28 animate-pulse rounded-lg bg-base-300"
      />
    );
  }

  if (!data?.user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/signin"
          className="btn btn-sm border border-line bg-transparent text-ink/80 hover:border-ghost-border hover:bg-ghost-hover sm:btn-md"
        >
          সাইন ইন
        </Link>
        <Link
          href="/signup"
          className="btn btn-sm btn-primary border border-brand-border text-on-brand hover:bg-brand-hover sm:btn-md"
        >
          সাইন আপ
        </Link>
      </div>
    );
  }

  const user = data.user;
  const firstName = String(user.name ?? "").split(" ")[0];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-lg py-1 pr-1 pl-1 outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <UserAvatar user={user} size={36} />
        <span className="hidden text-sm font-medium sm:inline">{firstName}</span>
        <span aria-hidden="true" className="text-xs text-ink/60">
          ▾
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute top-full right-0 z-50 mt-2 w-64 rounded-2xl border border-line bg-surface p-2 shadow-[0_4px_16px_rgba(29,39,31,0.08)]"
        >
          <div className="px-2 py-2">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-ink/60">{user.email}</p>
          </div>

          <Link
            href="/profile"
            role="menuitem"
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-ghost-hover"
          >
            <span aria-hidden="true">👤</span> আমার প্রোফাইল
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={signOut}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-down hover:bg-ghost-hover"
          >
            <span aria-hidden="true">↩</span> সাইন আউট
          </button>
        </div>
      )}
    </div>
  );
}
