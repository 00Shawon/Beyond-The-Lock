'use client';

import React, { useState } from "react";
import { STUDY_META } from "@/data/studyData";

const MODE_COPY = {
  public: {
    badge: { en: "PUBLIC", bn: "PUBLIC" },
    statusLine: { en: "Open profile · 39.7% of sample (58/146)", bn: "উন্মুক্ত প্রোফাইল · নমুনার ৩৯.৭% (৫৮/১৪৬)" },
    coverBg: "from-[#2A4A5B] via-[#3A6578] to-[#56818F]",
    ring: "ring-[#B45309]/30",
    pillBg: "bg-[#B45309]",
  },
  custom: {
    badge: { en: "CUSTOM", bn: "CUSTOM" },
    statusLine: { en: "Selective rules · 20.5% of sample (30/146)", bn: "নির্বাচিত সীমা · নমুনার ২০.৫% (৩০/১৪৬)" },
    coverBg: "from-[#8F4A16] via-[#B45309] to-[#CA7428]",
    ring: "ring-[#B45309]/40",
    pillBg: "bg-[#8F4A16]",
  },
  locked: {
    badge: { en: "LOCKED (2022)", bn: "LOCKED (২০২২)" },
    statusLine: { en: "Profile Lock on · 39.7% of sample (58/146)", bn: "Profile Lock চালু · নমুনার ৩৯.৭% (৫৮/১৪৬)" },
    coverBg: "from-[#0A3E3E] via-[#0E5A5A] to-[#1A7373]",
    ring: "ring-[#0E5A5A]/45",
    pillBg: "bg-[#0E5A5A]",
  },
};

export default function HeroSimulator({ lang, onOpenReceipts }) {
  const [mode, setMode] = useState("public"); // public | custom | locked
  const [lens, setLens] = useState("stranger"); // stranger | friend | platform
  const [interacted, setInteracted] = useState(false);

  const handleMode = (m) => {
    setMode(m);
    setInteracted(true);
  };
  const handleLens = (l) => {
    setLens(l);
    setInteracted(true);
  };

  // Unmistakable visual differences per Mode × Lens
  const isStranger = lens === "stranger";
  const isFriend = lens === "friend";
  const isPlatform = lens === "platform";

  const bioVisible = isPlatform || isFriend || mode === "public";
  const bioPartial = isStranger && mode === "custom";
  const bioHidden = isStranger && mode === "locked";

  const photoStates = [
    // Photo 1, 2, 3 visibility
    isPlatform
      ? "telemetry"
      : isFriend
      ? "open"
      : mode === "public"
      ? "open"
      : mode === "custom"
      ? "open"
      : "locked",
    isPlatform
      ? "telemetry"
      : isFriend
      ? "open"
      : mode === "public"
      ? "open"
      : "locked",
    isPlatform
      ? "telemetry"
      : isFriend
      ? "open"
      : mode === "public"
      ? "open"
      : "locked",
  ];

  const post1State = isPlatform
    ? "telemetry"
    : isFriend
    ? "open"
    : mode === "locked"
    ? "locked"
    : "open";

  const post2State = isPlatform
    ? "telemetry"
    : isFriend
    ? "open"
    : mode === "public"
    ? "open"
    : "locked";

  const takeaway = (() => {
    if (isPlatform) {
      return lang === "en"
        ? "Platform lens (conceptual): This panel illustrates platform-level data concerns; it does not show Meta's internal systems. In the survey, 68.5% selected the compound statement about data analysis and sale as a perceived violation."
        : "প্ল্যাটফর্ম দৃষ্টিভঙ্গি (ধারণাগত): এই প্যানেল প্ল্যাটফর্ম-স্তরের ডেটা নিয়ে উদ্বেগের একটি উদাহরণ; এটি Meta-র অভ্যন্তরীণ সিস্টেম দেখায় না। জরিপে ৬৮.৫% ডেটা বিশ্লেষণ ও বিক্রির যৌগিক বক্তব্যটিকে perceived violation হিসেবে নির্বাচন করেছেন।";
    }
    if (isFriend) {
      return lang === "en"
        ? "Friend lens: Someone accepted into a friend list may see posts limited to friends, depending on each post's audience setting. In this survey, 38.4% identified allowing unknown people as friends as a vulnerability."
        : "বন্ধু দৃষ্টিভঙ্গি: ফ্রেন্ডলিস্টে যুক্ত কেউ Friends-only পোস্ট দেখতে পারেন—তবে তা প্রতিটি পোস্টের audience setting-এর ওপর নির্ভর করে। এই জরিপে ৩৮.৪% অচেনা মানুষকে বন্ধু হিসেবে যুক্ত করাকে ঝুঁকি হিসেবে চিহ্নিত করেছেন।";
    }
    if (mode === "locked") {
      return lang === "en"
        ? "Stranger lens · Locked (2022): As documented in 2022, Profile Lock hides full-size photos, bio details, and disables public timeline posts for non-friends."
        : "অচেনা মানুষ · Locked (২০২২): ২০২২-এর ফিচার অনুযায়ী Profile Lock অচেনা মানুষের কাছ থেকে পূর্ণ ছবি, বায়ো ও টাইমলাইন পোস্ট লুকিয়ে রাখে।";
    }
    if (mode === "custom") {
      return lang === "en"
        ? "Stranger lens · Custom: Selective barriers—some items remain open while sensitive albums and posts stay Friends Only. 80.0% of Custom users (24/30) avoided public posts."
        : "অচেনা মানুষ · Custom: বাছাই করা পর্দা—কিছু তথ্য খোলা থাকলেও ব্যক্তিগত ছবি ও পোস্ট কেবল বন্ধুদের জন্য। Custom ব্যবহারকারীদের ৮০.০% (২৪/৩০) পাবলিক পোস্ট রাখেননি।";
    }
    return lang === "en"
      ? "Stranger lens · Public: Bio, gallery, and public posts remain visible to anyone searching the profile—yet 27.6% of public-profile students (16/58) still restricted post audiences."
      : "অচেনা মানুষ · Public: বায়ো, ছবি ও পাবলিক পোস্ট যেকোনো অচেনা মানুষ দেখতে পায়—তবুও Public প্রোফাইলধারীদের ২৭.৬% (১৬/৫৮) পোস্ট অডিয়েন্স সীমিত রেখেছেন।";
  })();

  const mCopy = MODE_COPY[mode];

  return (
    <section id="hero" className="relative pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B45309]/30 bg-[#F8EBDC]/70 px-3 py-1 font-mono-archival text-[11px] font-medium tracking-wider text-[#B45309]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B45309]" />
            {STUDY_META.sampleBadge[lang]}
          </div>

          <h1 className="font-serif-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[#14191F] sm:text-5xl lg:text-[54px]">
            {lang === "en"
              ? "You locked your profile. Are you actually safe?"
              : "প্রোফাইলে তালা দিয়েছেন। সত্যিই কি নিরাপদ?"}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#14191F]/80 sm:text-lg">
            {STUDY_META.subtitle[lang]}
          </p>

          {/* Subtle Khulna Campus / Privacy Boundary Editorial Line Illustration */}
          <div className="hidden border-y border-[#14191F]/10 py-4 sm:block">
            <svg
              viewBox="0 0 460 74"
              className="h-14 w-full text-[#14191F]"
              role="img"
              aria-label={
                lang === "en"
                  ? "Editorial schematic showing three layers: Profile visibility, People and networks, and Platform data."
                  : "তিন স্তরের প্রাইভেসি চিত্র: প্রোফাইল, মানুষ ও প্ল্যাটফর্ম।"
              }
            >
              {/* Layer 1 */}
              <circle cx="34" cy="37" r="22" fill="#E3EFEF" stroke="#0E5A5A" strokeWidth="1.5" />
              <rect x="27" y="34" width="14" height="10" rx="2" fill="none" stroke="#0E5A5A" strokeWidth="1.5" />
              <path d="M30 34v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#0E5A5A" strokeWidth="1.5" />
              <text x="66" y="33" fontSize="11" fontWeight="600" fill="#14191F">
                {lang === "en" ? "1. Profile" : "১. প্রোফাইল"}
              </text>
              <text x="66" y="47" fontSize="9.5" fill="#4A525C">
                {lang === "en" ? "Who can see me" : "কে দেখতে পারে"}
              </text>

              <line x1="150" y1="37" x2="176" y2="37" stroke="#14191F" strokeOpacity="0.25" strokeDasharray="3 3" />

              {/* Layer 2 */}
              <circle cx="204" cy="37" r="22" fill="#F8EBDC" stroke="#B45309" strokeWidth="1.5" />
              <circle cx="198" cy="33" r="4" fill="none" stroke="#B45309" strokeWidth="1.5" />
              <circle cx="211" cy="35" r="3.2" fill="none" stroke="#B45309" strokeWidth="1.5" />
              <path d="M192 45c1.5-4 10.5-4 12 0" fill="none" stroke="#B45309" strokeWidth="1.5" />
              <text x="236" y="33" fontSize="11" fontWeight="600" fill="#14191F">
                {lang === "en" ? "2. People" : "২. মানুষ"}
              </text>
              <text x="236" y="47" fontSize="9.5" fill="#4A525C">
                {lang === "en" ? "Friends & trust" : "বন্ধু ও বিশ্বাস"}
              </text>

              <line x1="312" y1="37" x2="338" y2="37" stroke="#14191F" strokeOpacity="0.25" strokeDasharray="3 3" />

              {/* Layer 3 */}
              <circle cx="366" cy="37" r="22" fill="#14191F" />
              <ellipse cx="366" cy="31" rx="8" ry="3" fill="none" stroke="#5EEAD4" strokeWidth="1.3" />
              <path d="M358 31v12c0 1.7 3.6 3 8 3s8-1.3 8-3V31" fill="none" stroke="#5EEAD4" strokeWidth="1.3" />
              <path d="M358 37c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#5EEAD4" strokeWidth="1.3" />
              <text x="396" y="33" fontSize="11" fontWeight="600" fill="#14191F">
                {lang === "en" ? "3. Platform" : "৩. প্ল্যাটফর্ম"}
              </text>
              <text x="396" y="47" fontSize="9.5" fill="#4A525C">
                {lang === "en" ? "Meta data layer" : "ডেটা স্তর"}
              </text>
            </svg>
          </div>

          {/* Dual Entry Doors */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#act1"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E5A5A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A4747]"
            >
              <span>{lang === "en" ? "Start the 9-Min Story" : "৯ মিনিটের গল্প শুরু করুন"}</span>
              <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenReceipts("T1")}
              className="inline-flex items-center gap-2 rounded-full border border-[#14191F]/25 bg-white/60 px-5 py-3 text-sm font-medium text-[#14191F] transition hover:border-[#0E5A5A] hover:text-[#0E5A5A]"
            >
              {lang === "en" ? "Jump to Data & Methods" : "সরাসরি ডেটা ও পদ্ধতি দেখুন"}
            </button>
          </div>

          <p className="font-mono-archival text-[11px] text-[#4A525C]">
            {lang === "en"
              ? "By S.M. Mehedi Hassan Shawon · Conceptual illustration (not an official Facebook UI)"
              : "গবেষণা: এস.এম. মেহেদী হাসান শাওন · ধারণাগত ইলাস্ট্রেশন (আসল Facebook UI নয়)"}
          </p>
        </div>

        {/* Right Interactive 3-State × 3-Lens Smartphone Stage */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-[420px]">
            {/* Step 1: Profile State Switcher */}
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#4A525C]">
                {lang === "en" ? "1. Profile Setting" : "১. প্রোফাইল সেটিংস"}
              </span>
              {!interacted && (
                <span className="animate-pulse font-mono-archival text-[10px] text-[#B45309]">
                  {lang === "en" ? "Tap to test →" : "ট্যাপ করে দেখুন →"}
                </span>
              )}
            </div>

            <div
              role="tablist"
              aria-label={lang === "en" ? "Profile visibility state" : "প্রোফাইল ভিজিবিলিটি"}
              className="mb-3 grid grid-cols-3 gap-1.5 rounded-2xl border border-[#14191F]/15 bg-white/80 p-1.5"
            >
              {[
                { id: "public", en: "Public", bn: "Public" },
                { id: "custom", en: "Custom", bn: "Custom" },
                { id: "locked", en: "Locked (2022)", bn: "Locked" },
              ].map((tab) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleMode(tab.id)}
                    className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition editorial-ease ${
                      active
                        ? tab.id === "locked"
                          ? "bg-[#0E5A5A] text-white shadow-sm"
                          : tab.id === "custom"
                          ? "bg-[#B45309] text-white shadow-sm"
                          : "bg-[#14191F] text-white shadow-sm"
                        : "text-[#14191F]/70 hover:bg-[#14191F]/5"
                    }`}
                  >
                    {tab[lang]}
                  </button>
                );
              })}
            </div>

            {/* Step 2: Viewer Lens Switcher */}
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="font-mono-archival text-[10px] font-semibold uppercase tracking-widest text-[#4A525C]">
                {lang === "en" ? "2. Who Is Looking?" : "২. কে দেখছে?"}
              </span>
              <div className="flex gap-1">
                {[
                  { id: "stranger", en: "Stranger", bn: "অচেনা" },
                  { id: "friend", en: "Friend", bn: "বন্ধু" },
                  { id: "platform", en: "Platform", bn: "প্ল্যাটফর্ম" },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => handleLens(l.id)}
                    className={`rounded-full border px-2.5 py-1 font-mono-archival text-[11px] font-medium transition ${
                      lens === l.id
                        ? l.id === "platform"
                          ? "border-[#14191F] bg-[#14191F] text-[#5EEAD4]"
                          : "border-[#0E5A5A] bg-[#E3EFEF] text-[#0E5A5A]"
                        : "border-[#14191F]/15 bg-white/60 text-[#4A525C] hover:border-[#14191F]/40"
                    }`}
                  >
                    {l[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Smartphone Visual Frame */}
            <div
              className={`relative overflow-hidden rounded-[28px] border-2 transition-all duration-300 editorial-ease ${
                isPlatform
                  ? "border-[#5EEAD4]/50 bg-[#12161B] text-[#F6F3EC] shadow-xl"
                  : `border-[#14191F]/15 bg-white text-[#14191F] shadow-md ring-4 ${mCopy.ring}`
              }`}
            >
              {/* Status bar */}
              <div
                className={`flex items-center justify-between px-4 py-2 font-mono-archival text-[10px] ${
                  isPlatform ? "bg-black/40 text-[#5EEAD4]" : "bg-[#F6F3EC] text-[#4A525C]"
                }`}
              >
                <span>{mCopy.statusLine[lang]}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase text-white ${
                    isPlatform ? "bg-[#0E5A5A]" : mCopy.pillBg
                  }`}
                >
                  {mCopy.badge[lang]}
                </span>
              </div>

              {/* Cover Banner with unmistakable state art */}
              <div className={`relative h-28 bg-gradient-to-br ${mCopy.coverBg} p-3 transition-all duration-300`}>
                {/* Architectural Khulna University stylized skyline SVG */}
                <svg viewBox="0 0 320 90" className="absolute inset-0 h-full w-full opacity-25" aria-hidden="true">
                  <path d="M0 90 V62 H34 V48 H70 V62 H112 V38 H160 V62 H205 V52 H255 V62 H320 V90 Z" fill="#FFFFFF" />
                  <circle cx="272" cy="24" r="10" fill="#FFFFFF" opacity="0.6" />
                </svg>

                {/* Locked Shield Overlay when Stranger + Locked */}
                {isStranger && mode === "locked" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0A3E3E]/65 backdrop-blur-[2px]">
                    <div className="flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-3 py-1 font-mono-archival text-[10px] uppercase tracking-wider text-white">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.6">
                        <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
                        <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                      </svg>
                      {lang === "en" ? "Profile Locked · Non-friends restricted" : "প্রোফাইল লকড · অচেনাদের জন্য সীমিত"}
                    </div>
                  </div>
                )}

                {/* Custom Dotted Gate Banner when Stranger + Custom */}
                {isStranger && mode === "custom" && (
                  <div className="absolute right-3 bottom-3 rounded-full border border-white/40 bg-black/35 px-2.5 py-0.5 font-mono-archival text-[10px] text-white">
                    {lang === "en" ? "Selective Visibility" : "বাছাইকৃত দৃশ্যমানতা"}
                  </div>
                )}

                {/* Platform Telemetry Overlay */}
                {isPlatform && (
                  <div className="absolute inset-0 flex flex-col justify-between bg-[#12161B]/80 p-3 font-mono-archival text-[10px] text-[#5EEAD4]">
                    <div className="flex justify-between">
                      <span>{lang === "en" ? "CONCEPTUAL MODEL" : "ধারণাগত মডেল"}</span>
                      <span>{lang === "en" ? "NO LIVE DATA" : "লাইভ ডেটা নয়"}</span>
                    </div>
                    <div className="text-[9px] text-[#FBBF24]">
                      {lang === "en"
                        ? "88.4% agreed with a compound statement about Meta data exchange"
                        : "৮৮.৪% Meta-র ডেটা বিনিময় নিয়ে একটি যৌগিক বক্তব্যের সঙ্গে একমত হয়েছেন"}
                    </div>
                  </div>
                )}
              </div>

              {/* Avatar & Bio Block */}
              <div className="px-4 pb-4">
                <div className="-mt-8 flex items-end justify-between">
                  <div
                    className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 font-serif-editorial text-lg font-bold shadow-sm transition-all ${
                      isPlatform
                        ? "border-[#12161B] bg-[#0E5A5A] text-[#5EEAD4]"
                        : "border-white bg-[#14191F] text-[#F6F3EC]"
                    }`}
                  >
                    {isStranger && mode === "locked" ? (
                      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current" strokeWidth="1.8">
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                    ) : (
                      "KU"
                    )}
                    {mode === "locked" && (
                      <span
                        title="Locked"
                        className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0E5A5A] text-[10px] text-white ring-2 ring-white"
                      >
                        ✓
                      </span>
                    )}
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 font-mono-archival text-[10px] font-medium ${
                      isPlatform
                        ? "bg-white/10 text-[#FBBF24]"
                        : isFriend
                        ? "bg-[#E3EFEF] text-[#0E5A5A]"
                        : mode === "locked"
                        ? "bg-[#0E5A5A]/10 text-[#0E5A5A]"
                        : mode === "custom"
                        ? "bg-[#F8EBDC] text-[#B45309]"
                        : "bg-[#14191F]/10 text-[#14191F]"
                    }`}
                  >
                    {isPlatform
                      ? lang === "en" ? "Layer 3 · Platform" : "স্তর ৩ · প্ল্যাটফর্ম"
                      : isFriend
                      ? lang === "en" ? "Friends ✓" : "বন্ধু ✓"
                      : lang === "en" ? "Public Visitor" : "অচেনা দর্শক"}
                  </span>
                </div>

                {/* Name & Bio lines */}
                <div className="mt-2.5">
                  <div className="text-sm font-semibold">
                    {lang === "en" ? "Illustrative student profile" : "কাল্পনিক শিক্ষার্থী প্রোফাইল"}
                  </div>
                  <div className="mt-1 space-y-1 text-xs">
                    {bioVisible && (
                      <p className={isPlatform ? "font-mono-archival text-[11px] text-[#5EEAD4]/85" : "text-[#4A525C]"}>
                        {isPlatform
                          ? lang === "en"
                            ? "Illustrative data categories · not observed in this study"
                            : "কাল্পনিক ডেটা ক্যাটাগরি · এই গবেষণায় পর্যবেক্ষণ করা হয়নি"
                          : lang === "en"
                          ? "Sample profile details · not respondent data"
                          : "নমুনা প্রোফাইলের তথ্য · জরিপের উত্তরদাতার তথ্য নয়"}
                      </p>
                    )}
                    {bioPartial && (
                      <p className="text-[#B45309]">
                        {lang === "en"
                          ? "Studies at Khulna University · [Contact & Friend list hidden]"
                          : "পড়াশোনা: খুলনা বিশ্ববিদ্যালয় · [যোগাযোগ ও ফ্রেন্ডলিস্ট লুকানো]"}
                      </p>
                    )}
                    {bioHidden && (
                      <p className="flex items-center gap-1.5 font-mono-archival text-[11px] text-[#0E5A5A]">
                        <span>■</span>
                        {lang === "en"
                          ? "Only basic name & small preview shown to non-friends"
                          : "অচেনাদের জন্য শুধু নাম ও ছোট প্রিভিউ দৃশ্যমান"}
                      </p>
                    )}
                  </div>
                </div>

                {/* 3-Photo Gallery Grid — clearly shifts across Public / Custom / Locked */}
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {photoStates.map((st, idx) => (
                    <div
                      key={idx}
                      className={`flex h-16 flex-col items-center justify-center rounded-xl border text-center transition-all duration-300 ${
                        st === "telemetry"
                          ? "border-[#5EEAD4]/30 bg-[#1A2028] font-mono-archival text-[9px] text-[#5EEAD4]"
                          : st === "locked"
                          ? "editorial-hatch border-dashed border-[#0E5A5A]/45 text-[#0E5A5A]"
                          : "border-[#14191F]/10 bg-[#ECE7DC] text-[#14191F]"
                      }`}
                    >
                      {st === "telemetry" ? (
                        <>
                          <span>{lang === "en" ? "ILLUSTRATIVE" : "কাল্পনিক"}</span>
                          <span className="text-[#FBBF24]">{lang === "en" ? "NOT MEASURED" : "পরিমাপ করা হয়নি"}</span>
                        </>
                      ) : st === "locked" ? (
                        <>
                          <span className="text-xs">🔒</span>
                          <span className="font-mono-archival text-[9px] font-semibold">
                            {lang === "en" ? "Friends only" : "শুধু বন্ধু"}
                          </span>
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-[#0E5A5A]" strokeWidth="1.6">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <circle cx="8.5" cy="10" r="1.5" />
                            <path d="M21 15l-5-5-7 7" />
                          </svg>
                          <span className="font-mono-archival text-[9px] text-[#4A525C]">
                            {lang === "en" ? `Photo ${idx + 1}` : `ছবি ${idx + 1}`}
                          </span>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* 2 Timeline Post Previews */}
                <div className="mt-3 space-y-2">
                  {[
                    {
                      state: post1State,
                      openText: { en: "Campus seminar photo · Shared publicly", bn: "ক্যাম্পাস সেমিনারের ছবি · পাবলিক পোস্ট" },
                      metaText: lang === "en" ? "ILLUSTRATIVE EVENT SIGNAL" : "কাল্পনিক ইভেন্ট সিগন্যাল",
                    },
                    {
                      state: post2State,
                      openText: { en: "Personal update with friends · Reshareable", bn: "বন্ধুদের সাথে ব্যক্তিগত পোস্ট · শেয়ারযোগ্য" },
                      metaText: lang === "en" ? "ILLUSTRATIVE NETWORK SIGNAL" : "কাল্পনিক নেটওয়ার্ক সিগন্যাল",
                    },
                  ].map((post, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-[11px] transition-all ${
                        post.state === "telemetry"
                          ? "border-[#5EEAD4]/25 bg-[#1A2028] font-mono-archival text-[10px] text-[#5EEAD4]"
                          : post.state === "locked"
                          ? "editorial-hatch border-dashed border-[#0E5A5A]/35 text-[#0E5A5A]"
                          : "border-[#14191F]/10 bg-[#F6F3EC] text-[#14191F]"
                      }`}
                    >
                      <span className="truncate">
                        {post.state === "telemetry"
                          ? post.metaText
                          : post.state === "locked"
                          ? lang === "en"
                            ? "Timeline post hidden from non-friends"
                            : "টাইমলাইন পোস্ট অচেনাদের থেকে লুকানো"
                          : post.openText[lang]}
                      </span>
                      <span className="ml-2 shrink-0 font-mono-archival text-[9px] uppercase opacity-75">
                        {post.state === "telemetry"
                          ? lang === "en" ? "MODEL" : "মডেল"
                          : post.state === "locked"
                          ? "BLOCKED"
                          : isFriend
                          ? "VISIBLE"
                          : "OPEN"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Dynamic Live Caption */}
            <div
              aria-live="polite"
              className="mt-3 rounded-2xl border border-[#14191F]/12 bg-white/80 p-3.5 text-xs leading-relaxed text-[#14191F]/85"
            >
              {takeaway}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
