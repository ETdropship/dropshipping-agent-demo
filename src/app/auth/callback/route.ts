import { NextRequest, NextResponse } from "next/server";
import { getAgentById } from "@/lib/agents";
import {
  decodeOAuthState,
  setDemoSessionCookie,
} from "@/lib/shopify-oauth";

async function exchangeCodeForToken(params: {
  shop: string;
  code: string;
}): Promise<string> {
  const apiKey = process.env.SHOPIFY_API_KEY;
  const apiSecret = process.env.SHOPIFY_API_SECRET;

  if (!apiKey || !apiSecret) {
    return `demo-token-${params.shop}`;
  }

  const response = await fetch(`https://${params.shop}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: apiKey,
      client_secret: apiSecret,
      code: params.code,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to exchange authorization code for access token.");
  }

  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) {
    throw new Error("Shopify did not return an access token.");
  }

  return data.access_token;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const shop = request.nextUrl.searchParams.get("shop");
  const stateRaw = request.nextUrl.searchParams.get("state");
  const isDemo = request.nextUrl.searchParams.get("demo") === "1";

  if (!code || !shop || !stateRaw) {
    return NextResponse.redirect(new URL("/connect?error=missing-oauth-params", request.url));
  }

  const state = decodeOAuthState(stateRaw);
  if (!state || state.shop !== shop) {
    return NextResponse.redirect(new URL("/connect?error=invalid-state", request.url));
  }

  const agent = getAgentById(state.agentId);
  if (!agent) {
    return NextResponse.redirect(new URL("/connect?error=unknown-agent", request.url));
  }

  try {
    const accessToken = isDemo
      ? `demo-token-${shop}`
      : await exchangeCodeForToken({ shop, code });

    await setDemoSessionCookie({
      shop,
      agentId: agent.id,
      accessToken,
    });

    const successUrl = new URL("/success", request.url);
    successUrl.searchParams.set("shop", shop);
    successUrl.searchParams.set("agent", agent.id);
    if (isDemo) successUrl.searchParams.set("demo", "1");
    return NextResponse.redirect(successUrl);
  } catch {
    return NextResponse.redirect(new URL("/connect?error=token-exchange-failed", request.url));
  }
}
