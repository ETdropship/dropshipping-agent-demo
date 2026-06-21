import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/workflow", label: "Workflow Demo" },
  { href: "/guide", label: "System Guide" },
  { href: "/agents", label: "Agents" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white">
            SD
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Shopify Dropshipping Agent Auth Demo
            </p>
            <p className="text-xs text-slate-500">System design + agent guide</p>
          </div>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/ETdropship/dropshipping-agent-demo"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 hidden rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-700 sm:inline-block"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
