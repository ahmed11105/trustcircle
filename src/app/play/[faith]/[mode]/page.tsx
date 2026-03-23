"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Faith, GameMode, Category, Question } from "@/lib/supabase";
import { getFaith, getGameMode, getCategories, getQuestions } from "@/lib/data";
import GameCard from "@/components/GameCard";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function GamePage({
  params,
}: {
  params: { faith: string; mode: string };
}) {
  const [faith, setFaith] = useState<Faith | null>(null);
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [, setSelectedCategory] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const [truthOrDare, setTruthOrDare] = useState<"truth" | "dare" | null>(null);

  // Load faith, mode, and categories
  useEffect(() => {
    async function loadInitialData() {
      const [faithData, modeData, catData] = await Promise.all([
        getFaith(params.faith),
        getGameMode(params.mode),
        getCategories(),
      ]);

      if (faithData) setFaith(faithData);
      if (modeData) setGameMode(modeData);
      setCategories(catData);
      setLoading(false);
    }
    loadInitialData();
  }, [params.faith, params.mode]);

  // Load questions when category is selected
  const loadQuestions = useCallback(
    async (categorySlug: string) => {
      if (!faith || !gameMode) return;

      setSelectedCategory(categorySlug);
      setCurrentIndex(0);
      setTruthOrDare(null);

      const data = await getQuestions(faith.id, gameMode.id, categorySlug);
      setQuestions(shuffleArray(data));
      setShowInstructions(false);
    },
    [faith, gameMode]
  );

  const nextQuestion = () => {
    setCurrentIndex((prev) => prev + 1);
    if (isTruthOrDare) setTruthOrDare(null);
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      if (isTruthOrDare) setTruthOrDare(null);
    }
  };

  const reshuffleQuestions = () => {
    setQuestions(shuffleArray(questions));
    setCurrentIndex(0);
    setTruthOrDare(null);
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-500 animate-pulse">Loading...</div>
      </main>
    );
  }

  if (!faith || !gameMode) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl text-gray-400">Game not found</p>
        <Link href="/" className="text-purple-400 hover:underline">
          Go home
        </Link>
      </main>
    );
  }

  const isTruthOrDare = gameMode.slug === "truth-or-dare";

  // For truth or dare, filter questions based on user's choice
  const displayQuestions =
    isTruthOrDare && truthOrDare
      ? questions.filter((q) => q.is_dare === (truthOrDare === "dare"))
      : questions;
  const currentQuestion = displayQuestions[currentIndex];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      {/* Header */}
      <div className="w-full max-w-lg mb-6">
        <Link
          href={`/play/${faith.slug}`}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to games
        </Link>

        <div className="text-center mt-4">
          <span className="text-3xl">{gameMode.icon}</span>
          <h1 className="text-2xl font-bold text-white mt-2">{gameMode.name}</h1>
        </div>
      </div>

      {/* Category selector (vibe picker) */}
      {showInstructions && (
        <div className="w-full max-w-lg animate-slide-up">
          {/* Instructions card */}
          <div className="bg-[#16161f] border border-[#2a2a3a] rounded-2xl p-6 mb-8">
            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-3">
              How to play
            </h3>
            <p className="text-gray-300 leading-relaxed">{gameMode.instructions}</p>
          </div>

          <p className="text-center text-sm text-gray-500 uppercase tracking-widest mb-4">
            Pick your vibe
          </p>

          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => loadQuestions(cat.slug)}
                className="p-4 rounded-xl bg-[#16161f] border border-[#2a2a3a] hover:border-purple-500/50 hover:bg-[#1c1c2a] transition-all duration-300 text-center group"
              >
                <span className="text-2xl block mb-2">{cat.emoji}</span>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Game area */}
      {!showInstructions && questions.length > 0 && (
        <div className="w-full max-w-lg flex-1 flex flex-col animate-fade-in">
          {/* Progress */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">
              {currentIndex + 1} / {displayQuestions.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowInstructions(true);
                  setSelectedCategory(null);
                }}
                className="text-xs text-gray-500 hover:text-white transition-colors px-3 py-1 rounded-full border border-[#2a2a3a] hover:border-gray-500"
              >
                Change vibe
              </button>
              <button
                onClick={reshuffleQuestions}
                className="text-xs text-gray-500 hover:text-white transition-colors px-3 py-1 rounded-full border border-[#2a2a3a] hover:border-gray-500"
              >
                Reshuffle
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1 bg-[#1a1a28] rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / displayQuestions.length) * 100}%` }}
            />
          </div>

          {/* Truth or Dare picker */}
          {isTruthOrDare && !truthOrDare && (
            <div className="flex-1 flex flex-col items-center justify-center gap-6 animate-slide-up">
              <p className="text-xl text-gray-400 font-medium">What&apos;ll it be?</p>
              <div className="flex gap-4 w-full">
                <button
                  onClick={() => setTruthOrDare("truth")}
                  className="flex-1 p-8 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 hover:border-blue-400/60 transition-all duration-300 text-center"
                >
                  <span className="text-4xl block mb-3">🤔</span>
                  <span className="text-xl font-bold text-white">Truth</span>
                </button>
                <button
                  onClick={() => setTruthOrDare("dare")}
                  className="flex-1 p-8 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 hover:border-orange-400/60 transition-all duration-300 text-center"
                >
                  <span className="text-4xl block mb-3">😈</span>
                  <span className="text-xl font-bold text-white">Dare</span>
                </button>
              </div>
            </div>
          )}

          {/* Question card */}
          {(!isTruthOrDare || truthOrDare) && currentQuestion && (
            <GameCard
              question={currentQuestion}
              gameMode={gameMode}
              truthOrDare={truthOrDare}
              onNext={nextQuestion}
              onPrev={prevQuestion}
              isFirst={currentIndex === 0}
              isLast={currentIndex === displayQuestions.length - 1}
            />
          )}

          {/* End state */}
          {currentIndex === displayQuestions.length - 1 && (!isTruthOrDare || truthOrDare) && (
            <div className="text-center mt-6 animate-fade-in">
              <p className="text-gray-500 text-sm">
                That&apos;s all the questions! Hit reshuffle or change vibe.
              </p>
            </div>
          )}
        </div>
      )}

      {!showInstructions && questions.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center">
          <p className="text-gray-500">No questions found for this combo. Try another vibe!</p>
          <button
            onClick={() => {
              setShowInstructions(true);
              setSelectedCategory(null);
            }}
            className="mt-4 text-purple-400 hover:underline"
          >
            Pick a different vibe
          </button>
        </div>
      )}
    </main>
  );
}
