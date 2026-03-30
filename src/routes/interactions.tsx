import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/interactions')({
  component: InteractionsPage,
})

function InteractionsPage() {
  const [count, setCount] = useState(0)
  const [activeTab, setActiveTab] = useState('tab1')
  const [openAccordion, setOpenAccordion] = useState<number | null>(null)
  const [toggles, setToggles] = useState({ darkMode: false, notifications: true, autoSave: false })
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [copyStatus, setCopyStatus] = useState('')
  const [progress, setProgress] = useState(0)
  const [progRunning, setProgRunning] = useState(false)
  const [dragOver, setDragOver] = useState<number | null>(null)
  const [items, setItems] = useState(['Item Alpha', 'Item Beta', 'Item Gamma', 'Item Delta'])
  const [dragSrc, setDragSrc] = useState<number | null>(null)

  function incrementProgress() {
    if (progRunning) return
    setProgRunning(true)
    setProgress(0)
    let val = 0
    const interval = setInterval(() => {
      val += 10
      setProgress(val)
      if (val >= 100) {
        clearInterval(interval)
        setProgRunning(false)
      }
    }, 200)
  }

  function handleCopy() {
    navigator.clipboard.writeText('data-testid="copy-target"').then(() => {
      setCopyStatus('Copied!')
      setTimeout(() => setCopyStatus(''), 2000)
    })
  }

  function handleDragStart(i: number) { setDragSrc(i) }
  function handleDrop(i: number) {
    if (dragSrc === null || dragSrc === i) return
    const next = [...items]
    const [moved] = next.splice(dragSrc, 1)
    next.splice(i, 0, moved)
    setItems(next)
    setDragSrc(null)
    setDragOver(null)
  }

  const tabs = [
    { id: 'tab1', label: 'Overview', content: 'This is the Overview tab content. Automation tools can verify that clicking a tab displays the correct panel.' },
    { id: 'tab2', label: 'Details', content: 'This is the Details tab content. Test that switching tabs hides and shows the correct content.' },
    { id: 'tab3', label: 'Settings', content: 'This is the Settings tab content. Verify aria-selected attributes and panel visibility.' },
  ]

  const accordionItems = [
    { title: 'What is automation testing?', body: 'Automation testing uses software tools to execute pre-scripted tests on an application, verifying it behaves as expected without manual effort.' },
    { title: 'Which tools are supported?', body: 'Playwright, Selenium, Cypress, WebdriverIO, Puppeteer, and any other tool that can interact with a browser DOM.' },
    { title: 'How are elements identified?', body: 'Every interactive element uses data-testid attributes for reliable, stable selectors that survive style and structure changes.' },
  ]

  return (
    <div data-testid="interactions-page" className="space-y-8">
      <div>
        <h1 className="text-3xl font-black mb-1" data-testid="page-title">Interactions</h1>
        <p className="text-gray-500">Click counters, toggles, tabs, accordion, stars, progress, drag & drop.</p>
      </div>

      {/* Click Counter */}
      <section data-testid="section-counter" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Click Counter</h2>
        <div className="flex items-center gap-4">
          <button
            data-testid="counter-decrement"
            onClick={() => setCount((c) => c - 1)}
            className="w-10 h-10 rounded-full border-2 border-gray-300 text-lg font-bold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            aria-label="Decrement"
          >−</button>
          <span data-testid="counter-value" className="text-4xl font-black w-16 text-center tabular-nums">{count}</span>
          <button
            data-testid="counter-increment"
            onClick={() => setCount((c) => c + 1)}
            className="w-10 h-10 rounded-full border-2 border-gray-300 text-lg font-bold hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            aria-label="Increment"
          >+</button>
          <button
            data-testid="counter-reset"
            onClick={() => setCount(0)}
            className="ml-4 px-4 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
          >Reset</button>
        </div>
      </section>

      {/* Toggle Switches */}
      <section data-testid="section-toggles" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Toggle Switches</h2>
        <div className="space-y-4">
          {(Object.keys(toggles) as Array<keyof typeof toggles>).map((key) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
              <button
                role="switch"
                aria-checked={toggles[key]}
                data-testid={`toggle-${key.toLowerCase()}`}
                onClick={() => setToggles((t) => ({ ...t, [key]: !t[key] }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${toggles[key] ? 'bg-indigo-600' : 'bg-gray-300'}`}
              >
                <span
                  data-testid={`toggle-${key.toLowerCase()}-thumb`}
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${toggles[key] ? 'translate-x-6' : 'translate-x-1'}`}
                />
              </button>
              <span data-testid={`toggle-${key.toLowerCase()}-status`} className="text-xs w-8 text-gray-500">{toggles[key] ? 'On' : 'Off'}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <section data-testid="section-tabs" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Tabs</h2>
        <div role="tablist" data-testid="tab-list" className="flex border-b border-gray-200 mb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              data-testid={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            data-testid={`panel-${tab.id}`}
            hidden={activeTab !== tab.id}
            className="text-sm text-gray-600"
          >
            {tab.content}
          </div>
        ))}
      </section>

      {/* Accordion */}
      <section data-testid="section-accordion" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Accordion</h2>
        <div className="space-y-2">
          {accordionItems.map((item, i) => (
            <div key={i} data-testid={`accordion-item-${i}`} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                data-testid={`accordion-trigger-${i}`}
                aria-expanded={openAccordion === i}
                onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                className="w-full flex justify-between items-center px-4 py-3 text-sm font-medium text-left hover:bg-gray-50"
              >
                <span>{item.title}</span>
                <span data-testid={`accordion-icon-${i}`} className={`transition-transform ${openAccordion === i ? 'rotate-180' : ''}`}>▼</span>
              </button>
              {openAccordion === i && (
                <div data-testid={`accordion-content-${i}`} className="px-4 py-3 text-sm text-gray-600 border-t border-gray-100">
                  {item.body}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Star Rating */}
      <section data-testid="section-rating" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Star Rating</h2>
        <div data-testid="star-rating" className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              data-testid={`star-${star}`}
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="text-3xl transition-transform hover:scale-110"
            >
              <span className={(hoverRating || rating) >= star ? 'text-yellow-400' : 'text-gray-200'}>★</span>
            </button>
          ))}
        </div>
        {rating > 0 && (
          <p data-testid="rating-result" className="mt-2 text-sm text-gray-600">
            You rated: <strong>{rating} star{rating > 1 ? 's' : ''}</strong>
          </p>
        )}
      </section>

      {/* Progress Bar */}
      <section data-testid="section-progress" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Progress Bar</h2>
        <div data-testid="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}
          className="w-full bg-gray-100 rounded-full h-4 mb-4 overflow-hidden">
          <div
            data-testid="progress-fill"
            style={{ width: `${progress}%` }}
            className="h-full bg-indigo-500 rounded-full transition-all duration-200"
          />
        </div>
        <p data-testid="progress-value" className="text-sm text-gray-500 mb-3">{progress}% complete</p>
        <button
          data-testid="progress-start"
          onClick={incrementProgress}
          disabled={progRunning}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {progRunning ? 'Running…' : 'Start Progress'}
        </button>
      </section>

      {/* Copy to Clipboard */}
      <section data-testid="section-clipboard" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Copy to Clipboard</h2>
        <div className="flex items-center gap-3">
          <code data-testid="copy-target" className="flex-1 bg-gray-100 px-3 py-2 rounded-lg text-sm font-mono">
            data-testid="copy-target"
          </code>
          <button
            data-testid="copy-btn"
            onClick={handleCopy}
            className="px-4 py-2 border border-gray-300 text-sm rounded-lg hover:bg-gray-50 whitespace-nowrap"
          >
            {copyStatus || 'Copy'}
          </button>
        </div>
        {copyStatus && <p data-testid="copy-status" className="text-sm text-green-600 mt-2">{copyStatus}</p>}
      </section>

      {/* Drag & Drop List */}
      <section data-testid="section-drag-drop" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-1">Drag & Drop</h2>
        <p className="text-sm text-gray-500 mb-4">Drag items to reorder the list.</p>
        <ul data-testid="drag-list" className="space-y-2">
          {items.map((item, i) => (
            <li
              key={item}
              data-testid={`drag-item-${i}`}
              draggable
              onDragStart={() => handleDragStart(i)}
              onDragOver={(e) => { e.preventDefault(); setDragOver(i) }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop(i)}
              className={`flex items-center gap-3 px-4 py-3 border rounded-lg cursor-grab active:cursor-grabbing transition-colors select-none ${dragOver === i ? 'border-indigo-400 bg-indigo-50' : 'border-gray-200 bg-gray-50'}`}
            >
              <span className="text-gray-400 text-xs">⠿⠿</span>
              <span className="text-sm font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
