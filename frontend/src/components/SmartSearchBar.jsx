import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const SUGGESTIONS = [
  'black t-shirt', 'leather jacket', 'formal white shirt', 'blue jeans',
  'red floral dress', 'white sneakers', 'oversized hoodie', 'wool coat',
  'summer dress under $100', 'casual shoes'
]

const SmartSearchBar = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    if (query.length > 1) {
      setSuggestions(SUGGESTIONS.filter(s => s.toLowerCase().includes(query.toLowerCase())).slice(0, 5))
    } else {
      setSuggestions(query ? [] : SUGGESTIONS.slice(0, 5))
    }
  }, [query])

  const handleSearch = async (q = query) => {
    if (!q.trim()) return
    setLoading(true)
    try {
      const resp = await fetch(`http://localhost:5000/ai/smart-search?q=${encodeURIComponent(q)}`)
      const data = await resp.json()
      onClose()
      setQuery('')
      navigate('/ai-search-results', { state: { results: data.data, query: q, parsed: data.parsed, type: 'text' } })
    } catch (err) { console.error(err) }
    setLoading(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="relative max-w-2xl mx-auto mt-20 px-4" onClick={e => e.stopPropagation()}>
        <div className="bg-white dark:bg-dark-secondary rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex items-center px-5 py-4 gap-3">
            <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder='Try "black leather jacket" or "formal shirt under $100"'
              className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 text-sm"
            />
            {loading && <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />}
            <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {(suggestions.length > 0 || !query) && (
            <div className="border-t border-gray-100 dark:border-gray-700 px-3 py-2">
              <p className="text-xs text-gray-400 px-2 py-1">{query ? 'Suggestions' : 'Popular searches'}</p>
              {(query ? suggestions : SUGGESTIONS.slice(0, 5)).map((s, i) => (
                <button key={i} onClick={() => { setQuery(s); handleSearch(s) }}
                  className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-gray-100 dark:border-gray-700 px-5 py-3 bg-gray-50 dark:bg-dark-bg flex items-center justify-between">
            <span className="text-xs text-gray-400">AI-powered natural language search</span>
            <span className="text-xs bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-2 py-0.5 rounded-full font-bold">AI</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SmartSearchBar
