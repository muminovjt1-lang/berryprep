import { mockModules } from "@/data/mock";
import { basePracticeQuestions, bonusSets, drops, testForms } from "@/data/study";
import { publicQuestion } from "@/lib/question-types";
import { getAccount } from "@/lib/supabase/server";
import { isStudyGoal } from "@/lib/goals";
import { Workspace } from "@/components/workspace";

const catalog = basePracticeQuestions.map(publicQuestion);
const legacy = mockModules.flat().map(publicQuestion);
const tests = testForms.map(({ id, title, dropId, archived, year, month, first, easy, hard }) => ({
  id, title, dropId, archived, year, month, first: first.map(publicQuestion), easy: easy.map(publicQuestion), hard: hard.map(publicQuestion),
}));

export default async function StudyLayout({ children }: { children: React.ReactNode }) {
  const { client, role, user, name } = await getAccount();
  const profile = user && client ? (await client.from("profiles").select("target_score,exam_date").eq("id", user.id).maybeSingle()).data : null;
  const stored = { targetScore: profile?.target_score, examDate: profile?.exam_date };
  const account = user ? { id: user.id, email: user.email ?? "", name, role, goal: isStudyGoal(stored) ? stored : undefined } : null;
  return <Workspace key={account?.id ?? "guest"} catalog={catalog} legacy={legacy} account={account} drops={drops} bonusSets={bonusSets} tests={tests}>{children}</Workspace>;
}
