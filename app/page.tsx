import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Anime Generator
          </h1>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-white">
              Create Your Perfect Anime Character
            </h2>
            <p className="text-xl text-purple-200 max-w-2xl mx-auto">
              Customize every detail and watch as AI brings your dream anime character to life with stunning visuals
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8">
                Get Started
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 border-purple-500 text-purple-300 hover:bg-purple-950">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="bg-gradient-to-br from-purple-900/40 to-purple-900/20 border border-purple-500/30 rounded-lg p-6 backdrop-blur-sm hover:border-purple-500/60 transition">
            <div className="text-3xl mb-3">✨</div>
            <h3 className="text-white font-semibold text-lg mb-2">Customize Everything</h3>
            <p className="text-purple-200 text-sm">
              Choose hair color, style, eye color, clothing, personality traits, and background story
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-900/40 to-purple-900/20 border border-purple-500/30 rounded-lg p-6 backdrop-blur-sm hover:border-purple-500/60 transition">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-white font-semibold text-lg mb-2">AI-Generated Art</h3>
            <p className="text-purple-200 text-sm">
              Powered by advanced AI to create beautiful, unique anime character artwork
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-900/40 to-purple-900/20 border border-purple-500/30 rounded-lg p-6 backdrop-blur-sm hover:border-purple-500/60 transition">
            <div className="text-3xl mb-3">📚</div>
            <h3 className="text-white font-semibold text-lg mb-2">Batch Generation</h3>
            <p className="text-purple-200 text-sm">
              Generate multiple characters at once and export character sheets
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
