import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/tables')({
  component: TablesPage,
})

type Row = { id: number; name: string; email: string; role: string; status: 'Active' | 'Inactive'; joined: string }

const INITIAL_ROWS: Row[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joined: '2022-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Active', joined: '2022-03-08' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Editor', status: 'Inactive', joined: '2021-11-20' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'User', status: 'Active', joined: '2023-05-02' },
  { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'Editor', status: 'Active', joined: '2023-07-19' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', role: 'User', status: 'Inactive', joined: '2022-09-30' },
  { id: 7, name: 'Grace Wilson', email: 'grace@example.com', role: 'Admin', status: 'Active', joined: '2021-06-14' },
  { id: 8, name: 'Henry Moore', email: 'henry@example.com', role: 'User', status: 'Active', joined: '2024-01-05' },
]

type SortKey = keyof Row
type SortDir = 'asc' | 'desc'

const PAGE_SIZE = 5

function TablesPage() {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS)
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('id')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [selected, setSelected] = useState<number[]>([])
  const [page, setPage] = useState(1)
  const [editId, setEditId] = useState<number | null>(null)
  const [editName, setEditName] = useState('')
  const [addMode, setAddMode] = useState(false)
  const [newRow, setNewRow] = useState({ name: '', email: '', role: 'User', status: 'Active' as 'Active' | 'Inactive' })

  const filtered = rows.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.role.toLowerCase().includes(search.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey]
    const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true })
    return sortDir === 'asc' ? cmp : -cmp
  })

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  function toggleSelect(id: number) {
    setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])
  }

  function toggleSelectAll() {
    const pageIds = paged.map((r) => r.id)
    const allSelected = pageIds.every((id) => selected.includes(id))
    setSelected(allSelected ? selected.filter((id) => !pageIds.includes(id)) : [...new Set([...selected, ...pageIds])])
  }

  function deleteSelected() {
    setRows((r) => r.filter((row) => !selected.includes(row.id)))
    setSelected([])
  }

  function saveEdit(id: number) {
    setRows((r) => r.map((row) => row.id === id ? { ...row, name: editName } : row))
    setEditId(null)
  }

  function addRow() {
    if (!newRow.name || !newRow.email) return
    const id = Math.max(0, ...rows.map((r) => r.id)) + 1
    setRows((r) => [...r, { id, ...newRow, joined: new Date().toISOString().slice(0, 10) }])
    setNewRow({ name: '', email: '', role: 'User', status: 'Active' })
    setAddMode(false)
  }

  const sortIcon = (key: SortKey) =>
    sortKey === key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕'

  return (
    <div data-testid="tables-page" className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-1" data-testid="page-title">Tables</h1>
        <p className="text-gray-500">Sortable columns, search, pagination, row selection, inline editing, and CRUD.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-gray-100">
          <input
            type="search"
            data-testid="table-search"
            placeholder="Search name, email, role…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            className="flex-1 min-w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {selected.length > 0 && (
            <button
              data-testid="delete-selected-btn"
              onClick={deleteSelected}
              className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600"
            >
              Delete {selected.length} selected
            </button>
          )}
          <button
            data-testid="add-row-btn"
            onClick={() => setAddMode(!addMode)}
            className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"
          >
            + Add Row
          </button>
        </div>

        {/* Add Row Form */}
        {addMode && (
          <div data-testid="add-row-form" className="flex flex-wrap gap-2 p-4 bg-indigo-50 border-b border-indigo-100">
            <input data-testid="new-name" placeholder="Name" value={newRow.name}
              onChange={(e) => setNewRow({ ...newRow, name: e.target.value })}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm" />
            <input data-testid="new-email" placeholder="Email" value={newRow.email}
              onChange={(e) => setNewRow({ ...newRow, email: e.target.value })}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm" />
            <select data-testid="new-role" value={newRow.role}
              onChange={(e) => setNewRow({ ...newRow, role: e.target.value })}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm">
              <option>Admin</option><option>Editor</option><option>User</option>
            </select>
            <select data-testid="new-status" value={newRow.status}
              onChange={(e) => setNewRow({ ...newRow, status: e.target.value as 'Active' | 'Inactive' })}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm">
              <option>Active</option><option>Inactive</option>
            </select>
            <button data-testid="confirm-add-btn" onClick={addRow}
              className="px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700">Add</button>
            <button data-testid="cancel-add-btn" onClick={() => setAddMode(false)}
              className="px-3 py-1.5 border border-gray-300 text-sm rounded hover:bg-gray-50">Cancel</button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table data-testid="data-table" className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left w-10">
                  <input type="checkbox" data-testid="select-all-checkbox"
                    checked={paged.length > 0 && paged.every((r) => selected.includes(r.id))}
                    onChange={toggleSelectAll}
                    className="accent-indigo-600" />
                </th>
                {(['id', 'name', 'email', 'role', 'status', 'joined'] as SortKey[]).map((col) => (
                  <th key={col}
                    data-testid={`th-${col}`}
                    onClick={() => handleSort(col)}
                    className="px-4 py-3 text-left font-semibold text-gray-600 cursor-pointer hover:text-indigo-600 whitespace-nowrap select-none">
                    {col.charAt(0).toUpperCase() + col.slice(1)}{sortIcon(col)}
                  </th>
                ))}
                <th className="px-4 py-3 text-left font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody data-testid="table-body">
              {paged.length === 0 && (
                <tr><td colSpan={8} data-testid="no-results" className="px-4 py-8 text-center text-gray-400">No results found.</td></tr>
              )}
              {paged.map((row) => (
                <tr key={row.id} data-testid={`row-${row.id}`}
                  className={`border-t border-gray-100 hover:bg-gray-50 ${selected.includes(row.id) ? 'bg-indigo-50' : ''}`}>
                  <td className="px-4 py-3">
                    <input type="checkbox" data-testid={`checkbox-row-${row.id}`}
                      checked={selected.includes(row.id)}
                      onChange={() => toggleSelect(row.id)}
                      className="accent-indigo-600" />
                  </td>
                  <td data-testid={`cell-id-${row.id}`} className="px-4 py-3 text-gray-500">{row.id}</td>
                  <td data-testid={`cell-name-${row.id}`} className="px-4 py-3 font-medium">
                    {editId === row.id ? (
                      <input value={editName} onChange={(e) => setEditName(e.target.value)}
                        data-testid="inline-edit-input"
                        className="px-2 py-1 border border-indigo-300 rounded text-sm w-36 focus:outline-none" />
                    ) : row.name}
                  </td>
                  <td data-testid={`cell-email-${row.id}`} className="px-4 py-3 text-gray-600">{row.email}</td>
                  <td data-testid={`cell-role-${row.id}`} className="px-4 py-3">{row.role}</td>
                  <td data-testid={`cell-status-${row.id}`} className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td data-testid={`cell-joined-${row.id}`} className="px-4 py-3 text-gray-500">{row.joined}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {editId === row.id ? (
                        <>
                          <button data-testid={`save-btn-${row.id}`} onClick={() => saveEdit(row.id)}
                            className="text-xs px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700">Save</button>
                          <button data-testid={`cancel-edit-btn-${row.id}`} onClick={() => setEditId(null)}
                            className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button data-testid={`edit-btn-${row.id}`}
                            onClick={() => { setEditId(row.id); setEditName(row.name) }}
                            className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-50">Edit</button>
                          <button data-testid={`delete-btn-${row.id}`}
                            onClick={() => setRows((r) => r.filter((x) => x.id !== row.id))}
                            className="text-xs px-2 py-1 border border-red-200 text-red-600 rounded hover:bg-red-50">Delete</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 text-sm text-gray-500">
          <span data-testid="pagination-info">
            Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} rows
          </span>
          <div className="flex gap-1">
            <button data-testid="page-prev" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40">‹ Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button key={p} data-testid={`page-${p}`} onClick={() => setPage(p)}
                className={`px-3 py-1 rounded border ${page === p ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-200 hover:bg-gray-50'}`}>
                {p}
              </button>
            ))}
            <button data-testid="page-next" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40">Next ›</button>
          </div>
        </div>
      </div>
    </div>
  )
}
