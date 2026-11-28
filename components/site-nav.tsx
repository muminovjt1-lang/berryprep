"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardList, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { message, postJson } from "@/lib/client-http";

export function SiteNav({ role }: { role: "student" | "admin" | null }) {
  const pathname = usePathname();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const mock = pathname === "/full-tests";

  async function signOut() {
    setSigningOut(true);
    setError("");
    try {
      await postJson("/api/auth", { action: "logout" });
      window.location.assign("/");
    } catch (cause) {
      setError(message(cause));
      setSigningOut(false);
    }
  }

  return <nav aria-label="Main navigation">
    <Link href="/question-bank" aria-current={pathname === "/question-bank" ? "page" : undefined}><BookOpen size={16} /> Practice Bank</Link>
    <Link href="/full-tests" aria-current={mock ? "page" : undefined}><ClipboardList size={16} /> Full Mock Test</Link>
    {role === "admin" && <Link href="/admin" aria-current={pathname.startsWith("/admin") ? "page" : undefined}><LayoutDashboard size={16} /> Admin</Link>}
    {role
      ? <button className="button button-outline" onClick={signOut} disabled={signingOut}><LogOut size={16} /> {signingOut ? "Signing out…" : "Sign out"}</button>
      : <Link href="/login" className="admin-link" aria-current={pathname === "/login" ? "page" : undefined}><LogIn size={16} /> Sign in</Link>}
    {error && <span className="text-wrong" role="alert">{error}</span>}
  </nav>;
}
