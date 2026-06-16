import Link from "next/link";

const scenarios = [
  {
    flowHref: "/flow/happy",
    reportHref: "/scenario/happy",
    label: "Scenario 1 — Happy Flow",
    customer: "Khalid Saeed Al-Mansoori",
    account: "280862283",
    status: "All Clear",
    badgeClass: "bg-green-100 text-green-800 border-green-300",
    dotClass: "bg-green-500",
    screens: 14,
    desc: "All KYC checks pass. Document, identity, photo, and watchlist results are all clear. Account auto-approved.",
  },
  {
    flowHref: "/flow/watchlist",
    reportHref: "/scenario/watchlist",
    label: "Scenario 2 — Watchlist Consider",
    customer: "Priya Arjun Nair",
    account: "282976320",
    status: "Watchlist Consider",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
    dotClass: "bg-amber-500",
    screens: 14,
    desc: "Watchlist check returns consider — adverse media, PEP, and monitored lists flagged. Enhanced Due Diligence required.",
  },
  {
    flowHref: "/flow/identity",
    reportHref: "/scenario/identity",
    label: "Scenario 3 — Identity Consider",
    customer: "Mohammed Jamal Al-Rashidi",
    account: "282306517",
    status: "Identity Consider",
    badgeClass: "bg-red-100 text-red-800 border-red-300",
    dotClass: "bg-red-500",
    screens: 14,
    desc: "Document and photo quality trigger consider — face match score 75, visual authenticity score 40. Manual review required.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">Aspora</span>
            <span className="text-gray-400 mx-2">×</span>
            <span className="text-gray-600 text-sm">Alpaca Broker API</span>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">KYC Scenario Flows</h1>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Walk through each scenario screen by screen. Use <strong>Cmd+P → Save as PDF</strong> on each screen to capture the flow for Alpaca.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {scenarios.map((s) => (
            <div key={s.flowHref} className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-5 border-b border-gray-100">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${s.dotClass}`} />
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{s.label}</span>
                  </div>
                  <span className={`shrink-0 text-xs font-bold px-2 py-1 rounded-full border ${s.badgeClass}`}>
                    {s.status}
                  </span>
                </div>
                <p className="font-bold text-gray-900">{s.customer}</p>
                <p className="text-xs text-gray-400">Account #{s.account} · {s.screens} screens</p>
                <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 divide-x divide-gray-100">
                <Link
                  href={s.flowHref}
                  className="flex flex-col items-center py-4 px-3 hover:bg-gray-50 transition-colors group"
                >
                  <span className="text-2xl mb-1">📱</span>
                  <span className="text-xs font-bold text-gray-900 group-hover:underline">Step-by-step flow</span>
                  <span className="text-[10px] text-gray-400">Navigate screen by screen</span>
                </Link>
                <Link
                  href={s.reportHref}
                  className="flex flex-col items-center py-4 px-3 hover:bg-gray-50 transition-colors group"
                >
                  <span className="text-2xl mb-1">📄</span>
                  <span className="text-xs font-bold text-gray-900 group-hover:underline">API payload report</span>
                  <span className="text-[10px] text-gray-400">Full JSON — print to PDF</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-10">
          Aspora · Alpaca Broker API Sandbox · CIP Scenario Reference
        </p>
      </div>
    </main>
  );
}
