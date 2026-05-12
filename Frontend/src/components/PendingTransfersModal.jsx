import { FaTimes } from "react-icons/fa"

function PendingTransfersModal({ show, onClose, transfers, loading }) {
  if (!show) return null

  return (
<div 
  className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000]"
  onClick={onClose}
>
  <div
    className="bg-white rounded-2xl w-[90%] max-w-5xl max-h-[85vh] flex flex-col"
    onClick={(e) => e.stopPropagation()}
  >

        {/* Header */}
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Pending Transfers</h2>
          <button onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-auto flex-1">
          {loading ? (
            <div className="text-center py-10">Loading...</div>
          ) : !transfers || transfers.length === 0 ? (
            <div className="text-center text-gray-400">No Pending Transfers</div>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Medicine</th>
                  <th className="text-left py-2">From</th>
                  <th className="text-left py-2">To</th>
                  <th className="text-left py-2">Qty</th>
                  <th className="text-left py-2">Status</th>
                </tr>
              </thead>

              <tbody>
  {(transfers || [])
    .filter(t => t.status === "PENDING")
    .map((t, i) => (
      <tr key={t._id || i} className="border-b">
        
        <td className="py-2">
          {t.medicine?.medicineName || "N/A"}
        </td>

        <td className="py-2">
          {typeof t.fromHospital === "object"
            ? t.fromHospital?.name
            : t.fromHospital || "N/A"}
        </td>

        <td className="py-2">
          {typeof t.toHospital === "object"
            ? t.toHospital?.name
            : t.toHospital || "N/A"}
        </td>

        <td className="py-2">{t.quantity || 0}</td>

        <td className="py-2 text-orange-500 font-semibold">
          {t.status}
        </td>

      </tr>
    ))}
</tbody>
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  )
}

export default PendingTransfersModal