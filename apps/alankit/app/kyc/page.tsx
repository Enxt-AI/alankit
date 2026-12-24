"use client";

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { Header } from '@/components/header';
import { fetchKycByPan, getKycStatus, refreshKyc, safeReturnUrl, type KycStatus } from '@/lib/kyc';

const OPEN_ACCOUNT_URL = 'https://openaccount.alankit.co.in/';

export default function KycPage() {
  const [pan, setPan] = useState('');
  const [status, setStatus] = useState<KycStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [returnUrl, setReturnUrl] = useState('/dashboard');
  const [changePan, setChangePan] = useState(false);
  const inFlight = useRef(false);
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;
    getKycStatus().then(value => { if (active) {
      setStatus(value);
      setReturnUrl(safeReturnUrl(new URLSearchParams(window.location.search).get('returnUrl')));
    } })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => {
      active = false;
      if (redirectTimer.current) clearTimeout(redirectTimer.current);
    };
  }, []);

  async function check(refresh = false) {
    if (inFlight.current) return;
    if (redirectTimer.current) {
      clearTimeout(redirectTimer.current);
      redirectTimer.current = null;
    }
    inFlight.current = true; setBusy(true); setError(''); setNotice('');
    try {
      const result = refresh ? await refreshKyc() : await fetchKycByPan(pan);
      setStatus(result);
      if (!refresh) setChangePan(false);
      if (result.state === 'NOT_FOUND' || result.state === 'PENDING') {
        const targetUrl = result.openAccountUrl || OPEN_ACCOUNT_URL;
        setNotice(
          result.state === 'NOT_FOUND'
            ? 'No Alankit KYC record was found for this PAN. Redirecting you to Alankit to complete KYC in 3 seconds…'
            : 'Your Alankit KYC is pending. Redirecting you to Alankit to complete KYC in 3 seconds…',
        );
        redirectTimer.current = setTimeout(() => {
          window.location.assign(targetUrl);
        }, 3000);
      } else if (result.state === 'ERROR') {
        setNotice('We could not fetch your KYC status right now. You can retry after 30 seconds or open Alankit KYC directly.');
      } else if (result.state === 'REVIEW_REQUIRED') {
        setNotice('Your KYC record needs manual review because your registered phone/email did not match. Please contact support.');
      }
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to check KYC.'); }
    finally { inFlight.current = false; setBusy(false); }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) { setError('Enter a valid PAN number.'); return; }
    void check();
  }

  return <><Header /><main className="mx-auto flex w-full max-w-md flex-col justify-center px-5 sm:px-6 py-4 min-h-[calc(100svh-56px)] md:min-h-[calc(100svh-64px)]">
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#2563EB]">Identity verification</p>
    <h1 className="mt-1.5 text-xl sm:text-2xl font-normal tracking-tight text-zinc-900">Complete your KYC</h1>
    <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-500">Enter your PAN to fetch your existing Alankit KYC. Verified KYC is required before buying stocks.</p>
    <div aria-hidden="true" className="mt-4 h-[3px] w-8 rounded-full bg-[#2563EB]/80" />
    <section className="mt-5 sm:mt-6 min-h-[184px]">
    {loading ? (
      <div role="status" aria-label="Checking your KYC status" className="animate-pulse">
        <div className="flex items-center justify-between gap-3">
          <div className="h-4 w-44 rounded bg-zinc-100" />
          <div className="h-3.5 w-24 rounded bg-zinc-100" />
        </div>
        <div className="mt-2.5 space-y-2">
          <div className="h-3.5 w-full rounded bg-zinc-100" />
          <div className="h-3.5 w-3/4 rounded bg-zinc-100" />
        </div>
        <div className="mt-3 divide-y divide-zinc-100 border-y border-zinc-100">
          <div className="flex h-9 items-center justify-between px-1">
            <div className="h-3.5 w-44 rounded bg-zinc-100" />
            <div className="size-4 rounded bg-zinc-100" />
          </div>
          <div className="flex h-9 items-center justify-between px-1">
            <div className="h-3.5 w-52 rounded bg-zinc-100" />
            <div className="size-4 rounded bg-zinc-100" />
          </div>
          <div className="flex h-9 items-center justify-between px-1">
            <div className="h-3.5 w-32 rounded bg-zinc-100" />
            <div className="size-4 rounded bg-zinc-100" />
          </div>
        </div>
      </div>
    ) : <>
      {error && <p role="alert" className="flex items-start gap-2 border-y border-zinc-100 py-3 text-[13px] text-rose-600"><span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-rose-500" />{error} {error === 'Please sign in to continue.' && <Link href="/login?returnUrl=%2Fkyc" className="underline underline-offset-2">Sign in</Link>}</p>}
      {notice && <div role="status" className="border-b border-zinc-100 pb-4">
        <p className="flex items-start gap-2 text-[13px] leading-relaxed text-zinc-600"><span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber-500" />{notice}</p>
        <div className="mt-2 divide-y divide-zinc-100 border-y border-zinc-100">
          {['NOT_FOUND', 'PENDING', 'ERROR'].includes(status?.state || '') && (
            <a href={status?.openAccountUrl || OPEN_ACCOUNT_URL} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center justify-between px-1 text-[12.5px] text-zinc-900 transition-colors hover:bg-zinc-50">Complete KYC on Alankit <ArrowUpRight className="size-3.5 text-zinc-400" strokeWidth={1.5} /></a>
          )}
          {status?.state === 'REVIEW_REQUIRED' && (
            <Link href="/support" className="flex h-9 items-center justify-between px-1 text-[12.5px] text-zinc-900 transition-colors hover:bg-zinc-50">Contact support <ArrowUpRight className="size-3.5 text-zinc-400" strokeWidth={1.5} /></Link>
          )}
          <Link href={returnUrl} className="flex h-9 items-center justify-between px-1 text-[12.5px] text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900">Go to dashboard <ArrowRight className="size-3.5 text-zinc-400" strokeWidth={1.5} /></Link>
        </div>
      </div>}
      {status?.state === 'VERIFIED' ? <>
        <div className="border-b border-zinc-100 pb-4">
          <p className="flex items-center gap-2 text-[13px] text-zinc-900"><span className="size-1.5 rounded-full bg-emerald-500" /> KYC verified</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-500">You can now buy stocks on Alankit.</p>
          <div className="mt-2 divide-y divide-zinc-100 border-y border-zinc-100">
            <Link href={returnUrl} className="flex h-9 items-center justify-between px-1 text-[12.5px] text-zinc-900 transition-colors hover:bg-zinc-50">Continue to dashboard <ArrowRight className="size-3.5 text-zinc-400" strokeWidth={1.5} /></Link>
          </div>
        </div>
      </> : <>
        {status?.canRefresh && !changePan && <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[13px] text-zinc-500">Saved PAN <span className="font-normal tracking-[0.12em] text-zinc-900 tabular-nums">{status.pan}</span></p>
            <p className="flex shrink-0 items-center gap-1.5 text-xs text-amber-700"><span className="size-1.5 rounded-full bg-amber-500" /> Action needed</p>
          </div>
          <div className="mt-2">
            {status.state === 'ERROR' && <p role="status" className="text-[13px] leading-relaxed text-zinc-500">Your PAN is saved. Try again in a bit — or finish KYC on Alankit and check again here.</p>}
            {status.state === 'REVIEW_REQUIRED' && <p role="status" className="text-[13px] leading-relaxed text-zinc-500">We couldn&apos;t link this KYC to your account. Please contact support to check your registered details.</p>}
            {['PENDING', 'NOT_FOUND'].includes(status.state) && <p role="status" className="text-[13px] leading-relaxed text-zinc-500">Your KYC is {status.state === 'NOT_FOUND' ? 'not found yet' : 'pending'}. Finish account opening with Alankit, then come back and check again.</p>}
            {status.state === 'FETCHING' && <p role="status" className="text-[13px] leading-relaxed text-zinc-500">A lookup was started. Give it a moment, then check again.</p>}
          </div>
          <div className="mt-2 divide-y divide-zinc-100 border-y border-zinc-100">
            {['NOT_FOUND', 'PENDING', 'ERROR'].includes(status.state) && (
              <a href={status.openAccountUrl || OPEN_ACCOUNT_URL} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center justify-between px-1 text-[12.5px] text-zinc-900 transition-colors hover:bg-zinc-50">
                Complete KYC with Alankit <ArrowUpRight className="size-3.5 text-zinc-400" strokeWidth={1.5} />
              </a>
            )}
            {status.state === 'REVIEW_REQUIRED' && <Link href="/support" className="flex h-9 items-center justify-between px-1 text-[12.5px] text-zinc-900 transition-colors hover:bg-zinc-50">Contact support <ArrowUpRight className="size-3.5 text-zinc-400" strokeWidth={1.5} /></Link>}
            <button disabled={busy} onClick={() => void check(true)} className="flex h-9 w-full items-center justify-between px-1 text-left text-[12.5px] text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 cursor-pointer">
              {busy ? 'Checking…' : 'I’ve completed KYC — check again'} <Check className="size-3.5 text-zinc-400" strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => setChangePan(true)} className="flex h-9 w-full items-center justify-between px-1 text-left text-[12.5px] text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer">
              Try a different PAN <ArrowRight className="size-3.5 text-zinc-300" strokeWidth={1.5} />
            </button>
          </div>
        </div>}
        {(!status?.canRefresh || changePan) && <form onSubmit={submit}>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="pan" className="text-[13px] text-zinc-900">PAN number</label>
            <div className="flex items-center gap-3">
              {status?.canRefresh && (
                <button type="button" onClick={() => setChangePan(false)} className="text-xs text-zinc-400 transition-colors hover:text-zinc-900 cursor-pointer">
                  Use saved ({status.pan})
                </button>
              )}
              <span className="text-xs text-zinc-400 tabular-nums">{pan.length}/10</span>
            </div>
          </div>
          <input id="pan" name="pan" required maxLength={10} pattern="[A-Z]{5}[0-9]{4}[A-Z]" autoComplete="off" spellCheck={false} value={pan} disabled={busy} onChange={event => setPan(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="ABCDE1234F" className="mt-1 block h-10 w-full border-0 border-b border-zinc-200 bg-transparent px-0 text-[15px] uppercase tracking-[0.25em] text-zinc-900 placeholder:text-zinc-300 outline-none transition-colors focus:border-[#2563EB] focus:ring-0 disabled:opacity-60" />
          <p className="mt-2 text-xs leading-5 text-zinc-400">By continuing, you consent to Alankit retrieving and saving your KYC details for your account.</p>
          <div className="mt-2 divide-y divide-zinc-100 border-y border-zinc-100">
            <button disabled={busy || pan.length !== 10} className="group flex h-9 w-full items-center justify-between px-1 text-left text-[12.5px] text-zinc-900 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer">
              {busy ? 'Fetching KYC…' : pan.length === 10 ? 'Fetch my KYC' : 'Enter your 10-character PAN'} <ArrowRight className={`size-3.5 transition-colors ${busy || pan.length !== 10 ? "text-zinc-300" : "text-[#2563EB]"}`} strokeWidth={1.75} />
            </button>
          </div>
        </form>}
      </>}
    </>}
    </section>
    <Link href="/stocks" className="mt-5 inline-block text-[13px] text-zinc-400 transition-colors hover:text-[#2563EB]">Continue browsing stocks</Link>
  </main></>;
}
