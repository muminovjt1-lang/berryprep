import Link from "next/link";
import { ResetPassword } from "./reset-password";

export default function ResetPage() {
  return <main className="auth-shell"><section className="panel auth-card">
    <h1>Set a new password</h1><ResetPassword /><Link className="text-link" href="/login">Back to sign in</Link>
  </section></main>;
}
