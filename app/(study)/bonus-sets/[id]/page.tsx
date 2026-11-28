import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bonusSets } from "@/data/study";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: bonusSets.find((pack) => pack.id === id)?.title ?? "Bonus Sets" };
}

export default async function BonusSetPage({ params }: Props) {
  const { id } = await params;
  if (!bonusSets.some((pack) => pack.id === id)) notFound();
  return null;
}
