import Link from "next/link";
import { Brand } from "@/components/site-chrome";

export default function NotFound() {
  return <main className="workspace-loading"><Brand /><h1>Page not found</h1><Link className="button button-primary" href="/dashboard">Back to dashboard</Link></main>;
}
