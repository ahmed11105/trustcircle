"use client";

import { useState } from "react";
import { Question, GameMode } from "@/lib/supabase";

interface GameCardProps {
  question: Question;
  gameMode: GameMode;
  truthOrDare: "truth" | "dare" | null;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export default function GameCard({
  question,
  gameMode,
  truthOrDare,
  onNext,
  onPrev,
  isFirst,
  isLast,
}: GameCardProps) {
  const [animating, setAnimating] = useState(false);

  const handleNext = () => {
    if (isLast) return;
    setAnimating(true);
    setTimeout(() => {
      onNext();
      setAnimating(false);
    }, 200);
  };

  const handlePrev = () => {
    if (isFirst) return;
    setAnimating(true);
    setTimeout(() => {
      onPrev();
      setAnimating(false);
    }, 200);
  };

  const isWouldYouRather = gameMode.slug === "would-you-rather";
  const isTruthOrDare = gameMode.slug === "truth-or-dare";

  const cardGradients: Record<string, string> = {
    "most-likely-to": "from-blue-900/40 to-cyan-900/40",
    "would-you-rather": "from-purple-900/40 to-pink-900/40",
    "never-have-i-ever": "from-green-900/40 to-emerald-900/40",
    "truth-or-dare": truthOrDare === "dare"
      ? "from-orange-900/40 to-red-900/40"
      : "from-blue-900/40 to-indigo-900/40",
    "hotter-takes": "from-red-900/40 to-amber-900/40",
  };

  const gradient = cardGradients[gameMode.slug] || "from-gray-900/40 to-gray-800/40";

  return (
    <div className="flex-1 flex flex-col">
      {/* Card */}
      <div
        className={`flex-1 min-h-[320px] rounded-3xl bg-gradient-to-br ${gradient} border border-[#2a2a3a] p-8 flex flex-col items-center justify-center text-center card-glow transition-all duration-200 ${
          animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {/* Mode label */}
        <div className="mb-6">
          {isTruthOrDare && (
            <span
              className={`inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                truthOrDare === "dare"
                  ? "bg-red-500/20 text-red-300 border border-red-500/30"
                  : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
              }`}
            >
              {truthOrDare}
            </span>
          )}
          {!isTruthOrDare && (
            <span className="inline-block px-4 py-1 rounded-full text-xs font-medium uppercase tracking-wider bg-white/5 text-gray-400 border border-white/10">
              {gameMode.name}
            </span>
          )}
        </div>

        {/* Question text */}
        {isWouldYouRather ? (
          <div className="space-y-6 w-full">
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <p className="text-lg sm:text-xl font-medium text-purple-200">
                {question.option_a}
              </p>
            </div>
            <div className="flex items-center justify-center">
              <span className="text-sm font-bold text-gray-500 bg-[#0a0a0f] px-4 py-1 rounded-full border border-[#2a2a3a]">
                OR
              </span>
            </div>
            <div className="p-4 rounded-xl bg-pink-500/10 border border-pink-500/20">
              <p className="text-lg sm:text-xl font-medium text-pink-200">
                {question.option_b}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-xl sm:text-2xl font-medium text-white leading-relaxed">
            {question.question_text}
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6 gap-4">
        <button
          onClick={handlePrev}
          disabled={isFirst}
          className={`flex-1 py-3 rounded-xl font-medium transition-all duration-300 ${
            isFirst
              ? "bg-[#12121a] text-gray-600 cursor-not-allowed"
              : "bg-[#16161f] text-gray-300 hover:bg-[#1c1c2a] hover:text-white border border-[#2a2a3a] hover:border-gray-500"
          }`}
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={isLast}
          className={`flex-1 py-3 rounded-xl font-medium transition-all duration-300 ${
            isLast
              ? "bg-[#12121a] text-gray-600 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-500/20"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
