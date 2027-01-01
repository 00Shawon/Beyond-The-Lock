'use client';

import React, { useState, useEffect, useRef } from "react";
import { CHAPTERS } from "@/data/studyData";

export function Masthead({ lang, setLang, onOpenReceipts }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#14191F]/10 bg-[#F6F3EC]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#14191F]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0E5A5A] text-[11px] text-white"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.6">
              <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
          </span>
          <span className="font-serif-editorial text-base font-semibold">Beyond the Lock</span>
          <span className="hidden font-mono-archival text-[10px] uppercase tracking-widest text-[#4A525C] sm:inline">
            · KU 2022
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenReceipts("T1")}
            className="rounded-full border border-[#14191F]/20 bg-white/60 px-3 py-1.5 font-mono-archival text-[11px] font-medium text-[#14191F] transition hover:border-[#0E5A5A] hover:text-[#0E5A5A]"
          >
            {lang === "en" ? "Data & Receipts" : "ডেটা ও রিসিট"}
          </button>
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "bn" : "en")}
            aria-label={lang === "en" ? "Switch language to Bangla" : "Switch language to English"}
            className="rounded-full bg-[#14191F] px-3.5 py-1.5 font-mono-archival text-[11px] font-medium text-[#F6F3EC] transition hover:bg-[#0E5A5A]"
          >
            {lang === "en" ? "EN | বাংলা" : "বাংলা | EN"}
          </button>
        </div>
      </div>
    </header>
  );
}

export function FloatingChapterPill({ lang, activeId, viewedIds, scrollPct }) {
  const [mapOpen, setMapOpen] = useState(false);
  const mapTriggerRef = useRef(null);
  const mapDialogRef = useRef(null);

  useEffect(() => {
    if (!mapOpen) return;

    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(
      mapDialogRef.current?.querySelectorAll(selector) || []
    );
    focusable[0]?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMapOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      const items = Array.from(
        mapDialogRef.current?.querySelectorAll(selector) || []
      );
      if (!items.length) {
        e.preventDefault();
        mapDialogRef.current?.focus();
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
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mapTriggerRef.current?.focus();
    };
  }, [mapOpen]);

  const currentIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeId)
  );
  const current = CHAPTERS[currentIdx] || CHAPTERS[0];
  const prev = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const next = currentIdx < CHAPTERS.length - 1 ? CHAPTERS[currentIdx + 1] : null;

  const jumpTo = (id) => {
    setMapOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <nav
        aria-label={lang === "en" ? "Story chapter navigation" : "অধ্যায় নেভিগেশন"}
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
      >
        <div className="relative overflow-hidden rounded-full border border-[#14191F]/20 bg-[#14191F]/95 px-2 py-1.5 text-[#F6F3EC] shadow-lg backdrop-blur-md">
          {/* Hairline reading progress bar */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] bg-[#5EEAD4] transition-all duration-150"
            style={{ width: `${Math.min(100, Math.max(2, scrollPct))}%` }}
          />
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && jumpTo(prev.id)}
              aria-label={lang === "en" ? "Previous act" : "আগের অধ্যায়"}
              className="rounded-full px-2 py-1 font-mono-archival text-xs transition hover:bg-white/10 disabled:opacity-30"
            >
              ↑
            </button>

            <button
              ref={mapTriggerRef}
              type="button"
              onClick={() => setMapOpen((o) => !o)}
              aria-haspopup="dialog"
              aria-expanded={mapOpen}
              className="flex items-center gap-2 rounded-full px-2.5 py-1 text-left transition hover:bg-white/10"
            >
              <span className="font-mono-archival text-[11px] text-[#5EEAD4]">
                {current.num} / 06
              </span>
              <span className="max-w-[165px] truncate text-xs font-medium sm:max-w-[230px]">
                {current.title[lang]}
              </span>
              <span className="text-[10px] opacity-70">{mapOpen ? "▴" : "▾"}</span>
            </button>

            <button
              type="button"
              disabled={!next}
              onClick={() => next && jumpTo(next.id)}
              aria-label={lang === "en" ? "Next act" : "পরের অধ্যায়"}
              className="rounded-full px-2 py-1 font-mono-archival text-xs transition hover:bg-white/10 disabled:opacity-30"
            >
              ↓
            </button>
          </div>
        </div>
      </nav>

      {/* Story Map Drawer */}
      {mapOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-4 sm:items-center"
          onClick={() => setMapOpen(false)}
          ref={mapDialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-map-title"
          tabIndex={-1}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#14191F]/15 bg-[#F6F3EC] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#14191F]/15 pb-3">
              <div>
                <p className="font-mono-archival text-[10px] uppercase tracking-widest text-[#0E5A5A]">
                  {lang === "en" ? "Story Map · ~9 Min Total" : "গল্পের মানচিত্র · মোট ~৯ মিনিট"}
                </p>
                <h2 id="story-map-title" className="font-serif-editorial text-xl font-semibold">
                  {lang === "en" ? "Jump to any act" : "যেকোনো অধ্যায়ে যান"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMapOpen(false)}
                className="rounded-full border border-[#14191F]/20 px-2.5 py-1 font-mono-archival text-xs hover:bg-[#14191F]/5"
              >
                Esc ×
              </button>
            </div>

            <ol className="space-y-1.5">
              {CHAPTERS.map((ch) => {
                const isActive = ch.id === activeId;
                const isViewed = viewedIds.includes(ch.id);
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(ch.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                        isActive
                          ? "bg-[#0E5A5A] text-white"
                          : "hover:bg-[#14191F]/5"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono-archival text-xs ${
                            isActive ? "text-[#99F6E4]" : "text-[#0E5A5A]"
                          }`}
                        >
                          {ch.num}
                        </span>
                        <div>
                          <div className="text-sm font-medium">{ch.title[lang]}</div>
                          <div
                            className={`font-mono-archival text-[10px] ${
                              isActive ? "text-white/75" : "text-[#4A525C]"
                            }`}
                          >
                            {ch.layer[lang]} · {ch.readTime[lang]}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-archival text-xs">
                        {isViewed ? "✓" : "→"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
