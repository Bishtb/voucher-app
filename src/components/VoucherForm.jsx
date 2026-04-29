import { useState } from 'react'
import VoucherRow from './VoucherRow'

const ACCOUNTS = [
  'Cash', 'Bank', 'Sales', 'Purchase',
  'Expense', 'Income', 'Capital',
  'Sundry Debtors', 'Sundry Creditors'
]

function newRow() {
  return {
    id: Date.now() + Math.random(),
    accountHead: '',
    narration: 'On Account',
    billNo: '',
    amt: '',
    mode: 'Debit',
    refNo: '',
    tdsApplicable: 'No',
    tdsType: '',
  }
}

export default function VoucherForm({ initial, onSave, onCancel, title }) {
  const today = new Date().toISOString().slice(0, 10)

  const [form, setForm] = useState(
    initial || {
      date: today,
      vocType: 'Payment',
      remarks: '',
      accountHead: '',
      closingBal: '',
    }
  )

  const [rows, setRows] = useState(
    initial?.rows?.length ? initial.rows : [newRow()]
  )

  const [error, setError] = useState('')

  function calcTotals() {
    let dr = 0, cr = 0
    rows.forEach((r) => {
      const a = parseFloat(r.amt) || 0
      if (form.vocType === 'Payment') dr += a
      else cr += a
    })
    return { dr, cr }
  }

  const { dr, cr } = calcTotals()

  function addRow() { setRows((p) => [...p, newRow()]) }
  function removeRow(id) { setRows((p) => p.filter((r) => r.id !== id)) }
  function updateRow(updated) { setRows((p) => p.map((r) => r.id === updated.id ? updated : r)) }

  function save() {
    if (!form.accountHead) { setError('Please select Account Head'); return }
    if (rows.some((r) => !r.accountHead || !r.amt)) { setError('Please fill all row fields'); return }
    setError('')
    onSave({ ...form, rows, totalDr: dr, totalCr: cr, id: initial?.id })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-start justify-center overflow-y-auto p-4">
      <div className="bg-white rounded-lg w-full max-w-5xl my-auto shadow-xl">

        {/* Header */}
        <div className="bg-blue-700 text-white px-5 py-3 rounded-t-lg flex justify-between items-center">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onCancel} className="text-white text-xl hover:text-gray-200">×</button>
        </div>

        <div className="p-5">

          {/* Top Fields */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-5 pb-5 border-b border-gray-200">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Group</label>
              <input className="w-full border border-gray-300 rounded px-2 py-1 text-sm bg-gray-100" value="CASH" disabled />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Date</label>
              <input
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
                type="date"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Voucher Type</label>
              <select
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
                value={form.vocType}
                onChange={(e) => setForm((p) => ({ ...p, vocType: e.target.value }))}
              >
                <option>Payment</option>
                <option>Received</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Remarks</label>
              <input
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
                value={form.remarks}
                onChange={(e) => setForm((p) => ({ ...p, remarks: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Account Head</label>
              <select
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
                value={form.accountHead}
                onChange={(e) => setForm((p) => ({ ...p, accountHead: e.target.value }))}
              >
                <option value="">Select</option>
                {ACCOUNTS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Closing Bal</label>
              <input
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
                type="number"
                value={form.closingBal}
                onChange={(e) => setForm((p) => ({ ...p, closingBal: e.target.value }))}
              />
            </div>
          </div>

          {/* Rows Table */}
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  {['Account Head', 'Narration', 'Bill No', 'Amt', 'Mode', 'Ref No', 'Voc Type', 'TDS', 'TDS Type', ''].map((h) => (
                    <th key={h} className="text-left px-2 py-2 text-xs text-gray-600 font-semibold border border-gray-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <VoucherRow
                    key={r.id}
                    row={r}
                    vocType={form.vocType}
                    onChange={updateRow}
                    onRemove={() => removeRow(r.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Add Row Button */}
          <button
            onClick={addRow}
            className="border border-dashed border-blue-400 text-blue-500 text-sm px-4 py-1 rounded hover:bg-blue-50 mb-4"
          >
            + Add Row
          </button>

          {/* Totals */}
          <div className="flex gap-4 mb-4">
            <div className="bg-gray-100 rounded px-4 py-2">
              <p className="text-xs text-gray-500">Total DR Amount</p>
              <p className="text-blue-700 font-bold text-lg">₹ {dr.toFixed(2)}</p>
            </div>
            <div className="bg-gray-100 rounded px-4 py-2">
              <p className="text-xs text-gray-500">Total CR Amount</p>
              <p className="text-blue-700 font-bold text-lg">₹ {cr.toFixed(2)}</p>
            </div>
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              onClick={save}
              className="px-4 py-2 text-sm bg-blue-700 text-white rounded hover:bg-blue-800"
            >
              Save Voucher
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}