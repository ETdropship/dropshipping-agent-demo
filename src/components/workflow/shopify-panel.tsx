"use client";

import {
  DEMO_MERCHANT,
  DEMO_ORDER,
  DEMO_PRODUCT,
  WORKFLOW_STEPS,
  type PanelState,
  type WorkflowStepId,
} from "@/lib/workflow-demo";
import { Field, ProductThumb, StatusPill, ToolbarButton } from "@/components/workflow/primitives";

const NAV = ["Home", "Orders", "Products", "Customers", "Marketing", "Apps"];

type Props = {
  stepId: WorkflowStepId;
  state: PanelState;
  busy: boolean;
  onInstallApp: () => void;
  onSimulateCheckout: () => void;
};

export function ShopifyPanel({
  stepId,
  state,
  busy,
  onInstallApp,
  onSimulateCheckout,
}: Props) {
  const step = WORKFLOW_STEPS.find((s) => s.id === stepId)!;
  const activeNav =
    stepId === "connect"
      ? "Apps"
      : stepId === "import"
        ? "Products"
        : stepId === "order" || stepId === "route" || stepId === "fulfill" || stepId === "track"
          ? "Orders"
          : "Home";

  return (
    <div className="flex h-[640px] flex-col overflow-hidden rounded-lg border border-zinc-300 bg-[#f1f1f1] shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-300 bg-[#ebebeb] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-[#95bf47] text-[10px] font-bold text-white">
            S
          </span>
          <span className="text-sm font-semibold text-zinc-800">Shopify Admin</span>
          <span className="text-zinc-400">|</span>
          <span className="font-mono text-[11px] text-zinc-600">{DEMO_MERCHANT.store}</span>
        </div>
        <span className="text-[11px] text-zinc-500">Nova Audio LLC</span>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="w-36 shrink-0 border-r border-zinc-800 bg-[#1a1a1a] p-2 text-[11px]">
          {NAV.map((item) => (
            <div
              key={item}
              className={`mb-0.5 rounded px-2.5 py-2 ${
                item === activeNav
                  ? "bg-zinc-700 font-medium text-white"
                  : "text-zinc-500"
              }`}
            >
              {item}
            </div>
          ))}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col bg-white">
          <header className="border-b border-zinc-200 px-4 py-3">
            <p className="text-[11px] text-zinc-500">{step.shopifyScreen}</p>
            <h2 className="text-sm font-semibold text-zinc-900">{step.shopifyScreen}</h2>
          </header>

          <div className="flex-1 overflow-y-auto p-4 text-xs">
            {stepId === "connect" && (
              <div className="space-y-4">
                <div className="rounded-lg border border-zinc-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-zinc-900">ETdropship</p>
                      <p className="mt-1 text-zinc-600">
                        Branded dropshipping fulfillment · order sync · tracking write-back
                      </p>
                    </div>
                    {state.storeConnected ? (
                      <StatusPill label="Installed" tone="success" />
                    ) : (
                      <ToolbarButton tone="primary" disabled={busy} onClick={onInstallApp}>
                        Install app
                      </ToolbarButton>
                    )}
                  </div>
                  {state.storeConnected && (
                    <p className="mt-3 text-zinc-500">
                      Scopes granted: read/write products, read/write orders, read/write
                      inventory
                    </p>
                  )}
                </div>
              </div>
            )}

            {(stepId === "source" || (stepId === "import" && !state.productImported)) && (
              <p className="text-zinc-500">
                {stepId === "source"
                  ? "No catalog changes on Shopify during sourcing."
                  : "Products empty · waiting for agent listing push."}
              </p>
            )}

            {stepId === "import" && state.productImported && (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500">
                    <th className="pb-2 font-medium">Product</th>
                    <th className="pb-2 font-medium">Status</th>
                    <th className="pb-2 font-medium">Inventory</th>
                    <th className="pb-2 font-medium">Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <ProductThumb name={DEMO_PRODUCT.name} />
                        <span>{DEMO_PRODUCT.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5">
                      <StatusPill label="Active" tone="success" />
                    </td>
                    <td className="py-2.5">{DEMO_PRODUCT.stock}</td>
                    <td className="py-2.5">${DEMO_PRODUCT.retailPrice.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            )}

            {(stepId === "order" ||
              stepId === "route" ||
              stepId === "fulfill" ||
              stepId === "track") && (
              <div className="space-y-4">
                {stepId === "order" && !state.shopifyOrderPaid && (
                  <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4">
                    <p className="text-zinc-600">
                      Storefront checkout · simulate a customer buying{" "}
                      {DEMO_PRODUCT.name}
                    </p>
                    <div className="mt-3">
                      <ToolbarButton
                        tone="primary"
                        disabled={busy || !state.productImported}
                        onClick={onSimulateCheckout}
                      >
                        Simulate customer checkout
                      </ToolbarButton>
                    </div>
                  </div>
                )}

                {state.shopifyOrderPaid && (
                  <div className="rounded-lg border border-zinc-200">
                    <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2">
                      <span className="font-semibold text-zinc-900">
                        {DEMO_ORDER.shopifyOrder}
                      </span>
                      <StatusPill
                        label={state.shipped ? "Fulfilled" : "Paid"}
                        tone={state.shipped ? "success" : "warning"}
                      />
                    </div>
                    <div className="space-y-2 p-4">
                      <Field label="Customer" value={DEMO_ORDER.customer} />
                      <Field label="Line item" value={`${DEMO_ORDER.lineItem} × ${DEMO_ORDER.qty}`} />
                      <Field label="Total" value={`$${DEMO_ORDER.total.toFixed(2)} USD`} />
                      <Field
                        label="Fulfillment"
                        value={
                          state.shipped
                            ? `${DEMO_ORDER.carrier} · ${DEMO_ORDER.tracking}`
                            : state.orderRouted
                              ? "Unfulfilled · processing at agent"
                              : "Unfulfilled · not submitted to agent"
                        }
                      />
                    </div>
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
