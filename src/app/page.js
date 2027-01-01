'use client';

import React, { useState, useEffect } from "react";
import {
  STUDY_META,
  CHAPTERS,
  EDITORIAL_LAYERS,
  EVIDENCE_BOUNDARIES,
  REFERENCES,
} from "@/data/studyData";
import { Masthead, FloatingChapterPill } from "@/components/StoryNavigation";
import HeroSimulator from "@/components/HeroSimulator";
import {
  SettingsPolicyExplorer,
  GenderBoundariesStage,
  SocialBoundaryExplorer,
  PlatformXRayStage,
  ReportedEffectsSection,
  ReflectionChecklist,
} from "@/components/DataVisuals";
import ResearchReceiptDrawer from "@/components/ResearchReceiptDrawer";

export default function BeyondTheLockPage() {
  const [lang, setLang] = useState("en");
  const [receiptKey, setReceiptKey] = useState(null);
  const [activeChapter, setActiveChapter] = useState("hero");
  const [viewedIds, setViewedIds] = useState(["hero"]);
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showRefs, setShowRefs] = useState(false);

  // Sync <html lang="en" | "bn">
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Track active chapter via IntersectionObserver & scroll percentage
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveChapter(id);
            setViewedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(STUDY_META.citationApa);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen pb-24 text-[#14191F]">
      <Masthead lang={lang} setLang={setLang} onOpenReceipts={setReceiptKey} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO: 3-State × 3-Lens Lock Experiment */}
        <HeroSimulator lang={lang} onOpenReceipts={setReceiptKey} />

        {/* INTERLUDE: Editorial Three-Layer Lens */}
        <section className="border-t border-[#14191F]/15 py-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono-archival text-[11px] uppercase tracking-widest text-[#0E5A5A]">
                {lang === "en" ? "Editorial Organizing Lens (Not an empirically tested model)" : "এডিটোরিয়াল কাঠামো (পরীক্ষিত গাণিতিক মডেল নয়)"}
              </p>
              <h2 className="mt-1 font-serif-editorial text-2xl font-semibold sm:text-3xl">
                {lang === "en"
                  ? "Privacy on Facebook unfolds across three connected layers"
                  : "ফেসবুকে প্রাইভেসি কাজ করে তিনটি সংযুক্ত স্তরে"}
              </h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {EDITORIAL_LAYERS.map((layer) => (
              <div
                key={layer.id}
                className="rounded-2xl border border-[#14191F]/10 bg-white/75 p-5"
              >
                <div className="flex items-center justify-between font-mono-archival text-[11px]">
                  <span className="font-semibold text-[#0E5A5A]">LAYER {layer.num}</span>
                  <span className="text-[#4A525C]">{layer.tables}</span>
                </div>
                <h3 className="mt-2 font-serif-editorial text-xl font-semibold">
                  {layer.title[lang]}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#B45309]">{layer.question[lang]}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A525C]">{layer.detail[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ACT 01: Settings vs. Policy */}
        <section id="act1" className="scroll-mt-20 border-t border-[#14191F]/15 py-16">
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#E3EFEF] px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#0E5A5A]">
              {lang === "en" ? "Act 01 · Layer 1 — Profile" : "অধ্যায় ০১ · স্তর ১ — প্রোফাইল"}
            </span>
            <h2 className="font-serif-editorial text-3xl font-semibold leading-tight sm:text-4xl">
              {lang === "en"
                ? "Almost everyone touched their settings. Far fewer read the policy."
                : "প্রায় সবাই সেটিংস বদলেছেন। কিন্তু পলিসি পড়েছেন অনেক কম মানুষ।"}
            </h2>
            <p className="text-sm leading-relaxed text-[#14191F]/80 sm:text-base">
              {lang === "en"
                ? "Using Facebook's privacy controls, understanding Meta's policy, and navigating frequent interface changes are three very different tasks."
                : "ফেসবুকের প্রাইভেসি কন্ট্রোল ব্যবহার করা, Meta-র পলিসি পড়া এবং ঘন ঘন বদলানো সেটিংস বোঝা—একই কাজ নয়।"}
            </p>
          </div>
          <SettingsPolicyExplorer lang={lang} onOpenReceipt={setReceiptKey} />
          <p className="mt-10 font-serif-editorial text-sm italic text-[#4A525C]">
            {lang === "en"
              ? "Students actively adjusted controls—but did everyone on campus draw the same boundary? ↓"
              : "শিক্ষার্থীরা সক্রিয়ভাবে সেটিংস বদলেছেন—কিন্তু ক্যাম্পাসের সবাই কি একই দেয়াল তুলেছিলেন? ↓"}
          </p>
        </section>

        {/* ACT 02: Same Campus, Different Boundaries */}
        <section id="act2" className="scroll-mt-20 border-t border-[#14191F]/15 py-16">
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#E3EFEF] px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#0E5A5A]">
              {lang === "en" ? "Act 02 · Layer 1 — Profile & Audience" : "অধ্যায় ০২ · স্তর ১ — প্রোফাইল ও অডিয়েন্স"}
            </span>
            <h2 className="font-serif-editorial text-3xl font-semibold leading-tight sm:text-4xl">
              {lang === "en"
                ? "Same campus, sharply different boundaries"
                : "একই ক্যাম্পাস, কিন্তু সীমানায় স্পষ্ট পার্থক্য"}
            </h2>
            <p className="text-sm leading-relaxed text-[#14191F]/80 sm:text-base">
              {lang === "en"
                ? "Step through the four evidence beats below—from overall profile choices to the crucial comparison of unlocked accounts."
                : "নিচের চারটি ধাপে দেখুন—সামগ্রিক প্রোফাইল স্ট্যাটাস থেকে শুরু করে শুধু unlocked প্রোফাইলের গুরুত্বপূর্ণ তুলনা।"}
            </p>
          </div>
          <GenderBoundariesStage lang={lang} onOpenReceipt={setReceiptKey} />
          <p className="mt-10 font-serif-editorial text-sm italic text-[#4A525C]">
            {lang === "en"
              ? "Profile controls filter out strangers. Next: what happens inside your own friends list? ↓"
              : "প্রোফাইল সেটিংস অচেনা মানুষকে বাইরে রাখে। এরপর: নিজের ফ্রেন্ডলিস্টের ভেতরে কী ঘটে? ↓"}
          </p>
        </section>

        {/* ACT 03: People & Networks */}
        <section id="act3" className="scroll-mt-20 border-t border-[#14191F]/15 py-16">
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#F8EBDC] px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#B45309]">
              {lang === "en" ? "Act 03 · Layer 2 — People & Networks" : "অধ্যায় ০৩ · স্তর ২ — মানুষ ও নেটওয়ার্ক"}
            </span>
            <h2 className="font-serif-editorial text-3xl font-semibold leading-tight sm:text-4xl">
              {lang === "en"
                ? "Privacy does not end with your friends list"
                : "ফ্রেন্ডলিস্টের তালাতেই প্রাইভেসি শেষ হয় না"}
            </h2>
            <p className="text-sm leading-relaxed text-[#14191F]/80 sm:text-base">
              {lang === "en"
                ? "A lock restricts strangers, yet students pointed to accepting unknown friends, trusting easily, mutual-friend overlap, unconsented sharing, and hacking."
                : "তালা অচেনা মানুষকে আটকায়, তবুও শিক্ষার্থীরা ঝুঁকি হিসেবে দেখিয়েছেন অচেনা ফ্রেন্ড অ্যাকসেপ্ট, সহজে বিশ্বাস, মিউচুয়াল ফ্রেন্ড, অনুমতি ছাড়া শেয়ার ও হ্যাকিংকে।"}
            </p>
          </div>
          <SocialBoundaryExplorer lang={lang} onOpenReceipt={setReceiptKey} />
          <p className="mt-10 font-serif-editorial text-sm italic text-[#4A525C]">
            {lang === "en"
              ? "Even if every friend respected your boundaries, one unseen layer still sits behind the screen. ↓"
              : "সব বন্ধু আপনার সীমানা মেনে চললেও পর্দার আড়ালে আরও একটি স্তর থেকে যায়। ↓"}
          </p>
        </section>

        {/* ACT 04: Dark Obsidian Break — Platform Behind the Profile */}
        <section
          id="act4"
          className="scroll-mt-20 my-6 rounded-3xl bg-[#12161B] px-5 py-16 text-[#F6F3EC] shadow-xl sm:px-10"
        >
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="inline-block rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#5EEAD4]">
              {lang === "en" ? "Act 04 · Layer 3 — Platform & Data" : "অধ্যায় ০৪ · স্তর ৩ — প্ল্যাটফর্ম ও ডেটা"}
            </span>
            <h2 className="font-serif-editorial text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {lang === "en"
                ? "The platform behind the profile"
                : "প্রোফাইলের আড়ালের প্ল্যাটফর্ম"}
            </h2>
            <p className="text-sm leading-relaxed text-white/75 sm:text-base">
              {lang === "en"
                ? "Drag or tap the X-Ray curtain to step past interface settings into how students perceived Facebook's commercial data practices."
                : "X-Ray পর্দাটি টেনে বা ট্যাপ করে দেখুন—সেটিংসের বাইরে প্ল্যাটফর্মের ডেটা ব্যবহার নিয়ে শিক্ষার্থীদের ধারণা কেমন ছিল।"}
            </p>
          </div>
          <PlatformXRayStage lang={lang} onOpenReceipt={setReceiptKey} />
        </section>

        {/* ACT 05: When Violations Become Personal */}
        <section id="act5" className="scroll-mt-20 py-16">
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-[#ECE7DC] px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#14191F]">
              {lang === "en" ? "Act 05 · Human Stakes" : "অধ্যায় ০৫ · ব্যক্তিগত প্রভাব"}
            </span>
            <h2 className="font-serif-editorial text-3xl font-semibold leading-tight sm:text-4xl">
              {lang === "en"
                ? "When privacy violations become personal"
                : "যখন প্রাইভেসি লঙ্ঘন ব্যক্তিগত হয়ে ওঠে"}
            </h2>
            <p className="text-sm leading-relaxed text-[#14191F]/80 sm:text-base">
              {lang === "en"
                ? "Privacy concerns extended beyond technical control. Respondents most frequently selected damaged trust and loss of prestige for themselves or acquaintances."
                : "প্রাইভেসি উদ্বেগ কেবল প্রযুক্তিগত নিয়ন্ত্রণে সীমাবদ্ধ ছিল না—শিক্ষার্থীরা সবচেয়ে বেশি উল্লেখ করেছেন বিশ্বাস ভাঙা ও সম্মানহানির প্রভাব।"}
            </p>
          </div>
          <ReportedEffectsSection lang={lang} onOpenReceipt={setReceiptKey} />
        </section>

        {/* ACT 06: Reflection, What We Still Don't Know, Citation & References */}
        <section id="act6" className="scroll-mt-20 border-t border-[#14191F]/15 py-16 space-y-14">
          <div>
            <div className="mb-8 max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-[#E3EFEF] px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#0E5A5A]">
                {lang === "en" ? "Act 06 · Reflection & Limits" : "অধ্যায় ০৬ · প্রতিফলন ও সীমাবদ্ধতা"}
              </span>
              <h2 className="font-serif-editorial text-3xl font-semibold leading-tight sm:text-4xl">
                {lang === "en"
                  ? "What students believed could protect them"
                  : "শিক্ষার্থীরা যা প্রতিরোধে সহায়ক মনে করেছেন"}
              </h2>
            </div>
            <ReflectionChecklist lang={lang} onOpenReceipt={setReceiptKey} />
          </div>

          {/* What We Know vs. What We Still Don't Know */}
          <div className="space-y-6 border-t border-[#14191F]/15 pt-12">
            <h2 className="font-serif-editorial text-2xl font-semibold sm:text-3xl">
              {lang === "en" ? "What this study tells us—and what we still don't know" : "এই গবেষণা যা জানায়—এবং যা এখনো অজানা"}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#0E5A5A]/25 bg-white/80 p-5">
                <h3 className="font-mono-archival text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                  {lang === "en" ? "What the study tells us" : "গবেষণা যা জানায়"}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#14191F]/85">
                  {EVIDENCE_BOUNDARIES.tellsUs.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono-archival text-[#0E5A5A]">✓</span>
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#B45309]/30 bg-white/80 p-5">
                <h3 className="font-mono-archival text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                  {lang === "en" ? "What it cannot tell us" : "যা এই গবেষণা বলতে পারে না"}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#14191F]/85">
                  {EVIDENCE_BOUNDARIES.cannotTellUs.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono-archival text-[#B45309]">×</span>
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3 Open Future Research Questions */}
            <div className="rounded-2xl border border-[#14191F]/12 bg-[#ECE7DC]/70 p-6">
              <h3 className="font-mono-archival text-xs font-semibold uppercase tracking-wider text-[#14191F]">
                {lang === "en" ? "Three questions for future participatory research" : "ভবিষ্যৎ গবেষণার তিনটি প্রশ্ন"}
              </h3>
              <ol className="mt-3 grid gap-4 md:grid-cols-3">
                {EVIDENCE_BOUNDARIES.futureQuestions.map((q, idx) => (
                  <li key={idx} className="rounded-xl bg-white/85 p-4 text-sm leading-relaxed">
                    <span className="block font-mono-archival text-xs font-semibold text-[#0E5A5A]">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 block">{q[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* APA 7 Citation & References */}
          <div className="space-y-4 border-t border-[#14191F]/15 pt-10">
            {/* <div className="rounded-2xl border border-[#14191F]/15 bg-white p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-archival text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                  APA 7 Citation
                </span>
                <button
                  type="button"
                  onClick={copyCitation}
                  className="rounded-full bg-[#14191F] px-4 py-1.5 font-mono-archival text-xs text-[#F6F3EC] transition hover:bg-[#0E5A5A]"
                >
                  {copied
                    ? lang === "en" ? "Copied ✓" : "কপি হয়েছে ✓"
                    : lang === "en" ? "Copy APA citation" : "APA সাইটেশন কপি করুন"}
                </button>
              </div>
              <p className="text-xs leading-relaxed text-[#14191F]/80">{STUDY_META.citationApa}</p>
            </div> */}

            <div>
              <button
                type="button"
                onClick={() => setShowRefs((s) => !s)}
                aria-expanded={showRefs}
                className="font-mono-archival text-xs font-semibold text-[#0E5A5A] underline"
              >
                {showRefs
                  ? lang === "en" ? "Hide all 14 manuscript references" : "১৪টি রেফারেন্স লুকান"
                  : lang === "en" ? "View all 14 manuscript references (APA 7)" : "থিসিসের ১৪টি রেফারেন্স দেখুন (APA 7)"}
              </button>
              {showRefs && (
                <ol className="mt-4 space-y-2 rounded-2xl border border-[#14191F]/10 bg-white/80 p-5 text-xs leading-relaxed text-[#14191F]/85">
                  {REFERENCES.map((ref, idx) => (
                    <li key={idx} className="pl-5 -indent-5">
                      {ref}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#14191F]/10 py-8 text-center font-mono-archival text-xs text-[#4A525C]">
        {STUDY_META.author} · {STUDY_META.affiliation[lang]} · {STUDY_META.date[lang]}
      </footer>

      <FloatingChapterPill
        lang={lang}
        activeId={activeChapter}
        viewedIds={viewedIds}
        scrollPct={scrollPct}
      />

      <ResearchReceiptDrawer
        lang={lang}
        activeKey={receiptKey}
        onSelectKey={setReceiptKey}
        onClose={() => setReceiptKey(null)}
      />
    </div>
  );
}
