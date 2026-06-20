"use client";

import {
  DEMO_MERCHANT,
  DEMO_ORDER,
  DEMO_PRODUCT,
  WORKFLOW_STEPS,
  type PanelState,
  type WorkflowStepId,
} from "@/lib/workflow-demo";
import { Field, StatusPill, ToolbarButton } from "@/components/workflow/primitives";

const WMS_NAV = [
  "OMS queue",
  "Pick tasks",
  "QC station",
  "Pack & label",
  "Shipments",
  "SKU registry",
];

type Props = {
  stepId: WorkflowStepId;
  state: PanelState;
  busy: boolean;
  onPick: () => void;
  onQc: () => void;
  onPack: () => void;
  onShip: () => void;
};

export function ErpPanel({
  stepId,
  state,
  busy,
  onPick,
  onQc,
  onPack,
  onShip,
}: Props) {
  const step = WORKFLOW_STEPS.find((s) => s.id === stepId)!;
  const activeNav =
    stepId === "connect"
      ? "OMS queue"
      : stepId === "source"
        ? "OMS queue"
        : stepId === "import"
          ? "SKU registry"
          : stepId === "fulfill"
            ? "QC station"
            : stepId === "track"
              ? "Shipments"
              : "OMS queue";

  return (
    <div className="flex h-[640px] flex-col overflow-hidden rounded-lg border border-zinc-700 bg-[#141419] shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-700 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-zinc-100">ETdropship WMS</span>
          <span className="text-zinc-600">|</span>
          <span className="text-xs text-zinc-500">Operations console</span>
        </div>
        <div className="text-right text-[11px] text-zinc-500">
          <p>Operator WH-GZ-07</p>
          <p>{DEMO_PRODUCT.warehouse}</p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="w-40 shrink-0 border-r border-zinc-800 bg-[#0c0c10] p-2 text-[11px]">
          {WMS_NAV.map((item) => (
            <div
              key={item}
              className={`mb-0.5 rounded px-2 py-2 ${
                item === activeNav
                  ? "bg-zinc-800 font-medium text-zinc-100"
                  : "text-zinc-600"
              }`}
            >
              {item}
            </div>
          ))}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col text-zinc-300">
          <header className="border-b border-zinc-800 px-4 py-3">
            <p className="text-[11px] text-zinc-600">{step.erpScreen}</p>
            <h2 className="text-sm font-semibold text-zinc-100">{step.erpScreen}</h2>
          </header>

          <div className="flex-1 overflow-y-auto p-4 text-xs">
            {stepId === "connect" && (
              <div className="space-y-3">
                {state.storeConnected ? (
                  <div className="rounded border border-zinc-700 bg-zinc-900/80 p-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Tenant" value={DEMO_MERCHANT.id} />
                      <Field label="Merchant" value={DEMO_MERCHANT.name} />
                      <Field label="Shopify shop" value={DEMO_MERCHANT.store} />
                      <Field label="Token vault" value="shpat_••••••••••ab12" />
                    </div>
                    <p className="mt-3 text-zinc-500">
                      Webhook subscriptions: orders/paid, orders/cancelled, app/uninstalled
                    </p>
                  </div>
                ) : (
                  <p className="text-zinc-600">Awaiting merchant store authorization…</p>
                )}
              </div>
            )}

            {stepId === "source" && (
              <div className="space-y-3">
                {state.quoteApproved ? (
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500">
                        <th className="pb-2 font-medium">SR ref</th>
                        <th className="pb-2 font-medium">SKU</th>
                        <th className="pb-2 font-medium">On-hand</th>
                        <th className="pb-2 font-medium">Bin</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-2 font-mono">{DEMO_PRODUCT.sourcingRef}</td>
                        <td className="py-2 font-mono">{DEMO_PRODUCT.agentSku}</td>
                        <td className="py-2">{DEMO_PRODUCT.stock}</td>
                        <td className="py-2 font-mono">{DEMO_PRODUCT.bin}</td>
                      </tr>
                    </tbody>
                  </table>
                ) : (
                  <p className="text-zinc-600">
                    Sourcing desk · {DEMO_PRODUCT.sourcingRef} pending merchant approval
                  </p>
                )}
              </div>
            )}

            {stepId === "import" && (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-500">
                    <th className="pb-2 font-medium">Agent SKU</th>
                    <th className="pb-2 font-medium">Shopify variant</th>
                    <th className="pb-2 font-medium">Store</th>
                    <th className="pb-2 font-medium">Mapped</th>
                  </tr>
                </thead>
                <tbody>
                  {state.productImported ? (
                    <tr>
                      <td className="py-2 font-mono">{DEMO_PRODUCT.agentSku}</td>
                      <td className="py-2 font-mono">{DEMO_PRODUCT.shopifyVariantId}</td>
                      <td className="py-2 font-mono text-[11px]">{DEMO_MERCHANT.store}</td>
                      <td className="py-2">
                        <StatusPill label="Active" tone="success" />
                      </td>
                    </tr>
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-zinc-600">
                        No mappings · waiting for listing push
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}

            {stepId === "order" && (
              <p className="text-zinc-600">
                {state.agentOrderSynced
                  ? "Order in agent inbox · merchant must submit to OMS before allocation"
                  : "OMS idle · paid Shopify order not received by agent yet"}
              </p>
            )}

            {(stepId === "route" || stepId === "fulfill" || stepId === "track") &&
              state.orderRouted && (
                <div className="space-y-4">
                  <div className="rounded border border-zinc-700 bg-zinc-900/60 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm text-zinc-100">
                        {DEMO_ORDER.erpOrder}
                      </span>
                      <StatusPill
                        label={
                          state.shipped
                            ? "Closed"
                            : state.packed
                              ? "Ready to ship"
                              : state.picked
                                ? "QC / pack"
                                : "Awaiting pick"
                        }
                        tone={
                          state.shipped
                            ? "success"
                            : state.packed
                              ? "info"
                              : "processing"
                        }
                      />
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <Field label="Shopify ref" value={DEMO_ORDER.shopifyOrder} />
                      <Field label="SKU / qty" value={`${DEMO_ORDER.sku} × ${DEMO_ORDER.qty}`} />
                      <Field label="Ship to" value={`${DEMO_ORDER.city}, ${DEMO_ORDER.province}`} />
                      <Field label="Weight" value={DEMO_PRODUCT.weight} />
                    </div>
                  </div>

                  {stepId === "fulfill" && (
                    <div className="space-y-2">
                      <p className="text-[11px] uppercase tracking-wide text-zinc-500">
                        Workstation actions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <ToolbarButton
                          tone="dark"
                          disabled={busy || state.picked}
                          onClick={onPick}
                        >
                          Confirm pick · {DEMO_PRODUCT.bin}
                        </ToolbarButton>
                        <ToolbarButton
                          tone="dark"
                          disabled={busy || !state.picked || state.qcPassed}
                          onClick={onQc}
                        >
                          QC pass · attach photos
                        </ToolbarButton>
                        <ToolbarButton
                          tone="dark"
                          disabled={busy || !state.qcPassed || state.packed}
                          onClick={onPack}
                        >
                          Pack · branded box + insert
                        </ToolbarButton>
                      </div>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {[
                          { k: "Pick", ok: state.picked },
                          { k: "QC", ok: state.qcPassed },
                          { k: "Pack", ok: state.packed },
                        ].map((s) => (
                          <div
                            key={s.k}
                            className={`rounded border px-2 py-2 ${
                              s.ok ? "border-emerald-900/50 bg-emerald-950/30" : "border-zinc-800"
                            }`}
                          >
                            {s.k}{" "}
                            <span className={s.ok ? "text-emerald-400" : "text-zinc-600"}>
                              {s.ok ? "✓" : "—"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {stepId === "track" && (
                    <div className="space-y-3">
                      {state.packed && !state.shipped && (
                        <ToolbarButton tone="dark" disabled={busy} onClick={onShip}>
                          Purchase label · {DEMO_ORDER.service}
                        </ToolbarButton>
                      )}
                      {state.shipped && (
                        <div className="rounded border border-zinc-700 bg-zinc-900/80 p-3">
                          <Field label="Carrier" value={DEMO_ORDER.carrier} />
                          <div className="mt-2">
                            <Field label="Tracking" value={DEMO_ORDER.tracking} />
                          </div>
                          <p className="mt-2 text-zinc-500">
                            POST fulfillment to Shopify · order {DEMO_ORDER.shopifyOrder} marked
                            fulfilled
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

            {(stepId === "route" || stepId === "fulfill" || stepId === "track") &&
              !state.orderRouted && (
                <p className="text-zinc-600">No work orders · waiting for OMS allocation</p>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
