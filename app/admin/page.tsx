import type { Metadata } from "next";
import Link from "next/link";
import { Activity, BookOpenCheck, Crosshair, MessageSquare, Upload, UsersRound } from "lucide-react";
import { AdminDetailLink, AdminDetails, InspectableRow, ResolveReport } from "@/components/admin-tools";
import { AnalyticsLive } from "@/components/analytics-live";
import { domains, type Domain } from "@/lib/question-types";
import { requireAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Dashboard" };

type Total = { solved: number; correct: number };
type Student = Total & { id: string; email: string; full_name: string; last_active: string | null };
type Report = { id: string; category: string; message: string; created_at: string; question_id?: string | null; resolved_at?: string | null; profiles: { email: string } | null };
type Snapshot = Total & { students: number; active: number; activity: Student[]; domains: (Total & { domain: Domain })[] };

const date = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tashkent" });
const number = new Intl.NumberFormat("en");
const percent = (total: Total) => total.solved ? Math.round(total.correct / total.solved * 100) : null;

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ page?: string; tab?: string }> }) {
  const client = await requireAdmin();
  const params = await searchParams;
  const param = params.page;
  const feedbackTab = params.tab === "feedback";
  const accountsTab = params.tab === "accounts";
  const page = typeof param === "string" && /^[1-9][0-9]{0,5}$/.test(param) ? Number(param) : 1;
  if (accountsTab) {
    const size = 25;
    const { data, error, count } = await client.from("profiles").select("id,full_name,email,role,created_at", { count: "exact" })
      .order("created_at", { ascending: false }).order("id").range((page-1)*size, page*size-1);
    const activity = data?.length ? (await client.rpc("berry_admin_account_activity", { account_ids: data.map(({ id }) => id) })).data : null;
    const stats = new Map<string, { solved: number; last_active: string | null }>((activity ?? []).map((row: { user_id: string; solved: number; last_active: string | null }) => [row.user_id, row]));
    return <div className="app-page"><main className="shell study-main">
      <div className="study-title"><div><span className="eyebrow section-tag">BERRYPREP ADMIN</span><h1>Accounts</h1><p>Inspect students and manage administrator access.</p></div><Link className="button button-primary" href="/admin/import"><Upload size={16} /> Import questions</Link></div>
      <nav className="button-row admin-switch" aria-label="Admin sections"><Link className="button button-outline" href="/admin">Analytics</Link><Link className="button button-primary" aria-current="page" href="/admin?tab=accounts">Accounts</Link><Link className="button button-outline" href="/admin?tab=feedback">Feedback</Link></nav>
      <section className="panel dashboard-panel"><h2>Student and admin accounts</h2>{error ? <p role="alert">Accounts are unavailable.</p> : <div className="activity-scroll"><table><thead><tr><th>Account</th><th>Role</th><th>Solved</th><th>Last active</th><th>Created</th></tr></thead><tbody>{(data ?? []).map((account) => <InspectableRow id={account.id} key={account.id}><td><AdminDetailLink field="student" id={account.id} href={`/admin?tab=accounts&page=${page}&student=${account.id}`}>{account.full_name || "Student"}</AdminDetailLink><span>{account.email}</span></td><td><span className="badge badge-domain">{account.role}</span></td><td>{stats.get(account.id)?.solved ?? "—"}</td><td>{stats.get(account.id)?.last_active ? date.format(new Date(stats.get(account.id)!.last_active!)) : "—"}</td><td>{date.format(new Date(account.created_at))}</td></InspectableRow>)}</tbody></table></div>}
      {(page > 1 || (count ?? 0) > page*size) && <nav className="pagination-row" aria-label="Account pages">{page > 1 && <Link className="button button-outline" href={`/admin?tab=accounts&page=${page-1}`}>Previous</Link>}<span>Page {page}</span>{(count ?? 0) > page*size && <Link className="button button-outline" href={`/admin?tab=accounts&page=${page+1}`}>Next</Link>}</nav>}
      </section><AdminDetails />
    </main></div>;
  }
  if (feedbackTab) {
    const size = 30;
    let { data, error, count } = await client.from("feedback_reports")
      .select("id,category,message,created_at,question_id,resolved_at,profiles!feedback_reports_user_id_fkey(email)", { count: "exact" })
      .order("created_at", { ascending: false }).order("id").range((page-1)*size, page*size-1);
    if (error?.code === "42703" || error?.code === "PGRST204") {
      const fallback = await client.from("feedback_reports").select("id,category,message,created_at,profiles!feedback_reports_user_id_fkey(email)", { count: "exact" })
        .order("created_at", { ascending: false }).order("id").range((page-1)*size, page*size-1);
      data = fallback.data as unknown as typeof data;
      error = fallback.error;
      count = fallback.count;
    }
    const reports = (data ?? []) as unknown as Report[];
    return <div className="app-page"><main className="shell study-main">
      <div className="study-title"><div><span className="eyebrow section-tag">BERRYPREP ADMIN</span><h1>Student feedback</h1><p>Read reports and suggestions submitted from the study workspace.</p></div><Link className="button button-primary" href="/admin/import"><Upload size={16} /> Import questions</Link></div>
      <nav className="button-row admin-switch" aria-label="Admin sections"><Link className="button button-outline" href="/admin">Analytics</Link><Link className="button button-outline" href="/admin?tab=accounts">Accounts</Link><Link className="button button-primary" aria-current="page" href="/admin?tab=feedback">Feedback</Link></nav>
      <section className="panel dashboard-panel"><h2>Feedback reports</h2>
        {error ? <p role="alert">Feedback storage is unavailable. Apply the latest BerryPrep schema in Supabase.</p>
          : !reports.length ? <p className="dashboard-empty">No reports on this page.</p>
          : <ul className="report-list">{reports.map((report) => {
            const legacy = report.category === "Question issue" ? /^Question ([a-z0-9][a-z0-9_-]{0,79})\n/i.exec(report.message) : null;
            const question = report.question_id || legacy?.[1];
            return <li className="report-item" key={report.id}><header><MessageSquare size={16} /><strong>{report.category}</strong><span>{report.profiles?.email ?? "Student"}</span><time dateTime={report.created_at}>{date.format(new Date(report.created_at))}</time></header>
              <p>{legacy ? report.message.slice(legacy[0].length) : report.message}</p>
              <div className="report-actions">{question && <AdminDetailLink field="question" id={question} href={`/admin?tab=feedback&page=${page}&question=${encodeURIComponent(question)}`}>Preview {question}</AdminDetailLink>}<ResolveReport id={report.id} resolved={report.resolved_at} /></div>
            </li>;
          })}</ul>}
        {(page > 1 || (count ?? 0) > page*size) && <nav className="pagination-row" aria-label="Feedback pages">{page > 1 && <Link className="button button-outline" href={`/admin?tab=feedback&page=${page-1}`}>Previous</Link>}<span>Page {page}</span>{(count ?? 0) > page*size && <Link className="button button-outline" href={`/admin?tab=feedback&page=${page+1}`}>Next</Link>}</nav>}
      </section><AdminDetails />
    </main></div>;
  }
  const [{ data, error }, { data: { session } }] = await Promise.all([
    client.rpc("berry_admin_analytics", { page_number: page }),
    client.auth.getSession(),
  ]);
  const snapshot = error ? null : data as Snapshot | null;
  const cards = snapshot ? [
    { icon: UsersRound, color: "blue", title: "Registered students", value: number.format(snapshot.students), detail: "Student profiles" },
    { icon: BookOpenCheck, color: "violet", title: "Questions solved", value: number.format(snapshot.solved), detail: "Submitted student answers" },
    { icon: Crosshair, color: "teal", title: "Platform accuracy", value: percent(snapshot) === null ? "—" : `${percent(snapshot)}%`, detail: "Correct answers across all domains" },
    { icon: Activity, color: "orange", title: "Active students today", value: number.format(snapshot.active), detail: "At least one answer · Tashkent time" },
  ] : [];
  const lastPage = snapshot ? Math.max(1, Math.ceil(snapshot.students / 25)) : 1;

  return <div className="app-page">
    <main className="shell study-main admin-dashboard">
      <div className="study-title">
        <div><span className="eyebrow section-tag">BERRYPREP ADMIN</span><h1>Admin Dashboard</h1><p>Track student participation and accuracy across all four SAT Math domains.</p></div>
        <div className="button-row"><AnalyticsLive accessToken={session?.access_token ?? null} /><Link className="button button-primary" href="/admin/import"><Upload size={16} /> Import questions</Link></div>
      </div>
      <nav className="button-row admin-switch" aria-label="Admin sections"><Link className="button button-primary" aria-current="page" href="/admin">Analytics</Link><Link className="button button-outline" href="/admin?tab=accounts">Accounts</Link><Link className="button button-outline" href="/admin?tab=feedback"><MessageSquare size={16} /> Feedback</Link></nav>
      {!snapshot ? <p className="panel loading" role="alert">Analytics are unavailable. Check that the BerryPrep schema is installed, then refresh.</p> : <>
        <div className="metrics-grid">
          {cards.map(({ icon: Icon, color, title, value, detail }) => <article className="panel metric" key={title}>
            <span className={`domain-icon ${color}`}><Icon size={21} /></span><h2>{title}</h2><strong>{value}</strong><p>{detail}</p>
          </article>)}
        </div>
        <section className="panel dashboard-panel" aria-labelledby="domain-performance">
          <h2 id="domain-performance">Domain performance</h2><p className="secondary">Accuracy and submitted answers by SAT Math domain.</p>
          <div className="domain-performance">
            {domains.map((domain) => {
              const result = snapshot.domains.find((row) => row.domain === domain);
              const accuracy = result ? percent(result) : null;
              return <div className="domain-stat" key={domain}>
                <div><h3>{domain}</h3><span>{accuracy === null ? "No attempts" : `${accuracy}% · ${number.format(result?.solved ?? 0)} attempts`}</span></div>
                <progress max={100} value={accuracy ?? 0} aria-label={`${domain} accuracy`} />
              </div>;
            })}
          </div>
        </section>
        <section className="panel dashboard-panel" aria-labelledby="student-activity">
          <h2 id="student-activity">Student activity</h2>
          <p className="secondary">Most recent activity first. Dates are shown in Tashkent time.</p>
          {snapshot.activity.length === 0 ? <p className="dashboard-empty">{snapshot.students ? "No students on this page." : "Student accounts will appear here after registration."}</p>
            : <div className="activity-scroll"><table>
              <thead><tr><th scope="col">Student</th><th scope="col">Questions solved</th><th scope="col">Accuracy</th><th scope="col">Last active</th></tr></thead>
              <tbody>{snapshot.activity.map((student) => <InspectableRow key={student.id} id={student.id}>
                <td><AdminDetailLink field="student" id={student.id} href={`/admin?page=${page}&student=${student.id}`}>{student.full_name || "Student"}</AdminDetailLink><span>{student.email}</span></td>
                <td>{number.format(student.solved)}</td><td>{percent(student) === null ? "—" : `${percent(student)}%`}</td>
                <td>{student.last_active ? <time dateTime={student.last_active}>{date.format(new Date(student.last_active))}</time> : "No attempts yet"}</td>
              </InspectableRow>)}</tbody>
            </table></div>}
          {(lastPage > 1 || page > 1) && <nav className="pagination-row" aria-label="Student pages">
            {page > 1 && <Link className="button button-outline" href={`/admin?page=${Math.min(lastPage, page - 1)}`}>Previous</Link>}
            <span>Page {page} of {lastPage}</span>
            {page < lastPage && <Link className="button button-outline" href={`/admin?page=${page + 1}`}>Next</Link>}
          </nav>}
        </section>
      </>}
      <AdminDetails />
    </main>
  </div>;
}
