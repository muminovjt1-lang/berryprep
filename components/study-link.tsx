"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

export function navigateStudy(path: string) {
  if (window.location.pathname + window.location.search + window.location.hash !== path) {
    performance.clearMarks("berryprep:tab-start");
    performance.mark("berryprep:tab-start");
    window.history.pushState(null, "", path);
    if (!path.includes("#")) window.scrollTo(0, 0);
    else {
      const id = path.split("#")[1];
      const findTarget = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
      requestAnimationFrame(() => requestAnimationFrame(findTarget));
    }
  }
}

export function StudyLink(props: ComponentProps<typeof Link> & { href: string }) {
  return <Link {...props} prefetch={false} onNavigate={(event) => {
    event.preventDefault();
    navigateStudy(props.href);
  }} />;
}
