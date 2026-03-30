import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const sections = [
  {
    to: '/forms',
    title: 'Forms',
    description:
      'Text inputs, checkboxes, radio buttons, selects, file upload, date pickers, validation, and form submission.',
    icon: '📝',
    testid: 'card-forms',
    badges: ['inputs', 'validation', 'submit'],
  },
  {
    to: '/interactions',
    title: 'Interactions',
    description:
      'Click counters, toggles, tabs, accordion, hover states, keyboard navigation, and drag handles.',
    icon: '🖱️',
    testid: 'card-interactions',
    badges: ['click', 'toggle', 'keyboard'],
  },
  {
    to: '/dynamic',
    title: 'Dynamic Content',
    description:
      'Async loading, skeleton screens, lazy content, countdown timers, polling, and conditional rendering.',
    icon: '⚡',
    testid: 'card-dynamic',
    badges: ['async', 'loading', 'timers'],
  },
  {
    to: '/tables',
    title: 'Tables',
    description:
      'Sortable columns, search/filter, pagination, row selection, inline editing, and CRUD operations.',
    icon: '📊',
    testid: 'card-tables',
    badges: ['sort', 'filter', 'pagination'],
  },
  {
    to: '/alerts',
    title: 'Alerts & Modals',
    description:
      'Inline alerts, modal dialogs, confirmation prompts, toast notifications, and tooltips.',
    icon: '🔔',
    testid: 'card-alerts',
    badges: ['modal', 'toast', 'alert'],
  },
]

function Home() {
  return (
    <div data-testid="home-page">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black mb-3 tracking-tight" data-testid="page-title">
          QA Testing Playground
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto" data-testid="page-subtitle">
          A hands-on practice environment for Playwright, Selenium, Cypress, and other UI automation
          tools. Every element has a <code className="bg-gray-100 px-1 rounded text-sm">data-testid</code> attribute.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="section-cards">
        {sections.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            data-testid={s.testid}
            className="block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition-all group"
          >
            <div className="text-3xl mb-3">{s.icon}</div>
            <h2 className="text-xl font-bold mb-2 group-hover:text-indigo-700">{s.title}</h2>
            <p className="text-gray-500 text-sm mb-4">{s.description}</p>
            <div className="flex flex-wrap gap-1">
              {s.badges.map((b) => (
                <span
                  key={b}
                  className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-medium"
                >
                  {b}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-white border border-gray-200 rounded-xl p-6" data-testid="quick-reference">
        <h2 className="font-bold text-lg mb-3">Quick Reference</h2>
        <p className="text-sm text-gray-600 mb-2">
          All interactive elements use <code className="bg-gray-100 px-1 rounded">data-testid</code>{' '}
          attributes for reliable selection. Example selectors:
        </p>
        <ul className="text-sm space-y-1 text-gray-700 list-disc list-inside">
          <li><code className="bg-gray-100 px-1 rounded">[data-testid="submit-btn"]</code> — primary form submit</li>
          <li><code className="bg-gray-100 px-1 rounded">[data-testid="counter-value"]</code> — counter display</li>
          <li><code className="bg-gray-100 px-1 rounded">[data-testid="modal-overlay"]</code> — modal backdrop</li>
          <li><code className="bg-gray-100 px-1 rounded">[data-testid="toast-message"]</code> — toast notification</li>
        </ul>
      </div>
    </div>
  )
}
