import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteVoucher, addVoucher, updateVoucher } from '../store/voucherSlice'
import VoucherForm from '../components/VoucherForm'
import ConfirmDialog from '../components/ConfirmDialog'
import Toast from '../components/Toast'

export default function VoucherIndex() {
  const { vouchers } = useSelector((state) => state.voucher)
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  const [filters, setFilters] = useState({ fromDate: '', toDate: '', vocType: 'ALL', narration: '' })
  const [showCreate, setShowCreate] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [toast, setToast] = useState(null)

  function showToast(msg, type = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  function handleCreate(v) {
    dispatch(addVoucher(v))
    setShowCreate(false)
    showToast('Voucher created successfully!')
  }

  function handleEdit(v) {
    dispatch(updateVoucher(v))
    setEditing(null)
    showToast('Voucher updated successfully!')
  }

  function handleDelete() {
    dispatch(deleteVoucher(deleteId))
    setDeleteId(null)
    showToast('Voucher deleted.', 'error')
  }

  function filtered() {
    return vouchers.filter((v) => {
      if (filters.vocType !== 'ALL' && v.vocType !== filters.vocType) return false
      if (filters.fromDate && v.date < filters.fromDate) return false
      if (filters.toDate && v.date > filters.toDate) return false
      if (filters.narration && !v.rows.some((r) =>
        r.narration.toLowerCase().includes(filters.narration.toLowerCase())
      )) return false
      return true
    })
  }

  const list = filtered()

  return (
    <div className="max-w-6xl mx-auto">

      {/* Page Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-700">Voucher Entry | Index</h2>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-blue-700 text-white text-sm px-4 py-2 rounded hover:bg-blue-800"
        >
          + Add New Voucher
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-blue-700 p-4 rounded-t-lg flex flex-wrap gap-3">
        <div className="flex flex-col flex-1 min-w-32">
          <label className="text-xs text-blue-200 mb-1">From Date</label>
          <input
            type="date"
            className="px-2 py-1 rounded text-sm outline-none"
            value={filters.fromDate}
            onChange={(e) => setFilters((p) => ({ ...p, fromDate: e.target.value }))}
          />
        </div>
        <div className="flex flex-col flex-1 min-w-32">
          <label className="text-xs text-blue-200 mb-1">To Date</label>
          <input
            type="date"
            className="px-2 py-1 rounded text-sm outline-none"
            value={filters.toDate}
            onChange={(e) => setFilters((p) => ({ ...p, toDate: e.target.value }))}
          />
        </div>
        <div className="flex flex-col flex-1 min-w-32">
          <label className="text-xs text-blue-200 mb-1">Voucher Type</label>
          <select
            className="px-2 py-1 rounded text-sm outline-none"
            value={filters.vocType}
            onChange={(e) => setFilters((p) => ({ ...p, vocType: e.target.value }))}
          >
            {['ALL', 'Payment', 'Received'].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex flex-col flex-1 min-w-32">
          <label className="text-xs text-blue-200 mb-1">Narration</label>
          <input
            className="px-2 py-1 rounded text-sm outline-none"
            placeholder="Search..."
            value={filters.narration}
            onChange={(e) => setFilters((p) => ({ ...p, narration: e.target.value }))}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-b-lg shadow overflow-hidden">
        <div className="bg-blue-800 text-white px-4 py-2 flex justify-between">
          <span className="font-semibold text-sm">Voucher List</span>
          <span className="text-xs opacity-75">{list.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                {['Voc Date', 'Voc No', 'Type', 'Account Head', 'Narration', 'Debit', 'Credit', 'Action'].map((h) => (
                  <th key={h} className="text-left px-4 py-2 text-xs text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-gray-400">No data found</td>
                </tr>
              ) : list.map((v) => (
                <tr key={v.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-2">{v.date}</td>
                  <td className="px-4 py-2 font-medium">{v.vocNo}</td>
                  <td className="px-4 py-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium
                      ${v.vocType === 'Payment' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {v.vocType}
                    </span>
                  </td>
                  <td className="px-4 py-2">{v.accountHead}</td>
                  <td className="px-4 py-2">{v.rows[0]?.narration || '—'}</td>
                  <td className="px-4 py-2">{v.totalDr ? '₹' + v.totalDr.toLocaleString() : '—'}</td>
                  <td className="px-4 py-2">{v.totalCr ? '₹' + v.totalCr.toLocaleString() : '—'}</td>
                  <td className="px-4 py-2">
                    {user.role === 'admin' ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditing(v)}
                          className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteId(v.id)}
                          className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200"
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Read only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && <VoucherForm onSave={handleCreate} onCancel={() => setShowCreate(false)} title="Create Voucher" />}
      {editing && <VoucherForm initial={editing} onSave={handleEdit} onCancel={() => setEditing(null)} title="Edit Voucher" />}
      {deleteId && <ConfirmDialog onYes={handleDelete} onNo={() => setDeleteId(null)} />}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

    </div>
  )
}