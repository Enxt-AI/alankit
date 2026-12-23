"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  ShieldCheck,
  Building2,
  FileCheck2,
  CheckCircle2,
  CreditCard,
  Clock,
} from "lucide-react";
import { Header } from "@/components/header";
import { getProfile, initialsOf, type UserProfile } from "@/lib/auth";

type AnyRecord = Record<string, unknown>;
type KycRow = {
  label: string;
  value: string;
  badge?: string;
  copyable?: boolean;
};
type KycDoc = {
  id?: string;
  docType?: string;
  docExtension?: string;
  docLink?: string;
  status?: string;
  fetchedAt?: string;
  expiresAt?: string | null;
};

const DOC_TITLES: Record<string, string> = {
  AADHAAR: "Aadhaar",
  PANCR: "PAN Card",
  DIGILOCKER_PDF: "DigiLocker Document",
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

function asObject(value: unknown): AnyRecord | null {
  let parsed = value;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return null;
    }
  }
  return parsed && typeof parsed === "object" && !Array.isArray(parsed)
    ? (parsed as AnyRecord)
    : null;
}

function statusLabel(status: unknown) {
  const value = text(status);
  if (!value) return "";
  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatDate(value: unknown) {
  const raw = text(value);
  if (!raw) return "";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatBoId(value: string) {
  const bo = value.replace(/\s+/g, "");
  return bo.length === 16 ? `${bo.slice(0, 8)}-${bo.slice(8)}` : bo;
}

function maskAadhaar(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 4) return value;
  return `XXXX-XXXX-${digits.slice(-4)}`;
}

function depositoryOf(demat: AnyRecord | null) {
  const explicit = text(demat?.depository).toUpperCase();
  if (explicit === "NSDL" || explicit === "CDSL") return explicit;
  const dpId = text(demat?.dpId).toUpperCase();
  if (/^IN\d{6}$/.test(dpId)) return "NSDL";
  if (/^\d{8}$/.test(dpId)) return "CDSL";
  return "";
}

function docTitle(doc: KycDoc) {
  const type = text(doc.docType).toUpperCase();
  return DOC_TITLES[type] || statusLabel(type) || "Document";
}

function docLinkUsable(doc: KycDoc) {
  const link = text(doc.docLink);
  const status = text(doc.status).toUpperCase();
  if (!link || status === "EXPIRED" || status === "FAILED") return false;
  if (doc.expiresAt && Date.parse(doc.expiresAt) <= Date.now()) return false;
  return true;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getProfile()
      .then((data) => {
        if (active) setProfile(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load your profile."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const handleCopy = (key: string, value: string) => {
    if (!value) return;
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  if (loading && !profile) {
    return (
      <>
        <Header />
        <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
          <p role="status" className="p-6 text-sm text-zinc-500">
            Loading your profile…
          </p>
        </main>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <Header />
        <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700"
          >
            <span>{error || "Unable to load your profile."}</span>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError(null);
                setReloadKey((key) => key + 1);
              }}
              className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              Retry
            </button>
          </div>
        </main>
      </>
    );
  }

  const kycData = asObject(profile.kycData) || {};
  const kycStatus = text(profile.kycStatus).toUpperCase();
  const kycVerified = kycStatus === "VERIFIED";
  const kycStatusLabel = statusLabel(kycStatus) || "Pending";

  const panDetails = asObject(kycData.panDetails) || {};
  const aadhaarDetails = asObject(kycData.aadhaarDetails) || {};
  const digitapDetails = asObject(kycData.digitapDetails) || {};
  const lookup = asObject(kycData.alankitLookup) || {};
  const pan = text(panDetails.pan) || text(lookup.pan) || text(kycData.pan);
  const aadhaarRaw =
    text(aadhaarDetails.aadhaar) || text(digitapDetails.maskedAdharNumber);
  const dob = formatDate(kycData.dob || panDetails.dob || aadhaarDetails.dob);

  const kycRows: KycRow[] = [];
  if (pan) {
    kycRows.push({
      label: "PAN Number",
      value: pan,
      badge: kycVerified || panDetails.verified ? "Verified" : undefined,
      copyable: true,
    });
  }
  if (aadhaarRaw) {
    kycRows.push({ label: "Aadhaar (Masked)", value: maskAadhaar(aadhaarRaw) });
  }
  if (dob) kycRows.push({ label: "Date of Birth", value: dob });

  const demat = asObject(profile.dematData);
  const dematBo = text(demat?.accountNumber);
  const dematDpId = text(demat?.dpId);
  const dematClientId = text(demat?.clientId);
  const dematHolder = text(demat?.name);
  const hasDemat = Boolean(demat && (dematBo || dematDpId || dematClientId));
  const depository = hasDemat ? depositoryOf(demat) : "";
  const dematVerified = text(profile.dematStatus).toUpperCase() === "VERIFIED";
  const dematStatusLabel = statusLabel(profile.dematStatus) || "Pending";
  const dematPan = text(demat?.panNumber) || pan;

  const bankData = asObject(profile.bankData);
  const kycBank = asObject(kycData.bankDetails);
  const bank =
    bankData && Object.keys(bankData).length > 0 ? bankData : kycBank;
  const bankAccountNumber = text(bank?.accountNumber) || text(bank?.accNo);
  const bankIfsc = text(bank?.ifsc);
  const bankName = text(bank?.bankName);
  const bankBranch = text(bank?.branchName) || text(bank?.branch);
  const bankHolder =
    text(bank?.accountHolder) ||
    text(bank?.benificiaryName) ||
    text(bank?.beneficiaryName);
  const bankMicr = text(bank?.micr);
  const bankType = text(bank?.accountType);
  const bankUpi = text(bank?.upiId);
  const hasBank = Boolean(
    bank && (bankAccountNumber || bankIfsc || bankName)
  );
  const bankVerified = text(profile.bankStatus).toUpperCase() === "VERIFIED";
  const bankStatusLabel = statusLabel(profile.bankStatus) || "Pending";

  const docs = Array.isArray(profile.kycDocuments)
    ? (profile.kycDocuments as KycDoc[])
    : [];

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ======== LEFT COLUMN: User Overview, Detail KYC, Compliance Card & Account Summary ======== */}
          <div className="border-b border-zinc-100 p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
            {/* Investor Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-[#1E2433] text-sm font-bold text-white">
                  {initialsOf(profile.fullName)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-base font-semibold text-zinc-900 leading-tight">
                      {profile.fullName || "Account"}
                    </h1>
                    {kycVerified ? (
                      <CheckCircle2 className="size-4 text-[#22C55E]" />
                    ) : (
                      <Clock className="size-4 text-amber-500" />
                    )}
                  </div>
                  <p className="text-xs text-zinc-400">
                    KYC {kycStatusLabel}
                  </p>
                </div>
              </div>

              {profile.clientId && (
                <span className="rounded-lg border border-zinc-200/80 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                  {profile.clientId}
                </span>
              )}
            </div>

            {/* Primary Contact + Status */}
            <div className="mt-5">
              {dematBo ? (
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold tracking-tight text-zinc-900">
                    {formatBoId(dematBo)}
                  </span>
                  {depository && (
                    <span
                      className={`text-xs font-semibold ${
                        dematVerified ? "text-emerald-600" : "text-amber-600"
                      }`}
                    >
                      ▲ {depository} {dematVerified ? "Active" : dematStatusLabel}
                    </span>
                  )}
                </div>
              ) : (
                <div className="text-sm font-medium text-zinc-500">
                  Demat account not linked
                </div>
              )}
              {(profile.phone || profile.email) && (
                <p className="mt-1 text-xs text-zinc-400">
                  Contact{" "}
                  {profile.phone && (
                    <span className="font-medium text-zinc-700">
                      {profile.phone}
                    </span>
                  )}
                  {profile.phone && profile.email && " • "}
                  {profile.email && (
                    <span className="font-medium text-zinc-700">
                      {profile.email}
                    </span>
                  )}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            {dematBo && (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => handleCopy("top-bo", dematBo)}
                  className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#F1F5F9] text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-200/70 cursor-pointer"
                >
                  {copiedKey === "top-bo" ? (
                    <>
                      <Check className="size-3.5 text-emerald-600" />
                      Copied Demat ID
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 text-zinc-500" />
                      Copy Demat ID
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Detail KYC Identity */}
            <div className="mt-7">
              <h2 className="text-sm font-semibold text-zinc-900">
                KYC Identity Details
              </h2>
              {kycRows.length > 0 ? (
                <div className="mt-3 divide-y divide-zinc-100 text-xs">
                  {kycRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between py-2.5"
                    >
                      <span className="text-zinc-500">{row.label}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-zinc-900">
                          {row.value}
                        </span>
                        {row.badge && (
                          <span className="text-[11px] font-medium text-emerald-600">
                            ✓ {row.badge}
                          </span>
                        )}
                        {row.copyable && (
                          <button
                            type="button"
                            onClick={() => handleCopy(row.label, row.value)}
                            className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                            title={`Copy ${row.label}`}
                          >
                            {copiedKey === row.label ? (
                              <Check className="size-3 text-emerald-600" />
                            ) : (
                              <Copy className="size-3" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-zinc-400">
                  No KYC identity details available yet.
                </p>
              )}
              {!kycVerified && (
                <Link
                  href="/kyc?returnUrl=%2Fprofile"
                  className="mt-3 inline-block text-xs font-medium text-[#2563EB] hover:underline"
                >
                  Complete KYC
                </Link>
              )}
            </div>
          </div>

          {/* ======== RIGHT COLUMN: Demat Account Data, Bank Account Info & Verified Documents ======== */}
          <div className="flex flex-col justify-between p-6 lg:col-span-8">
            <div className="space-y-7">
              {/* 1. DEMAT ACCOUNT DATA SECTION */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-zinc-800" />
                    <h2 className="text-sm font-semibold text-zinc-900">
                      Demat Account Data
                    </h2>
                  </div>
                </div>

                {hasDemat ? (
                  <div className="mt-4 rounded-xl border border-zinc-200/80 bg-[#F8FAFC]/50 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-[#1E2433] text-[10px] font-bold text-white">
                          {depository || "DP"}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-zinc-900">
                            {depository
                              ? `${depository} Demat Account`
                              : "Demat Account"}
                          </h3>
                          {dematHolder && (
                            <p className="text-xs text-zinc-400">
                              Account Holder: {dematHolder}
                            </p>
                          )}
                        </div>
                      </div>

                      <span
                        className={`rounded-lg px-3 py-1 text-xs font-semibold border ${
                          dematVerified
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                            : "bg-amber-50 text-amber-700 border-amber-200/60"
                        }`}
                      >
                        {dematVerified ? "✓ Verified" : dematStatusLabel}
                      </span>
                    </div>

                    {/* 3-Column Demat Numbers */}
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-zinc-100 bg-white p-3.5">
                        <span className="text-[11px] text-zinc-400">
                          DP ID (Depository Participant)
                        </span>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-sm font-bold text-zinc-900">
                            {dematDpId || "—"}
                          </span>
                          {dematDpId && (
                            <button
                              type="button"
                              onClick={() => handleCopy("dpid", dematDpId)}
                              className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                            >
                              {copiedKey === "dpid" ? (
                                <Check className="size-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl border border-zinc-100 bg-white p-3.5">
                        <span className="text-[11px] text-zinc-400">
                          Client ID / Beneficiary ID
                        </span>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-sm font-bold text-zinc-900">
                            {dematClientId || "—"}
                          </span>
                          {dematClientId && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy("clientid", dematClientId)
                              }
                              className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                            >
                              {copiedKey === "clientid" ? (
                                <Check className="size-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="rounded-xl border border-zinc-100 bg-white p-3.5">
                        <span className="text-[11px] text-zinc-400">
                          Full 16-Digit Demat BO ID
                        </span>
                        <div className="mt-1 flex items-center justify-between">
                          <span
                            className={`text-sm font-bold ${
                              dematBo ? "text-emerald-600" : "text-zinc-900"
                            }`}
                          >
                            {dematBo || "—"}
                          </span>
                          {dematBo && (
                            <button
                              type="button"
                              onClick={() => handleCopy("fullbo", dematBo)}
                              className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                            >
                              {copiedKey === "fullbo" ? (
                                <Check className="size-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {dematPan && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                        <span>
                          Linked PAN:{" "}
                          <strong className="font-semibold text-zinc-800">
                            {dematPan}
                          </strong>
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-dashed border-zinc-200 p-5 text-xs text-zinc-500">
                    No demat account linked yet.
                    {!kycVerified && (
                      <Link
                        href="/kyc?returnUrl=%2Fprofile"
                        className="ml-2 font-medium text-[#2563EB] hover:underline"
                      >
                        Complete KYC
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* 2. BANK ACCOUNT INFORMATION SECTION */}
              <div className="border-t border-zinc-100 pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="size-4 text-zinc-800" />
                    <h2 className="text-sm font-semibold text-zinc-900">
                      Linked Bank Account Information
                    </h2>
                  </div>
                </div>

                {hasBank && bank ? (
                  <div className="mt-4 grid grid-cols-1 gap-4">
                    <div className="rounded-xl border border-zinc-200/80 bg-white p-4 shadow-2xs">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-9 items-center justify-center rounded-lg bg-[#F8FAFC] border border-zinc-200/70 text-zinc-800">
                            <CreditCard className="size-4" />
                          </div>
                          <div>
                            <h3 className="text-xs font-bold text-zinc-900">
                              {bankName || "Bank Account"}
                            </h3>
                            {bankBranch && (
                              <p className="text-[11px] text-zinc-400">
                                {bankBranch}
                              </p>
                            )}
                          </div>
                        </div>

                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold border ${
                            bankVerified
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                              : "bg-amber-50 text-amber-700 border-amber-200/60"
                          }`}
                        >
                          {bankVerified ? "✓ Verified" : bankStatusLabel}
                        </span>
                      </div>

                      <div className="mt-3 divide-y divide-zinc-100 text-xs">
                        {bankHolder && (
                          <div className="flex items-center justify-between py-2">
                            <span className="text-zinc-400">
                              Account Holder
                            </span>
                            <span className="font-semibold text-zinc-900">
                              {bankHolder}
                            </span>
                          </div>
                        )}
                        {bankAccountNumber && (
                          <div className="flex items-center justify-between py-2">
                            <span className="text-zinc-400">
                              Account Number
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-zinc-900">
                                {bankAccountNumber}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy("bank-account", bankAccountNumber)
                                }
                                className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                              >
                                {copiedKey === "bank-account" ? (
                                  <Check className="size-3 text-emerald-600" />
                                ) : (
                                  <Copy className="size-3" />
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                        {bankIfsc && (
                          <div className="flex items-center justify-between py-2">
                            <span className="text-zinc-400">
                              IFSC &amp; MICR Code
                            </span>
                            <span className="font-semibold text-zinc-900">
                              {bankIfsc}
                              {bankMicr ? ` • ${bankMicr}` : ""}
                            </span>
                          </div>
                        )}
                        {(bankType || bankUpi) && (
                          <div className="flex items-center justify-between py-2">
                            <span className="text-zinc-400">
                              Type &amp; UPI ID
                            </span>
                            <span className="font-semibold text-zinc-900">
                              {[bankType, bankUpi].filter(Boolean).join(" • ")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-dashed border-zinc-200 p-5 text-xs text-zinc-500">
                    No bank account linked yet.
                    {!kycVerified && (
                      <Link
                        href="/kyc?returnUrl=%2Fprofile"
                        className="ml-2 font-medium text-[#2563EB] hover:underline"
                      >
                        Complete KYC
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 3. DOCUMENT GRID */}
            <div className="mt-8 border-t border-zinc-100 pt-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="size-4 text-zinc-800" />
                  <h3 className="text-sm font-semibold text-zinc-900">
                    KYC &amp; Demat Documents
                  </h3>
                </div>
                {docs.length > 0 && (
                  <span className="text-xs font-medium text-zinc-500">
                    {docs.length} document{docs.length === 1 ? "" : "s"}
                  </span>
                )}
              </div>

              {docs.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                  {docs.map((doc, index) => {
                    const status = text(doc.status).toUpperCase();
                    const ok = ["FETCHED", "VERIFIED", "APPROVED"].includes(
                      status
                    );
                    const link = docLinkUsable(doc) ? text(doc.docLink) : "";
                    const extension = text(doc.docExtension).toUpperCase();
                    const subtitle = [text(doc.docType), extension]
                      .filter(Boolean)
                      .join(" • ");
                    const date = formatDate(doc.fetchedAt);
                    return (
                      <div
                        key={doc.id || `${text(doc.docType)}-${index}`}
                        className="flex flex-col justify-between rounded-xl border border-zinc-200/70 bg-white p-3.5 transition-all hover:border-zinc-300"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`flex size-7 items-center justify-center rounded-full ${
                              ok
                                ? "bg-emerald-50 text-emerald-600"
                                : "bg-amber-50 text-amber-600"
                            }`}
                          >
                            <CheckCircle2 className="size-4" />
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                              ok
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            ▲ {statusLabel(doc.status) || "Fetched"}
                          </span>
                        </div>

                        <div className="mt-3">
                          <p className="text-xs font-bold text-zinc-900">
                            {docTitle(doc)}
                          </p>
                          {subtitle && (
                            <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                              {subtitle}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2 text-[10px] text-zinc-400">
                          <span>{date}</span>
                          {link && (
                            <a
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-zinc-700 hover:text-zinc-900"
                            >
                              Open ↗
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-zinc-200 p-5 text-xs text-zinc-500">
                  No KYC documents available yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
