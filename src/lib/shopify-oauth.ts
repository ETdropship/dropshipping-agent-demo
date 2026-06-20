import { cookies } from "next/headers";

const SHOPIFY_SCOPES = [
  "read_products",
  "write_products",
  "read_orders",
  "write_orders",
  "read_inventory",
  "write_inventory",
].join(",");

export type OAuthState = {
  shop: string;
  agentId: string;
  nonce: string;
};

export function normalizeShopDomain(shop: string): string {
  const trimmed = shop.trim().toLowerCase();
  if (!trimmed) return "";
  if (trimmed.endsWith(".myshopify.com")) return trimmed;
  return `${trimmed.replace(/\.myshopify\.com$/, "")}.myshopify.com`;
}

export function isValidShopDomain(shop: string): boolean {
  return /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(shop);
}

export function buildShopifyAuthorizeUrl(params: {
  shop: string;
  clientId: string;
  redirectUri: string;
  state: string;
}): string {
  const url = new URL(`https://${params.shop}/admin/oauth/authorize`);
  url.searchParams.set("client_id", params.clientId);
  url.searchParams.set("scope", SHOPIFY_SCOPES);
  url.searchParams.set("redirect_uri", params.redirectUri);
  url.searchParams.set("state", params.state);
  return url.toString();
}

export function encodeOAuthState(state: OAuthState): string {
  return Buffer.from(JSON.stringify(state)).toString("base64url");
}

export function decodeOAuthState(value: string): OAuthState | null {
  try {
    const parsed = JSON.parse(
      Buffer.from(value, "base64url").toString("utf8"),
    ) as OAuthState;
    if (!parsed.shop || !parsed.agentId || !parsed.nonce) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function setDemoSessionCookie(payload: {
  shop: string;
  agentId: string;
  accessToken: string;
}) {
  const cookieStore = await cookies();
  cookieStore.set(
    "demo_session",
    Buffer.from(JSON.stringify(payload)).toString("base64url"),
    {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60,
    },
  );
}

export async function getDemoSession():
  Promise<{ shop: string; agentId: string; accessToken: string } | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get("demo_session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}
