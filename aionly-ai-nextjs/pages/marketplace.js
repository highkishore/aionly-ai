import Link from 'next/link'

export default function Marketplace() {
  return (
    <div className="min-h-screen bg-gray-800 text-white">
      <header className="max-w-6xl mx-auto p-8 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Marketplace</h2>
        <nav className="flex gap-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/dashboard"><a>AI-OS</a></Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <section className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-700 rounded">
            <h3 className="font-semibold text-amber-300">Agent: SalesAssistant</h3>
            <p className="text-sm text-gray-200">A starter sales agent template.</p>
            <div className="mt-4">
              <button className="px-3 py-2 bg-amber-600 rounded">Buy</button>
            </div>
          </div>
          <div className="p-6 bg-gray-700 rounded">
            <h3 className="font-semibold text-amber-300">Prompt Pack: SEO</h3>
            <p className="text-sm text-gray-200">Curated prompts for SEO content.</p>
            <div className="mt-4">
              <button className="px-3 py-2 bg-amber-600 rounded">Buy</button>
            </div>
          </div>
          <div className="p-6 bg-gray-700 rounded">
            <h3 className="font-semibold text-amber-300">Workflow: LeadNurture</h3>
            <p className="text-sm text-gray-200">Prebuilt workflow to capture and nurture leads.</p>
            <div className="mt-4">
              <button className="px-3 py-2 bg-amber-600 rounded">Buy</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
