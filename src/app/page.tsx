import Link from "next/link";
import { getFaiths } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const faiths = await getFaiths();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-5xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
          TrustCircle
        </h1>
        <p className="text-lg sm:text-xl text-gray-400 max-w-md mx-auto">
          Party games that hit different when you play with your people.
        </p>
      </div>

      {/* Faith selector */}
      <div className="w-full max-w-lg space-y-4 animate-slide-up">
        <p className="text-center text-sm text-gray-500 uppercase tracking-widest mb-6">
          Choose your circle
        </p>

        {faiths.map((faith) => (
          <div key={faith.id}>
            {faith.is_active ? (
              <Link
                href={`/play/${faith.slug}`}
                className="block w-full p-5 rounded-2xl bg-[#16161f] border border-[#2a2a3a] hover:border-purple-500/50 hover:bg-[#1c1c2a] transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{faith.emoji}</span>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {faith.name} Edition
                    </h2>
                    <p className="text-sm text-gray-500">{faith.description}</p>
                  </div>
                  <svg
                    className="w-5 h-5 text-gray-600 group-hover:text-purple-400 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            ) : (
              <div className="block w-full p-5 rounded-2xl bg-[#12121a] border border-[#1a1a28] opacity-50 cursor-not-allowed">
                <div className="flex items-center gap-4">
                  <span className="text-4xl grayscale">{faith.emoji}</span>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-500">
                      {faith.name} Edition
                    </h2>
                    <p className="text-sm text-gray-600">Coming soon</p>
                  </div>
                  <span className="text-xs bg-[#1a1a28] text-gray-500 px-3 py-1 rounded-full">
                    Soon
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-sm text-gray-600">
        <p>Made with love for the ummah and beyond</p>
      </footer>
    </main>
  );
}
