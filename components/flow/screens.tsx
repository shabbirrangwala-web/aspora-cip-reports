"use client";

import { CheckCircle, Loader2, AlertCircle, ShieldCheck, Smartphone, FileText, Camera, User, Globe, Building2, CreditCard, FileCheck, Clock } from "lucide-react";
import { Body, PageTitle, DataRow, InfoBox, Badge } from "./Shell";

/* ─── 1. Welcome ─── */
export function WelcomeScreen({ name }: { name: string }) {
  return (
    <Body>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-6">
          <ShieldCheck size={36} className="text-white" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Aspora × Alpaca</p>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3 leading-tight">
          Open your global<br />investment account
        </h1>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed max-w-xs">
          Invest in US stocks and ETFs from the UAE. Powered by Alpaca Securities, regulated by FINRA & SIPC.
        </p>
        <div className="w-full space-y-3 text-left">
          {[
            { icon: "🛡️", text: "Identity verified in minutes" },
            { icon: "📋", text: "Compliant KYC & AML screening" },
            { icon: "📈", text: "Access to 10,000+ US securities" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3">
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium text-gray-700">{item.text}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-6">Getting started for: <strong className="text-gray-600">{name}</strong></p>
      </div>
    </Body>
  );
}

/* ─── 2. Country selection ─── */
export function CountryScreen() {
  return (
    <Body>
      <PageTitle label="Step 1 of 5" title="Where do you live?" subtitle="We tailor your account opening to your country of residence." />
      <div className="space-y-3">
        <div className="border-2 border-black bg-black/5 rounded-2xl px-5 py-4 flex items-center gap-4">
          <span className="text-3xl">🇦🇪</span>
          <div>
            <p className="font-bold text-gray-900">United Arab Emirates</p>
            <p className="text-xs text-gray-500">Dubai · Abu Dhabi · Sharjah</p>
          </div>
          <div className="ml-auto w-5 h-5 rounded-full bg-black flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
        {["🇬🇧 United Kingdom", "🇸🇬 Singapore", "🇮🇳 India"].map((c) => (
          <div key={c} className="border border-gray-200 rounded-2xl px-5 py-4 flex items-center gap-4 opacity-40">
            <span className="text-2xl">{c.split(" ")[0]}</span>
            <p className="font-medium text-gray-700">{c.split(" ").slice(1).join(" ")}</p>
          </div>
        ))}
      </div>
      <InfoBox>
        <strong>UAE residents</strong> can verify their identity instantly using <strong>UAE PASS</strong> — the government digital identity platform.
      </InfoBox>
    </Body>
  );
}

/* ─── 3. Verify method ─── */
export function VerifyMethodScreen() {
  return (
    <Body>
      <PageTitle label="Step 2 of 5" title="How would you like to verify your identity?" subtitle="UAE residents can use the government-issued digital identity." />
      <div className="space-y-3 mb-6">
        <div className="border-2 border-black bg-black/5 rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <Smartphone size={16} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900">UAE PASS</p>
              <p className="text-xs text-green-700 font-semibold">✓ Recommended · Instant</p>
            </div>
            <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </div>
          <p className="text-xs text-gray-500 ml-11">Link your UAE PASS account for instant government-verified identity.</p>
        </div>
        {[
          { icon: Camera, label: "Emirates Face Recognition (EFR)", sub: "Biometric face scan via UAE PASS" },
          { icon: CreditCard, label: "Emirates ID Card", sub: "Scan your physical Emirates ID" },
          { icon: FileText, label: "Passport", sub: "Upload passport photo page" },
        ].map((m) => (
          <div key={m.label} className="border border-gray-200 rounded-2xl px-5 py-4 flex items-center gap-3 opacity-50">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <m.icon size={16} className="text-gray-500" />
            </div>
            <div>
              <p className="font-medium text-gray-800 text-sm">{m.label}</p>
              <p className="text-xs text-gray-400">{m.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <InfoBox>
        🔐 Your identity data is fetched directly from UAE PASS. Aspora never stores your Emirates ID number permanently.
      </InfoBox>
    </Body>
  );
}

/* ─── 4. UAEPass Auth ─── */
export function UAEPassScreen() {
  return (
    <Body>
      <PageTitle label="Step 2 of 5" title="Connecting to UAE PASS" subtitle="Authenticate with your UAE PASS app to share your identity details securely." />
      <div className="flex flex-col items-center py-6">
        <div className="w-40 h-40 rounded-3xl border-2 border-gray-900 flex flex-col items-center justify-center mb-6 bg-white shadow-lg">
          <div className="grid grid-cols-5 gap-1 mb-2">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className={`w-4 h-4 rounded-sm ${
                  [0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,7,12,17].includes(i)
                    ? "bg-gray-900"
                    : "bg-white"
                }`}
              />
            ))}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Scan in UAE PASS app</p>
        </div>
        <p className="text-sm text-gray-500 text-center mb-6 max-w-xs">
          Open the <strong>UAE PASS</strong> app on your phone and scan the QR code to authenticate.
        </p>
        <div className="w-full border border-dashed border-gray-300 rounded-2xl p-4 text-center">
          <p className="text-xs text-gray-400">— or authenticate via SMS —</p>
          <div className="mt-3 bg-gray-50 rounded-xl px-4 py-3">
            <p className="text-xs text-gray-500">OTP sent to <strong>+971 50 *** *567</strong></p>
            <div className="flex gap-2 justify-center mt-2">
              {["7", "2", "4", "9", "1", "8"].map((d, i) => (
                <div key={i} className="w-9 h-11 border-2 border-gray-300 rounded-lg flex items-center justify-center font-bold text-gray-800 text-lg bg-white">
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <ShieldCheck size={14} />
        <span>Secured by UAE PASS · TRA certified · ISO 27001</span>
      </div>
    </Body>
  );
}

/* ─── 5. Identity Verified ─── */
export function VerifiedScreen({ method = "UAE PASS" }: { method?: string }) {
  return (
    <Body>
      <div className="flex flex-col items-center justify-center min-h-[65vh] text-center">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle size={48} className="text-green-600" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Verified</p>
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Identity confirmed</h1>
        <p className="text-sm text-gray-500 max-w-xs">
          Your identity has been verified via <strong>{method}</strong>. Your details have been securely fetched.
        </p>
        <div className="mt-8 w-full bg-green-50 border border-green-200 rounded-2xl p-4 text-left">
          {[
            "Full name retrieved",
            "Date of birth confirmed",
            "Emirates ID verified",
            "Address on record",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 py-1.5">
              <CheckCircle size={15} className="text-green-600 shrink-0" />
              <span className="text-sm text-green-800 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </Body>
  );
}

/* ─── 6. Review details ─── */
export function ReviewDetailsScreen({
  firstName,
  lastName,
  dob,
  nationality,
  documentNumber,
  address,
}: {
  firstName: string;
  lastName: string;
  dob: string;
  nationality: string;
  documentNumber: string;
  address: string;
}) {
  return (
    <Body>
      <PageTitle
        label="Step 3 of 5"
        title="Is everything correct?"
        subtitle="Fetched from your Emirates ID via UAE PASS. Edit anything that's incorrect."
      />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        <DataRow label="First name" value={firstName} />
        <DataRow label="Last name" value={lastName} />
        <DataRow label="Date of birth" value={dob} />
        <DataRow label="Nationality" value={nationality} />
        <DataRow label="Emirates ID number" value={documentNumber} />
        <DataRow label="Residential address" value={address} />
      </div>
      <InfoBox>
        These details are pre-filled from UAE PASS. Your Emirates ID number is used as your tax identifier with Alpaca Securities.
      </InfoBox>
    </Body>
  );
}

/* ─── 7. Tax ─── */
export function TaxScreen({ taxId }: { taxId: string }) {
  return (
    <Body>
      <PageTitle label="Step 3 of 5" title="Tax identification" subtitle="Required for US securities reporting under FATCA." />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        <DataRow label="Tax identifier type" value="UAE Emirates ID (OTHER)" />
        <DataRow label="Tax identifier" value={taxId} />
        <DataRow label="Country of tax residence" value="United Arab Emirates" />
      </div>
      <InfoBox>
        <strong>Why is this required?</strong><br />
        As a non-US investor, the IRS requires your tax identifier to report dividend income and capital gains. UAE does not issue personal tax IDs — your Emirates ID is used instead. This is a legal requirement under FATCA.
      </InfoBox>
    </Body>
  );
}

/* ─── 8. Contact ─── */
export function ContactScreen({ email, phone }: { email: string; phone: string }) {
  return (
    <Body>
      <PageTitle label="Step 3 of 5" title="Contact details" subtitle="Required by Alpaca Securities to open and manage your account." />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        <DataRow label="Email address" value={email} />
        <DataRow label="Phone number" value={phone} />
      </div>
      <InfoBox>
        Your email is used for account notifications and regulatory communications. Your phone is required for two-factor authentication and account security.
      </InfoBox>
    </Body>
  );
}

/* ─── 9. Employment & Income ─── */
export function EmploymentScreen({ employer, income }: { employer: string; income: string }) {
  return (
    <Body>
      <PageTitle label="Step 4 of 5" title="Employment & income" subtitle="Required for AML risk assessment and account suitability." />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        <DataRow label="Employment status" value="Employed (full-time)" />
        <DataRow label="Employer" value={employer} />
        <DataRow label="Job title" value="Senior Manager" />
        <DataRow label="Annual income" value={income} />
        <DataRow label="Source of funds" value="Employment income" />
        <DataRow label="Intended initial deposit" value="USD 5,000 – 25,000" />
      </div>
      <InfoBox>
        This information is used to assess the suitability of investment products and comply with UAE and US anti-money laundering regulations.
      </InfoBox>
    </Body>
  );
}

/* ─── 10. Trading experience ─── */
export function TradingScreen() {
  return (
    <Body>
      <PageTitle label="Step 4 of 5" title="Investment experience" subtitle="Helps us ensure products are suitable for your knowledge level." />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        <DataRow label="Investment experience" value="3–5 years" />
        <DataRow label="Asset classes traded" value="Equities, ETFs" />
        <DataRow label="Risk tolerance" value="Moderate" />
        <DataRow label="Investment objective" value="Long-term growth" />
        <DataRow label="Annual trading frequency" value="10–25 trades per year" />
        <DataRow label="Leverage / margin use" value="No" />
      </div>
      <InfoBox>
        Investment experience is assessed to ensure regulatory suitability under SEC and FINRA requirements for non-US investors.
      </InfoBox>
    </Body>
  );
}

/* ─── 11. Disclosures ─── */
export function DisclosuresScreen() {
  return (
    <Body>
      <PageTitle label="Step 4 of 5" title="Regulatory disclosures" subtitle="Required by Alpaca Securities under FINRA and SEC regulations." />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        {[
          { label: "Are you a control person of a publicly traded company?", value: "No" },
          { label: "Are you affiliated with or employed by FINRA or a stock exchange?", value: "No" },
          { label: "Are you a politically exposed person (PEP)?", value: "No" },
          { label: "Does an immediate family member hold a PEP position?", value: "No" },
        ].map((d) => (
          <div key={d.label} className="px-4 py-3 flex items-start justify-between gap-4">
            <span className="text-xs text-gray-600 leading-relaxed flex-1">{d.label}</span>
            <span className="text-xs font-bold text-gray-900 shrink-0">{d.value}</span>
          </div>
        ))}
      </div>
      <InfoBox>
        All disclosures are submitted to Alpaca Securities as part of your account application and are subject to regulatory review.
      </InfoBox>
    </Body>
  );
}

/* ─── 12. Background check running ─── */
type CheckResult = "clear" | "consider";

export function BackgroundCheckScreen({
  checkResults,
  isIdentityScenario,
}: {
  checkResults: Record<string, CheckResult>;
  isIdentityScenario?: boolean;
}) {
  const checks = isIdentityScenario
    ? [
        { key: "doc_quality", label: "Document image quality", sub: "Resolution, clarity, and completeness" },
        { key: "face_match", label: "Facial biometric match", sub: "Comparing selfie to document photo" },
        { key: "doc_auth", label: "Document authenticity", sub: "Visual and digital tampering checks" },
        { key: "identity", label: "Identity verification", sub: "Name, DOB, address cross-check" },
      ]
    : [
        { key: "ofac", label: "OFAC sanctions screening", sub: "US Treasury Office of Foreign Assets Control" },
        { key: "pep", label: "Politically exposed persons", sub: "PEP screening across global databases" },
        { key: "aml", label: "AML watchlists", sub: "Anti-money laundering global watchlists" },
        { key: "adverse", label: "Adverse media", sub: "Financial crime & regulatory news" },
      ];

  const hasConsider = Object.values(checkResults).some((v) => v === "consider");

  return (
    <Body>
      <PageTitle
        label="Step 5 of 5"
        title={hasConsider ? "Review required" : "Background check complete"}
        subtitle={
          hasConsider
            ? "One or more checks require further review by our compliance team."
            : "All automated checks passed. No issues detected."
        }
      />
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        {checks.map((c) => {
          const result = checkResults[c.key] || "clear";
          return (
            <div key={c.key} className="flex items-center gap-3 px-4 py-4">
              <div className="shrink-0">
                {result === "clear" ? (
                  <CheckCircle size={22} className="text-green-600" />
                ) : (
                  <AlertCircle size={22} className="text-amber-500" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{c.label}</p>
                <p className="text-xs text-gray-500">{c.sub}</p>
              </div>
              <Badge result={result} />
            </div>
          );
        })}
      </div>
      {hasConsider && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-sm text-amber-800">
          <strong>Action required:</strong> Our compliance team will contact you within 1–2 business days to complete the review.
        </div>
      )}
      {!hasConsider && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-2xl text-sm text-green-800">
          <strong>All clear!</strong> Your background check passed successfully. Proceeding to agreements.
        </div>
      )}
    </Body>
  );
}

/* ─── 13a. Agreements ─── */
export function AgreementsScreen({ name, dob, taxId, address }: { name: string; dob: string; taxId: string; address: string }) {
  return (
    <Body>
      <PageTitle label="Step 5 of 5" title="Sign agreements" subtitle="Review and sign the following agreements to open your Alpaca account." />
      <div className="space-y-3 mb-5">
        {[
          { icon: FileText, title: "W-8BEN — Certificate of Foreign Status", detail: `Certifies that ${name} is a non-US person for US withholding tax purposes. DOB: ${dob}. Tax ID: ${taxId}.`, status: "Signed", color: "green" },
          { icon: FileCheck, title: "Customer Account Agreement", detail: "Governs the terms and conditions of your brokerage account with Alpaca Securities LLC.", status: "Signed", color: "green" },
          { icon: FileCheck, title: "Margin Agreement", detail: "Authorises Alpaca to extend margin credit. You understand margin involves risk of loss exceeding deposits.", status: "Signed", color: "green" },
          { icon: FileCheck, title: "ACH Transfer Agreement", detail: "Authorises Alpaca to initiate ACH debits and credits on your linked bank account.", status: "Signed", color: "green" },
        ].map((a) => (
          <div key={a.title} className="border border-gray-200 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                <a.icon size={16} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-gray-900 leading-tight">{a.title}</p>
                  <span className="shrink-0 text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">{a.status}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{a.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <InfoBox>
        IP address: 192.168.1.10 · Signed: {new Date("2025-12-01T09:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
      </InfoBox>
    </Body>
  );
}

/* ─── 13b. EDD Questions ─── */
export function EDDScreen({ name }: { name: string }) {
  return (
    <Body>
      <PageTitle label="Step 5 of 5" title="Enhanced Due Diligence" subtitle="Our compliance team requires additional information to complete your application." />
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl mb-5 text-sm text-amber-800">
        <strong>Watchlist match detected.</strong> Your name has returned a potential match on our watchlist screening. This does not mean you have done anything wrong — we just need to confirm your identity.
      </div>
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        <DataRow label="Full legal name" value={name} />
        <DataRow label="Current employer" value="Emirates Investment Authority" />
        <DataRow label="Role / position" value="Senior Manager — Asset Management" />
        <DataRow label="Nature of match" value="Name similarity — PEP adjacent, adverse media" />
        <DataRow label="Declaration" value="I confirm I am not a PEP, sanctioned individual, or listed on any watchlist." />
        <DataRow label="Supporting documents uploaded" value="Bank statement (3 months), Employment letter" />
      </div>
      <InfoBox>
        Your responses and supporting documents have been submitted to the Aspora compliance team for manual review. You will be contacted within 1–2 business days.
      </InfoBox>
    </Body>
  );
}

/* ─── 13c. Identity Review ─── */
export function IdentityReviewScreen({ name }: { name: string }) {
  return (
    <Body>
      <PageTitle label="Step 5 of 5" title="Document re-submission" subtitle="We need clearer images to complete your identity verification." />
      <div className="p-4 bg-red-50 border border-red-200 rounded-2xl mb-5 text-sm text-red-800">
        <strong>Image quality issue.</strong> Your document photo and selfie did not meet our minimum quality thresholds. Please re-upload clearer images.
      </div>
      <div className="border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100 mb-5">
        {[
          { label: "Face comparison score", value: "75 / 100 (min. required: 80)", flag: true },
          { label: "Visual authenticity score", value: "40 / 100 (min. required: 70)", flag: true },
          { label: "Document image quality", value: "Consider — resolution insufficient", flag: true },
          { label: "Data comparison", value: "Consider — name, DOB, gender mismatch", flag: true },
        ].map((d) => (
          <div key={d.label} className="px-4 py-3 flex items-start justify-between gap-3">
            <span className="text-xs text-gray-600 leading-relaxed">{d.label}</span>
            <span className={`text-xs font-bold ${d.flag ? "text-amber-700" : "text-green-700"} text-right shrink-0 max-w-[160px]`}>{d.value}</span>
          </div>
        ))}
      </div>
      <div className="space-y-3 mb-5">
        {[
          { icon: CreditCard, label: "Emirates ID — front (re-upload)", done: true },
          { icon: CreditCard, label: "Emirates ID — back (re-upload)", done: true },
          { icon: Camera, label: "Selfie photo (re-upload)", done: true },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <item.icon size={16} className="text-gray-500" />
            </div>
            <span className="text-sm text-gray-700 flex-1">{item.label}</span>
            {item.done && <CheckCircle size={18} className="text-green-600" />}
          </div>
        ))}
      </div>
      <InfoBox>
        Documents submitted for {name}. Our compliance team will complete the review within 1–2 business days.
      </InfoBox>
    </Body>
  );
}

/* ─── 14. Account Approved ─── */
export function AccountApprovedScreen({ accountNumber, name }: { accountNumber: string; name: string }) {
  return (
    <Body>
      <div className="flex flex-col items-center justify-center min-h-[65vh] text-center">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle size={48} className="text-green-600" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Approved</p>
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Account opened!</h1>
        <p className="text-sm text-gray-500 max-w-xs mb-8">
          Welcome, {name.split(" ")[0]}. Your Aspora investment account is live and ready.
        </p>
        <div className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-5 text-left space-y-3">
          <DataRow label="Account number" value={accountNumber} />
          <DataRow label="Account type" value="Individual Brokerage (US Equities)" />
          <DataRow label="Status" value="Active" />
          <DataRow label="Currency" value="USD" />
          <DataRow label="Broker" value="Alpaca Securities LLC (FINRA / SIPC)" />
          <DataRow label="KYC result" value="✅ All Clear — Auto-approved" />
        </div>
      </div>
    </Body>
  );
}

/* ─── 14b/c. Manual Review ─── */
export function ManualReviewScreen({
  accountNumber,
  name,
  reason,
}: {
  accountNumber: string;
  name: string;
  reason: "watchlist" | "identity";
}) {
  return (
    <Body>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center mb-6">
          <Clock size={48} className="text-amber-600" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">Under Review</p>
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Application submitted</h1>
        <p className="text-sm text-gray-500 max-w-xs mb-8">
          {reason === "watchlist"
            ? "Your application is undergoing Enhanced Due Diligence review. We'll be in touch within 1–2 business days."
            : "Your re-submitted documents are under manual review. We'll be in touch within 1–2 business days."}
        </p>
        <div className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-5 text-left space-y-3">
          <DataRow label="Account number" value={accountNumber} />
          <DataRow label="Applicant" value={name} />
          <DataRow label="Account status" value="PENDING — Manual review" />
          <DataRow
            label="Review reason"
            value={reason === "watchlist" ? "⚠️ Watchlist Consider — EDD required" : "🪪 Identity Consider — Document re-review"}
          />
          <DataRow label="Estimated timeline" value="1–2 business days" />
          <DataRow label="Compliance contact" value="compliance@aspora.ae" />
        </div>
      </div>
    </Body>
  );
}
