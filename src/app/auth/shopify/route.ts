import { NextRequest, NextResponse } from "next/server";
import { getAgentById } from "@/lib/agents";
import {
  buildShopifyAuthorizeUrl,
  encodeOAuthState,
  isValidShopDomain,
  normalizeShopDomain,
} from "@/lib/shopify-oauth";

export async function GET(request: NextRequest) {
  const shopInput = request.nextUrl.searchParams.get("shop") ?? "";
  const agentId = request.nextUrl.searchParams.get("agent") ?? "etdropship";
  const demoMode = request.nextUrl.searchParams.get("demo") !== "0";
  const shop = normalizeShopDomain(shopInput);
  const agent = getAgentById(agentId);

  if (!agent) {
    return NextResponse.redirect(new URL("/connect?error=unknown-agent", request.url));
  }

  if (!isValidShopDomain(shop)) {
    return NextResponse.redirect(new URL("/connect?error=invalid-shop", request.url));
  }

  const state = encodeOAuthState({
    shop,
    agentId,
    nonce: crypto.randomUUID(),
  });

  const redirectUri = new URL("/auth/callback", request.url).toString();
  const clientId = process.env.SHOPIFY_API_KEY ?? "demo-client-id";

  if (demoMode || !process.env.SHOPIFY_API_KEY) {
    const callback = new URL("/auth/callback", request.url);
    callback.searchParams.set("code", "demo-auth-code");
    callback.searchParams.set("shop", shop);
    callback.searchParams.set("state", state);
    callback.searchParams.set("demo", "1");
    return NextResponse.redirect(callback);
  }

  const authorizeUrl = buildShopifyAuthorizeUrl({
    shop,
    clientId,
    redirectUri,
    state,
  });

  return NextResponse.redirect(authorizeUrl);
}
