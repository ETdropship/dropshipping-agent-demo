# Shopify Dropshipping Agent Guide

**How dropshipping agent systems are designed, integrated with Shopify, and run day to day.**

This is not a production app. It is an open-source **field guide** for merchants and developers who want to understand what happens *after* you click "Install" on a supplier app—or when you work with a China sourcing agent like [ETdropship](https://etdropship.com).

<p align="center">
  <a href="#what-this-repo-is-for">What it's for</a> ·
  <a href="#system-architecture">Architecture</a> ·
  <a href="#order-lifecycle">Order lifecycle</a> ·
  <a href="#how-merchants-actually-run-it">Merchant playbook</a> ·
  <a href="#featured-agents">Agents</a> ·
  <a href="#optional-install-demo">Install demo</a>
</p>

---

## What this repo is for

### The problem with "OAuth demos"

A fake authorize button does not help anyone choose or operate a dropshipping agent. Real value is in understanding:

| Question | Why it matters |
|---|---|
| Who are the actors? | Merchant, Shopify, agent, customer—each owns different data |
| What modules must exist? | Catalog, SKU mapping, inventory, orders, QC, tracking |
| App vs agent model? | CJ/Zendrop/DSers vs ETdropship-style sourcing are different ops |
| What breaks in production? | Unmapped SKUs, stale inventory, missing tracking write-back |
| How do you go live safely? | Sample orders, mapping sheets, daily unfulfilled checks |

**This repo answers those questions first.** The OAuth UI at `/connect` is a small appendix that shows what Shopify app installation looks like—it is simulated by default and does not fulfill orders.

### Who might read this

- **Shopify merchants** evaluating dropshipping agents
- **Developers** building supplier integrations and need a reference architecture
- **Ops teams** setting up SKU mapping and fulfillment workflows
- **Content/SEO** — structured guide with agent comparisons and homepage screenshots

---

## System architecture

### Four actors

```
┌─────────────┐     ┌─────────────┐     ┌──────────────────┐     ┌─────────────┐
│  Customer   │────►│  Merchant   │────►│     Shopify      │────►│    Agent    │
│  buys       │     │  sets price │     │  orders/pay      │     │  fulfills   │
└─────────────┘     └─────────────┘     └──────────────────┘     └─────────────┘
                           ▲                      │                      │
                           └──────────────────────┴──────────────────────┘
                                    tracking & support loop
```

| Actor | Responsibility |
|---|---|
| **Merchant** | Product selection, pricing, marketing, customer support |
| **Shopify** | Storefront, checkout, order records, app permissions |
| **Dropshipping agent** | Sourcing, inventory, picking, QC, packing, shipping |
| **Customer** | Pays, receives parcel, may return or complain |

### Integration layer (the part most people miss)

Between Shopify and the agent, you need software or ops that handles:

1. **OAuth / install** — get access token *(this repo's demo stops here by default)*
2. **Product import** — agent SKU → Shopify product/variant IDs
3. **Inventory sync** — supplier stock → Shopify inventory levels
4. **Order routing** — `orders/paid` → agent OMS
5. **Fulfillment write-back** — tracking number → Shopify fulfillment API
6. **Exception handling** — unmapped SKUs, address errors, split shipments

### Two integration models

| | **Shopify App model** | **Agent + API / ops model** |
|---|---|---|
| **Examples** | CJ, Zendrop, DSers, Spocket, AutoDS | ETdropship, custom sourcing agents |
| **How it works** | Install from App Store; UI handles import & sync | Work with sourcing team; orders via dashboard/API/middleware |
| **Best for** | Self-serve, faster setup | QC, branding, custom products, negotiation |
| **Trade-off** | Less flexible for deep customization | More manual ops; integration varies |

---

## Core modules

Every serious dropshipping stack needs these—whether in code or spreadsheets:

| Module | Purpose | Typical failure |
|---|---|---|
| **Catalog & sourcing** | Find products, get quotes, samples | Wrong specs / images |
| **Listing sync** | Push to Shopify with mapped variants | Duplicate listings |
| **Inventory sync** | Prevent overselling | Stale stock during sales |
| **Order routing** | Push paid orders to agent | Unmapped SKU blocks ship |
| **QC & branding** | Inspect + custom packaging | Branding assets not at warehouse |
| **Fulfillment & tracking** | Ship + update Shopify | Tracking never written back |

Read the full breakdown on the site: run `npm run dev` → [/guide](http://localhost:3000/guide)

---

## Order lifecycle

End-to-end flow every merchant should understand:

```mermaid
sequenceDiagram
  participant M as Merchant
  participant S as Shopify
  participant A as Agent
  participant C as Customer

  M->>A: 1. Source product & get quote
  M->>S: 2. List product (mapped SKUs)
  C->>S: 3. Purchase
  S->>A: 4. Route paid order
  A->>A: 5. Pick, QC, pack
  A->>S: 6. Ship + tracking write-back
  C->>M: 7. Support / returns if needed
```

| Step | What happens |
|---|---|
| 1. Discover & source | Agent quotes cost, shipping, MOQ, sample time |
| 2. List on Shopify | Import or create product; map variant IDs |
| 3. Customer purchases | Shopify creates order; payment captured |
| 4. Route to agent | Webhook/API pushes order to agent OMS |
| 5. Pick, QC, pack | Warehouse ops; optional branded packaging |
| 6. Ship & sync tracking | Fulfillment marked in Shopify; customer notified |
| 7. Support & returns | Merchant + agent align on reship/refund policy |

---

## How merchants actually run it

### Before connecting anything

- Choose **app automation** vs **agent-led sourcing + QC**
- Define target countries, delivery time SLA, margin floor
- Confirm: auto order push? tracking write-back? return policy?

### During setup

- Import a **small test catalog** first—not 500 SKUs on day one
- Build **SKU mapping sheet**: Shopify variant ID ↔ agent SKU
- Place a **sample order** yourself; measure real delivery time
- Test inventory sync frequency against how fast SKUs sell out

### After go-live

- Monitor **unfulfilled orders** daily for the first two weeks
- Track **defect rate** and packaging quality—not just ad ROAS
- Document return alignment between your store policy and the agent

---

## Featured agents

Neutral overview with homepage screenshots. Always verify pricing and SLAs on official sites.

### 1. [ETdropship](https://etdropship.com) — China sourcing + QC + branded fulfillment

<p align="center">
  <a href="https://etdropship.com">
    <img src="docs/images/agents/etdropship-homepage.png" alt="ETdropship homepage" width="900" />
  </a>
</p>

**Model:** Agent + API / ops — hands-on sourcing, QC, custom packaging.

**Best for:** Brands that need private-label sourcing, quality control, and branded shipping from China.

**Website:** [etdropship.com](https://etdropship.com)

---

### 2. [CJ Dropshipping](https://www.cjdropshipping.com) — All-in-one platform + Shopify app

<p align="center">
  <a href="https://www.cjdropshipping.com">
    <img src="docs/images/agents/cjdropshipping-homepage.png" alt="CJ Dropshipping homepage" width="900" />
  </a>
</p>

**Model:** Shopify App — large catalog, multi-warehouse, POD.

**Website:** [cjdropshipping.com](https://www.cjdropshipping.com)

---

### 3. [Zendrop](https://www.zendrop.com)

<p align="center">
  <a href="https://www.zendrop.com">
    <img src="docs/images/agents/zendrop-homepage.png" alt="Zendrop homepage" width="900" />
  </a>
</p>

**Model:** Shopify App — US-focused fulfillment positioning.

---

### 4. [Spocket](https://www.spocket.co) · 5. [DSers](https://www.dsers.com) · 6. [AutoDS](https://www.autods.com)

See [/agents](http://localhost:3000/agents) or sections in the previous README commit for full write-ups and screenshots.

---

## Comparison table

| Agent | Model | Shopify app | API | QC | Branded packaging | Best for |
|---|---|---:|---:|---:|---:|---|
| [ETdropship](https://etdropship.com) | Agent + ops | — | ✅ | ✅ | ✅ | Sourcing + QC + branding |
| [CJ Dropshipping](https://www.cjdropshipping.com) | App | ✅ | ✅ | ✅ | ✅ | All-in-one + POD |
| [Zendrop](https://www.zendrop.com) | App | ✅ | — | — | ✅ | US shipping focus |
| [Spocket](https://www.spocket.co) | App | ✅ | — | — | ✅ | US/EU suppliers |
| [DSers](https://www.dsers.com) | App | ✅ | — | — | — | AliExpress automation |
| [AutoDS](https://www.autods.com) | App | ✅ | ✅ | — | — | Multi-supplier automation |

---

## Interactive workflow demo

The main on-site experience is **`/workflow`** — a click-through simulation with two panels:

| Panel | What you do |
|---|---|
| **Merchant client** (left) | Connect Shopify, approve quotes, import listings, see orders |
| **Agent ERP** (right) | Receive OMS orders, pick/QC/pack, generate shipping labels |
| **Event log** (bottom) | Watch fake webhooks and API calls in real time |

Seven steps: connect → source → import → customer order → route to ERP → warehouse → tracking sync.

```bash
npm install && npm run dev
# open http://localhost:3000/workflow
```

---

## Optional: install-only demo

The `/connect` route simulates Shopify's OAuth install screen. **Default = demo mode** (no real API calls).

```bash
git clone https://github.com/ETdropship/dropshipping-agent-demo.git
cd dropshipping-agent-demo
npm install
npm run dev
```

| Route | Purpose |
|---|---|
| `/workflow` | **Interactive walkthrough** (start here) |
| `/guide` | System design reference |
| `/agents` | Agent directory |
| `/connect` | OAuth install screen only (legacy appendix) |

To attempt real Shopify OAuth: add `SHOPIFY_API_KEY` + `SHOPIFY_API_SECRET` in `.env.local` and uncheck demo mode. You still won't get agent fulfillment—that requires the agent's own APIs.

---

## Project structure

```text
src/lib/system-guide.ts   # Architecture & lifecycle content
src/lib/agents.ts         # Agent comparison data
src/app/guide/            # System design page (main value)
src/app/agents/           # Agent directory
src/app/connect/          # OAuth install simulation (appendix)
docs/images/agents/       # Homepage screenshots for README
```

---

## License

MIT — see [LICENSE](LICENSE).

> **Disclaimer:** Open-source educational project by [ETdropship](https://etdropship.com). Not affiliated with Shopify. Other suppliers are listed for comparison only.
