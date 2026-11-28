"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Upload,
  Shirt,
  User,
  Wand2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

export default function FitMatchApp() {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [garmentImage, setGarmentImage] = useState<string | null>(null);
  const [occasion, setOccasion] = useState("ყოველდღიური / Casual");
  const [stylePreference, setStylePreference] = useState("");

  const [tryOnResult, setTryOnResult] = useState<string | null>(null);
  const [stylistAdvice, setStylistAdvice] = useState<string | null>(null);

  const [loadingTryOn, setLoadingTryOn] = useState(false);
  const [loadingStylist, setLoadingStylist] = useState(false);
  const [errorTryOn, setErrorTryOn] = useState<string | null>(null);
  const [errorStylist, setErrorStylist] = useState<string | null>(null);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setter(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const runVirtualTryOn = async () => {
    if (!userImage || !garmentImage) return;
    setLoadingTryOn(true);
    setErrorTryOn(null);
    setTryOnResult(null);

    try {
      const res = await fetch("/api/tryon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userImage,
          garmentImage,
          description: stylePreference || occasion,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "შეცდომა მორგებისას");
      setTryOnResult(data.resultUrl);
    } catch (err: unknown) {
      setErrorTryOn(
        err instanceof Error ? err.message : "სერვერი დროებით დაკავებულია"
      );
    } finally {
      setLoadingTryOn(false);
    }
  };

  const runAiStylist = async () => {
    if (!userImage || !garmentImage) return;
    setLoadingStylist(true);
    setErrorStylist(null);
    setStylistAdvice(null);

    try {
      const res = await fetch("/api/stylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userImage,
          garmentImage,
          occasion,
          stylePreference,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "შეცდომა ანალიზისას");
      setStylistAdvice(data.advice);
    } catch (err: unknown) {
      setErrorStylist(
        err instanceof Error ? err.message : "ვერ მოხერხდა ანალიზი"
      );
    } finally {
      setLoadingStylist(false);
    }
  };

  const handleGenerateAll = () => {
    if (!userImage || !garmentImage) return;
    runVirtualTryOn();
    runAiStylist();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white">
                FitMatch AI
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Virtual Try-On & AI Stylist
              </span>
            </div>
          </div>
          <div className="text-xs text-slate-400">
           <a
  href="/survey"
  className="text-xs font-medium px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition"
>
  კითხვარის შევსება →
</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* Hero */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent leading-tight">
            მოირგე სამოსი ვირტუალურად ყიდვამდე
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            ატვირთე შენი ფოტო და სასურველი ტანსაცმელი — ჩვენი AI აგენტი შექმნის
            ვირტუალური მორგების შედეგს და მოგცემს პერსონალურ სტილისტურ რჩევებს.
          </p>
        </div>

        {/* Upload & Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* 1. User Photo */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
              <User className="w-4 h-4 text-indigo-400" />
              <span>1. თქვენი ფოტო</span>
            </div>
            <label className="flex-1 min-h-[260px] border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-slate-800/40 transition relative group">
              {userImage ? (
                <>
                  <img
                    src={userImage}
                    alt="User"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs font-medium text-white">
                    ფოტოს შეცვლა
                  </div>
                </>
              ) : (
                <div className="text-center p-6">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-300">
                    ატვირთეთ პორტრეტი ან სრული ფოტო
                  </p>
                  <p className="text-xs text-slate-500 mt-1">PNG, JPG (მაქს. 5MB)</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageUpload(e, setUserImage)}
              />
            </label>
          </div>

          {/* 2. Garment Photo */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
              <Shirt className="w-4 h-4 text-purple-400" />
              <span>2. სასურველი ტანსაცმელი</span>
            </div>
            <label className="flex-1 min-h-[260px] border-2 border-dashed border-slate-700 hover:border-purple-500 rounded-xl flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-slate-800/40 transition relative group">
              {garmentImage ? (
                <>
                  <img
                    src={garmentImage}
                    alt="Garment"
                    className="w-full h-64 object-contain bg-slate-900/50"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs font-medium text-white">
                    სამოსის შეცვლა
                  </div>
                </>
              ) : (
                <div className="text-center p-6">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-300">
                    ატვირთეთ ტანსაცმლის ფოტო
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    მაისური, პერანგი, პიჯაკი ან კაბა
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageUpload(e, setGarmentImage)}
              />
            </label>
          </div>

          {/* 3. Preferences & Action */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Wand2 className="w-4 h-4 text-emerald-400" />
                <span>3. პარამეტრები</span>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5">
                  სად აპირებთ ჩაცმას?
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="ყოველდღიური / Casual">ყოველდღიური / Casual</option>
                  <option value="საქმიანი / ოფისი">საქმიანი / ოფისი</option>
                  <option value="საღამოს წვეულება / Event">საღამოს წვეულება / Event</option>
                  <option value="უნივერსიტეტი / შეხვედრა მეგობრებთან">
                    უნივერსიტეტი / შეხვედრა
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5">
                  დამატებითი სურვილი (არასავალდებულო)
                </label>
                <textarea
                  rows={3}
                  value={stylePreference}
                  onChange={(e) => setStylePreference(e.target.value)}
                  placeholder="მაგ: მაინტერესებს რა ფერის შარვალთან და ფეხსაცმელთან ჯობს შეხამება..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateAll}
              disabled={!userImage || !garmentImage || loadingTryOn || loadingStylist}
              className="w-full py-3.5 px-5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/25 transition flex items-center justify-center gap-2"
            >
              {loadingTryOn || loadingStylist ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>AI აგენტი მუშაობს...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>მორგება და სტილის ანალიზი</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {(loadingTryOn ||
          loadingStylist ||
          tryOnResult ||
          stylistAdvice ||
          errorTryOn ||
          errorStylist) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Virtual Try-On Output */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-base text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                  ვირტუალური მორგების შედეგი
                </h2>
                {tryOnResult && (
                  <button
                    onClick={runVirtualTryOn}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> თავიდან
                  </button>
                )}
              </div>

              {loadingTryOn && (
                <div className="h-80 rounded-xl bg-slate-800/50 border border-slate-700/50 flex flex-col items-center justify-center text-center p-6">
                  <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mb-3" />
                  <p className="text-sm font-medium text-slate-200">
                    მიმდინარეობს სამოსის რეალისტური მორგება...
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    IDM-VTON მოდელს შეიძლება დასჭირდეს 20–40 წამი
                  </p>
                </div>
              )}

              {errorTryOn && (
                <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">ვირტუალური მორგება ვერ შესრულდა</p>
                    <p className="text-xs mt-1 opacity-90">{errorTryOn}</p>
                  </div>
                </div>
              )}

              {tryOnResult && (
                <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                  <img
                    src={tryOnResult}
                    alt="Virtual Try-On Result"
                    className="w-full max-h-[460px] object-contain mx-auto"
                  />
                </div>
              )}
            </div>

            {/* AI Stylist Output */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-base text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  AI სტილისტის პერსონალური რჩევა
                </h2>
              </div>

              {loadingStylist && (
                <div className="h-80 rounded-xl bg-slate-800/50 border border-slate-700/50 flex flex-col items-center justify-center text-center p-6">
                  <Loader2 className="w-8 h-8 text-purple-400 animate-spin mb-3" />
                  <p className="text-sm font-medium text-slate-200">
                    AI სტილისტი აანალიზებს ფერებსა და სტილს...
                  </p>
                </div>
              )}

              {errorStylist && (
                <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">სტილისტის შეცდომა</p>
                    <p className="text-xs mt-1 opacity-90">{errorStylist}</p>
                  </div>
                </div>
              )}

              {stylistAdvice && (
                <div className="prose prose-invert prose-sm max-w-none bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 text-slate-200 whitespace-pre-line leading-relaxed">
                  {stylistAdvice}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
