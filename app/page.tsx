import Link from "next/link";

const scenarios = [
  {
    href: "/scenario/happy",
    label: "Scenario 1 — Happy Flow",
    customer: "Khalid Saeed Al-Mansoori",
    account: "280862283",
    status: "All Clear",
    badgeClass: "bg-green-100 text-green-800 border-green-300",
    dotClass: "bg-green-500",
    desc: "All KYC checks pass. Document, identity, photo, and watchlist results are all clear.",
  },
  {
    href: "/scenario/watchlist",
    label: "Scenario 2 — Watchlist Consider",
    customer: "Priya Arjun Nair",
    account: "282976320",
    status: "Watchlist Consider",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
    dotClass: "bg-amber-500",
    desc: "Watchlist check returns consider — adverse media, PEP, and monitored lists flagged. Document and identity checks are clear.",
  },
  {
    href: "/scenario/identity",
    label: "Scenario 3 — Identity Consider",
    customer: "Mohammed Jamal Al-Rashidi",
    account: "282306517",
    status: "Identity Consider",
    badgeClass: "bg-red-100 text-red-800 border-red-300",
    dotClass: "bg-red-500",
    desc: "Document and photo quality issues trigger consider — face comparison score 75, visual authenticity score 40. Watchlist is clear.",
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
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">CIP Scenario Reports</h1>
          <p className="text-gray-500 text-sm">
            Full API payload documentation for each KYC scenario. Open a report and use{" "}
            <strong>File → Print → Save as PDF</strong> to export.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {scenarios.map((s) => (
            <Link key={s.href} href={s.href} className="block group">
              <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-2 h-2 rounded-full ${s.dotClass}`} />
                      <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{s.label}</span>
                    </div>
                    <p className="font-bold text-gray-900 text-base">{s.customer}</p>
                    <p className="text-xs text-gray-500 mb-2">Account #{s.account}</p>
                    <p className="text-sm text-gray-600">{s.desc}</p>
                  </div>
                  <span className={`shrink-0 text-xs font-bold px-2 py-1 rounded-full border ${s.badgeClass}`}>
                    {s.status}
                  </span>
                </div>
                <div className="mt-3 text-xs font-semibold text-black group-hover:underline">
                  Open Report →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-10">
          Aspora · Alpaca Broker API Sandbox · CIP Results Reference
        </p>
      </div>
    </main>
  );
}
