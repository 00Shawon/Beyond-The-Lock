'use client';

import React, { useEffect, useRef } from "react";
import { RECEIPTS } from "@/data/studyData";

export default function ResearchReceiptDrawer({ lang, activeKey, onSelectKey, onClose }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!activeKey) {
      if (wasOpenRef.current) previousFocusRef.current?.focus?.();
      wasOpenRef.current = false;
      return;
    }

    if (!wasOpenRef.current) {
      previousFocusRef.current = document.activeElement;
      wasOpenRef.current = true;
      closeBtnRef.current?.focus();
    }
  }, [activeKey]);

  if (!activeKey) return null;
  const receipt = RECEIPTS[activeKey] || RECEIPTS.T1;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      ref={dialogRef}
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
          return;
        }
        if (e.key !== "Tab") return;

        const selector =
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const items = Array.from(
          dialogRef.current?.querySelectorAll(selector) || []
        );
        if (!items.length) {
          e.preventDefault();
          dialogRef.current?.focus();
          return;
        }

        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-heading"
      tabIndex={-1}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col bg-[#F6F3EC] text-[#14191F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Stamp Bar */}
        <div className="flex items-center justify-between border-b border-[#14191F]/15 px-6 py-4">
          <div>
            <p className="font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#0E5A5A]">
              {lang === "en" ? "Archival Research Receipt · KU 2022" : "আর্কাইভাল রিসার্চ রিসিট · খুলনা বি. ২০২২"}
            </p>
            <p className="font-mono-archival text-[11px] text-[#4A525C]">
              {lang === "en" ? "How do we know? Exact table audit" : "তথ্যের উৎস ও সীমাবদ্ধতা যাচাই"}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#14191F]/25 px-3 py-1 font-mono-archival text-xs hover:bg-[#14191F] hover:text-white"
          >
            Esc ×
          </button>
        </div>

        {/* Table Tabs T1-T10 */}
        <div className="border-b border-dashed border-[#14191F]/20 bg-[#ECE7DC]/70 px-6 py-3">
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(RECEIPTS).map((k) => {
              const active = k === activeKey;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => onSelectKey(k)}
                  className={`rounded-full px-2.5 py-1 font-mono-archival text-[11px] font-medium transition ${
                    active
                      ? "bg-[#0E5A5A] text-white"
                      : "border border-[#14191F]/15 bg-white/70 text-[#14191F] hover:border-[#0E5A5A]"
                  }`}
                >
                  {k}
                </button>
              );
            })}
          </div>
        </div>

        {/* Receipt Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <div>
            <span className="inline-block rounded bg-[#14191F] px-2 py-0.5 font-mono-archival text-[10px] font-semibold text-[#5EEAD4]">
              {receipt.code}
            </span>
            <h3 id="receipt-heading" className="mt-2 font-serif-editorial text-2xl font-semibold">
              {receipt.title[lang]}
            </h3>
          </div>

          <div className="space-y-2 border-y border-dashed border-[#14191F]/25 py-4 text-xs">
            <div className="flex justify-between gap-4">
              <span className="font-mono-archival uppercase text-[#4A525C]">
                {lang === "en" ? "Sample" : "নমুনা"}
              </span>
              <span className="text-right font-medium">{receipt.sample[lang]}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="font-mono-archival uppercase text-[#4A525C]">
                {lang === "en" ? "Response Type" : "প্রশ্নের ধরন"}
              </span>
              <span className="text-right font-medium">{receipt.type[lang]}</span>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#0E5A5A]">
              {lang === "en" ? "Reported Values" : "মূল পরিসংখ্যান"}
            </h4>
            <ul className="space-y-2 rounded-xl border border-[#14191F]/10 bg-white/80 p-4 font-mono-archival text-xs">
              {receipt.values.map((v, idx) => (
                <li key={idx} className="border-b border-dashed border-[#14191F]/10 pb-2 last:border-0 last:pb-0">
                  {v}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#B45309]">
              {lang === "en" ? "Interpretation Limits" : "ব্যাখ্যার সীমাবদ্ধতা"}
            </h4>
            <ul className="space-y-2 text-xs leading-relaxed text-[#14191F]/85">
              {receipt.limits.map((lim, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-mono-archival text-[#B45309]">•</span>
                  <span>{lim[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Receipt Footer */}
        <div className="border-t border-[#14191F]/15 bg-[#ECE7DC]/70 px-6 py-3 font-mono-archival text-[10px] text-[#4A525C]">
          {lang === "en"
            ? "Source: S.M. Mehedi Hassan Shawon (Nov 2022), Khulna University. Aggregate data only; no individual tracing."
            : "উৎস: এস.এম. মেহেদী হাসান শাওন (নভেম্বর ২০২২), খুলনা বিশ্ববিদ্যালয়। কেবল aggregate ডেটা।"}
        </div>
      </aside>
    </div>
  );
}
