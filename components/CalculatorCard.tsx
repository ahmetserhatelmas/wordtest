"use client";

import { useMemo, useState } from "react";
import { LanguageSelect } from "./LanguageSelect";

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "tr", label: "Turkish" },
  { value: "de", label: "German" },
] as const;

const prices: Record<string, number> = {
  "en-tr": 0.1,
  "tr-en": 0.12,
  "en-de": 0.15,
};

const DEFAULT_PRICE = 0.1;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function formatTry(amount: number): string {
  return `₺${amount.toFixed(2)}`;
}

export function CalculatorCard() {
  const [text, setText] = useState("");
  const [source, setSource] = useState("en");
  const [target, setTarget] = useState("tr");

  const wordCount = useMemo(() => countWords(text), [text]);
  const pairKey = `${source}-${target}`;
  const pricePerWord = prices[pairKey] ?? DEFAULT_PRICE;
  const canCalculate = wordCount > 0;
  const totalPrice = canCalculate ? wordCount * pricePerWord : null;

  return (
    <div className="w-full max-w-xl rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_24px_80px_-24px_rgba(15,23,42,0.12),0_0_0_1px_rgba(15,23,42,0.04)] sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <label
            htmlFor="source-text"
            className="text-sm font-medium tracking-tight text-zinc-600"
          >
            Your text
          </label>
          <textarea
            id="source-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            rows={8}
            className="min-h-[200px] w-full resize-y rounded-2xl border border-zinc-200/90 bg-zinc-50/50 px-4 py-4 text-[15px] leading-relaxed text-zinc-900 shadow-inner outline-none transition-all duration-200 placeholder:text-zinc-400 focus:border-zinc-300 focus:bg-white focus:shadow-md focus:ring-2 focus:ring-zinc-900/5"
          />
          <p
            className="text-sm tabular-nums text-zinc-500 transition-colors duration-200"
            aria-live="polite"
          >
            <span
              key={wordCount}
              className="inline-block animate-[fadeIn_0.25s_ease-out]"
            >
              {wordCount === 0 ? "0 words" : `${wordCount} word${wordCount === 1 ? "" : "s"}`}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <LanguageSelect
            id="source-lang"
            label="Source language"
            value={source}
            onChange={setSource}
            options={[...LANGUAGE_OPTIONS]}
          />
          <LanguageSelect
            id="target-lang"
            label="Target language"
            value={target}
            onChange={setTarget}
            options={[...LANGUAGE_OPTIONS]}
          />
        </div>

        <div className="rounded-2xl border border-zinc-100 bg-gradient-to-b from-zinc-50/80 to-white p-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Estimate
          </p>
          <dl className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 text-[15px]">
              <dt className="text-zinc-500">Word count</dt>
              <dd className="tabular-nums font-medium text-zinc-800 transition-all duration-200">
                {wordCount}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 text-[15px]">
              <dt className="text-zinc-500">Price per word</dt>
              <dd className="tabular-nums font-medium text-zinc-800 transition-all duration-200">
                {formatTry(pricePerWord)}
              </dd>
            </div>
            <div className="my-1 h-px bg-zinc-200/80" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <dt className="text-sm font-medium text-zinc-600">Total</dt>
              <dd
                className={`text-3xl font-semibold tracking-tight tabular-nums transition-all duration-300 sm:text-4xl ${
                  canCalculate ? "text-zinc-900" : "text-zinc-300"
                }`}
                aria-live="polite"
              >
                {canCalculate && totalPrice !== null ? (
                  <span
                    key={`${totalPrice}-${pairKey}`}
                    className="inline-block animate-[fadeIn_0.3s_ease-out]"
                  >
                    {formatTry(totalPrice)}
                  </span>
                ) : (
                  <span className="text-2xl font-medium text-zinc-400 sm:text-3xl">
                    —
                  </span>
                )}
              </dd>
            </div>
            {!canCalculate && (
              <p className="text-sm text-zinc-400 transition-opacity duration-200">
                Enter text to see your estimate.
              </p>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
