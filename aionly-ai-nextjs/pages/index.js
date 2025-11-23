import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white">
      <header className="max-w-6xl mx-auto p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-700 flex items-center justify-center font-bold text-black">AI</div>
          <h1 className="text-2xl font-semibold">AIONLY.AI</h1>
        </div>
        <nav className="flex gap-6">
          <Link href="/"><a>Home</a></Link>
          <Link href="/dashboard"><a>AI-OS</a></Link>
          <Link href="/agent-builder"><a>Agent Builder</a></Link>
          <Link href="/marketplace"><a>Marketplace</a></Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <section className="text-center py-20">
          <motion.h2 initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} transition={{duration:0.8}} className="text-5xl font-extrabold tracking-tight">
            The AI Power House — Dark Luxury
          </motion.h2>
          <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
            AIONLY.AI combines a holographic AI-OS, multi-agent playground, marketplace, and no-code builders — all under a premium Dark + Gold brand.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/dashboard"><a className="px-6 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 font-semibold">Launch AI-OS</a></Link>
            <Link href="/agent-builder"><a className="px-6 py-3 rounded-lg border border-gray-600">Start Building Agent</a></Link>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-900/60 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold text-amber-300">AI Agent Builder</h3>
            <p className="text-gray-300 text-sm mt-2">Create agents with personalities, memory and skills.</p>
          </div>
          <div className="p-6 bg-gray-900/60 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold text-amber-300">Workflow Studio</h3>
            <p className="text-gray-300 text-sm mt-2">Drag & drop automations and integrations.</p>
          </div>
          <div className="p-6 bg-gray-900/60 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold text-amber-300">Marketplace</h3>
            <p className="text-gray-300 text-sm mt-2">Buy & sell agents, prompts, and templates.</p>
          </div>
        </section>
      </main>

      <footer className="text-center p-8 text-gray-400 border-t border-gray-700">
        © 2025 AIONLY.AI — Dark Luxury AI Platform
      </footer>
    </div>
  )
}
