import { useEffect, useState } from "react"
import Header from "../components/Header"
import Sidebar from "../components/Sidebar"

function PharmaDashboard() {

  const [stock, setStock] = useState([])
  const [alerts, setAlerts] = useState([])
  const [tasks, setTasks] = useState([])
  const [summary, setSummary] = useState({})
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem("token")

  // ✅ SAFE JSON HELPER (fix crash)
  const safeJson = async (res, name) => {
    try {
      if (!res) {
        console.error(`${name} response undefined`)
        return {}
      }
      if (!res.ok) {
        console.error(`${name} failed`, res.status)
        return {}
      }
      return await res.json()
    } catch (err) {
      console.error(`${name} JSON error`, err)
      return {}
    }
  }

  const fetchData = async () => {
    try {
      if (!token) {
        console.log("No token found")
        return
      }

      const headers = {
        Authorization: `Bearer ${token}`
      }

      // ✅ Only working APIs (avoid crash)
      const [
        stockRes,
        nearExpiryRes,
        lowStockRes,
        taskRes
      ] = await Promise.all([
       // fetch("http://localhost:5000/api/stock", { headers }),
        fetch("http://localhost:5000/api/alerts/near-expiry", { headers }),
        fetch("http://localhost:5000/api/alerts/low-stock", { headers }),
        fetch("http://localhost:5000/api/alerts/expired", { headers }),
        fetch("http://localhost:5000/api/alerts/pending-transfers", { headers }),
        // fetch("http://localhost:5000/api/tasks", { headers })
      ])

      // ✅ SAFE PARSE
      const stockData = await safeJson(stockRes, "Stock")
      const nearExpiryData = await safeJson(nearExpiryRes, "NearExpiry")
      const lowStockData = await safeJson(lowStockRes, "LowStock")
      const taskData = await safeJson(taskRes, "Tasks")

      console.log("Stock:", stockData)
      console.log("NearExpiry:", nearExpiryData)
      console.log("LowStock:", lowStockData)
      console.log("Tasks:", taskData)

      // ✅ Stock Table
      setStock(stockData?.data || stockData || [])

      // ✅ Combine Alerts
      setAlerts([
        ...(nearExpiryData?.data || []),
        ...(lowStockData?.data || [])
      ])

      // ✅ Tasks
      setTasks(taskData?.data || [])

      // ✅ Summary Cards (safe mapping)
      setSummary({
        totalStock: stockData?.total || stockData?.data?.length || 0,
        lowStock: lowStockData?.count || lowStockData?.data?.length || 0,
        nearExpiry: nearExpiryData?.count || nearExpiryData?.data?.length || 0,
        pendingTasks: taskData?.total || taskData?.data?.length || 0
      })

    } catch (err) {
      console.log("Dashboard Error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-50 min-h-screen">
        <Header />

        <div className="p-8">

          <h1 className="text-2xl font-bold mb-6">
            Pharmacist Dashboard
          </h1>

          {/* 🔝 STATS */}
          <div className="grid grid-cols-4 gap-6 mb-8">

            <Card title="Total Stock" value={summary.totalStock} />

            <Card title="Low Stock" value={summary.lowStock} color="text-red-500" />

            <Card title="Near Expiry" value={summary.nearExpiry} color="text-orange-500" />

            <Card title="Pending Tasks" value={summary.pendingTasks} color="text-blue-500" />

          </div>

          <div className="grid grid-cols-3 gap-6">

            {/* 📦 STOCK TABLE */}
            <div className="col-span-2 bg-white p-6 rounded-xl shadow">
              <h2 className="mb-4 font-semibold">Batch-wise Stock</h2>

              {loading ? <p>Loading...</p> : (
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th>Medicine</th>
                      <th>Batch</th>
                      <th>Qty</th>
                      <th>Expiry</th>
                    </tr>
                  </thead>

                  <tbody>
                    {stock.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center py-4">
                          No stock data
                        </td>
                      </tr>
                    ) : (
                      stock.slice(0, 8).map((s) => (
                        <tr key={s._id}>
                          <td>{s.medicineName}</td>
                          <td>{s.batchNumber}</td>
                          <td>{s.quantity}</td>
                          <td>
                            {s.expiryDate
                              ? new Date(s.expiryDate).toLocaleDateString()
                              : "N/A"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>

            {/* ⚠️ ALERTS */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="mb-4 font-semibold">Alerts</h2>

              {alerts.length === 0 ? (
                <p>No alerts</p>
              ) : (
                alerts.slice(0, 6).map((a, i) => (
                  <div key={i} className="mb-2 text-sm text-red-500">
                    {a.message || "Alert"}
                  </div>
                ))
              )}
            </div>

          </div>

          {/* 📥 TASKS */}
          <div className="bg-white p-6 rounded-xl shadow mt-8">
            <h2 className="mb-4 font-semibold">Pending Tasks</h2>

            {tasks.length === 0 ? (
              <p>No pending tasks</p>
            ) : (
              tasks.slice(0, 8).map((t) => (
                <div key={t._id} className="border-b py-2 text-sm">
                  {t.title || "Task"}
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default PharmaDashboard


// ✅ Reusable Card
function Card({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className={`text-3xl font-bold ${color || ""}`}>
        {value || 0}
      </h2>
    </div>
  )
}