import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { AgentCard } from "@/components/agent-card";
import { DROPSHIPPING_AGENTS } from "@/lib/agents";
import { ORDER_LIFECYCLE, SYSTEM_MODULES } from "@/lib/system-guide";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50 to-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Open-source field guide
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              How dropshipping agent systems are designed and run
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Most Shopify sellers only see the install button. This repo explains the
              full stack—sourcing, SKU mapping, order routing, QC, fulfillment, and
              tracking sync—and compares agents like{" "}
              <a
                href="https://etdropship.com"
                className="font-medium text-emerald-700 hover:text-emerald-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                ETdropship
              </a>
              , CJ, Zendrop, and others.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/workflow"
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Start interactive demo
              </Link>
              <Link
                href="/guide"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Read the system guide
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-slate-900">
              OAuth is not the product
            </h2>
            <p className="mt-4 text-slate-600">
              Connecting a Shopify app is one step. The business runs on everything
              that happens after authorization.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SYSTEM_MODULES.slice(0, 6).map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-semibold text-slate-900">{mod.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{mod.purpose}</p>
              </div>
            ))}
          </div>
          <Link
            href="/guide"
            className="mt-6 inline-flex text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            See full architecture →
          </Link>
        </section>

        <section className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-3xl font-bold text-slate-900">Order lifecycle</h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              From sourcing to tracking write-back—seven steps every merchant should
              understand before picking an agent.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ORDER_LIFECYCLE.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <span className="text-xs font-bold text-emerald-700">
                    Step {item.step}
                  </span>
                  <h3 className="mt-1 font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.whatHappens}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Featured agents</h2>
              <p className="mt-3 text-slate-600">
                Different integration models—app automation vs agent-led sourcing.
              </p>
            </div>
            <Link href="/agents" className="hidden text-sm font-semibold text-emerald-700 sm:inline">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {DROPSHIPPING_AGENTS.slice(0, 3).map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-8 sm:px-10">
            <h2 className="text-xl font-bold text-slate-900">Try the full workflow</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              The interactive demo at <code className="text-slate-800">/workflow</code> walks
              you through merchant client + agent ERP side by side—from connect to tracking
              sync. All simulated, but the sequence is real.
            </p>
            <Link
              href="/workflow"
              className="mt-4 inline-flex rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Launch workflow demo
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
