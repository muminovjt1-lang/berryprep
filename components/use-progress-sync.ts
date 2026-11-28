"use client";

import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { HttpError, postJson } from "@/lib/client-http";
import { mergeProgress } from "@/lib/progress-sync";
import type { Progress, Session } from "@/lib/study-types";

type SyncStatus = "local" | "pending" | "synced";

export function useProgressSync(accountId: string | undefined, active: boolean, progress: Progress, setProgress: Dispatch<SetStateAction<Progress>>, playing: boolean) {
  const [revision, setRevision] = useState<number>();
  const [status, setStatus] = useState<SyncStatus>("local");
  const sent = useRef("");
  const busy = useRef(false);
  const protectedSession = useRef<Session | undefined>(undefined);
  useEffect(() => { protectedSession.current = playing ? progress.session : undefined; }, [playing, progress.session]);

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch("/api/progress", { signal, cache: "no-store" });
      if (!response.ok) throw new Error("Sync unavailable");
      const snapshot = await response.json() as { revision: number; progress: Progress | null };
      if (signal?.aborted) return;
      sent.current = snapshot.progress ? JSON.stringify(snapshot.progress) : "";
      if (snapshot.progress) {
        setProgress((current) => {
          const merged = mergeProgress(current, snapshot.progress!);
          const session = protectedSession.current;
          if (!session || !current.session) return merged;
          const drafts = { ...merged.drafts };
          if (merged.session && merged.session.id !== current.session.id) drafts[merged.session.id] = merged.session;
          delete drafts[current.session.id];
          return { ...merged, drafts: Object.fromEntries(Object.entries(drafts).slice(-12)), session: current.session };
        });
      }
      setRevision(snapshot.revision);
      setStatus("synced");
    } catch {
      if (!signal?.aborted) { setRevision(undefined); setStatus("local"); }
    }
  }, [setProgress]);

  useEffect(() => {
    if (!accountId || !active) return;
    const controller = new AbortController();
    const refresh = () => { if (!busy.current) void load(controller.signal); };
    refresh();
    window.addEventListener("online", refresh);
    return () => { controller.abort(); window.removeEventListener("online", refresh); };
  }, [accountId, active, load]);

  useEffect(() => {
    if (!accountId || !active || revision === undefined || busy.current) return;
    const timer = window.setTimeout(async () => {
      const payload = JSON.stringify(progress);
      if (payload === sent.current || (!revision && !progress.updatedAt && !progress.results.length && !progress.attempts.length && !progress.session)) return;
      busy.current = true;
      setStatus("pending");
      try {
        const result = await postJson<{ revision: number }>("/api/progress", { revision, progress });
        sent.current = payload;
        setRevision(result.revision);
        setStatus("synced");
      } catch (error) {
        if (error instanceof HttpError && error.status === 409) await load();
        else { setRevision(undefined); setStatus("local"); }
      } finally { busy.current = false; }
    }, 1000);
    return () => clearTimeout(timer);
  }, [accountId, active, progress, revision, load]);

  return status;
}
