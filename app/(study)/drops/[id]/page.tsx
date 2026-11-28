import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { drops } from "@/data/study";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: drops.find((pack) => pack.id === id)?.title ?? "Drops" };
}

export default async function DropPage({ params }: Props) {
  const { id } = await params;
  if (!drops.some((pack) => pack.id === id)) notFound();
  return null;
}
