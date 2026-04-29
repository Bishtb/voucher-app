export default function ConfirmDialog({ onYes, onNo }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-80 shadow-xl">
        <h4 className="text-gray-800 font-semibold mb-2">Confirm Delete</h4>
        <p className="text-gray-500 text-sm mb-6">
          Are you sure you want to delete this voucher? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onNo}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={onYes}
            className="px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}