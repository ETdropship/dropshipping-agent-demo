"use client";

import type { DemoEvent } from "@/lib/workflow-demo";

export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "neutral" | "success" | "warning" | "info" | "danger" | "processing";
}) {
  const map = {
    neutral: "bg-zinc-100 text-zinc-600 ring-zinc-200",
    success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    warning: "bg-amber-50 text-amber-800 ring-amber-200",
    info: "bg-sky-50 text-sky-700 ring-sky-200",
    danger: "bg-red-50 text-red-700 ring-red-200",
    processing: "bg-violet-50 text-violet-700 ring-violet-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${map[tone]}`}
    >
      {label}
    </span>
  );
}

export function ToolbarButton({
  children,
  onClick,
  disabled,
  tone = "default",
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tone?: "default" | "primary" | "dark";
}) {
  const styles = {
    default:
      "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 disabled:opacity-40",
    primary:
      "border border-teal-700 bg-teal-700 text-white hover:bg-teal-600 disabled:opacity-40",
    dark: "border border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700 disabled:opacity-40",
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${styles[tone]}`}
    >
      {children}
    </button>
  );
}

export function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-zinc-900">{value}</dd>
    </div>
  );
}

export function ApiConsole({ events }: { events: DemoEvent[] }) {
  return (
    <section className="overflow-hidden rounded-lg border border-zinc-800 bg-[#0d1117] shadow-lg">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-xs font-medium text-zinc-400">
            Integration trace · webhook & REST
          </span>
        </div>
        <span className="font-mono text-[10px] text-zinc-600">readonly</span>
      </div>
      <div className="max-h-56 overflow-y-auto p-4 font-mono text-[11px] leading-5">
        {events.map((event) => (
          <div key={event.id} className="mb-3 border-b border-zinc-800/80 pb-3 last:mb-0 last:border-0">
            <div className="flex flex-wrap items-center gap-2 text-zinc-500">
              <span>{event.at}</span>
              <span className="text-teal-500">{event.channel}</span>
              {event.method && (
                <span className="text-amber-400">{event.method}</span>
              )}
              {event.path && <span className="text-zinc-300">{event.path}</span>}
              {event.status && (
                <span
                  className={
                    event.status < 300 ? "text-emerald-400" : "text-red-400"
                  }
                >
                  {event.status}
                </span>
              )}
            </div>
            <p className="mt-1 text-zinc-400">{event.summary}</p>
            {event.payload && (
              <pre className="mt-1 whitespace-pre-wrap break-all text-zinc-500">
                {event.payload}
              </pre>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductThumb({ name }: { name: string }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-zinc-200 bg-zinc-50">
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-zinc-400" fill="currentColor">
        <path d="M12 3a3 3 0 0 0-3 3v1H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-1V6a3 3 0 0 0-3-3zm-1 4V6a1 1 0 1 1 2 0v1h-2z" />
      </svg>
      <span className="sr-only">{name}</span>
    </div>
  );
}
