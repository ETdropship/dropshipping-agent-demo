import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { WorkflowDemo } from "@/components/workflow-demo";

export default function WorkflowPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12">
        <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
          Operational walkthrough
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">
          Dropshipping agent · merchant portal & WMS
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600">
          Three synchronized consoles: <strong>Shopify Admin</strong> (merchant store),{" "}
          <strong>ETdropship portal</strong> (agent client), and <strong>WMS/OMS</strong>{" "}
          (warehouse ERP). Click actions on each side and watch webhooks flow in the trace
          log.
        </p>

        <div className="mt-8">
          <Suspense fallback={<p className="text-zinc-500">Loading…</p>}>
            <WorkflowDemo />
          </Suspense>
        </div>
      </main>
    </>
  );
}
