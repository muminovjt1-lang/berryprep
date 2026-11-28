"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { supabaseConfig } from "@/lib/supabase/config";

export function AnalyticsLive({ accessToken }: { accessToken: string | null }) {
  const router = useRouter();
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!supabaseConfig) return;
    const client = accessToken ? createClient(supabaseConfig.url, supabaseConfig.key, { accessToken: async () => accessToken }) : null;
    let timer: number | undefined;
    let mounted = true;
    const refresh = () => {
      if (timer !== undefined) return;
      timer = window.setTimeout(() => {
        timer = undefined;
        router.refresh();
      }, 500);
    };
    const channel = client?.channel("berryprep-admin", { config: { private: true } })
      .on("broadcast", { event: "changed" }, refresh)
      .subscribe((status) => {
        if (!mounted) return;
        setLive(status === "SUBSCRIBED");
        if (status === "SUBSCRIBED") refresh();
      });
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, 30_000);
    return () => {
      mounted = false;
      if (timer !== undefined) window.clearTimeout(timer);
      window.clearInterval(interval);
      if (client && channel) void client.removeChannel(channel);
    };
  }, [accessToken, router]);

  return <div className="dashboard-live">
    <span className={`badge ${live ? "badge-easy" : "badge-domain"}`} role="status">{live ? "Live updates" : "Auto-refresh · 30s"}</span>
    <button className="button button-outline" type="button" onClick={() => router.refresh()}><RefreshCw size={16} /> Refresh</button>
  </div>;
}
