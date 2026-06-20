export type LifecycleStep = {
  step: number;
  title: string;
  actor: string;
  whatHappens: string;
  systems: string[];
};

export type SystemModule = {
  id: string;
  title: string;
  purpose: string;
  inputs: string[];
  outputs: string[];
  failureModes: string[];
};

export const ACTORS = [
  {
    name: "Merchant",
    role: "Runs the Shopify store, picks products, sets prices, handles support.",
  },
  {
    name: "Shopify",
    role: "Storefront, checkout, payments, order records, app permissions.",
  },
  {
    name: "Dropshipping agent",
    role: "Sources products, holds or accesses inventory, fulfills orders, ships parcels.",
  },
  {
    name: "End customer",
    role: "Browses the store, pays, receives the package, may request support or returns.",
  },
];

export const INTEGRATION_MODELS = [
  {
    name: "Shopify App model",
    examples: "CJ Dropshipping, Zendrop, DSers, Spocket",
    howItWorks:
      "A published Shopify app handles OAuth install, product import UI, order sync, and tracking write-back inside Shopify Admin.",
    bestFor: "Merchants who want self-serve tooling and faster setup.",
    tradeoff: "Less flexible for highly custom sourcing or deep QC workflows.",
  },
  {
    name: "Agent + API / ops model",
    examples: "ETdropship and similar China sourcing agents",
    howItWorks:
      "Merchant works with a human sourcing team. Orders and SKUs are mapped through dashboards, spreadsheets, APIs, or middleware—not always a single App Store install.",
    bestFor: "Brands that need QC, custom packaging, private-label sourcing, or negotiation.",
    tradeoff: "More ops overhead; integration is often multi-step.",
  },
];

export const SYSTEM_MODULES: SystemModule[] = [
  {
    id: "catalog",
    title: "Product catalog & sourcing",
    purpose: "Find or request products and prepare sellable listings.",
    inputs: ["Winning product ideas", "Supplier quotes", "Images and specs"],
    outputs: ["Mapped SKUs", "Cost price", "Shipping profiles"],
    failureModes: [
      "Variant mismatch between store and supplier",
      "Outdated images or wrong dimensions",
    ],
  },
  {
    id: "listing",
    title: "Listing sync to Shopify",
    purpose: "Push products from agent catalog into the merchant's Shopify store.",
    inputs: ["Agent SKU", "Retail price rules", "Collections/tags"],
    outputs: ["Shopify product ID", "Variant IDs", "Inventory item IDs"],
    failureModes: [
      "Duplicate listings on re-import",
      "Price rules not applied consistently",
    ],
  },
  {
    id: "inventory",
    title: "Inventory sync",
    purpose: "Keep Shopify stock aligned with supplier availability.",
    inputs: ["Supplier stock feed", "Warehouse choice", "Safety stock rules"],
    outputs: ["Updated Shopify inventory levels"],
    failureModes: ["Overselling during flash sales", "Stale sync intervals"],
  },
  {
    id: "orders",
    title: "Order routing",
    purpose: "Send paid Shopify orders to the agent for fulfillment.",
    inputs: ["orders/paid webhook", "Line items", "Shipping address"],
    outputs: ["Agent order ID", "Fulfillment cost", "Processing status"],
    failureModes: [
      "Unmapped SKU blocks fulfillment",
      "Address validation failures",
    ],
  },
  {
    id: "qc",
    title: "QC & value-add ops",
    purpose: "Inspect goods and apply branding before shipment.",
    inputs: ["QC checklist", "Packaging assets", "Insert cards / labels"],
    outputs: ["Pass/fail result", "Photo proof", "Packed parcel"],
    failureModes: [
      "QC skipped on rush orders",
      "Branding assets not synced to warehouse",
    ],
  },
  {
    id: "fulfillment",
    title: "Fulfillment & tracking",
    purpose: "Ship the parcel and push tracking back to Shopify.",
    inputs: ["Packed order", "Carrier selection", "Tracking number"],
    outputs: ["Fulfillment in Shopify", "Customer tracking email trigger"],
    failureModes: [
      "Tracking not written back",
      "Split shipments not reflected in Shopify",
    ],
  },
];

export const ORDER_LIFECYCLE: LifecycleStep[] = [
  {
    step: 1,
    title: "Discover & source",
    actor: "Merchant + agent",
    whatHappens:
      "Merchant finds a product. Agent quotes unit cost, shipping lanes, MOQ, and sample lead time.",
    systems: ["Agent catalog", "Sourcing chat / dashboard", "Sample orders"],
  },
  {
    step: 2,
    title: "List on Shopify",
    actor: "Merchant",
    whatHappens:
      "Product is imported or manually created in Shopify with mapped variants and margin.",
    systems: ["Shopify Admin", "Import app or API", "SKU mapping table"],
  },
  {
    step: 3,
    title: "Customer purchases",
    actor: "End customer",
    whatHappens:
      "Checkout completes. Shopify creates an order and payment is captured.",
    systems: ["Shopify storefront", "Payments", "Order object"],
  },
  {
    step: 4,
    title: "Route order to agent",
    actor: "Integration layer",
    whatHappens:
      "Paid order is pushed to the agent automatically via app, API, or ops workflow.",
    systems: ["orders/paid webhook", "Middleware", "Agent OMS"],
  },
  {
    step: 5,
    title: "Pick, QC, pack",
    actor: "Agent warehouse",
    whatHappens:
      "Warehouse picks items, runs QC if configured, applies branded packaging.",
    systems: ["WMS", "QC checklist", "Branding station"],
  },
  {
    step: 6,
    title: "Ship & sync tracking",
    actor: "Agent + integration",
    whatHappens:
      "Carrier label is created. Tracking number is sent back and Shopify fulfillment is marked.",
    systems: ["Carrier API", "Agent API", "Shopify Fulfillment API"],
  },
  {
    step: 7,
    title: "Support & returns",
    actor: "Merchant + agent",
    whatHappens:
      "Customer asks about delays or defects. Merchant and agent decide reship, refund, or return.",
    systems: ["Helpdesk", "RMA process", "Refund rules"],
  },
];

export const MERCHANT_PLAYBOOK = [
  {
    phase: "Before you connect anything",
    tasks: [
      "Pick your lane: App-style automation vs agent-style sourcing + QC.",
      "Define target countries, acceptable delivery time, and margin floor.",
      "Ask the agent whether they support Shopify order auto-push and tracking write-back.",
    ],
  },
  {
    phase: "During setup",
    tasks: [
      "Install the Shopify app or complete agent onboarding.",
      "Import a small test catalog first—do not bulk import 500 SKUs on day one.",
      "Build a SKU mapping sheet: Shopify variant ID ↔ agent SKU.",
      "Place a sample order yourself and measure real delivery time.",
    ],
  },
  {
    phase: "After go-live",
    tasks: [
      "Monitor unfulfilled orders daily for the first two weeks.",
      "Set inventory sync frequency based on how fast SKUs sell out.",
      "Track defect rate and packaging quality—not just ad ROAS.",
      "Document return policy alignment between your store and the agent.",
    ],
  },
];
