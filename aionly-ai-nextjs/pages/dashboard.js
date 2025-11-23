import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-cyan-100">
      <header className="max-w-6xl mx-auto p-8 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">AI-OS Dashboard</h2>
        <nav className="flex gap-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/agent-builder"><a>Agent Builder</a></Link>
          <Link href="/marketplace"><a>Marketplace</a></Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <section className="mb-8">
          <motion.h1 initial={{opacity:0}} animate={{opacity:1}} className="text-4xl font-bold text-cyan-300">Holographic Intelligence System</motion.h1>
          <p className="text-cyan-200/80 mt-2">Create agents, run workflows, connect APIs, and watch agents collaborate in the holo-playground.</p>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-black/50 rounded-xl border border-cyan-700">
            <h3 className="font-semibold text-cyan-200">AI Agent Builder</h3>
            <p className="text-sm text-cyan-100/80 mt-2">Design agents with skills, memory and personalities.</p>
          </div>
          <div className="p-6 bg-black/50 rounded-xl border border-cyan-700">
            <h3 className="font-semibold text-cyan-200">Workflow Automations</h3>
            <p className="text-sm text-cyan-100/80 mt-2">Link triggers, actions and integrations.</p>
          </div>
          <div className="p-6 bg-black/50 rounded-xl border border-cyan-700">
            <h3 className="font-semibold text-cyan-200">Real-Time Console</h3>
            <p className="text-sm text-cyan-100/80 mt-2">Monitor agent logs and jobs live.</p>
          </div>
        </section>

        <section className="mt-10 p-6 bg-black/40 rounded-xl border border-cyan-700">
          <h4 className="text-cyan-200 font-semibold">Quick Actions</h4>
          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 bg-amber-600 rounded">New Agent</button>
            <button className="px-4 py-2 border border-cyan-600 rounded">Open Playground</button>
            <button className="px-4 py-2 border border-cyan-600 rounded">Connect API</button>
          </div>
        </section>
      </main>
    </div>
  )
}
