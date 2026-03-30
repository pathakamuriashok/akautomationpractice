import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/alerts')({
  component: AlertsPage,
})

type ToastType = { id: number; message: string; type: 'success' | 'error' | 'info' | 'warning' }

let toastId = 0

function AlertsPage() {
  const [toasts, setToasts] = useState<ToastType[]>([])
  const [modal, setModal] = useState(false)
  const [confirmModal, setConfirmModal] = useState(false)
  const [confirmResult, setConfirmResult] = useState<string | null>(null)
  const [inputModal, setInputModal] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [inputSubmitted, setInputSubmitted] = useState<string | null>(null)
  const [tooltip, setTooltip] = useState(false)
  const [inlineAlerts, setInlineAlerts] = useState({
    success: true,
    error: true,
    warning: true,
    info: true,
  })

  function addToast(message: string, type: ToastType['type']) {
    const id = ++toastId
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000)
  }

  function dismissToast(id: number) {
    setToasts((t) => t.filter((x) => x.id !== id))
  }

  function handleConfirm(result: boolean) {
    setConfirmModal(false)
    setConfirmResult(result ? 'Confirmed ✅' : 'Cancelled ❌')
  }

  function handleInputSubmit() {
    setInputSubmitted(inputValue)
    setInputModal(false)
    setInputValue('')
  }

  // Trap focus in modals - close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setModal(false); setConfirmModal(false); setInputModal(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toastColors: Record<ToastType['type'], string> = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    warning: 'bg-yellow-500',
    info: 'bg-indigo-600',
  }

  const alertStyles: Record<string, { bg: string; border: string; text: string; icon: string }> = {
    success: { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-800', icon: '✅' },
    error: { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-800', icon: '❌' },
    warning: { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-800', icon: '⚠️' },
    info: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-800', icon: 'ℹ️' },
  }

  return (
    <div data-testid="alerts-page" className="space-y-8">
      <div>
        <h1 className="text-3xl font-black mb-1" data-testid="page-title">Alerts & Modals</h1>
        <p className="text-gray-500">Inline alerts, modal dialogs, confirmations, toasts, and tooltips.</p>
      </div>

      {/* Inline Alerts */}
      <section data-testid="section-inline-alerts" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Inline Alerts</h2>
        <div className="space-y-3">
          {(Object.keys(inlineAlerts) as Array<keyof typeof inlineAlerts>).map((type) =>
            inlineAlerts[type] ? (
              <div
                key={type}
                data-testid={`alert-${type}`}
                role="alert"
                className={`flex items-start justify-between gap-3 px-4 py-3 border rounded-lg ${alertStyles[type].bg} ${alertStyles[type].border}`}
              >
                <div className="flex items-start gap-2">
                  <span>{alertStyles[type].icon}</span>
                  <div>
                    <p className={`font-semibold text-sm ${alertStyles[type].text} capitalize`}>{type}</p>
                    <p className={`text-sm ${alertStyles[type].text} opacity-80`}>
                      This is a {type} alert. It can be dismissed by clicking the × button.
                    </p>
                  </div>
                </div>
                <button
                  data-testid={`dismiss-alert-${type}`}
                  onClick={() => setInlineAlerts((a) => ({ ...a, [type]: false }))}
                  className={`text-lg leading-none ${alertStyles[type].text} opacity-60 hover:opacity-100`}
                  aria-label={`Dismiss ${type} alert`}
                >×</button>
              </div>
            ) : (
              <div key={type} data-testid={`alert-${type}-dismissed`} className="text-sm text-gray-400 italic">
                {type} alert dismissed.{' '}
                <button
                  data-testid={`restore-alert-${type}`}
                  onClick={() => setInlineAlerts((a) => ({ ...a, [type]: true }))}
                  className="underline text-indigo-500"
                >Restore</button>
              </div>
            )
          )}
        </div>
      </section>

      {/* Toast Notifications */}
      <section data-testid="section-toasts" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Toast Notifications</h2>
        <p className="text-sm text-gray-500 mb-4">Toasts auto-dismiss after 4 seconds.</p>
        <div className="flex flex-wrap gap-2">
          {(['success', 'error', 'warning', 'info'] as ToastType['type'][]).map((type) => (
            <button
              key={type}
              data-testid={`toast-trigger-${type}`}
              onClick={() => addToast(`This is a ${type} toast notification.`, type)}
              className={`px-4 py-2 text-white text-sm rounded-lg capitalize ${toastColors[type]} hover:opacity-90`}
            >
              Show {type}
            </button>
          ))}
        </div>
      </section>

      {/* Modal Dialog */}
      <section data-testid="section-modal" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Modal Dialog</h2>
        <button
          data-testid="open-modal-btn"
          onClick={() => setModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"
        >
          Open Modal
        </button>
      </section>

      {/* Confirm Dialog */}
      <section data-testid="section-confirm" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Confirmation Dialog</h2>
        <button
          data-testid="open-confirm-btn"
          onClick={() => { setConfirmModal(true); setConfirmResult(null) }}
          className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600"
        >
          Delete Item
        </button>
        {confirmResult && (
          <p data-testid="confirm-result" className="mt-3 text-sm font-medium">{confirmResult}</p>
        )}
      </section>

      {/* Input Modal */}
      <section data-testid="section-input-modal" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Input Dialog (Prompt)</h2>
        <button
          data-testid="open-input-modal-btn"
          onClick={() => setInputModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"
        >
          Enter Name
        </button>
        {inputSubmitted && (
          <p data-testid="input-modal-result" className="mt-3 text-sm">
            You entered: <strong>{inputSubmitted}</strong>
          </p>
        )}
      </section>

      {/* Tooltip */}
      <section data-testid="section-tooltip" className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Tooltip</h2>
        <div className="flex items-center gap-4">
          <div className="relative inline-block">
            <button
              data-testid="tooltip-trigger"
              onMouseEnter={() => setTooltip(true)}
              onMouseLeave={() => setTooltip(false)}
              onFocus={() => setTooltip(true)}
              onBlur={() => setTooltip(false)}
              className="px-4 py-2 border border-gray-300 text-sm rounded-lg hover:bg-gray-50"
            >
              Hover / Focus me
            </button>
            {tooltip && (
              <div
                data-testid="tooltip-content"
                role="tooltip"
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap shadow-lg z-10"
              >
                This is a tooltip! 🎉
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </div>
            )}
          </div>
          <p className="text-sm text-gray-500">
            Tooltip visible: <span data-testid="tooltip-status">{tooltip ? 'Yes' : 'No'}</span>
          </p>
        </div>
      </section>

      {/* ======== Modals ======== */}

      {/* Info Modal */}
      {modal && (
        <div data-testid="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={(e) => { if (e.target === e.currentTarget) setModal(false) }}>
          <div data-testid="modal-content" className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
            <h3 id="modal-title" data-testid="modal-title" className="text-xl font-bold mb-2">Modal Dialog</h3>
            <p data-testid="modal-body" className="text-gray-600 text-sm mb-6">
              This is a modal dialog. Test that it traps focus, closes on Escape key, and clicking the backdrop closes it.
              The overlay has <code className="bg-gray-100 px-1 rounded">data-testid="modal-overlay"</code> and the close button
              has <code className="bg-gray-100 px-1 rounded">data-testid="modal-close-btn"</code>.
            </p>
            <div className="flex justify-end gap-3">
              <button data-testid="modal-close-btn" onClick={() => setModal(false)}
                className="px-4 py-2 border border-gray-300 text-sm rounded-lg hover:bg-gray-50">Close</button>
              <button data-testid="modal-action-btn" onClick={() => { addToast('Modal action triggered!', 'success'); setModal(false) }}
                className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700">Confirm Action</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Modal */}
      {confirmModal && (
        <div data-testid="confirm-modal-overlay" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div data-testid="confirm-modal-content" className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-4 p-6">
            <h3 id="confirm-title" data-testid="confirm-modal-title" className="text-xl font-bold mb-2 text-red-700">Delete Item?</h3>
            <p data-testid="confirm-modal-body" className="text-gray-600 text-sm mb-6">
              This action cannot be undone. Are you sure you want to delete this item?
            </p>
            <div className="flex justify-end gap-3">
              <button data-testid="confirm-cancel-btn" onClick={() => handleConfirm(false)}
                className="px-4 py-2 border border-gray-300 text-sm rounded-lg hover:bg-gray-50">Cancel</button>
              <button data-testid="confirm-ok-btn" onClick={() => handleConfirm(true)}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Input Modal */}
      {inputModal && (
        <div data-testid="input-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="input-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div data-testid="input-modal-content" className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-4 p-6">
            <h3 id="input-modal-title" data-testid="input-modal-title" className="text-xl font-bold mb-4">Enter Your Name</h3>
            <input
              type="text"
              data-testid="input-modal-field"
              autoFocus
              placeholder="Your name…"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleInputSubmit()}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-4"
            />
            <div className="flex justify-end gap-3">
              <button data-testid="input-modal-cancel" onClick={() => { setInputModal(false); setInputValue('') }}
                className="px-4 py-2 border border-gray-300 text-sm rounded-lg hover:bg-gray-50">Cancel</button>
              <button data-testid="input-modal-submit" onClick={handleInputSubmit}
                className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700">Submit</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast container */}
      <div data-testid="toast-container" className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            data-testid="toast-message"
            role="status"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-white text-sm max-w-xs ${toastColors[t.type]}`}
          >
            <span className="flex-1">{t.message}</span>
            <button
              data-testid={`toast-dismiss-${t.id}`}
              onClick={() => dismissToast(t.id)}
              className="opacity-75 hover:opacity-100 font-bold"
              aria-label="Dismiss toast"
            >×</button>
          </div>
        ))}
      </div>
    </div>
  )
}
