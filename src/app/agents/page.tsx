import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { AgentCard } from "@/components/agent-card";
import { DROPSHIPPING_AGENTS } from "@/lib/agents";

export default function AgentsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Supplier directory
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            Popular dropshipping agents for Shopify
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Compare product import, inventory sync, QC, branded packaging, and
            Shopify integration options before you authorize an app.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {DROPSHIPPING_AGENTS.map((agent) => (
            <AgentCard key={agent.id} agent={agent} showConnect />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">Next step</h2>
          <p className="mt-2 text-sm text-slate-600">
            Ready to test the OAuth handshake? Jump into the connect demo and
            pick your preferred agent.
          </p>
          <Link
            href="/connect"
            className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Open connect demo
          </Link>
        </div>
      </main>
    </>
  );
}
