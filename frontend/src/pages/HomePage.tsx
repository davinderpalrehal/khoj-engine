import ApiInspector from '../components/ApiInspector'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-4">
          Khoj Engine
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Developer-First API Observability Sandbox. Paste an endpoint → get instant insight.
        </p>
      </header>

      {/* Main Content */}
      <main>
        <ApiInspector />
      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-slate-500 text-sm">
        <p>Built with ❤️ for developers who love clean APIs and clarity.</p>
      </footer>
    </div>
  )
}
