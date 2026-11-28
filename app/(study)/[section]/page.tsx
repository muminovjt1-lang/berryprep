import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sections } from "@/lib/sections";

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  return { title: sections[section] ?? "Study workspace" };
}

export default async function StudyPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  return null;
}
