"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DROPSHIPPING_AGENTS, getAgentById } from "@/lib/agents";

export function ConnectForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialAgent = searchParams.get("agent") ?? "etdropship";
  const [shop, setShop] = useState("demo-store");
  const [agentId, setAgentId] = useState(initialAgent);
  const [demoMode, setDemoMode] = useState(true);
  const selectedAgent = useMemo(() => getAgentById(agentId), [agentId]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams({
      shop,
      agent: agentId,
      demo: demoMode ? "1" : "0",
    });
    router.push(`/auth/shopify?${params.toString()}`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Appendix · Shopify install screen only
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Simulate app installation
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          This page shows what the <strong>OAuth install step</strong> looks like.
          It does not sync products, route orders, or connect to agent APIs. For the
          full system design, read the{" "}
          <a href="/guide" className="font-medium text-emerald-700 hover:text-emerald-800">
            system guide
          </a>
          .
        </p>

        <label className="mt-6 block text-sm font-medium text-slate-700">
          Shopify store domain
          <div className="mt-2 flex overflow-hidden rounded-xl border border-slate-300 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100">
            <input
              value={shop}
              onChange={(event) => setShop(event.target.value)}
              className="w-full px-4 py-3 text-slate-900 outline-none"
              placeholder="your-store"
              required
            />
            <span className="flex items-center bg-slate-50 px-4 text-sm text-slate-500">
              .myshopify.com
            </span>
          </div>
        </label>

        <label className="mt-5 block text-sm font-medium text-slate-700">
          Dropshipping agent
          <select
            value={agentId}
            onChange={(event) => setAgentId(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          >
            {DROPSHIPPING_AGENTS.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name}
              </option>
            ))}
          </select>
        </label>

        <label className="mt-5 flex items-start gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <input
            type="checkbox"
            checked={demoMode}
            onChange={(event) => setDemoMode(event.target.checked)}
            className="mt-1"
          />
          <span>
            <span className="block text-sm font-medium text-slate-900">
              Demo mode (recommended)
            </span>
            <span className="mt-1 block text-sm text-slate-600">
              Skip real Shopify API calls and simulate a successful OAuth
              handshake locally.
            </span>
          </span>
        </label>

        <button
          type="submit"
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
        >
          Authorize with Shopify
        </button>
      </form>

      <aside className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
          Selected agent
        </p>
        {selectedAgent ? (
          <>
            <h2 className="mt-2 text-2xl font-bold">{selectedAgent.name}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {selectedAgent.description}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {selectedAgent.pros.map((item) => (
                <li key={item} className="flex gap-2 text-slate-200">
                  <span className="text-emerald-400">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={selectedAgent.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              Visit {selectedAgent.website.replace("https://", "")}
            </a>
          </>
        ) : (
          <p className="mt-4 text-sm text-slate-300">Select an agent to preview details.</p>
        )}
      </aside>
    </div>
  );
}
