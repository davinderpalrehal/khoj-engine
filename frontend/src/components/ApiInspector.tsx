import { useState } from 'react'

interface InspectResult {
  status_code: number
  headers: Record<string, string>
  body: string
  latency_ms: number
  url: string
  method: string
}

export default function ApiInspector() {
  const [url, setUrl] = useState('')
  const [method, setMethod] = useState('GET')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<InspectResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, method }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
            <option value="PATCH">PATCH</option>
          </select>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter API endpoint URL..."
            className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="submit"
            disabled={loading || !url}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold hover:from-primary-600 hover:to-accent-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>

      {/* Error Display */}
      {error && (
        <div className="p-4 mb-6 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
          {error}
        </div>
      )}

      {/* Results Display */}
      {result && (
        <div className="space-y-6">
          {/* Status & Metrics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Status</p>
              <p className={`text-2xl font-bold ${result.status_code < 400 ? 'text-green-400' : 'text-red-400'}`}>
                {result.status_code}
              </p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Latency</p>
              <p className="text-2xl font-bold text-primary-400">{result.latency_ms}ms</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Method</p>
              <p className="text-2xl font-bold text-accent-400">{result.method}</p>
            </div>
          </div>

          {/* Response Body */}
          <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
            <div className="px-4 py-2 bg-slate-700/50 border-b border-slate-700">
              <span className="text-sm font-medium text-slate-300">Response Body</span>
            </div>
            <pre className="p-4 text-sm text-slate-300 overflow-auto max-h-96">
              {(() => {
                try {
                  return JSON.stringify(JSON.parse(result.body), null, 2)
                } catch {
                  return result.body
                }
              })()}
            </pre>
          </div>

          {/* Headers */}
          <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
            <div className="px-4 py-2 bg-slate-700/50 border-b border-slate-700">
              <span className="text-sm font-medium text-slate-300">Response Headers</span>
            </div>
            <div className="p-4 text-sm">
              {Object.entries(result.headers).map(([key, value]) => (
                <div key={key} className="flex gap-2 py-1">
                  <span className="text-primary-400 font-medium">{key}:</span>
                  <span className="text-slate-400">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
