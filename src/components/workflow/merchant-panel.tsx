"use client";

import {
  DEMO_MERCHANT,
  DEMO_ORDER,
  DEMO_PRODUCT,
  WORKFLOW_STEPS,
  type PanelState,
  type WorkflowStepId,
} from "@/lib/workflow-demo";
import {
  Field,
  ProductThumb,
  StatusPill,
  ToolbarButton,
} from "@/components/workflow/primitives";

const NAV = [
  "Dashboard",
  "Product Sourcing",
  "My Products",
  "Store Orders",
  "Connected Stores",
  "Billing",
];

type Props = {
  stepId: WorkflowStepId;
  state: PanelState;
  busy: boolean;
  onApproveQuote: () => void;
  onImport: () => void;
  onSyncOrder: () => void;
  onPushOrder: () => void;
};

export function MerchantPanel({
  stepId,
  state,
  busy,
  onApproveQuote,
  onImport,
  onSyncOrder,
  onPushOrder,
}: Props) {
  const step = WORKFLOW_STEPS.find((s) => s.id === stepId)!;
  const activeNav =
    stepId === "connect"
      ? "Connected Stores"
      : stepId === "source"
        ? "Product Sourcing"
        : stepId === "import"
          ? "My Products"
          : "Store Orders";

  const agentHasOrder = state.agentOrderSynced;

  return (
    <div className="flex h-[640px] flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-teal-800">ETdropship</span>
          <span className="text-zinc-300">|</span>
          <span className="text-xs text-zinc-500">Merchant portal</span>
        </div>
        <div className="text-right text-[11px] text-zinc-500">
          <p>{DEMO_MERCHANT.name}</p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="w-40 shrink-0 border-r border-zinc-200 bg-[#0f3d3e] text-[11px]">
          <div className="border-b border-teal-900/50 px-3 py-3 text-[10px] font-medium uppercase tracking-wider text-teal-200/70">
            Fulfillment
          </div>
          <nav className="p-2">
            {NAV.map((item) => (
              <div
                key={item}
                className={`mb-0.5 rounded px-2.5 py-2 ${
                  item === activeNav
                    ? "bg-teal-600/30 font-medium text-white"
                    : "text-teal-100/60"
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-zinc-200 px-4 py-3">
            <p className="text-[11px] text-zinc-500">{step.merchantScreen}</p>
            <h2 className="text-sm font-semibold text-zinc-900">{step.merchantScreen}</h2>
          </header>

          <div className="flex-1 overflow-y-auto p-4 text-xs">
            {stepId === "connect" && (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500">
                    <th className="pb-2 font-medium">Platform</th>
                    <th className="pb-2 font-medium">Store</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {state.storeConnected ? (
                    <tr>
                      <td className="py-2.5">Shopify</td>
                      <td className="py-2.5 font-mono text-[11px]">{DEMO_MERCHANT.store}</td>
                      <td className="py-2.5">
                        <StatusPill label="Connected via OAuth" tone="success" />
                      </td>
                    </tr>
                  ) : (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-zinc-400">
                        Install ETdropship from Shopify Admin →
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}

            {stepId === "source" && (
              <div className="space-y-4">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-zinc-200 text-zinc-500">
                      <th className="pb-2 font-medium">SR</th>
                      <th className="pb-2 font-medium">Product</th>
                      <th className="pb-2 font-medium">Landed</th>
                      <th className="pb-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2.5 font-mono">{DEMO_PRODUCT.sourcingRef}</td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <ProductThumb name={DEMO_PRODUCT.name} />
                          {DEMO_PRODUCT.name}
                        </div>
                      </td>
                      <td className="py-2.5">${DEMO_PRODUCT.landedCost.toFixed(2)}</td>
                      <td className="py-2.5">
                        <StatusPill
                          label={state.quoteApproved ? "Approved" : "Pending approval"}
                          tone={state.quoteApproved ? "success" : "warning"}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
                {!state.quoteApproved && (
                  <ToolbarButton
                    tone="primary"
                    disabled={busy || !state.storeConnected}
                    onClick={onApproveQuote}
                  >
                    Approve quotation
                  </ToolbarButton>
                )}
              </div>
            )}

            {stepId === "import" && (
              <div className="space-y-4">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-zinc-200 text-zinc-500">
                      <th className="pb-2 font-medium">SKU</th>
                      <th className="pb-2 font-medium">Retail</th>
                      <th className="pb-2 font-medium">Shopify variant</th>
                      <th className="pb-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2.5 font-mono">{DEMO_PRODUCT.agentSku}</td>
                      <td className="py-2.5">${DEMO_PRODUCT.retailPrice.toFixed(2)}</td>
                      <td className="py-2.5 font-mono text-[11px]">
                        {state.productImported ? DEMO_PRODUCT.shopifyVariantId : "—"}
                      </td>
                      <td className="py-2.5">
                        <StatusPill
                          label={state.productImported ? "Published" : "Draft"}
                          tone={state.productImported ? "success" : "neutral"}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
                {!state.productImported && (
                  <ToolbarButton
                    tone="primary"
                    disabled={busy || !state.quoteApproved}
                    onClick={onImport}
                  >
                    Push listing to Shopify
                  </ToolbarButton>
                )}
              </div>
            )}

            {(stepId === "order" ||
              stepId === "route" ||
              stepId === "fulfill" ||
              stepId === "track") && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {stepId === "order" &&
                    state.shopifyOrderPaid &&
                    !state.agentOrderSynced && (
                      <ToolbarButton tone="primary" disabled={busy} onClick={onSyncOrder}>
                        Receive webhook · orders/paid
                      </ToolbarButton>
                    )}
                  {stepId === "route" &&
                    state.agentOrderSynced &&
                    !state.orderRouted && (
                      <ToolbarButton tone="primary" disabled={busy} onClick={onPushOrder}>
                        Submit to warehouse OMS
                      </ToolbarButton>
                    )}
                </div>

                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-zinc-200 text-zinc-500">
                      <th className="pb-2 font-medium">Order</th>
                      <th className="pb-2 font-medium">SKU</th>
                      <th className="pb-2 font-medium">Total</th>
                      <th className="pb-2 font-medium">Agent status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agentHasOrder ? (
                      <tr>
                        <td className="py-2.5 font-mono">{DEMO_ORDER.shopifyOrder}</td>
                        <td className="py-2.5 font-mono">{DEMO_ORDER.sku}</td>
                        <td className="py-2.5">${DEMO_ORDER.total.toFixed(2)}</td>
                        <td className="py-2.5">
                          <StatusPill
                            label={
                              state.shipped
                                ? "Fulfilled"
                                : state.orderRouted
                                  ? state.packed
                                    ? "Awaiting label"
                                    : "In warehouse"
                                  : "Inbox · not submitted"
                            }
                            tone={
                              state.shipped
                                ? "success"
                                : state.orderRouted
                                  ? "processing"
                                  : "warning"
                            }
                          />
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-zinc-400">
                          {state.shopifyOrderPaid
                            ? "Order on Shopify · waiting for webhook delivery"
                            : "Inbox empty · customer has not checked out yet"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {state.orderRouted && (stepId === "fulfill" || stepId === "track") && (
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Picked", done: state.picked },
                      { label: "QC", done: state.qcPassed },
                      { label: "Packed", done: state.packed },
                    ].map((item) => (
                      <div key={item.label} className="rounded border border-zinc-200 px-2 py-2">
                        <span className="text-zinc-500">{item.label}</span>
                        <div className="mt-1">
                          <StatusPill
                            label={item.done ? "Done" : "—"}
                            tone={item.done ? "success" : "neutral"}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
