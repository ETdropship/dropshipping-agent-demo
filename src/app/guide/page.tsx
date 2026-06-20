import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import {
  ACTORS,
  INTEGRATION_MODELS,
  MERCHANT_PLAYBOOK,
  ORDER_LIFECYCLE,
  SYSTEM_MODULES,
} from "@/lib/system-guide";

export default function GuidePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          System design guide
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          How a dropshipping agent system actually works
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Shopify OAuth is only the front door. The real system is catalog mapping,
          order routing, warehouse ops, and tracking write-back. This page explains
          the full picture—what to build, what to buy, and how merchants run it
          day to day.
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">The four actors</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {ACTORS.map((actor) => (
              <div
                key={actor.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-semibold text-slate-900">{actor.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{actor.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-sm text-slate-200 sm:p-8">
          <h2 className="text-lg font-semibold text-white">Architecture at a glance</h2>
          <pre className="mt-4 overflow-x-auto leading-6 text-emerald-300">{`
 Customer          Merchant              Shopify              Agent
    │                 │                     │                    │
    │  Browse/buy     │                     │                    │
    ├────────────────►│  Store + pricing    │                    │
    │                 ├────────────────────►│  Order created     │
    │                 │                     ├───────────────────►│  Fulfill
    │                 │                     │◄───────────────────┤  Tracking
    │◄────────────────┴─────────────────────┤  Notification      │
    │           receives parcel             │                    │
          `}</pre>
          <p className="mt-4 text-slate-400">
            Your integration layer sits between Shopify and the agent. It handles
            OAuth, webhooks, SKU mapping, retries, and status sync.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Two ways merchants integrate</h2>
          <div className="mt-4 grid gap-4">
            {INTEGRATION_MODELS.map((model) => (
              <div
                key={model.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{model.name}</h3>
                <p className="mt-1 text-sm text-emerald-700">Examples: {model.examples}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{model.howItWorks}</p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-medium text-slate-900">Best for</dt>
                    <dd className="text-slate-600">{model.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-900">Trade-off</dt>
                    <dd className="text-slate-600">{model.tradeoff}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Core system modules</h2>
          <p className="mt-3 text-slate-600">
            Whether you use an app or an agent, these modules must exist somewhere—in
            software, in spreadsheets, or in warehouse ops.
          </p>
          <div className="mt-6 space-y-4">
            {SYSTEM_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-900">{mod.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{mod.purpose}</p>
                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <p className="font-medium text-slate-900">Inputs</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
                      {mod.inputs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Outputs</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
                      {mod.outputs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">What breaks</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
                      {mod.failureModes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Order lifecycle (end to end)</h2>
          <ol className="mt-6 space-y-4">
            {ORDER_LIFECYCLE.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.actor}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.whatHappens}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Systems: {item.systems.join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Merchant playbook</h2>
          <div className="mt-4 space-y-4">
            {MERCHANT_PLAYBOOK.map((block) => (
              <div
                key={block.phase}
                className="rounded-2xl border border-slate-200 bg-emerald-50 p-6"
              >
                <h3 className="font-semibold text-slate-900">{block.phase}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                  {block.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Try it interactively</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            The <Link href="/workflow" className="font-medium text-emerald-700">workflow demo</Link> lets
            you click through every step—merchant client and agent ERP side by side, with a
            simulated integration event log.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/workflow"
              className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Start workflow demo
            </Link>
            <Link
              href="/agents"
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Compare agents
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
