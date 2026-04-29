const ACCOUNTS = [
  'Cash', 'Bank', 'Sales', 'Purchase',
  'Expense', 'Income', 'Capital',
  'Sundry Debtors', 'Sundry Creditors'
]

export default function VoucherRow({ row, vocType, onChange, onRemove }) {

  function upd(key, value) {
    const updated = { ...row, [key]: value }
    if (key === 'tdsApplicable' && value === 'No') updated.tdsType = ''
    onChange(updated)
  }

  return (
    <tr className="border-b border-gray-200">
      <td className="p-2">
        <select
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          value={row.accountHead}
          onChange={(e) => upd('accountHead', e.target.value)}
        >
          <option value="">Select</option>
          {ACCOUNTS.map((a) => <option key={a}>{a}</option>)}
        </select>
      </td>

      <td className="p-2">
        <input
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          value={row.narration}
          onChange={(e) => upd('narration', e.target.value)}
        />
      </td>

      <td className="p-2">
        <input
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          value={row.billNo}
          onChange={(e) => upd('billNo', e.target.value)}
        />
      </td>

      <td className="p-2">
        <input
          className="w-24 border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          type="number"
          min={0}
          value={row.amt}
          onChange={(e) => upd('amt', e.target.value)}
        />
      </td>

      <td className="p-2">
        <select
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          value={row.mode}
          onChange={(e) => upd('mode', e.target.value)}
        >
          <option>Debit</option>
          <option>Credit</option>
        </select>
      </td>

      <td className="p-2">
        <input
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          value={row.refNo}
          onChange={(e) => upd('refNo', e.target.value)}
        />
      </td>

      <td className="p-2 text-center">
        <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-medium">
          {vocType === 'Payment' ? 'Debit' : 'Credit'}
        </span>
      </td>

      <td className="p-2">
        <select
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
          value={row.tdsApplicable}
          onChange={(e) => upd('tdsApplicable', e.target.value)}
        >
          <option>No</option>
          <option>Yes</option>
        </select>
      </td>

      <td className="p-2">
        {row.tdsApplicable === 'Yes' ? (
          <input
            className="w-full border border-gray-300 rounded px-2 py-1 text-sm outline-none"
            value={row.tdsType}
            placeholder="e.g. 194C"
            onChange={(e) => upd('tdsType', e.target.value)}
          />
        ) : (
          <span className="text-gray-400 text-xs">N/A</span>
        )}
      </td>

      <td className="p-2 text-center">
        <button
          onClick={onRemove}
          className="bg-red-100 text-red-500 rounded px-2 py-1 text-sm hover:bg-red-200"
        >
          ✕
        </button>
      </td>
    </tr>
  )
}