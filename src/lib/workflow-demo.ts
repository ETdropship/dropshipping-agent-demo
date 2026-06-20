export type WorkflowStepId =
  | "connect"
  | "source"
  | "import"
  | "order"
  | "route"
  | "fulfill"
  | "track";

export type WorkflowStep = {
  id: WorkflowStepId;
  number: number;
  title: string;
  summary: string;
  shopifyScreen: string;
  merchantScreen: string;
  erpScreen: string;
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: "connect",
    number: 1,
    title: "Store authorization",
    summary:
      "Merchant installs the app in Shopify Admin; agent receives OAuth token; ERP registers the tenant.",
    shopifyScreen: "Apps · ETdropship · Install",
    merchantScreen: "Connected Stores · Linked",
    erpScreen: "Tenant onboarding",
  },
  {
    id: "source",
    number: 2,
    title: "Sourcing & quotation",
    summary:
      "Merchant approves landed cost in the agent portal; ERP activates SKU in the sourcing desk.",
    shopifyScreen: "— (no store change yet)",
    merchantScreen: "Product Sourcing · SR-1042",
    erpScreen: "Sourcing desk",
  },
  {
    id: "import",
    number: 3,
    title: "Listing & SKU mapping",
    summary:
      "Agent pushes the listing to Shopify; product goes live; ERP stores variant mapping.",
    shopifyScreen: "Products · New listing",
    merchantScreen: "My Products · Push",
    erpScreen: "SKU mapping registry",
  },
  {
    id: "order",
    number: 4,
    title: "Customer checkout",
    summary:
      "Customer pays on Shopify; webhook delivers the order to the agent inbox (ERP still idle).",
    shopifyScreen: "Orders · #1048 paid",
    merchantScreen: "Store Orders · Webhook inbox",
    erpScreen: "OMS queue (not allocated)",
  },
  {
    id: "route",
    number: 5,
    title: "OMS allocation",
    summary:
      "Merchant submits the order from the agent portal; ERP creates a warehouse work order.",
    shopifyScreen: "Orders · Unfulfilled",
    merchantScreen: "Store Orders · Submit",
    erpScreen: "OMS · Awaiting pick",
  },
  {
    id: "fulfill",
    number: 6,
    title: "WMS execution",
    summary:
      "Warehouse picks, inspects, and packs; agent portal reflects live status; Shopify still open.",
    shopifyScreen: "Orders · Unfulfilled",
    merchantScreen: "Fulfillment tracker",
    erpScreen: "WMS workstation",
  },
  {
    id: "track",
    number: 7,
    title: "Dispatch & tracking sync",
    summary:
      "ERP ships and posts tracking; Shopify order marked fulfilled; customer notified.",
    shopifyScreen: "Orders · Fulfilled",
    merchantScreen: "Store Orders · Closed",
    erpScreen: "Shipments · Closed",
  },
];

export const DEMO_MERCHANT = {
  id: "M-2048",
  name: "Nova Audio LLC",
  email: "ops@novaaudio.example",
  store: "demo-store.myshopify.com",
  agent: "ETdropship",
};

export const DEMO_PRODUCT = {
  agentSku: "ET-8821",
  name: "Wireless Earbuds Pro (ANC)",
  supplier: "Shenzhen Acoustic Co., Ltd.",
  supplierCost: 8.5,
  shippingEst: 4.2,
  landedCost: 12.7,
  retailPrice: 24.99,
  marginPct: 49.2,
  stock: 200,
  warehouse: "Guangzhou WH-02",
  bin: "A-14-03",
  weight: "0.18 kg",
  sourcingRef: "SR-1042",
  shopifyVariantId: "445566778",
  shopifyProductId: "99887766",
};

export const DEMO_ORDER = {
  shopifyOrder: "#1048",
  shopifyId: "6123456789012",
  erpOrder: "OMS-90031",
  customer: "Alex Johnson",
  email: "alex.johnson@example.com",
  phone: "+1 718-555-0142",
  address1: "742 Evergreen Terrace",
  city: "Brooklyn",
  province: "NY",
  zip: "11201",
  country: "United States",
  lineItem: "Wireless Earbuds Pro (ANC)",
  sku: "ET-8821",
  qty: 1,
  subtotal: 24.99,
  shippingCharged: 0,
  total: 24.99,
  costToMerchant: 12.7,
  tracking: "YT2048123456789012",
  carrier: "YunExpress",
  service: "YunExpress Standard",
};

export type DemoEvent = {
  id: string;
  at: string;
  channel: "MERCHANT" | "SHOPIFY" | "ERP" | "API";
  method?: string;
  path?: string;
  status?: number;
  summary: string;
  payload?: string;
};

export const INITIAL_EVENTS: DemoEvent[] = [
  {
    id: "init",
    at: "—",
    channel: "API",
    method: "INFO",
    summary: "Simulation environment ready. Actions emit request/response traces below.",
  },
];

export type PanelState = {
  storeConnected: boolean;
  quoteApproved: boolean;
  productImported: boolean;
  shopifyOrderPaid: boolean;
  agentOrderSynced: boolean;
  orderRouted: boolean;
  picked: boolean;
  qcPassed: boolean;
  packed: boolean;
  shipped: boolean;
};

export const INITIAL_PANEL_STATE: PanelState = {
  storeConnected: false,
  quoteApproved: false,
  productImported: false,
  shopifyOrderPaid: false,
  agentOrderSynced: false,
  orderRouted: false,
  picked: false,
  qcPassed: false,
  packed: false,
  shipped: false,
};

export function isStepComplete(id: WorkflowStepId, state: PanelState): boolean {
  switch (id) {
    case "connect":
      return state.storeConnected;
    case "source":
      return state.quoteApproved;
    case "import":
      return state.productImported;
    case "order":
      return state.shopifyOrderPaid && state.agentOrderSynced;
    case "route":
      return state.orderRouted;
    case "fulfill":
      return state.packed;
    case "track":
      return state.shipped;
    default:
      return false;
  }
}
