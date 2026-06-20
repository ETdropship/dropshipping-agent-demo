"use client";

import { useMemo, useState } from "react";
import {
  DEMO_MERCHANT,
  DEMO_ORDER,
  DEMO_PRODUCT,
  INITIAL_EVENTS,
  INITIAL_PANEL_STATE,
  WORKFLOW_STEPS,
  isStepComplete,
  type DemoEvent,
  type PanelState,
} from "@/lib/workflow-demo";
import { ErpPanel } from "@/components/workflow/erp-panel";
import { MerchantPanel } from "@/components/workflow/merchant-panel";
import { ShopifyPanel } from "@/components/workflow/shopify-panel";
import { ApiConsole, ToolbarButton } from "@/components/workflow/primitives";

function nowLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function pushEvent(events: DemoEvent[], event: Omit<DemoEvent, "id" | "at">): DemoEvent[] {
  return [
    { ...event, id: `${Date.now()}-${Math.random()}`, at: nowLabel() },
    ...events,
  ].slice(0, 16);
}

export function WorkflowDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [state, setState] = useState<PanelState>(INITIAL_PANEL_STATE);
  const [events, setEvents] = useState<DemoEvent[]>(INITIAL_EVENTS);
  const [busy, setBusy] = useState(false);

  const step = WORKFLOW_STEPS[activeStep];
  const stepComplete = useMemo(() => isStepComplete(step.id, state), [step.id, state]);
  const allComplete = WORKFLOW_STEPS.every((s) => isStepComplete(s.id, state));

  async function runAction(fn: () => void, event?: Omit<DemoEvent, "id" | "at">) {
    setBusy(true);
    await new Promise((r) => setTimeout(r, 420));
    fn();
    if (event) setEvents((prev) => pushEvent(prev, event));
    setBusy(false);
  }

  function goNext() {
    if (activeStep < WORKFLOW_STEPS.length - 1) setActiveStep((s) => s + 1);
  }

  function reset() {
    setActiveStep(0);
    setState(INITIAL_PANEL_STATE);
    setEvents(INITIAL_EVENTS);
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-zinc-200 bg-white px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
              Three-party scenario · Shopify ↔ ETdropship ↔ WMS
            </p>
            <h2 className="mt-1 text-base font-semibold text-zinc-900">
              {step.number}. {step.title}
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-zinc-600">{step.summary}</p>
          </div>
          <div className="flex gap-2">
            <ToolbarButton onClick={reset}>Reset</ToolbarButton>
            {stepComplete && activeStep < WORKFLOW_STEPS.length - 1 && (
              <ToolbarButton tone="primary" onClick={goNext}>
                Continue →
              </ToolbarButton>
            )}
          </div>
        </div>

        <div className="mt-4 flex gap-1 overflow-x-auto border-t border-zinc-100 pt-4">
          {WORKFLOW_STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(i)}
              className={`shrink-0 border-b-2 px-3 py-2 text-left text-[11px] transition ${
                i === activeStep
                  ? "border-teal-600 text-teal-800"
                  : isStepComplete(s.id, state)
                    ? "border-transparent text-emerald-700"
                    : "border-transparent text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <span className="font-mono">{String(s.number).padStart(2, "0")}</span> {s.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            <span className="inline-block h-2 w-2 rounded-full bg-[#95bf47]" />
            Shopify store
          </p>
          <ShopifyPanel
            stepId={step.id}
            state={state}
            busy={busy}
            onInstallApp={() =>
              runAction(
                () => setState((s) => ({ ...s, storeConnected: true })),
                {
                  channel: "SHOPIFY",
                  method: "GET",
                  path: "/admin/oauth/authorize",
                  status: 302,
                  summary: "Merchant approved app install in Shopify Admin",
                  payload: JSON.stringify(
                    {
                      shop: DEMO_MERCHANT.store,
                      app: "ETdropship",
                      scopes: ["read_products", "write_products", "read_orders", "write_orders"],
                    },
                    null,
                    2,
                  ),
                },
              )
            }
            onSimulateCheckout={() =>
              runAction(
                () => setState((s) => ({ ...s, shopifyOrderPaid: true })),
                {
                  channel: "SHOPIFY",
                  method: "POST",
                  path: "/checkouts/complete",
                  status: 201,
                  summary: `Order ${DEMO_ORDER.shopifyOrder} created · financial_status=paid`,
                  payload: JSON.stringify(
                    {
                      id: DEMO_ORDER.shopifyId,
                      name: DEMO_ORDER.shopifyOrder,
                      total: DEMO_ORDER.total,
                      line_items: [{ sku: DEMO_ORDER.sku, qty: 1 }],
                    },
                    null,
                    2,
                  ),
                },
              )
            }
          />
        </div>

        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            <span className="inline-block h-2 w-2 rounded-full bg-teal-600" />
            Agent client
          </p>
          <MerchantPanel
            stepId={step.id}
            state={state}
            busy={busy}
            onApproveQuote={() =>
              runAction(
                () => setState((s) => ({ ...s, quoteApproved: true })),
                {
                  channel: "MERCHANT",
                  method: "POST",
                  path: "/api/sourcing/quotes/SR-1042/approve",
                  status: 200,
                  summary: `SKU ${DEMO_PRODUCT.agentSku} activated`,
                },
              )
            }
            onImport={() =>
              runAction(
                () => setState((s) => ({ ...s, productImported: true })),
                {
                  channel: "API",
                  method: "POST",
                  path: "/shopify/products",
                  status: 201,
                  summary: "Agent pushed listing → Shopify product live",
                  payload: JSON.stringify(
                    {
                      agent_sku: DEMO_PRODUCT.agentSku,
                      shopify_variant_id: DEMO_PRODUCT.shopifyVariantId,
                      price: DEMO_PRODUCT.retailPrice,
                    },
                    null,
                    2,
                  ),
                },
              )
            }
            onSyncOrder={() =>
              runAction(
                () => setState((s) => ({ ...s, agentOrderSynced: true })),
                {
                  channel: "API",
                  method: "POST",
                  path: "/webhooks/shopify/orders/paid",
                  status: 200,
                  summary: `Agent inbox received ${DEMO_ORDER.shopifyOrder}`,
                  payload: JSON.stringify(
                    { shopify_order_id: DEMO_ORDER.shopifyId, mapped_sku: DEMO_ORDER.sku },
                    null,
                    2,
                  ),
                },
              )
            }
            onPushOrder={() =>
              runAction(
                () => setState((s) => ({ ...s, orderRouted: true })),
                {
                  channel: "API",
                  method: "POST",
                  path: "/api/oms/allocate",
                  status: 200,
                  summary: `OMS work order ${DEMO_ORDER.erpOrder} created`,
                  payload: JSON.stringify(
                    {
                      shopify_order: DEMO_ORDER.shopifyOrder,
                      erp_order: DEMO_ORDER.erpOrder,
                      warehouse: DEMO_PRODUCT.warehouse,
                    },
                    null,
                    2,
                  ),
                },
              )
            }
          />
        </div>

        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            <span className="inline-block h-2 w-2 rounded-full bg-violet-500" />
            ERP / WMS
          </p>
          <ErpPanel
            stepId={step.id}
            state={state}
            busy={busy}
            onPick={() =>
              runAction(
                () => setState((s) => ({ ...s, picked: true })),
                {
                  channel: "ERP",
                  method: "PUT",
                  path: `/wms/pick/${DEMO_ORDER.erpOrder}`,
                  status: 200,
                  summary: `Pick confirmed · ${DEMO_PRODUCT.bin}`,
                },
              )
            }
            onQc={() =>
              runAction(
                () => setState((s) => ({ ...s, qcPassed: true })),
                {
                  channel: "ERP",
                  method: "POST",
                  path: `/wms/qc/${DEMO_ORDER.erpOrder}`,
                  status: 200,
                  summary: "QC pass · photos archived",
                },
              )
            }
            onPack={() =>
              runAction(
                () => setState((s) => ({ ...s, packed: true })),
                {
                  channel: "ERP",
                  method: "PUT",
                  path: `/wms/pack/${DEMO_ORDER.erpOrder}`,
                  status: 200,
                  summary: "Branded pack complete",
                },
              )
            }
            onShip={() =>
              runAction(
                () => setState((s) => ({ ...s, shipped: true })),
                {
                  channel: "SHOPIFY",
                  method: "POST",
                  path: "/admin/api/fulfillments.json",
                  status: 201,
                  summary: `Tracking synced to Shopify · ${DEMO_ORDER.shopifyOrder} fulfilled`,
                  payload: JSON.stringify(
                    {
                      tracking_number: DEMO_ORDER.tracking,
                      tracking_company: DEMO_ORDER.carrier,
                      notify_customer: true,
                    },
                    null,
                    2,
                  ),
                },
              )
            }
          />
        </div>
      </div>

      <ApiConsole events={events} />

      {allComplete && (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-5 py-4 text-sm text-zinc-700">
          <p className="font-medium text-zinc-900">Three-party flow complete</p>
          <p className="mt-1">
            Shopify (store) → ETdropship (merchant portal) → WMS (operations) → tracking
            back to Shopify.
          </p>
        </div>
      )}
    </div>
  );
}
