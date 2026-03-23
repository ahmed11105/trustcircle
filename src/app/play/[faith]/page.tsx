import Link from "next/link";
import { notFound } from "next/navigation";
import { getFaith, getGameModes } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function FaithPage({
  params,
}: {
  params: { faith: string };
}) {
  const faith = await getFaith(params.faith);
  if (!faith) notFound();

  const gameModes = await getGameModes();

  const modeColors: Record<string, string> = {
    "most-likely-to": "from-blue-500/20 to-cyan-500/20 border-blue-500/30 hover:border-blue-400/60",
    "would-you-rather": "from-purple-500/20 to-pink-500/20 border-purple-500/30 hover:border-purple-400/60",
    "never-have-i-ever": "from-green-500/20 to-emerald-500/20 border-green-500/30 hover:border-green-400/60",
    "truth-or-dare": "from-orange-500/20 to-red-500/20 border-orange-500/30 hover:border-orange-400/60",
    "hotter-takes": "from-red-500/20 to-yellow-500/20 border-red-500/30 hover:border-red-400/60",
  };

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12">
      {/* Back button + header */}
      <div className="w-full max-w-lg mb-8 animate-fade-in">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        <div className="text-center">
          <span className="text-5xl mb-3 block">{faith.emoji}</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {faith.name} Edition
          </h1>
          <p className="text-gray-400">{faith.description}</p>
        </div>
      </div>

      {/* Game modes */}
      <div className="w-full max-w-lg space-y-4 animate-slide-up">
        <p className="text-center text-sm text-gray-500 uppercase tracking-widest mb-6">
          Pick your game
        </p>

        {gameModes.map((mode) => (
          <Link
            key={mode.id}
            href={`/play/${faith.slug}/${mode.slug}`}
            className={`block w-full p-5 rounded-2xl bg-gradient-to-r ${modeColors[mode.slug] || "from-gray-500/20 to-gray-500/20 border-gray-500/30"} border transition-all duration-300 group`}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">{mode.icon}</span>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-white group-hover:text-purple-200 transition-colors">
                  {mode.name}
                </h2>
                <p className="text-sm text-gray-400">{mode.description}</p>
              </div>
              <svg
                className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
