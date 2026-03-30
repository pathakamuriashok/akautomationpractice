import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/dynamic')({
  component: DynamicPage,
})

const FAKE_USERS = [
  { id: 1, name: 'Alice Johnson', role: 'Engineer', avatar: 'AJ' },
  { id: 2, name: 'Bob Smith', role: 'Designer', avatar: 'BS' },
  { id: 3, name: 'Carol White', role: 'Manager', avatar: 'CW' },
]

function DynamicPage() {
  // Async content loader
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState<typeof FAKE_USERS>([])
  const [loadError, setLoadError] = useState(false)

  // Countdown
  const [seconds, setSeconds] = useState(10)
  const [timerRunning, setTimerRunning] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Auto-refresh counter
  const [autoCount, setAutoCount] = useState(0)
  const [autoRunning, setAutoRunning] = useState(false)
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Lazy reveal
  const [revealed, setRevealed] = useState(false)
  const [revealing, setRevealing] = useState(false)

  // Infinite scroll / load more
  const [items, setItems] = useState(Array.from({ length: 5 }, (_, i) => `Entry #${i + 1}`))
  const [loadingMore, setLoadingMore] = useState(false)

  // Conditional content
  const [showIf, setShowIf] = useState(false)

  function fetchUsers(fail = false) {
    setLoading(true)
    setUsers([])
    setLoadError(false)
    setTimeout(() => {
      if (fail) { setLoadError(true) } else { setUsers(FAKE_USERS) }
      setLoading(false)
    }, 1500)
  }

  function startTimer() {
    if (timerRunning) return
    setSeconds(10)
    setTimerRunning(true)
    timerRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current!)
          setTimerRunning(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
  }

  function toggleAuto() {
    if (autoRunning) {
      clearInterval(autoRef.current!)
      setAutoRunning(false)
    } else {
      setAutoRunning(true)
      autoRef.current = setInterval(() => setAutoCount((c) => c + 1), 1000)
    }
  }

  function revealContent() {
    setRevealing(true)
    setTimeout(() => { setRevealed(true); setRevealing(false) }, 2000)
  }

  function loadMore() {
    setLoadingMore(true)
    setTimeout(() => {
      setItems((prev) => [
        ...prev,
        ...Array.from({ length: 5 }, (_, i) => `Entry #${prev.length + i + 1}`),
      ])
      setLoadingMore(false)
    }, 1000)
  }

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (autoRef.current) clearInterval(autoRef.current)
  }, [])

  return (
    <div data-testid="dynamic-page" className="space-y-8">
      <div>
        <h1 className="text-3xl font-black mb-1" data-testid="page-title">Dynamic Content</h1>
        <p className="text-gray-500">Async loading, timers, conditional rendering, lazy content, and more.</p>
      </div>

      {/* Async Data Load */}
      <section data-testid="section-async-load" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-1">Async Data Loading</h2>
        <p className="text-sm text-gray-500 mb-4">Simulate an API call with a 1.5 s delay.</p>
        <div className="flex gap-3 mb-4">
          <button data-testid="load-users-btn" onClick={() => fetchUsers(false)}
            className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700">
            Load Users
          </button>
          <button data-testid="load-users-fail-btn" onClick={() => fetchUsers(true)}
            className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600">
            Simulate Error
          </button>
        </div>

        {loading && (
          <div data-testid="users-skeleton" className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-gray-200" />
                <div className="flex-1 space-y-1">
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {loadError && (
          <div data-testid="users-error" className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            ⚠ Failed to load users. Please try again.
          </div>
        )}

        {!loading && !loadError && users.length > 0 && (
          <ul data-testid="users-list" className="space-y-3">
            {users.map((u) => (
              <li key={u.id} data-testid={`user-item-${u.id}`} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                  {u.avatar}
                </div>
                <div>
                  <p data-testid={`user-name-${u.id}`} className="text-sm font-semibold">{u.name}</p>
                  <p data-testid={`user-role-${u.id}`} className="text-xs text-gray-500">{u.role}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {!loading && !loadError && users.length === 0 && (
          <p data-testid="users-empty" className="text-sm text-gray-400 italic">No data loaded yet. Click "Load Users".</p>
        )}
      </section>

      {/* Countdown Timer */}
      <section data-testid="section-countdown" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-1">Countdown Timer</h2>
        <p className="text-sm text-gray-500 mb-4">Test time-dependent UI states.</p>
        <div className="flex items-center gap-6">
          <div
            data-testid="countdown-display"
            className={`text-5xl font-black tabular-nums w-20 text-center ${seconds === 0 ? 'text-red-500' : 'text-indigo-600'}`}
          >
            {seconds}
          </div>
          <div className="space-y-2">
            <button data-testid="countdown-start" onClick={startTimer} disabled={timerRunning}
              className="block w-full px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50">
              Start (10s)
            </button>
          </div>
        </div>
        {seconds === 0 && !timerRunning && (
          <p data-testid="countdown-done" className="mt-3 text-sm font-semibold text-red-600">⏱ Time's up!</p>
        )}
      </section>

      {/* Auto-Refresh Counter */}
      <section data-testid="section-auto-refresh" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-1">Auto-Refresh Counter</h2>
        <p className="text-sm text-gray-500 mb-4">Increments every second while running. Tests polling and live-update detection.</p>
        <div className="flex items-center gap-4">
          <span data-testid="auto-counter" className="text-4xl font-black tabular-nums text-indigo-600 w-20 text-center">{autoCount}</span>
          <button data-testid="auto-toggle" onClick={toggleAuto}
            className={`px-4 py-2 text-sm rounded-lg font-medium ${autoRunning ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
            {autoRunning ? 'Stop' : 'Start'}
          </button>
          <button data-testid="auto-reset" onClick={() => { setAutoCount(0) }}
            className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-50">Reset</button>
          <span data-testid="auto-status" className={`text-xs font-medium px-2 py-1 rounded-full ${autoRunning ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
            {autoRunning ? 'Running' : 'Stopped'}
          </span>
        </div>
      </section>

      {/* Lazy Reveal */}
      <section data-testid="section-lazy-reveal" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-1">Lazy Content Reveal</h2>
        <p className="text-sm text-gray-500 mb-4">Content appears after a 2-second delay (simulates code-split or deferred loading).</p>
        {!revealed && (
          <button data-testid="reveal-btn" onClick={revealContent} disabled={revealing}
            className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50">
            {revealing ? 'Loading…' : 'Reveal Content'}
          </button>
        )}
        {revealing && (
          <div data-testid="reveal-spinner" className="flex items-center gap-2 mt-3 text-sm text-gray-500">
            <svg className="animate-spin h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            Fetching content…
          </div>
        )}
        {revealed && (
          <div data-testid="revealed-content" className="p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800">
            🎉 This content was lazy-loaded! Automation tools should wait for this element to appear before asserting on it.
          </div>
        )}
      </section>

      {/* Conditional Render */}
      <section data-testid="section-conditional" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Conditional Rendering</h2>
        <label className="flex items-center gap-3 cursor-pointer mb-4">
          <input
            type="checkbox"
            data-testid="toggle-conditional"
            checked={showIf}
            onChange={(e) => setShowIf(e.target.checked)}
            className="w-4 h-4 accent-indigo-600"
          />
          <span className="text-sm font-medium">Show hidden section</span>
        </label>
        {showIf && (
          <div data-testid="conditional-content" className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg text-sm text-indigo-800">
            This element only exists in the DOM when the checkbox above is checked. Test visibility and DOM presence assertions here.
          </div>
        )}
        {!showIf && (
          <p data-testid="conditional-placeholder" className="text-sm text-gray-400 italic">Hidden content is not in the DOM.</p>
        )}
      </section>

      {/* Load More */}
      <section data-testid="section-load-more" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Load More / Pagination</h2>
        <ul data-testid="loadmore-list" className="space-y-1 mb-4">
          {items.map((item, i) => (
            <li key={i} data-testid={`loadmore-item-${i}`} className="text-sm px-3 py-2 bg-gray-50 rounded border border-gray-100">
              {item}
            </li>
          ))}
        </ul>
        <button
          data-testid="load-more-btn"
          onClick={loadMore}
          disabled={loadingMore}
          className="px-4 py-2 border border-gray-300 text-sm rounded-lg hover:bg-gray-50 disabled:opacity-50"
        >
          {loadingMore ? 'Loading…' : `Load More (${items.length} loaded)`}
        </button>
      </section>
    </div>
  )
}
