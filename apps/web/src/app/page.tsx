import { Activity, Factory, Network } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-8 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[var(--border)] pb-6">
          <div className="flex items-center gap-3"><div className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-2.5 text-[var(--accent)]"><Factory size={22} /></div><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[var(--muted)]">Operations control</p><h1 className="mt-1 text-lg font-semibold sm:text-xl">Factory Traffic &amp; Bay Interlock</h1></div></div>
          <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--muted)]"><span className="h-2 w-2 rounded-full bg-amber-400" /> System status: <strong className="font-medium text-[var(--foreground)]">Initializing</strong></div>
        </header>
        <section className="mt-10 grid gap-5 md:grid-cols-[1.6fr_1fr]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--panel)] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[var(--accent)]"><Activity size={15} /> System overview</div>
            <h2 className="mt-5 max-w-xl text-2xl font-semibold leading-tight sm:text-3xl">Interlock control foundation</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">The control workspace is being prepared. System indicators will appear here when connected services are ready.</p>
            <div className="mt-8 rounded-lg border border-dashed border-[var(--border)] px-4 py-5 text-sm text-[var(--muted)]">No operational data is available during initialization.</div>
          </div>
          <aside className="rounded-xl border border-[var(--border)] bg-[var(--panel)] p-6">
            <div className="flex items-center gap-2 text-sm font-medium"><Network size={17} className="text-[var(--accent)]" /> Backend connection</div>
            <div className="mt-6 flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full bg-slate-500" /><span className="text-sm text-[var(--muted)]">Waiting for API status</span></div>
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]">Connection status will be shown after the API health check is available.</p>
          </aside>
        </section>
        <footer className="mt-8 text-xs text-[var(--muted)]">Factory Traffic &amp; Bay Interlock <span className="px-2">·</span> Phase 1 foundation</footer>
      </div>
    </main>
  );
}
