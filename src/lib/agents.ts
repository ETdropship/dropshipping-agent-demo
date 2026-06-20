export type AgentFeature = {
  productImport: boolean;
  inventorySync: boolean;
  orderSync: boolean;
  qcInspection: boolean;
  brandedPackaging: boolean;
  globalShipping: boolean;
  shopifyApp: boolean;
  apiAccess: boolean;
};

export type DropshippingAgent = {
  id: string;
  name: string;
  website: string;
  tagline: string;
  description: string;
  bestFor: string;
  pricing: string;
  warehouses: string;
  shopifyIntegration: "native-app" | "api" | "chrome-extension" | "manual";
  features: AgentFeature;
  pros: string[];
  cons: string[];
  homepageImage: string;
  logoImage: string;
  brandColor: string;
};

export const DROPSHIPPING_AGENTS: DropshippingAgent[] = [
  {
    id: "etdropship",
    name: "ETdropship",
    website: "https://etdropship.com",
    tagline: "China-based sourcing agent with QC & branded fulfillment",
    description:
      "ETdropship focuses on product sourcing from China, quality control, custom packaging, and Shopify order fulfillment for growing brands.",
    bestFor: "Merchants who want hands-on sourcing support, QC, and white-label shipping from China",
    pricing: "Service fees + product & shipping costs",
    warehouses: "China (Guangzhou, Yiwu) + partner hubs",
    shopifyIntegration: "api",
    features: {
      productImport: true,
      inventorySync: true,
      orderSync: true,
      qcInspection: true,
      brandedPackaging: true,
      globalShipping: true,
      shopifyApp: false,
      apiAccess: true,
    },
    pros: [
      "Strong QC and branded packaging options",
      "Personal sourcing agent support",
      "Good for custom product requests",
    ],
    cons: [
      "No official Shopify App Store listing",
      "Best suited for merchants comfortable with agent workflows",
    ],
    homepageImage: "/images/agents/etdropship-homepage.png",
    logoImage: "/images/agents/etdropship-logo.png",
    brandColor: "#0f766e",
  },
  {
    id: "cjdropshipping",
    name: "CJ Dropshipping",
    website: "https://www.cjdropshipping.com",
    tagline: "All-in-one dropshipping platform with global warehouses",
    description:
      "CJ Dropshipping offers product sourcing, warehousing, print-on-demand, and a native Shopify app with automated order sync.",
    bestFor: "High-volume stores needing multi-warehouse fulfillment and POD",
    pricing: "Free to join; pay per order + optional VIP plans",
    warehouses: "China, US, EU, and more",
    shopifyIntegration: "native-app",
    features: {
      productImport: true,
      inventorySync: true,
      orderSync: true,
      qcInspection: true,
      brandedPackaging: true,
      globalShipping: true,
      shopifyApp: true,
      apiAccess: true,
    },
    pros: [
      "Official Shopify app with broad feature set",
      "Large product catalog and global warehouses",
      "Print-on-demand and customization",
    ],
    cons: [
      "Learning curve for advanced features",
      "Shipping times vary by warehouse selection",
    ],
    homepageImage: "/images/agents/cjdropshipping-homepage.png",
    logoImage: "/images/agents/cjdropshipping-logo.png",
    brandColor: "#f97316",
  },
  {
    id: "zendrop",
    name: "Zendrop",
    website: "https://www.zendrop.com",
    tagline: "US-focused fulfillment with fast shipping positioning",
    description:
      "Zendrop targets US merchants with vetted suppliers, faster domestic shipping options, and a streamlined Shopify integration experience.",
    bestFor: "US stores prioritizing faster delivery and curated US/EU suppliers",
    pricing: "Free, Pro, and Plus subscription tiers",
    warehouses: "US, China, and global partners",
    shopifyIntegration: "native-app",
    features: {
      productImport: true,
      inventorySync: true,
      orderSync: true,
      qcInspection: false,
      brandedPackaging: true,
      globalShipping: true,
      shopifyApp: true,
      apiAccess: false,
    },
    pros: [
      "Strong US shipping story",
      "Clean product import UX",
      "Good for beginners moving beyond AliExpress",
    ],
    cons: [
      "Premium features require paid plans",
      "Catalog smaller than mega-marketplaces",
    ],
    homepageImage: "/images/agents/zendrop-homepage.png",
    logoImage: "/images/agents/zendrop-logo.png",
    brandColor: "#6366f1",
  },
  {
    id: "spocket",
    name: "Spocket",
    website: "https://www.spocket.co",
    tagline: "US & EU suppliers for faster delivery",
    description:
      "Spocket connects Shopify stores with US and European suppliers, emphasizing faster shipping and branded invoicing.",
    bestFor: "Brands selling to US/EU customers who want local supplier options",
    pricing: "Subscription plans from Starter to Empire",
    warehouses: "US, EU suppliers",
    shopifyIntegration: "native-app",
    features: {
      productImport: true,
      inventorySync: true,
      orderSync: true,
      qcInspection: false,
      brandedPackaging: true,
      globalShipping: true,
      shopifyApp: true,
      apiAccess: false,
    },
    pros: [
      "US/EU supplier focus",
      "Branded invoicing",
      "Popular with Shopify beginners",
    ],
    cons: [
      "Higher product costs vs China sourcing",
      "Subscription required for scaling",
    ],
    homepageImage: "/images/agents/spocket-homepage.png",
    logoImage: "/images/agents/spocket-logo.png",
    brandColor: "#7c3aed",
  },
  {
    id: "dsers",
    name: "DSers",
    website: "https://www.dsers.com",
    tagline: "AliExpress dropshipping automation for Shopify",
    description:
      "DSers is one of the most-installed AliExpress dropshipping apps, known for bulk order placement and supplier mapping.",
    bestFor: "Budget-conscious stores sourcing primarily from AliExpress",
    pricing: "Free and paid plans",
    warehouses: "AliExpress supplier network",
    shopifyIntegration: "native-app",
    features: {
      productImport: true,
      inventorySync: true,
      orderSync: true,
      qcInspection: false,
      brandedPackaging: false,
      globalShipping: true,
      shopifyApp: true,
      apiAccess: false,
    },
    pros: [
      "Huge AliExpress catalog access",
      "Bulk order processing",
      "Long track record on Shopify",
    ],
    cons: [
      "Longer shipping from China",
      "Less QC/branding than agent models",
    ],
    homepageImage: "/images/agents/dsers-homepage.png",
    logoImage: "/images/agents/dsers-logo.png",
    brandColor: "#2563eb",
  },
  {
    id: "autods",
    name: "AutoDS",
    website: "https://www.autods.com",
    tagline: "Multi-supplier automation & product research",
    description:
      "AutoDS automates product imports, price/stock monitoring, and order fulfillment across AliExpress, Amazon, and more.",
    bestFor: "Automation-heavy sellers testing multiple supplier channels",
    pricing: "Tiered plans by product count and orders",
    warehouses: "Multi-supplier (AliExpress, US suppliers, etc.)",
    shopifyIntegration: "native-app",
    features: {
      productImport: true,
      inventorySync: true,
      orderSync: true,
      qcInspection: false,
      brandedPackaging: false,
      globalShipping: true,
      shopifyApp: true,
      apiAccess: true,
    },
    pros: [
      "Strong automation and monitoring",
      "Supports multiple marketplaces",
      "Good for scaling SKU count",
    ],
    cons: [
      "Can feel complex for first-time sellers",
      "Quality varies by supplier source",
    ],
    homepageImage: "/images/agents/autods-homepage.png",
    logoImage: "/images/agents/autods-logo.png",
    brandColor: "#059669",
  },
];

export function getAgentById(id: string): DropshippingAgent | undefined {
  return DROPSHIPPING_AGENTS.find((agent) => agent.id === id);
}
