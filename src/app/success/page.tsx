import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getAgentById } from "@/lib/agents";

type SuccessPageProps = {
  searchParams: Promise<{
    shop?: string;
    agent?: string;
    demo?: string;
  }>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const shop = params.shop ?? "unknown-shop.myshopify.com";
  const agent = getAgentById(params.agent ?? "etdropship");
  const isDemo = params.demo === "1";

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Authorization complete
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {agent?.name ?? "Agent"} is connected to {shop}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            {isDemo
              ? "Demo mode simulated the Shopify OAuth callback. In production, your backend would store the offline access token and register webhooks for orders and inventory."
              : "Your app received an access token from Shopify. Next steps: persist the token, sync products, and enable order routing to your agent."}
          </p>

          {agent && (
            <div className="mt-6 rounded-xl bg-white p-5 text-sm text-slate-700 shadow-sm">
              <p className="font-semibold text-slate-900">Suggested post-auth setup</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Import winning products from {agent.name}</li>
                <li>Enable inventory sync for mapped SKUs</li>
                <li>Route new Shopify orders to the agent fulfillment API</li>
                <li>Turn on branded packaging / QC if available</li>
              </ul>
              <a
                href={agent.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Continue on {agent.website.replace("https://", "")} →
              </a>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/connect"
              className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Try another agent
            </Link>
            <Link
              href="/agents"
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Compare agents
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
