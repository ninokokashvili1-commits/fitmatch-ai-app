"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Send, CheckCircle2, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

export default function SurveyPage() {
  const [email, setEmail] = useState("");
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [q3, setQ3] = useState("");
  const [q4, setQ4] = useState("");
  const [q5, setQ5] = useState("");
  const [consent, setConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!q1 || !q2.trim() || !q3.trim() || !q4.trim() || !q5 || !consent) {
      setStatus({ type: "error", text: "გთხოვთ შეავსოთ ყველა სავალდებულო ველი და მონიშნოთ თანხმობა." });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, q1, q2, q3, q4, q5, consent }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "გაგზავნა ვერ მოხერხდა");
      }

      setStatus({ type: "success", text: "მადლობა! თქვენი პასუხი წარმატებით ჩაიწერა კვლევის ცხრილში." });
      setEmail("");
      setQ1("");
      setQ2("");
      setQ3("");
      setQ4("");
      setQ5("");
      setConsent(false);
    } catch (err: unknown) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "დაფიქსირდა შეცდომა",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4" /> მთავარ აპლიკაციაზე დაბრუნება
          </Link>
          <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            მომხმარებელთა კვლევა
          </span>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-2">
            <Sparkles className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl sm:text-3xl font-bold text-white">FitMatch AI — კითხვარი</h1>
          </div>
          <p className="text-sm text-slate-400 mb-6">
            გთხოვთ უპასუხოთ 5 მოკლე კითხვას ონლაინ შოპინგისა და სამოსის მორგების გამოცდილებაზე.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                ელფოსტა (არასავალდებულო — თუ გსურთ პროდუქტის ბეტა ვერსიის მიღება)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                1. რამდენად ხშირად ყიდულობთ ტანსაცმელს ონლაინ? *
              </label>
              <select
                required
                value={q1}
                onChange={(e) => setQ1(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="" disabled>აირჩიეთ პასუხი...</option>
                <option value="კვირაში ერთხელ ან მეტჯერ">კვირაში ერთხელ ან მეტჯერ</option>
                <option value="თვეში 1-2-ჯერ">თვეში 1-2-ჯერ</option>
                <option value="რამდენიმე თვეში ერთხელ">რამდენიმე თვეში ერთხელ</option>
                <option value="იშვიათად / ვერიდები ონლაინ ყიდვას">იშვიათად / ვერიდები ონლაინ ყიდვას</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                2. როდის შეგექმნათ ბოლოს პრობლემა, რომ ვერ წარმოიდგინეთ როგორ მოგიხდებოდათ სამოსი? *
              </label>
              <input
                type="text"
                required
                value={q2}
                onChange={(e) => setQ2(e.target.value)}
                placeholder="მაგ: გასულ კვირას პიჯაკის/კაბის გამოწერისას..."
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                3. რომელი არსებული გადაწყვეტა სცადეთ და რა არ მოგეწონათ? *
              </label>
              <textarea
                rows={2}
                required
                value={q3}
                onChange={(e) => setQ3(e.target.value)}
                placeholder="მაგ: ზომების ცხრილი, მოდელის ფოტოების შედარება, სხვა აპლიკაციები..."
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                4. ახლა როგორ აგვარებთ ამ პრობლემას და რა არის ყველაზე რთული? *
              </label>
              <textarea
                rows={2}
                required
                value={q4}
                onChange={(e) => setQ4(e.target.value)}
                placeholder="მაგ: ვყიდულობ ორ ზომას და ერთს ვაბრუნებ, ან საერთოდ ვერ ვრისკავ ყიდვას..."
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                5. რა შედეგი დაგეხმარებოდათ ყველაზე მეტად ონლაინ შერჩევისას? *
              </label>
              <select
                required
                value={q5}
                onChange={(e) => setQ5(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="" disabled>აირჩიეთ სასურველი ფუნქცია...</option>
                <option value="ჩემს ფოტოზე სამოსის რეალისტური მორგება (Virtual Try-On)">
                  ჩემს ფოტოზე სამოსის რეალისტური მორგება (Virtual Try-On)
                </option>
                <option value="AI სტილისტის რჩევა ფერისა და სტილის შეხამებაზე">
                  AI სტილისტის რჩევა ფერისა და სტილის შეხამებაზე
                </option>
                <option value="ორივე ერთად: ვირტუალური მორგება + AI სტილისტი">
                  ორივე ერთად: ვირტუალური მორგება + AI სტილისტი
                </option>
              </select>
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/70 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-slate-600 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-xs text-slate-300 leading-relaxed">
                ვეთანხმები, რომ ჩემი პასუხები გამოყენებულ იქნას ანონიმურად სასწავლო კვლევისა და FitMatch AI პროდუქტის გაუმჯობესების მიზნით. *
              </span>
            </label>

            {status && (
              <div
                className={`p-4 rounded-xl text-sm flex items-start gap-2.5 ${
                  status.type === "success"
                    ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
                    : "bg-rose-500/15 border border-rose-500/30 text-rose-300"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 shadow-lg shadow-indigo-500/25 transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>იგზავნება...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>პასუხის გაგზავნა</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
