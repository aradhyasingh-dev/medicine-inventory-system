import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"

const ITEMS_PER_PAGE = 10;

// ── Reusable Pagination Component ──
const Pagination = ({ total, currentPage, onPageChange, accentColor = "#e68a5e" }) => {
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 24px",
        borderTop: "1px solid #f1f5f9",
        background: "#fafafa",
      }}
    >
      {/* Info */}
      <span style={{ fontSize: "13px", color: "#94a3b8" }}>
        Showing{" "}
        <strong style={{ color: "#64748b" }}>
          {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, total)}–
          {Math.min(currentPage * ITEMS_PER_PAGE, total)}
        </strong>{" "}
        of <strong style={{ color: "#64748b" }}>{total}</strong>
      </span>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
        {/* Prev */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            background: currentPage === 1 ? "#f8fafc" : "white",
            color: currentPage === 1 ? "#cbd5e1" : "#64748b",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            fontWeight: "600",
            transition: "all 0.15s",
          }}
          onMouseOver={(e) => { if (currentPage !== 1) e.currentTarget.style.borderColor = accentColor; }}
          onMouseOut={(e) => { e.currentTarget.style.borderColor = "#e2e8f0"; }}
        >
          ‹
        </button>

        {/* Page Numbers */}
        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "8px",
                border: isActive ? "none" : "1px solid #e2e8f0",
                background: isActive
                  ? `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`
                  : "white",
                color: isActive ? "white" : "#64748b",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: isActive ? "700" : "500",
                boxShadow: isActive ? `0 4px 10px ${accentColor}44` : "none",
                transition: "all 0.15s",
              }}
              onMouseOver={(e) => { if (!isActive) e.currentTarget.style.borderColor = accentColor; }}
              onMouseOut={(e) => { if (!isActive) e.currentTarget.style.borderColor = "#e2e8f0"; }}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === Math.ceil(total / ITEMS_PER_PAGE)}
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            background: currentPage === Math.ceil(total / ITEMS_PER_PAGE) ? "#f8fafc" : "white",
            color: currentPage === Math.ceil(total / ITEMS_PER_PAGE) ? "#cbd5e1" : "#64748b",
            cursor: currentPage === Math.ceil(total / ITEMS_PER_PAGE) ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            fontWeight: "600",
            transition: "all 0.15s",
          }}
          onMouseOver={(e) => { if (currentPage !== Math.ceil(total / ITEMS_PER_PAGE)) e.currentTarget.style.borderColor = accentColor; }}
          onMouseOut={(e) => { e.currentTarget.style.borderColor = "#e2e8f0"; }}
        >
          ›
        </button>
      </div>
    </div>
  );
};

function Transfers() {

  const [transfers, setTransfers] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [medicine, setMedicine] = useState("")
  const [quantity, setQuantity] = useState("")
  const [medicines, setMedicines] = useState([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [fetchLoading, setFetchLoading] = useState(true)

  // ── Pagination State ──
  const [currentPage, setCurrentPage] = useState(1);

  // ── Paginated slice ──
  const paginatedTransfers = transfers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Get hospitalId from localStorage on component mount
  useEffect(() => {
    const hospitalId = localStorage.getItem("hospitalId")
    if (!hospitalId) {
      const user = JSON.parse(localStorage.getItem("user") || "{}")
      if (user.hospitalId) {
        localStorage.setItem("hospitalId", user.hospitalId)
      }
    }
  }, [])


  useEffect(() => {
    const token = localStorage.getItem("token")

    // Fetch Transfers
    fetch("http://localhost:5000/api/transfers", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data.data)) {
          setTransfers(data.data)
        } else if (Array.isArray(data.transfers)) {
          setTransfers(data.transfers)
        } else if (Array.isArray(data)) {
          setTransfers(data)
        } else {
          setTransfers([])
        }
      })
      .catch(err => {
        console.error("Error fetching transfers:", err)
        setTransfers([])
      })

    // Fetch Medicines
    fetch("http://localhost:5000/api/medicines", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        let medicinesArray = []
        if (Array.isArray(data)) {
          medicinesArray = data
        } else if (data.data && Array.isArray(data.data)) {
          medicinesArray = data.data
        } else if (data.medicines && Array.isArray(data.medicines)) {
          medicinesArray = data.medicines
        } else {
          medicinesArray = []
        }

        console.log("Medicines fetched:", medicinesArray)
        setMedicines(medicinesArray)
      })
      .catch(err => {
        console.error("Error fetching medicines:", err)
        setMedicines([])
      })

    // Fetch Hospitals
    fetch("http://localhost:5000/api/hospitals", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setHospitals(data)
        } else if (data.data && Array.isArray(data.data)) {
          setHospitals(data.data)
        } else if (data.hospitals && Array.isArray(data.hospitals)) {
          setHospitals(data.hospitals)
        } else {
          setHospitals([])
        }
      })
      .catch(err => {
        console.error("Error fetching hospitals:", err)
        setHospitals([])
      })
      .finally(() => {
        setFetchLoading(false)
      })
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Validation
    if (!medicine) {
      setError("Please select a medicine")
      setLoading(false)
      return
    }

    if (!quantity || quantity <= 0) {
      setError("Please enter a valid quantity")
      setLoading(false)
      return
    }

    try {
      const token = localStorage.getItem("token")
      const fromHospital = localStorage.getItem("hospitalId")

      const res = await fetch("http://localhost:5000/api/transfers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          medicine,
          fromHospital,
          quantity: parseInt(quantity)
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Failed to create transfer")
      }

      // Add new transfer to list and reset to page 1
      if (data.data) {
        setTransfers(prev => [data.data, ...prev])
      } else if (data.transfer) {
        setTransfers(prev => [data.transfer, ...prev])
      }
      setCurrentPage(1)

      // Reset form and close modal
      setMedicine("")
      setQuantity("")
      setShowModal(false)
      setError(null)

    } catch (err) {
      console.error("Error creating transfer:", err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING": return { bg: "bg-orange-50", color: "text-orange-600", label: "Pending" }
      case "APPROVED": return { bg: "bg-green-50", color: "text-green-600", label: "Approved" }
      case "DISPATCHED": return { bg: "bg-blue-50", color: "text-blue-600", label: "Dispatched" }
      case "DELIVERED": return { bg: "bg-emerald-50", color: "text-emerald-600", label: "Delivered" }
      case "REJECTED": return { bg: "bg-red-50", color: "text-red-600", label: "Rejected" }
      default: return { bg: "bg-gray-50", color: "text-gray-500", label: status || "Unknown" }
    }
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A"
    try {
      const date = new Date(dateStr)
      return date.toLocaleDateString()
    } catch {
      return dateStr
    }
  }

  return (
    <div className="flex font-sans">
      <Sidebar />

      <div className="flex-1 min-h-screen bg-gray-50">
        <Header />

        <div className="p-8 md:p-10">

          {/* Header Section */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Transfers
              </h2>
              <p className="text-sm text-gray-500">
                Manage medicine transfers between hospitals
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              + New Transfer
            </button>
          </div>

          {/* Transfers Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800">
                Transfer History
              </h3>
              {!fetchLoading && transfers.length > 0 && (
                <p className="text-xs text-gray-400 mt-0.5">{transfers.length} transfers logged</p>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">S.No</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">Medicine</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">Batch</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">Quantity</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">From</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">To</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">Status</th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3 px-6 pt-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {fetchLoading ? (
                    <tr>
                      <td colSpan="8" className="text-center py-12 text-gray-400">
                        <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                        Loading transfers...
                      </td>
                    </tr>
                  ) : transfers.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-12 text-gray-400">
                        <div className="text-5xl mb-3">📦</div>
                        <div className="text-base font-semibold text-gray-600 mb-1">No transfers found</div>
                        <div className="text-xs">Click "New Transfer" to create one</div>
                      </td>
                    </tr>
                  ) : (
                    paginatedTransfers.map((t, index) => {
                      const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index + 1;
                      const statusStyle = getStatusColor(t.status)
                      return (
                        <tr key={t._id || index} className="border-b border-gray-100 hover:bg-gray-50 transition">
                          <td className="py-4 px-6 text-xs text-gray-400">{globalIndex}</td>
                          <td className="py-4 px-6 font-semibold text-sm text-gray-800">
                            {t.medicine?.medicineName || t.medicineName || "N/A"}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {t.batch?.batchNumber || t.batchNumber || "N/A"}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">{t.quantity} units</td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {t.fromHospital?.name || t.fromHospitalName || "Current Hospital"}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {t.toHospital?.name || t.toHospitalName || t.to || "N/A"}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle.bg} ${statusStyle.color}`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              {statusStyle.label}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-xs text-gray-400">{formatDate(t.createdAt)}</td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {!fetchLoading && transfers.length > 0 && (
              <Pagination
                total={transfers.length}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                accentColor="#e68a5e"
              />
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-7 w-[90%] max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-gray-800">Create New Transfer</h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg bg-gray-50 hover:bg-gray-100 transition text-gray-400 text-xl flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5 border border-red-100">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Medicine Dropdown */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                  Medicine *
                </label>
                <select
                  value={medicine}
                  onChange={(e) => {
                    setMedicine(e.target.value)
                  }}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#e68a5e] focus:ring-1 focus:ring-[#e68a5e]"
                >
                  <option value="">Select Medicine</option>
                  {medicines.map(m => (
                    <option key={m._id} value={m._id}>
                      {m.medicineName} {m.medicineCode ? `(${m.medicineCode})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                  Quantity *
                </label>
                <input
                  type="number"
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#e68a5e] focus:ring-1 focus:ring-[#e68a5e]"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold text-gray-600 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] hover:shadow-md rounded-lg text-sm font-semibold text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Creating..." : "Create Transfer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Transfers