import { useEffect, useState } from "react"
import { FaCheckCircle, FaExchangeAlt, FaBoxes, FaExclamationTriangle, FaArrowUp, FaArrowDown, FaClock, FaSync } from "react-icons/fa"
import Header from "../components/Header"
import Sidebar from "../components/Sidebar"

function StoreDashboard() {

  const [approvals, setApprovals]   = useState([])
  const [transfers, setTransfers]   = useState([])
  const [stock, setStock]           = useState([])
  const [alerts, setAlerts]         = useState([])
  const [summary, setSummary]       = useState({})
  const [loading, setLoading]       = useState(true)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const token = localStorage.getItem("token")

  const fetchData = async () => {
    setLoading(true)
    try {
      const headers = { Authorization: `Bearer ${token}` }

      const [approvalRes, transferRes, stockRes, alertRes] = await Promise.all([
        fetch("http://localhost:5000/api/approvals/pending", { headers }),
        fetch("http://localhost:5000/api/transfers", { headers }),
        fetch("http://localhost:5000/api/stock", { headers }),
        fetch("http://localhost:5000/api/alerts", { headers }),
      ])

      const approvalData = await approvalRes.json()
      const transferData = await transferRes.json()
      const stockData    = await stockRes.json()
      const alertData    = await alertRes.json()

      setApprovals(approvalData.data || [])
      setTransfers(transferData.data || [])
      setStock(stockData.data || [])
      setAlerts(alertData.data || [])
      setLastRefresh(new Date())

      setSummary({
        totalStock:        stockData.total        || 0,
        pendingApprovals:  approvalData.total      || 0,
        transfersPending:  transferData.pending    || 0,
        nearExpiry:        stockData.nearExpiry    || 0,
        belowReorder:      stockData.belowReorder  || 0,
        receiptPending:    transferData.receiptPending || 0,
        todayInward:       stockData.todayInward   || 0,
        todayOutward:      stockData.todayOutward  || 0,
      })
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // ── Stat Cards (from SRS 16.10) ──
  const statCards = [
    { label: "Total Stock",        value: summary.totalStock       ?? 0, color: "#f97316", bg: "#fff7ed", icon: "📦" },
    { label: "Pending Approvals",  value: summary.pendingApprovals ?? 0, color: "#3b82f6", bg: "#eff6ff", icon: "✅" },
    { label: "Transfers Pending",  value: summary.transfersPending ?? 0, color: "#7c3aed", bg: "#f5f3ff", icon: "🔄" },
    { label: "Near Expiry",        value: summary.nearExpiry       ?? 0, color: "#ef4444", bg: "#fef2f2", icon: "⏰" },
    { label: "Below Reorder",      value: summary.belowReorder     ?? 0, color: "#f59e0b", bg: "#fffbeb", icon: "⚠️" },
    { label: "Receipt Pending",    value: summary.receiptPending   ?? 0, color: "#22c55e", bg: "#f0fdf4", icon: "📋" },
    { label: "Today Inward",       value: summary.todayInward      ?? 0, color: "#0369a1", bg: "#e0f2fe", icon: "📥" },
    { label: "Today Outward",      value: summary.todayOutward     ?? 0, color: "#be123c", bg: "#fff1f2", icon: "📤" },
  ]

  const getTransferStatusStyle = (status) => {
    const map = {
      PENDING:    { color: "#f97316", bg: "#fff7ed" },
      APPROVED:   { color: "#22c55e", bg: "#f0fdf4" },
      DISPATCHED: { color: "#3b82f6", bg: "#eff6ff" },
      DELIVERED:  { color: "#047857", bg: "#d1fae5" },
      REJECTED:   { color: "#ef4444", bg: "#fef2f2" },
    }
    return map[status] || { color: "#64748b", bg: "#f1f5f9" }
  }

  const getAlertStyle = (type) => {
    if (!type) return { color: "#ef4444", bg: "#fef2f2", icon: "🔴" }
    const t = type.toLowerCase()
    if (t.includes("expir"))    return { color: "#f97316", bg: "#fff7ed", icon: "⏰" }
    if (t.includes("low") || t.includes("stock")) return { color: "#ef4444", bg: "#fef2f2", icon: "📉" }
    if (t.includes("transfer")) return { color: "#3b82f6", bg: "#eff6ff", icon: "🔄" }
    if (t.includes("approval")) return { color: "#7c3aed", bg: "#f5f3ff", icon: "✅" }
    return { color: "#ef4444", bg: "#fef2f2", icon: "🔔" }
  }

  const LoadingRow = ({ cols }) => (
    <tr>
      <td colSpan={cols} className="py-12 text-center">
        <div style={{
          width: 32, height: 32, border: "3px solid #f1f5f9",
          borderTop: "3px solid #f97316", borderRadius: "50%",
          margin: "0 auto 12px", animation: "spin 1s linear infinite",
        }} />
        <p className="text-gray-400 text-sm">Loading...</p>
      </td>
    </tr>
  )

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-6">

          {/* ── Page Header ── */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Store Manager Dashboard</h2>
              <p className="text-sm text-gray-500 mt-0.5">Real-time stock, approvals & transfer overview</p>
            </div>

            <div className="flex items-center gap-3">
              {/* Last refresh */}
              <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm">
                <FaClock style={{ color: "#94a3b8", fontSize: 11 }} />
                <span className="text-xs text-gray-500 font-medium">
                  Updated {lastRefresh.toLocaleTimeString()}
                </span>
              </div>

              {/* Refresh button */}
              <button
                onClick={fetchData}
                style={{
                  background: "linear-gradient(135deg, #f97316, #fb923c)",
                  color: "white", border: "none", borderRadius: "10px",
                  padding: "8px 16px", fontWeight: "600", fontSize: "13px",
                  cursor: "pointer", display: "flex", alignItems: "center", gap: "6px",
                  boxShadow: "0 4px 14px rgba(249,115,22,0.35)", transition: "opacity 0.2s",
                }}
                onMouseOver={(e) => e.currentTarget.style.opacity = "0.88"}
                onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
              >
                <FaSync size={11} /> Refresh
              </button>
            </div>
          </div>

          {/* ── 8 Stat Cards (SRS 16.10) ── */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {statCards.map((card) => (
              <div key={card.label} className="rounded-xl p-4 flex items-center gap-4 bg-white shadow-sm border border-gray-100"
                style={{ borderLeft: `4px solid ${card.color}` }}>
                <div className="text-2xl w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: card.bg }}>
                  {card.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color: card.color }}>
                    {loading ? "—" : card.value}
                  </p>
                  <p className="text-xs text-gray-500 font-medium leading-tight">{card.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── Row 1: Pending Approvals + Alerts ── */}
          <div className="grid grid-cols-3 gap-5 mb-5">

            {/* Pending Approvals — col-span-2 */}
            <div className="col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "#eff6ff" }}>
                    <FaCheckCircle style={{ color: "#3b82f6", fontSize: 15 }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Pending Approvals</h3>
                    <p className="text-xs text-gray-400">Requests awaiting your action</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ color: "#3b82f6", background: "#eff6ff" }}>
                  {approvals.length} pending
                </span>
              </div>

              <table className="w-full">
                <thead>
                  <tr style={{ background: "#fff7ed" }}>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">#</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Type</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Status</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? <LoadingRow cols={4} /> :
                    approvals.length === 0 ? (
                      <tr><td colSpan={4} className="py-10 text-center text-gray-400 text-sm">
                        <div className="text-3xl mb-2">✅</div>No pending approvals
                      </td></tr>
                    ) : approvals.slice(0, 6).map((a, i) => (
                      <tr key={a._id || i} className="border-b border-gray-50 hover:bg-orange-50 transition-colors">
                        <td className="py-3 px-5 text-xs text-gray-400">{i + 1}</td>
                        <td className="py-3 px-5 text-sm font-medium text-gray-700">{a.type || "Transfer Request"}</td>
                        <td className="py-3 px-5">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{ color: "#f97316", background: "#fff7ed" }}>
                            {a.status || "PENDING"}
                          </span>
                        </td>
                        <td className="py-3 px-5 text-xs text-gray-400">
                          {a.createdAt ? new Date(a.createdAt).toLocaleDateString() : "—"}
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>

            {/* Alerts */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "#fef2f2" }}>
                    <FaExclamationTriangle style={{ color: "#ef4444", fontSize: 15 }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Alerts</h3>
                    <p className="text-xs text-gray-400">Active notifications</p>
                  </div>
                </div>
                {alerts.length > 0 && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ color: "#ef4444", background: "#fef2f2" }}>
                    {alerts.length}
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-2.5" style={{ maxHeight: 260, overflowY: "auto" }}>
                {loading ? (
                  <div className="py-8 text-center text-gray-400 text-sm">Loading...</div>
                ) : alerts.length === 0 ? (
                  <div className="py-8 text-center">
                    <div className="text-3xl mb-2">🎉</div>
                    <p className="text-gray-400 text-sm">No active alerts</p>
                  </div>
                ) : (
                  alerts.slice(0, 7).map((a, i) => {
                    const as = getAlertStyle(a.type)
                    return (
                      <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl"
                        style={{ background: as.bg }}>
                        <span style={{ fontSize: 14 }}>{as.icon}</span>
                        <p className="text-xs font-medium leading-snug" style={{ color: as.color }}>
                          {a.message || a.type || "Alert"}
                        </p>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>

          {/* ── Row 2: Transfer Requests + Stock Overview ── */}
          <div className="grid grid-cols-2 gap-5 mb-5">

            {/* Transfer Requests (SRS: hospital transfer request status) */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "#f5f3ff" }}>
                    <FaExchangeAlt style={{ color: "#7c3aed", fontSize: 15 }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Transfer Requests</h3>
                    <p className="text-xs text-gray-400">Hospital transfer request status</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ color: "#7c3aed", background: "#f5f3ff" }}>
                  {transfers.length} total
                </span>
              </div>

              <table className="w-full">
                <thead>
                  <tr style={{ background: "#fff7ed" }}>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">#</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Medicine</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">To Hospital</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? <LoadingRow cols={4} /> :
                    transfers.length === 0 ? (
                      <tr><td colSpan={4} className="py-10 text-center text-gray-400 text-sm">
                        <div className="text-3xl mb-2">🔄</div>No transfers found
                      </td></tr>
                    ) : transfers.slice(0, 6).map((t, i) => {
                      const ts = getTransferStatusStyle(t.status)
                      return (
                        <tr key={t._id || i} className="border-b border-gray-50 hover:bg-orange-50 transition-colors">
                          <td className="py-3 px-5 text-xs text-gray-400">{i + 1}</td>
                          <td className="py-3 px-5 text-sm font-medium text-gray-700">
                            {t.medicine?.medicineName || t.medicineName || "—"}
                          </td>
                          <td className="py-3 px-5 text-sm text-gray-500">
                            {t.toHospital?.name || "—"}
                          </td>
                          <td className="py-3 px-5">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                              style={{ color: ts.color, background: ts.bg }}>
                              {t.status || "—"}
                            </span>
                          </td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
            </div>

            {/* Stock Overview (SRS: current stock by medicine, below reorder) */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "#fff7ed" }}>
                    <FaBoxes style={{ color: "#f97316", fontSize: 15 }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Stock Overview</h3>
                    <p className="text-xs text-gray-400">Current stock by medicine</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ color: "#f97316", background: "#fff7ed" }}>
                  {stock.length} medicines
                </span>
              </div>

              <table className="w-full">
                <thead>
                  <tr style={{ background: "#fff7ed" }}>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">#</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Medicine</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Qty</th>
                    <th className="py-2.5 px-5 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">Level</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? <LoadingRow cols={4} /> :
                    stock.length === 0 ? (
                      <tr><td colSpan={4} className="py-10 text-center text-gray-400 text-sm">
                        <div className="text-3xl mb-2">📦</div>No stock data
                      </td></tr>
                    ) : stock.slice(0, 6).map((s, i) => {
                      const qty = s.quantity || s.availableQty || 0
                      const reorder = s.reorderLevel || 100
                      const isLow  = qty < reorder
                      const isOut  = qty === 0
                      const level  = isOut ? "Out" : isLow ? "Low" : qty >= reorder * 2 ? "High" : "Normal"
                      const lStyle = isOut
                        ? { color: "#dc2626", bg: "#fef2f2" }
                        : isLow
                        ? { color: "#f97316", bg: "#fff7ed" }
                        : { color: "#22c55e", bg: "#f0fdf4" }
                      return (
                        <tr key={s._id || i} className="border-b border-gray-50 hover:bg-orange-50 transition-colors">
                          <td className="py-3 px-5 text-xs text-gray-400">{i + 1}</td>
                          <td className="py-3 px-5 text-sm font-medium text-gray-700">
                            {s.medicine?.medicineName || s.medicineName || "—"}
                          </td>
                          <td className="py-3 px-5 text-sm font-bold text-gray-800">{qty}</td>
                          <td className="py-3 px-5">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                              style={{ color: lStyle.color, background: lStyle.bg }}>
                              {level}
                            </span>
                          </td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Row 3: Today's Transactions (SRS: today's inward and outward) ── */}
          <div className="grid grid-cols-2 gap-5">

            {/* Today Inward */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "#e0f2fe" }}>
                    <FaArrowDown style={{ color: "#0369a1", fontSize: 15 }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Today's Inward</h3>
                    <p className="text-xs text-gray-400">Stock received today</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ color: "#0369a1", background: "#e0f2fe" }}>
                  {summary.todayInward ?? 0} entries
                </span>
              </div>
              <div className="px-6 py-10 text-center">
                <p className="text-5xl font-bold mb-2" style={{ color: "#0369a1" }}>
                  {loading ? "—" : summary.todayInward ?? 0}
                </p>
                <p className="text-sm text-gray-400">Inward transactions today</p>
                <div className="mt-4 text-xs text-gray-400 flex items-center justify-center gap-1.5">
                  <FaClock style={{ fontSize: 10 }} />
                  Last updated: {lastRefresh.toLocaleTimeString()}
                </div>
              </div>
            </div>

            {/* Today Outward */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "#fff1f2" }}>
                    <FaArrowUp style={{ color: "#be123c", fontSize: 15 }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Today's Outward</h3>
                    <p className="text-xs text-gray-400">Stock issued today</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ color: "#be123c", background: "#fff1f2" }}>
                  {summary.todayOutward ?? 0} entries
                </span>
              </div>
              <div className="px-6 py-10 text-center">
                <p className="text-5xl font-bold mb-2" style={{ color: "#be123c" }}>
                  {loading ? "—" : summary.todayOutward ?? 0}
                </p>
                <p className="text-sm text-gray-400">Outward transactions today</p>
                <div className="mt-4 text-xs text-gray-400 flex items-center justify-center gap-1.5">
                  <FaClock style={{ fontSize: 10 }} />
                  Last updated: {lastRefresh.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default StoreDashboard