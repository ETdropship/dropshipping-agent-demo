import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { ConnectForm } from "@/components/connect-form";

export default function ConnectPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <Suspense fallback={<div className="text-slate-500">Loading connect form...</div>}>
          <ConnectForm />
        </Suspense>
      </main>
    </>
  );
}
