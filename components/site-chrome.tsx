import { Suspense } from "react";
import Link from "next/link";
import { SiteNav } from "./site-nav";
import { BerryLogo } from "./BerryLogo";

export function Brand() {
  return <Link href="/" className="brand" aria-label="BerryPrep home"><BerryLogo /> <span>Berry<span>Prep</span></span></Link>;
}

export function Header({ role }: { role: "student" | "admin" | null }) {
  return <header className="site-header">
    <div className="shell header-inner">
      <Brand />
      <Suspense fallback={<nav aria-label="Main navigation"><Link href="/question-bank">Practice Bank</Link><Link href="/full-tests">Full Mock Test</Link><Link href={role === "admin" ? "/admin" : "/login"}>{role === "admin" ? "Admin" : "Sign in"}</Link></nav>}>
        <SiteNav role={role} />
      </Suspense>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner"><Brand /><p>Independent SAT Math prep. Built for curious learners.</p></div></footer>;
}
