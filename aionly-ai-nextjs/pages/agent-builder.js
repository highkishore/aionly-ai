import Link from 'next/link'

export default function AgentBuilder() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="max-w-6xl mx-auto p-8 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Agent Builder</h2>
        <nav className="flex gap-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/dashboard"><a>AI-OS</a></Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <section className="bg-gray-800 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-amber-300">Create Agent (Stub)</h3>
          <p className="mt-2 text-gray-300">This is a scaffold for the no-code agent builder. Here users will add personality, skills, memory and integrations.</p>

          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-700 rounded">
              <label className="block text-sm text-gray-200">Agent Name</label>
              <input className="mt-2 w-full p-2 rounded bg-gray-800 border border-gray-600" placeholder="e.g., SalesAssistant" />
            </div>
            <div className="p-4 bg-gray-700 rounded">
              <label className="block text-sm text-gray-200">Personality</label>
              <select className="mt-2 w-full p-2 rounded bg-gray-800 border border-gray-600">
                <option>Professional</option>
                <option>Friendly</option>
                <option>Direct</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <button className="px-4 py-2 bg-amber-600 rounded">Save Agent</button>
          </div>
        </section>
      </main>
    </div>
  )
}
