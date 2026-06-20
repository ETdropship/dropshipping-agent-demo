import type { DropshippingAgent } from "@/lib/agents";

const featureLabels: { key: keyof DropshippingAgent["features"]; label: string }[] =
  [
    { key: "productImport", label: "Product import" },
    { key: "inventorySync", label: "Inventory sync" },
    { key: "orderSync", label: "Order sync" },
    { key: "qcInspection", label: "QC inspection" },
    { key: "brandedPackaging", label: "Branded packaging" },
    { key: "globalShipping", label: "Global shipping" },
    { key: "shopifyApp", label: "Shopify app" },
    { key: "apiAccess", label: "API access" },
  ];

export function AgentCard({
  agent,
  showConnect = false,
}: {
  agent: DropshippingAgent;
  showConnect?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div
        className="h-2"
        style={{ backgroundColor: agent.brandColor }}
        aria-hidden
      />
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{agent.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{agent.tagline}</p>
          </div>
          <a
            href={agent.website}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900"
          >
            Visit site
          </a>
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-600">{agent.description}</p>

        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-900">Best for</dt>
            <dd className="text-slate-600">{agent.bestFor}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-900">Warehouses</dt>
            <dd className="text-slate-600">{agent.warehouses}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-2">
          {featureLabels.map(({ key, label }) => (
            <span
              key={key}
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                agent.features[key]
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {label}
            </span>
          ))}
        </div>

        {showConnect && (
          <a
            href={`/connect?agent=${agent.id}`}
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Connect {agent.name}
          </a>
        )}
      </div>
    </article>
  );
}
