import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'QA Testing Playground' },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/forms', label: 'Forms' },
  { to: '/interactions', label: 'Interactions' },
  { to: '/dynamic', label: 'Dynamic Content' },
  { to: '/tables', label: 'Tables' },
  { to: '/alerts', label: 'Alerts & Modals' },
]

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <nav data-testid="main-nav" className="bg-indigo-700 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-2 items-center">
            <span className="font-bold text-lg mr-4" data-testid="nav-brand">🧪 QA Playground</span>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-3 py-1 rounded hover:bg-indigo-500 transition-colors text-sm font-medium"
                activeProps={{ className: 'px-3 py-1 rounded bg-indigo-500 text-sm font-medium' }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
        <Scripts />
      </body>
    </html>
  )
}
