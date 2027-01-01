'use client';

import React, { useState } from "react";
import {
  TABLE_1_PROFILE,
  TABLE_2_GENDER,
  TABLE_3_AUDIENCE_BY_STATUS,
  TABLE_4_GENDER_AUDIENCE,
  TABLE_5_6_CONTROLS,
  CPM_CONCEPTS,
  TABLE_7_VIOLATIONS,
  TABLE_8_VULNERABILITIES,
  TABLE_9_EFFECTS,
  TABLE_10_PREVENTION,
} from "@/data/studyData";

/* --------------------------------------------------------------------------
 * Reusable 146-Dot Aggregate Canvas (independent per act — never traces 1 person)
 * -------------------------------------------------------------------------- */
export function DotMatrix146({ segments, caption, lang }) {
  // Build flat 146 array
  const dots = [];
  segments.forEach((seg) => {
    for (let i = 0; i < seg.count; i++) {
      dots.push({ color: seg.color, label: seg.label });
    }
  });

  return (
    <div className="space-y-3">
      <div
        className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5 sm:grid-cols-[repeat(20,minmax(0,1fr))]"
        role="img"
        aria-label={caption}
      >
        {dots.map((d, i) => (
          <span
            key={i}
            className="aspect-square rounded-full transition-transform duration-200 hover:scale-125"
            style={{ backgroundColor: d.color }}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
        {segments.map((seg, idx) => (
          <span key={idx} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
            <span className="font-medium">{seg.label}</span>
            <span className="font-mono-archival text-[#4A525C]">({seg.count})</span>
          </span>
        ))}
      </div>
      <p className="font-mono-archival text-[10px] text-[#4A525C]">
        {lang === "en"
          ? "Each dot represents 1 of 146 aggregate responses in this table only (not linked to individual dots in other acts)."
          : "প্রতিটি ডট কেবল এই টেবিলের ১৪৬ জন শিক্ষার্থীর aggregate চিত্র (অন্য অধ্যায়ের ডটের সাথে একক ব্যক্তি হিসেবে যুক্ত নয়)।"}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ACT 1: Guess-to-Reveal Policy Slider + 146-Dot Comparison
 * -------------------------------------------------------------------------- */
export function SettingsPolicyExplorer({ lang, onOpenReceipt }) {
  const [guess, setGuess] = useState(50);
  const [revealed, setRevealed] = useState(false);

  const actualPolicy = TABLE_5_6_CONTROLS.readPolicy.pct;
  const diff = Math.round(guess - actualPolicy);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <div className="space-y-5 lg:col-span-6">
        <div className="rounded-2xl border border-[#14191F]/12 bg-white/80 p-5">
          <label htmlFor="policy-guess" className="block text-sm font-semibold">
            {lang === "en"
              ? "Before we show the result: what % of students do you think read Meta's privacy policy?"
              : "আসল ফলাফল দেখার আগে অনুমান করুন: কত শতাংশ শিক্ষার্থী Meta-র প্রাইভেসি পলিসি পড়েছেন?"}
          </label>
          <div className="mt-4 flex items-center gap-4">
            <input
              id="policy-guess"
              type="range"
              min={0}
              max={100}
              value={guess}
              onChange={(e) => setGuess(Number(e.target.value))}
              className="w-full accent-[#0E5A5A]"
            />
            <span className="font-mono-archival w-14 text-right text-lg font-semibold text-[#0E5A5A]">
              {guess}%
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="rounded-full bg-[#14191F] px-5 py-2 text-xs font-semibold text-[#F6F3EC] transition hover:bg-[#0E5A5A]"
            >
              {revealed
                ? lang === "en" ? "Result Revealed" : "ফলাফল দেখানো হয়েছে"
                : lang === "en" ? "Reveal Survey Result" : "আসল ফলাফল দেখুন"}
            </button>
            {revealed && (
              <span className="font-mono-archival text-xs text-[#B45309]">
                {diff === 0
                  ? lang === "en" ? "Spot on!" : "একদম মিলে গেছে!"
                  : diff > 0
                  ? lang === "en"
                    ? `You guessed ${diff} points higher than the 25.3% survey result.`
                    : `আপনার অনুমান আসল ২৫.৩%-এর চেয়ে ${diff} পয়েন্ট বেশি ছিল।`
                  : lang === "en"
                  ? `You guessed ${Math.abs(diff)} points lower than the 25.3% survey result.`
                  : `আপনার অনুমান আসল ২৫.৩%-এর চেয়ে ${Math.abs(diff)} পয়েন্ট কম ছিল।`}
              </span>
            )}
          </div>
        </div>

        {/* Key Numbers */}
        <div className="grid grid-cols-3 gap-4 border-t border-[#14191F]/15 pt-5">
          <div>
            <div className="font-mono-archival text-3xl font-semibold text-[#0E5A5A]">90.4%</div>
            <div className="mt-1 text-xs leading-snug text-[#4A525C]">
              {lang === "en" ? "Checked/modified settings (132/146)" : "সেটিংস দেখেছেন বা বদলেছেন (১৩২/১৪৬)"}
            </div>
          </div>
          <div>
            <div className="font-mono-archival text-3xl font-semibold text-[#B45309]">
              {revealed ? "25.3%" : "??%"}
            </div>
            <div className="mt-1 text-xs leading-snug text-[#4A525C]">
              {lang === "en" ? "Read Meta privacy policy (37/146)" : "Meta পলিসি পড়েছেন (৩৭/১৪৬)"}
            </div>
          </div>
          <div>
            <div className="font-mono-archival text-3xl font-semibold text-[#14191F]">54.8%</div>
            <div className="mt-1 text-xs leading-snug text-[#4A525C]">
              {lang === "en"
                ? "Complicated AND change too often (80/146)"
                : "জটিল এবং ঘন ঘন বদলায় (৮০/১৪৬)"}
            </div>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#4A525C]">
          {lang === "en"
            ? "Methodological note: The 54.8% item combined two claims ('complicated' AND 'change too often'), so the two cannot be separated."
            : "পদ্ধতিগত নোট: ৫৪.৮%-এর প্রশ্নটি যৌগিক ছিল (‘জটিল’ এবং ‘ঘন ঘন বদলায়’ একসাথে), তাই অংশ দুটি আলাদা করা যায় না।"}
        </p>

        <div className="flex gap-4 font-mono-archival text-xs">
          <button type="button" onClick={() => onOpenReceipt("T5")} className="underline text-[#0E5A5A]">
            {lang === "en" ? "Receipt: Table 5" : "রিসিট: টেবিল ৫"}
          </button>
          <button type="button" onClick={() => onOpenReceipt("T6")} className="underline text-[#0E5A5A]">
            {lang === "en" ? "Receipt: Table 6" : "রিসিট: টেবিল ৬"}
          </button>
        </div>
      </div>

      {/* Right Visual: 146-Dot Comparison */}
      <div className="rounded-2xl border border-[#14191F]/10 bg-white/75 p-5 lg:col-span-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-archival text-[11px] font-semibold uppercase tracking-wider text-[#0E5A5A]">
            {revealed
              ? lang === "en" ? "Meta Privacy Policy Reading (N = 146)" : "Meta প্রাইভেসি পলিসি পড়া (N = 146)"
              : lang === "en" ? "Checked or Modified Settings (N = 146)" : "সেটিংস দেখা বা পরিবর্তন (N = 146)"}
          </span>
          <span className="font-mono-archival text-[10px] text-[#4A525C]">
            {revealed ? "Table 6" : "Table 5"}
          </span>
        </div>
        {revealed ? (
          <DotMatrix146
            lang={lang}
            caption="37 of 146 students read Meta's privacy policy; 109 did not."
            segments={[
              { label: lang === "en" ? "Read policy" : "পলিসি পড়েছেন", count: 37, color: "#B45309" },
              { label: lang === "en" ? "Did not read" : "পড়েননি", count: 109, color: "#D6CFC0" },
            ]}
          />
        ) : (
          <DotMatrix146
            lang={lang}
            caption="132 of 146 students checked or modified Facebook privacy settings; 14 did not."
            segments={[
              { label: lang === "en" ? "Checked/modified settings" : "সেটিংস বদলেছেন", count: 132, color: "#0E5A5A" },
              { label: lang === "en" ? "Never checked" : "দেখেননি", count: 14, color: "#D6CFC0" },
            ]}
          />
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ACT 2: Sticky Scrollytelling Boundaries (Tables 1-4 + SVG 95% CI Forest Strip)
 * -------------------------------------------------------------------------- */
export function GenderBoundariesStage({ lang, onOpenReceipt }) {
  const [beat, setBeat] = useState("overall"); // overall | gender | table3 | audience
  const [scope, setScope] = useState("all"); // all | unlocked
  const [showStats, setShowStats] = useState(false);

  const activeAudience = TABLE_4_GENDER_AUDIENCE[scope];

  // Log-scale mapping for OR 95% CI SVG strip (0.5 to 35)
  const mapOR = (val) => {
    const minL = Math.log(0.5);
    const maxL = Math.log(35);
    const pct = (Math.log(val) - minL) / (maxL - minL);
    return 24 + pct * 272; // x between 24 and 296
  };

  const beats = [
    {
      id: "overall",
      tag: "Table 1",
      title: {
        en: "An even split between Locked and Public",
        bn: "Locked এবং Public প্রোফাইল—দুই দিকেই সমান",
      },
      body: {
        en: "Across all 146 students, Locked (39.7%, 58) and Public (39.7%, 58) tied exactly, while 20.5% (30) used Custom settings.",
        bn: "১৪৬ জন শিক্ষার্থীর মধ্যে Locked (৩৯.৭%, ৫৮ জন) ও Public (৩৯.৭%, ৫৮ জন) সমান, আর ২০.৫% (৩০ জন) Custom সেটিংস ব্যবহার করেছেন।",
      },
    },
    {
      id: "gender",
      tag: "Table 2",
      title: {
        en: "A stark split appears by gender",
        bn: "লিঙ্গভেদে বড় পার্থক্য সামনে আসে",
      },
      body: {
        en: "68.2% of female students (45/66) used Locked profiles compared with 16.3% of male students (13/80). Public profiles flipped: 62.5% male vs. 12.1% female.",
        bn: "মেয়ে শিক্ষার্থীদের ৬৮.২% (৪৫/৬৬) প্রোফাইল লক রেখেছেন, যেখানে ছেলেদের ক্ষেত্রে হার ১৬.৩% (১৩/৮০)। Public প্রোফাইলে চিত্রটি ঠিক উল্টো: ছেলে ৬২.৫% বনাম মেয়ে ১২.১%।",
      },
    },
    {
      id: "table3",
      tag: "Table 3",
      title: {
        en: "Profile status is not the same as post audience",
        bn: "প্রোফাইল স্ট্যাটাস আর পোস্ট অডিয়েন্স এক নয়",
      },
      body: {
        en: "No locked profile had public posts (0.0%)—a built-in Facebook lock rule. Yet even among unlocked accounts, 27.6% of Public profiles (16/58) and 80.0% of Custom profiles (24/30) kept posts off public.",
        bn: "Locked প্রোফাইলে পাবলিক পোস্ট ছিল ০.০%—এটি ফেসবুকের বিল্ট-ইন নিয়ম। তবে Public প্রোফাইলধারীদের ২৭.৬% (১৬/৫৮) এবং Custom-এর ৮০.০% (২৪/৩০) পোস্ট পাবলিক রাখেননি।",
      },
    },
    {
      id: "audience",
      tag: "Table 4",
      title: {
        en: "Even among unlocked profiles, post audiences still diverge",
        bn: "শুধু Unlocked প্রোফাইলের মধ্যেও পোস্ট অডিয়েন্সে পার্থক্য থাকে",
      },
      body: {
        en: "Comparing all 146 students includes locked accounts that cannot post publicly. Switching to only the 88 unlocked profiles still shows male students allowing public posts more often (62.7% vs. 28.6%).",
        bn: "সব ১৪৬ জনের তুলনায় লকড প্রোফাইল থাকায় ছবি অসম্পূর্ণ থাকে। শুধু ৮৮টি unlocked প্রোফাইলের মধ্যেও ছেলেদের পাবলিক পোস্টের হার বেশি (৬২.৭% বনাম ২৮.৬%)।",
      },
    },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Narrative Beats (clickable & scannable) */}
      <div className="space-y-3 lg:col-span-5">
        {beats.map((b, idx) => {
          const active = beat === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setBeat(b.id)}
              className={`block w-full rounded-2xl border p-4 text-left transition editorial-ease ${
                active
                  ? "border-[#0E5A5A] bg-white shadow-sm"
                  : "border-[#14191F]/10 bg-white/40 hover:bg-white/75"
              }`}
            >
              <div className="flex items-center justify-between font-mono-archival text-[10px] uppercase tracking-wider">
                <span className={active ? "text-[#0E5A5A] font-semibold" : "text-[#4A525C]"}>
                  0{idx + 1} · {b.tag}
                </span>
                <span className="text-[#4A525C]">{active ? "●" : "○"}</span>
              </div>
              <h3 className="mt-1 font-serif-editorial text-lg font-semibold leading-snug">
                {b.title[lang]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#14191F]/80">{b.body[lang]}</p>
            </button>
          );
        })}

        <p className="rounded-xl border border-dashed border-[#B45309]/40 bg-[#F8EBDC]/45 p-3 text-xs leading-relaxed text-[#14191F]/85">
          {lang === "en"
            ? "Caution: This survey did not test why these gender differences occurred. Do not read these bars as proof that one gender understands privacy better than another."
            : "সতর্কতা: লিঙ্গভেদে এই পার্থক্য কেন হয়েছে, তা এই জরিপ নির্ধারণ করেনি। এর থেকে কোনো লিঙ্গের সচেতনতা বেশি বা কম—এমন সিদ্ধান্ত নেওয়া যাবে না।"}
        </p>
      </div>

      {/* Right Sticky Visual Stage */}
      <div className="lg:sticky lg:top-20 lg:col-span-7">
        <div className="rounded-2xl border border-[#14191F]/12 bg-white/90 p-5 sm:p-6">
          {beat === "overall" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h4 className="font-serif-editorial text-xl font-semibold">
                  {lang === "en" ? "Profile status across 146 students" : "১৪৬ জন শিক্ষার্থীর প্রোফাইল স্ট্যাটাস"}
                </h4>
                <button
                  type="button"
                  onClick={() => onOpenReceipt("T1")}
                  className="font-mono-archival text-xs underline text-[#0E5A5A]"
                >
                  Table 1
                </button>
              </div>
              <DotMatrix146
                lang={lang}
                caption="58 Locked, 58 Public, 30 Custom profiles among 146 Khulna University students."
                segments={TABLE_1_PROFILE.map((p) => ({
                  label: `${p.label[lang]} (${p.percent}%)`,
                  count: p.count,
                  color: p.color,
                }))}
              />
            </div>
          )}

          {beat === "gender" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h4 className="font-serif-editorial text-xl font-semibold">
                  {lang === "en" ? "Profile status by gender" : "লিঙ্গভেদে প্রোফাইল স্ট্যাটাস"}
                </h4>
                <button
                  type="button"
                  onClick={() => onOpenReceipt("T2")}
                  className="font-mono-archival text-xs underline text-[#0E5A5A]"
                >
                  Table 2
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { key: "female", title: lang === "en" ? "Female (n = 66)" : "মেয়ে শিক্ষার্থী (n = 66)", accent: "#0E5A5A" },
                  { key: "male", title: lang === "en" ? "Male (n = 80)" : "ছেলে শিক্ষার্থী (n = 80)", accent: "#B45309" },
                ].map((g) => (
                  <div key={g.key} className="rounded-xl border border-[#14191F]/10 bg-[#F6F3EC]/70 p-4">
                    <div className="mb-3 font-mono-archival text-xs font-semibold" style={{ color: g.accent }}>
                      {g.title}
                    </div>
                    <div className="space-y-3">
                      {["locked", "public", "custom"].map((st) => {
                        const row = TABLE_2_GENDER[g.key][st];
                        return (
                          <div key={st}>
                            <div className="mb-1 flex justify-between text-xs">
                              <span className="capitalize font-medium">{st}</span>
                              <span className="font-mono-archival font-semibold">
                                {row.pct}% ({row.count}/{TABLE_2_GENDER[g.key].n})
                              </span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-white">
                              <div
                                className="h-2.5 rounded-full transition-all duration-300"
                                style={{ width: `${row.pct}%`, backgroundColor: g.accent }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-mono-archival text-[11px] text-[#4A525C]">{TABLE_2_GENDER.chiSquare}</p>
            </div>
          )}

          {beat === "table3" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h4 className="font-serif-editorial text-xl font-semibold">
                  {lang === "en" ? "Public post audience within each profile status" : "প্রতিটি প্রোফাইল স্ট্যাটাসে পাবলিক পোস্ট অডিয়েন্স"}
                </h4>
                <button
                  type="button"
                  onClick={() => onOpenReceipt("T3")}
                  className="font-mono-archival text-xs underline text-[#0E5A5A]"
                >
                  Table 3
                </button>
              </div>
              <div className="space-y-4">
                {TABLE_3_AUDIENCE_BY_STATUS.map((r) => (
                  <div key={r.id} className="rounded-xl border border-[#14191F]/10 bg-[#F6F3EC]/60 p-3.5">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-semibold">{r.label[lang]} (n = {r.total})</span>
                      <span className="font-mono-archival">
                        {lang === "en" ? "Public" : "পাবলিক"}: <strong>{r.publicPct.toFixed(1)}%</strong> ({r.publicCount}) · {lang === "en" ? "Restricted" : "সীমিত"}: <strong>{r.noPublicPct.toFixed(1)}%</strong> ({r.noPublicCount})
                      </span>
                    </div>
                    <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#E3EFEF]">
                      <div
                        className="bg-[#B45309] transition-all duration-300"
                        style={{ width: `${r.publicPct}%` }}
                        title="Public audience"
                      />
                      <div
                        className="bg-[#0E5A5A] transition-all duration-300"
                        style={{ width: `${r.noPublicPct}%` }}
                        title="No public audience"
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-[#4A525C]">{r.note[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {beat === "audience" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif-editorial text-xl font-semibold">
                  {lang === "en" ? "Public post audience by gender" : "লিঙ্গভেদে পাবলিক পোস্ট অডিয়েন্স"}
                </h4>
                <div className="inline-flex rounded-full border border-[#14191F]/15 bg-[#F6F3EC] p-0.5 text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => setScope("all")}
                    className={`rounded-full px-3 py-1 transition ${
                      scope === "all" ? "bg-[#14191F] text-white" : "text-[#4A525C]"
                    }`}
                  >
                    {lang === "en" ? "All (N = 146)" : "সবাই (N = 146)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScope("unlocked")}
                    className={`rounded-full px-3 py-1 transition ${
                      scope === "unlocked" ? "bg-[#14191F] text-white" : "text-[#4A525C]"
                    }`}
                  >
                    {lang === "en" ? "Unlocked (n = 88)" : "Unlocked (n = 88)"}
                  </button>
                </div>
              </div>

              <div className="space-y-4" aria-live="polite">
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-medium">{lang === "en" ? "Female students" : "মেয়ে শিক্ষার্থী"}</span>
                    <span className="font-mono-archival font-semibold text-[#0E5A5A]">
                      {activeAudience.female.pct}% ({activeAudience.female.pub} / {activeAudience.female.total})
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-[#F6F3EC]">
                    <div
                      className="h-3.5 rounded-full bg-[#0E5A5A] transition-all duration-300 editorial-ease"
                      style={{ width: `${activeAudience.female.pct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-medium">{lang === "en" ? "Male students" : "ছেলে শিক্ষার্থী"}</span>
                    <span className="font-mono-archival font-semibold text-[#B45309]">
                      {activeAudience.male.pct}% ({activeAudience.male.pub} / {activeAudience.male.total})
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-[#F6F3EC]">
                    <div
                      className="h-3.5 rounded-full bg-[#B45309] transition-all duration-300 editorial-ease"
                      style={{ width: `${activeAudience.male.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#4A525C]">{activeAudience.note[lang]}</p>

              {/* Expandable Statistical Test + Inline SVG 95% CI Forest Strip */}
              <div className="border-t border-[#14191F]/10 pt-3">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowStats((s) => !s)}
                    className="font-mono-archival text-xs font-medium text-[#0E5A5A] underline"
                  >
                    {showStats
                      ? lang === "en" ? "Hide statistical test & 95% CI" : "পরিসংখ্যান ও ৯৫% CI লুকান"
                      : lang === "en" ? "View statistical test & 95% CI forest strip" : "পরিসংখ্যান ও ৯৫% CI দেখুন"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenReceipt("T4")}
                    className="font-mono-archival text-xs underline text-[#4A525C]"
                  >
                    Table 4
                  </button>
                </div>

                {showStats && (
                  <div className="mt-3 rounded-xl bg-[#F6F3EC] p-4">
                    <p className="font-mono-archival text-[11px] text-[#14191F]">{activeAudience.chiSquare}</p>
                    <p className="mt-1 font-mono-archival text-[11px] text-[#B45309]">
                      {activeAudience.orLabel} = {activeAudience.orValue.toFixed(2)}, 95% CI [{activeAudience.ci[0]}, {activeAudience.ci[1]}]
                    </p>
                    {/* SVG Forest Strip (log scale) */}
                    <svg viewBox="0 0 320 62" className="mt-3 w-full" role="img" aria-label="Odds Ratio 95% confidence interval plot">
                      <line x1="24" y1="32" x2="296" y2="32" stroke="#14191F" strokeOpacity="0.2" />
                      {/* OR = 1 reference line */}
                      <line x1={mapOR(1)} y1="10" x2={mapOR(1)} y2="46" stroke="#14191F" strokeDasharray="3 3" strokeOpacity="0.5" />
                      <text x={mapOR(1)} y="57" textAnchor="middle" fontSize="9" fill="#4A525C">1.0</text>
                      {[2, 5, 10, 25].map((tick) => (
                        <text key={tick} x={mapOR(tick)} y="57" textAnchor="middle" fontSize="9" fill="#4A525C">{tick}×</text>
                      ))}
                      {/* CI bar */}
                      <line
                        x1={mapOR(activeAudience.ci[0])}
                        y1="32"
                        x2={mapOR(activeAudience.ci[1])}
                        y2="32"
                        stroke="#0E5A5A"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      {/* Point estimate */}
                      <circle cx={mapOR(activeAudience.orValue)} cy="32" r="6" fill="#B45309" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text x={mapOR(activeAudience.orValue)} y="18" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#B45309">
                        OR {activeAudience.orValue}
                      </text>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ACT 3: Concentric Social Boundary Diagram + CPM Lens + Tables 7 & 8
 * -------------------------------------------------------------------------- */
export function SocialBoundaryExplorer({ lang, onOpenReceipt }) {
  const [selectedCpm, setSelectedCpm] = useState(CPM_CONCEPTS[0].id);
  const currentCpm = CPM_CONCEPTS.find((c) => c.id === selectedCpm) || CPM_CONCEPTS[0];

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Concentric Boundary Diagram */}
        <div className="rounded-2xl border border-[#14191F]/12 bg-white/85 p-5 lg:col-span-6">
          <div className="mb-2 flex items-center justify-between font-mono-archival text-[10px] uppercase tracking-wider text-[#4A525C]">
            <span>{lang === "en" ? "Select a concept below to inspect" : "নিচের বাটন থেকে একটি ধারণা বেছে নিন"}</span>
            <span>CPM Lens</span>
          </div>

          <svg
            viewBox="0 0 360 280"
            className="mx-auto w-full max-w-[360px]"
            role="img"
            aria-label={
              lang === "en"
                ? "Schematic of nested social privacy boundaries and related survey themes. Use the buttons beside the diagram to select a theme."
                : "সামাজিক প্রাইভেসি সীমানা ও জরিপের সংশ্লিষ্ট বিষয়গুলোর ধারণাগত চিত্র। বিষয় বেছে নিতে পাশের বাটন ব্যবহার করুন।"
            }
          >
            {/* Outer ring: Linkage */}
            <circle
              cx="180" cy="140" r="122"
              fill={selectedCpm === "linkage" ? "#E3EFEF" : "#F6F3EC"}
              stroke="#0E5A5A"
              strokeWidth={selectedCpm === "linkage" ? "2.5" : "1.2"}
              strokeDasharray="5 4"
              className="transition-all"
            />
            {/* Middle ring: Permeability */}
            <circle
              cx="180" cy="140" r="88"
              fill={selectedCpm === "permeability" ? "#F8EBDC" : "#FFFFFF"}
              stroke="#B45309"
              strokeWidth={selectedCpm === "permeability" ? "2.5" : "1.2"}
              className="transition-all"
            />
            {/* Inner ring: related network concerns; not a direct co-ownership measure */}
            <circle
              cx="180" cy="140" r="54"
              fill={selectedCpm === "coownership" ? "#E3EFEF" : "#F6F3EC"}
              stroke="#0E5A5A"
              strokeWidth={selectedCpm === "coownership" ? "2.5" : "1.2"}
              className="transition-all"
            />
            {/* Center User */}
            <circle cx="180" cy="140" r="22" fill="#14191F" />
            <text x="180" y="144" textAnchor="middle" fontSize="10" fontWeight="600" fill="#F6F3EC">
              {lang === "en" ? "YOU" : "আপনি"}
            </text>

            {/* Survey indicators; selected state follows the accessible buttons below */}
            {[
              { id: "linkage", x: 180, y: 28, label: "38.4%", sub: lang === "en" ? "Strangers" : "অচেনা" },
              { id: "permeability", x: 282, y: 140, label: "29.5%", sub: lang === "en" ? "Unlocked" : "আনলকড" },
              { id: "coownership", x: 180, y: 215, label: "30.8%", sub: lang === "en" ? "Trust" : "বিশ্বাস" },
              { id: "turbulence", x: 66, y: 140, label: "38.4%", sub: lang === "en" ? "Perceived" : "ধারণা" },
            ].map((node) => {
              const active = selectedCpm === node.id;
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x} cy={node.y} r={active ? 25 : 21}
                    fill={active ? "#14191F" : "#FFFFFF"}
                    stroke={node.id === "turbulence" ? "#B45309" : "#0E5A5A"}
                    strokeWidth="2"
                  />
                  <text
                    x={node.x} y={node.y - 1}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={active ? "#5EEAD4" : "#14191F"}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x} y={node.y + 10}
                    textAnchor="middle"
                    fontSize="7.5"
                    fill={active ? "#F6F3EC" : "#4A525C"}
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* CPM Plain-Language Explainer Panel */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap gap-1.5">
            {CPM_CONCEPTS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCpm(c.id)}
                className={`rounded-full px-3 py-1.5 font-mono-archival text-[11px] font-medium transition ${
                  selectedCpm === c.id
                    ? "bg-[#0E5A5A] text-white"
                    : "border border-[#14191F]/15 bg-white/70 text-[#14191F] hover:border-[#0E5A5A]"
                }`}
              >
                {c.plainTitle[lang]}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#14191F]/12 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-archival text-[10px] uppercase tracking-widest text-[#B45309]">
                CPM · {currentCpm.term}
              </span>
              <span className="font-mono-archival text-xs font-semibold text-[#0E5A5A]">
                {currentCpm.stat}
              </span>
            </div>
            <h3 className="mt-2 font-serif-editorial text-2xl font-semibold">
              {currentCpm.plainTitle[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#14191F]/80">
              {currentCpm.explanation[lang]}
            </p>
            <p className="mt-3 border-t border-dashed border-[#14191F]/15 pt-2.5 font-mono-archival text-[11px] text-[#4A525C]">
              {currentCpm.statLabel[lang]}
            </p>
          </div>

          <p className="text-xs text-[#4A525C]">
            {lang === "en"
              ? "CPM is used as a selective interpretive lens, not as a tested model. The survey did not directly operationalize every CPM construct; percentages shown are responses to specific survey items, not CPM scale scores."
              : "CPM এখানে নির্বাচিত ব্যাখ্যামূলক লেন্স, পরীক্ষিত মডেল নয়। জরিপে CPM-এর প্রতিটি construct সরাসরি operationalize করা হয়নি; দেখানো শতাংশ নির্দিষ্ট survey item-এর উত্তর, CPM scale score নয়।"}
          </p>
        </div>
      </div>

      {/* Separate Visuals: Table 8 (Vulnerabilities) & Table 7 (Perceived Violations) */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#14191F]/10 bg-white/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="font-serif-editorial text-lg font-semibold">
              {lang === "en" ? "Perceived vulnerability factors" : "ঝুঁকির সম্ভাব্য কারণ (ধারণা)"}
            </h4>
            <button type="button" onClick={() => onOpenReceipt("T8")} className="font-mono-archival text-xs underline text-[#0E5A5A]">
              Table 8
            </button>
          </div>
          <div className="space-y-3">
            {TABLE_8_VULNERABILITIES.map((item) => (
              <div key={item.id}>
                <div className="mb-1 flex justify-between gap-2 text-xs">
                  <span>{item.label[lang]}</span>
                  <span className="shrink-0 font-mono-archival font-semibold">{item.pct}% ({item.count})</span>
                </div>
                <div className="h-2 rounded-full bg-[#ECE7DC]">
                  <div className="h-2 rounded-full bg-[#0E5A5A]" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono-archival text-[10px] text-[#4A525C]">
            {lang === "en" ? "Multiple response (N = 146) · Percentages do not sum to 100%." : "একাধিক উত্তর (N = 146) · যোগফল ১০০% নয়।"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#14191F]/10 bg-white/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="font-serif-editorial text-lg font-semibold">
              {lang === "en" ? "Perceived privacy-violation types" : "Perceived প্রাইভেসি লঙ্ঘনের ধরন"}
            </h4>
            <button type="button" onClick={() => onOpenReceipt("T7")} className="font-mono-archival text-xs underline text-[#0E5A5A]">
              Table 7
            </button>
          </div>
          <div className="space-y-3.5">
            {TABLE_7_VIOLATIONS.map((item) => (
              <div key={item.id}>
                <div className="mb-1 flex justify-between gap-2 text-xs">
                  <span>
                    {item.label[lang]}
                    {item.compound && (
                      <span className="ml-1.5 rounded bg-[#F8EBDC] px-1.5 py-0.5 font-mono-archival text-[9px] text-[#B45309]">
                        {lang === "en" ? "compound" : "যৌগিক"}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 font-mono-archival font-semibold">{item.pct}% ({item.count})</span>
                </div>
                <div className="h-2 rounded-full bg-[#ECE7DC]">
                  <div className="h-2 rounded-full bg-[#B45309]" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono-archival text-[10px] text-[#4A525C]">
            {lang === "en"
              ? "Multiple response (N = 146) · Perceived violation types, NOT verified personal incidents."
              : "একাধিক উত্তর (N = 146) · এগুলো ধারণা, যাচাইকৃত ব্যক্তিগত ঘটনা নয়।"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ACT 4: Dark Obsidian X-Ray Platform Curtain (Tap or Slide)
 * -------------------------------------------------------------------------- */
export function PlatformXRayStage({ lang, onOpenReceipt }) {
  const [xray, setXray] = useState(55);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Interactive X-Ray Surface */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#1A2028] p-6">
            <div className="mb-4 flex items-center justify-between font-mono-archival text-[10px] uppercase tracking-wider text-white/60">
              <span>{lang === "en" ? "Surface UI (Profile Lock)" : "উপরের পর্দা (Profile Lock)"}</span>
              <span className="text-[#5EEAD4]">{lang === "en" ? "Perceived Platform Layer" : "প্ল্যাটফর্ম ডেটা স্তর"}</span>
            </div>

            <div className="relative h-44 overflow-hidden rounded-xl border border-white/10">
              {/* Underlying Platform Layer */}
              <div className="absolute inset-0 flex flex-col justify-center bg-[#0B1217] p-5 font-mono-archival">
                <div className="text-xs text-[#5EEAD4]">INSTITUTIONAL LAYER · BEYOND CPM</div>
                <div className="mt-2 grid grid-cols-2 gap-3 text-[11px] text-white/80">
                  <div className="rounded border border-[#5EEAD4]/25 bg-black/40 p-2.5">
                    <div className="text-lg font-semibold text-[#5EEAD4]">88.4%</div>
                    <div className="text-[10px] text-white/70">Meta product & data exchange (129/146)</div>
                  </div>
                  <div className="rounded border border-[#FBBF24]/30 bg-black/40 p-2.5">
                    <div className="text-lg font-semibold text-[#FBBF24]">68.5%</div>
                    <div className="text-[10px] text-white/70">Data analysis & sale claim (100/146)</div>
                  </div>
                </div>
              </div>

              {/* Top Surface Layer clipped by xray % */}
              <div
                className="absolute inset-y-0 left-0 flex flex-col justify-center overflow-hidden border-r-2 border-[#5EEAD4] bg-[#242D38] p-5 transition-all duration-150"
                style={{ width: `${100 - xray}%` }}
              >
                <div className="min-w-[240px]">
                  <div className="font-mono-archival text-[10px] uppercase text-white/60">
                    {lang === "en" ? "What individual settings control" : "ব্যক্তিগত সেটিংস যা নিয়ন্ত্রণ করে"}
                  </div>
                  <div className="mt-1 font-serif-editorial text-lg font-semibold text-white">
                    {lang === "en" ? "Friends-only timeline & locked photo" : "ফ্রেন্ডস-অনলি টাইমলাইন ও লকড ছবি"}
                  </div>
                  <p className="mt-1 text-xs text-white/70">
                    {lang === "en"
                      ? "Limits peer visibility—cannot negotiate platform data collection."
                      : "অন্য ব্যবহারকারীর দৃশ্যমানতা কমায়—প্ল্যাটফর্মের ডেটা সংগ্রহ নয়।"}
                  </p>
                </div>
              </div>
            </div>

            {/* Tap-friendly slider + presets */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={xray}
                aria-label={lang === "en" ? "Reveal platform layer" : "প্ল্যাটফর্ম স্তর দেখুন"}
                onChange={(e) => setXray(Number(e.target.value))}
                className="flex-1 accent-[#5EEAD4]"
              />
              <div className="flex gap-1.5 font-mono-archival text-[10px]">
                <button
                  type="button"
                  onClick={() => setXray(0)}
                  className="rounded-full border border-white/20 px-2.5 py-1 text-white/80 hover:border-[#5EEAD4]"
                >
                  {lang === "en" ? "Surface" : "উপরে"}
                </button>
                <button
                  type="button"
                  onClick={() => setXray(100)}
                  className="rounded-full border border-[#5EEAD4]/50 bg-[#5EEAD4]/15 px-2.5 py-1 text-[#5EEAD4]"
                >
                  {lang === "en" ? "Full X-Ray" : "পুরো X-Ray"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interpretation & Compound Warning */}
        <div className="space-y-4 lg:col-span-5">
          <div className="border-l-2 border-[#FBBF24] pl-4">
            <h3 className="font-serif-editorial text-xl font-semibold text-white">
              {lang === "en"
                ? "Why CPM alone cannot explain this layer"
                : "কেন শুধু CPM দিয়ে এই স্তর ব্যাখ্যা করা যায় না"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              {lang === "en"
                ? "CPM describes privacy rules negotiated between people. Commercial platform data practices sit on a separate institutional layer beyond interpersonal rules."
                : "CPM মূলত মানুষের পারস্পরিক প্রাইভেসি নিয়ম ব্যাখ্যা করে। বাণিজ্যিক প্ল্যাটফর্মের ডেটা ব্যবহার একটি আলাদা প্রাতিষ্ঠানিক স্তর।"}
            </p>
          </div>
          <p className="rounded-xl border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-white/75">
            {lang === "en"
              ? "Evidence boundary: Both 88.4% and 68.5% come from compound survey items and capture respondents' perceptions—not independent proof of Facebook's actual data practices."
              : "সাক্ষ্যের সীমা: ৮৮.৪% এবং ৬৮.৫%—দুটিই যৌগিক প্রশ্নে পাওয়া শিক্ষার্থীদের ধারণা; এগুলো Facebook-এর বাস্তব কার্যক্রমের স্বাধীন প্রমাণ নয়।"}
          </p>
          <div className="flex gap-4 font-mono-archival text-xs">
            <button type="button" onClick={() => onOpenReceipt("T6")} className="underline text-[#5EEAD4]">
              Table 6
            </button>
            <button type="button" onClick={() => onOpenReceipt("T7")} className="underline text-[#FBBF24]">
              Table 7
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ACT 5: Restrained Reported Effects with Content Note Gate (Table 9)
 * -------------------------------------------------------------------------- */
export function ReportedEffectsSection({ lang, onOpenReceipt }) {
  const [revealed, setRevealed] = useState(false);

  const visibleItems = TABLE_9_EFFECTS.filter((item) => !item.sensitive || revealed);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#14191F]/12 bg-white/85 p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif-editorial text-xl font-semibold">
              {lang === "en"
                ? "Reported effects on respondent or acquaintance"
                : "নিজে বা পরিচিতজনের ক্ষেত্রে রিপোর্টকৃত প্রভাব"}
            </h3>
            <p className="font-mono-archival text-[11px] text-[#4A525C]">
              Table 9 · Multiple response (N = 146)
            </p>
          </div>
          <button type="button" onClick={() => onOpenReceipt("T9")} className="font-mono-archival text-xs underline text-[#0E5A5A]">
            {lang === "en" ? "Full Table 9 Receipt" : "পূর্ণ টেবিল ৯ রিসিট"}
          </button>
        </div>

        <div className="space-y-3.5">
          {visibleItems.map((item) => (
            <div key={item.id}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span>{item.label[lang]}</span>
                  {item.sensitive && (
                    <span className="rounded bg-[#ECE7DC] px-1.5 py-0.5 font-mono-archival text-[9px] text-[#4A525C]">
                      {lang === "en" ? "sensitive" : "সংবেদনশীল"}
                    </span>
                  )}
                </span>
                <span className="font-mono-archival text-xs font-semibold">
                  {item.pct}% ({item.count}/146)
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-[#F6F3EC]">
                <div
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    item.sensitive ? "bg-[#4A525C]" : "bg-[#0E5A5A]"
                  }`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Restrained Content Gate */}
        <div className="mt-6 rounded-xl border border-[#14191F]/15 bg-[#F6F3EC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-xs leading-relaxed text-[#14191F]/80">
              {lang === "en"
                ? "Content note: Four additional items in Table 9 mention depression, self-harm, suicidal thought, and suicide (asked about “you or your acquaintance”—not verified diagnoses or prevalence rates)."
                : "কনটেন্ট নোট: টেবিল ৯-এর বাকি চারটি আইটেমে হতাশা, আত্মহানি, আত্মহত্যার চিন্তা এবং আত্মহত্যার উল্লেখ আছে (“আপনি বা আপনার পরিচিত কেউ”-এর ক্ষেত্রে—কোনো ক্লিনিক্যাল ডায়াগনোসিস নয়)।"}
            </p>
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="shrink-0 rounded-full border border-[#14191F]/30 bg-white px-4 py-1.5 text-xs font-semibold transition hover:bg-[#14191F] hover:text-white"
            >
              {revealed
                ? lang === "en" ? "Hide sensitive items" : "সংবেদনশীল আইটেম লুকান"
                : lang === "en" ? "Show all 7 Table 9 items" : "সব ৭টি আইটেম দেখুন"}
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#4A525C]">
        {lang === "en"
          ? "Careful phrasing: More respondents selected trust issues (63.7%) and loss of prestige (50.7%) than loss of wealth (12.3%) in this multiple-response item. These figures cannot be read as prevalence rates or verified causal outcomes."
          : "সতর্ক ব্যাখ্যা: এই multiple-response প্রশ্নে আর্থিক ক্ষতির (১২.৩%) চেয়ে trust issues (৬৩.৭%) ও সম্মানহানি (৫০.৭%) বেশি সংখ্যক শিক্ষার্থী select করেছেন। এগুলোকে prevalence rate বা যাচাইকৃত কার্যকারণ হিসেবে পড়া যাবে না।"}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * ACT 6: Reflection Checklist with Radial Progress Ring (Table 10)
 * -------------------------------------------------------------------------- */
export function ReflectionChecklist({ lang, onOpenReceipt }) {
  const [checked, setChecked] = useState({});
  const toggle = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const count = Object.values(checked).filter(Boolean).length;
  const total = TABLE_10_PREVENTION.length;
  const radius = 26;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - count / total);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#14191F]/12 bg-white/85 p-5">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" aria-hidden="true">
            <circle cx="32" cy="32" r={radius} fill="none" stroke="#ECE7DC" strokeWidth="5" />
            <circle
              cx="32" cy="32" r={radius}
              fill="none"
              stroke="#0E5A5A"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 32 32)"
              className="transition-all duration-300"
            />
            <text x="32" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill="#14191F">
              {count}/{total}
            </text>
          </svg>
          <div>
            <h3 className="font-serif-editorial text-xl font-semibold">
              {lang === "en" ? "Personal reflection checklist" : "নিজের প্রাইভেসি রিফ্লেকশন চেকলিস্ট"}
            </h3>
            <p className="text-xs text-[#4A525C]">
              {lang === "en"
                ? "Based on Table 10 believed preventive measures. Stays in your browser only—not a new empirical measurement."
                : "টেবিল ১০-এর পদক্ষেপগুলোর ভিত্তিতে। আপনার উত্তর সার্ভারে সেভ হয় না—এটি কেবল ব্যক্তিগত রিফ্লেকশন টুল।"}
            </p>
          </div>
        </div>
        <button type="button" onClick={() => onOpenReceipt("T10")} className="font-mono-archival text-xs underline text-[#0E5A5A]">
          Table 10
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {TABLE_10_PREVENTION.map((item) => {
          const isChecked = !!checked[item.id];
          return (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                isChecked
                  ? "border-[#0E5A5A] bg-[#E3EFEF]/50"
                  : "border-[#14191F]/12 bg-white/80 hover:border-[#0E5A5A]/45"
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(item.id)}
                className="mt-1 h-4 w-4 accent-[#0E5A5A]"
              />
              <span className="flex-1">
                <span className="block text-sm font-medium">{item.label[lang]}</span>
                <span className="font-mono-archival text-[11px] text-[#4A525C]">
                  {lang === "en"
                    ? `Selected by ${item.pct}% (${item.count}/146)`
                    : `নির্বাচন করেছেন ${item.pct}% (${item.count}/146)`}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <p className="text-xs leading-relaxed text-[#4A525C]">
        {lang === "en"
          ? "Notice the contrast across separate survey items: 53.4% selected knowing Facebook's privacy terms as a helpful measure (Table 10), while 25.3% reported having read Meta's privacy policy (Table 6). Meanwhile, top preventive beliefs focus on personal security, whereas institutional platform data practices sit on a different layer."
          : "দুটি আলাদা প্রশ্নের মধ্যকার contrast লক্ষণীয়: ৫৩.৪% প্রাইভেসি টার্মস জানাকে প্রতিরোধে সহায়ক বলেছেন (টেবিল ১০), কিন্তু Meta-র পলিসি পড়েছেন ২৫.৩% (টেবিল ৬)। আর শীর্ষ প্রতিরোধমূলক বিশ্বাসগুলো ব্যক্তিগত নিরাপত্তাকেন্দ্রিক, অথচ প্ল্যাটফর্মের ডেটা প্র্যাকটিস আলাদা প্রাতিষ্ঠানিক স্তরের বিষয়।"}
      </p>
    </div>
  );
}
