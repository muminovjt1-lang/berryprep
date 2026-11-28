import type { Metadata } from "next";
import { initializeTheme } from "@/lib/theme";
import "@fontsource-variable/manrope";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./study.css";
import "./v3.css";
import "./v4.css";
import "./v62.css";

export const metadata: Metadata = {
  title: { default: "BerryPrep | Digital SAT Math", template: "%s | BerryPrep" },
  description: "Build confidence for Digital SAT Math with skill drills, clear solutions, and adaptive practice tests.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head><body>{children}</body></html>;
}
