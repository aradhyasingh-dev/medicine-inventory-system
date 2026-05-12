import { useEffect, useState } from "react";
import { FaFileAlt, FaExchangeAlt, FaChartLine, FaBell } from "react-icons/fa";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

function AuditorDashboard() {
  const [transfers, setTransfers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      // 🔹 Transfers
      const tRes = await fetch("http://localhost:5000/api/transfers/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const tData = await tRes.json();

      // 🔹 Audit Logs (✅ FIXED)
      const logRes = await fetch("http://localhost:5000/api/audit/logs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const logData = await logRes.json();

      // 🔹 Reports (✅ FIXED - 3 APIs)

      const stockRes = await fetch("http://localhost:5000/api/reports/stock", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const stockData = await stockRes.json();

      const expiryRes = await fetch(
        "http://localhost:5000/api/expiry/expired",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      const expiryData = await expiryRes.json();

      const transferRes = await fetch(
        "http://localhost:5000/api/reports/transfers",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      const transferData = await transferRes.json();

      // 🔥 SET DATA (FIXED)
      setTransfers(tData.data || tData);

      setLogs(logData.data || logData);

      setSummary({
        totalStock: stockData.totalStock,
        transferCount: transferData.totalTransfers,
        rejectedCount: transferData.rejected,
        expiredValue: expiryData.totalExpired,
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // const fetchData = async () => {
  //   try {
  //     setLoading(true);

  //     const headers = {
  //       Authorization: `Bearer ${token}`,
  //       "Content-Type": "application/json",
  //     };

  //     // 🔥 Run APIs in parallel (faster)
  //     const [transferRes, logRes, stockRes, expiryRes, reportTransferRes] =
  //       await Promise.all([
  //         fetch("http://localhost:5000/api/transfers", { headers }),
  //         fetch("http://localhost:5000/api/audit/logs", { headers }),
  //         fetch("http://localhost:5000/api/reports/stock", { headers }),
  //         fetch("http://localhost:5000/api/expiry/expired", { headers }),
  //         fetch("http://localhost:5000/api/reports/transfers", { headers }),
  //       ]);

  //     // ❗ Check responses (VERY IMPORTANT)
  //     const check = (res, name) => {
  //       if (!res.ok) {
  //         console.error(`${name} API failed:`, res.status);
  //         return null;
  //       }
  //       return res.json();
  //     };

  //     const tData = await check(transferRes, "Transfers");
  //     const logData = await check(logRes, "Logs");
  //     const stockData = await check(stockRes, "Stock");
  //     const expiryData = await check(expiryRes, "Expiry");
  //     const transferReport = await check(reportTransferRes, "Transfer Report");

  //     // 🔥 Safe data binding
  //     setTransfers(tData?.data || tData || []);
  //     setLogs(logData?.data || logData || []);

  //     setSummary({
  //       totalStock: stockData?.totalStock || 1,
  //       transferCount: transferReport?.totalTransfers || 0,
  //       rejectedCount: transferReport?.rejected || 0,
  //       expiredValue: expiryData?.totalExpired || 0,
  //     });
  //   } catch (err) {
  //     console.error("Dashboard Error:", err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-50 min-h-screen">
        <Header />

        <div className="p-8">
          <h1 className="text-2xl font-bold mb-6">Auditor Dashboard</h1>

          {/* 🔝 STATS */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-400 text-sm">Total Stock</p>
              <h2 className="text-3xl font-bold text-blue-500">
                {summary.totalStock || 0}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-400 text-sm">Total Transfers</p>
              <h2 className="text-3xl font-bold text-purple-500">
                {summary.transferCount || 0}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-400 text-sm">Rejected</p>
              <h2 className="text-3xl font-bold text-red-500">
                {summary.rejectedCount || 0}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-400 text-sm">Expired Loss</p>
              <h2 className="text-3xl font-bold text-orange-500">
                ₹ {summary.expiredValue || 0}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* 🔁 TRANSFER HISTORY */}
            <div className="col-span-2 bg-white p-6 rounded-xl shadow">
              <div className="flex items-center gap-2 mb-4">
                <FaExchangeAlt />
                <h2 className="font-semibold text-lg">Transfer History</h2>
              </div>

              {loading ? (
                <p>Loading...</p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Medicine</th>
                      <th className="text-left py-2">From</th>
                      <th className="text-left py-2">To</th>
                      <th className="text-left py-2">Qty</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {transfers.slice(0, 8).map((t) => (
                      <tr key={t._id} className="border-b">
                        <td className="py-2">
                          {t.medicineName || t.medicine?.name}
                        </td>
                        <td>{t.from || t.fromHospital?.name}</td>
                        <td>{t.to || t.toHospital?.name}</td>
                        <td>{t.quantity}</td>

                        <td>
                          <span
                            className={`px-2 py-1 rounded text-xs ${
                              t.status === "APPROVED"
                                ? "bg-green-100 text-green-600"
                                : t.status === "REJECTED"
                                  ? "bg-red-100 text-red-600"
                                  : "bg-orange-100 text-orange-600"
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>

                        <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* 🚨 ALERTS */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center gap-2 mb-4">
                <FaBell />
                <h2 className="font-semibold text-lg">Alerts</h2>
              </div>

              <p className="text-gray-400 text-sm">No alerts available</p>
            </div>
          </div>

          {/* 📜 AUDIT LOGS */}
          <div className="bg-white p-6 rounded-xl shadow mt-8">
            <div className="flex items-center gap-2 mb-4">
              <FaFileAlt />
              <h2 className="font-semibold text-lg">Audit Logs</h2>
            </div>

            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">User</th>
                    <th className="text-left py-2">Action</th>
                    <th className="text-left py-2">Module</th>
                    <th className="text-left py-2">Time</th>
                    <th className="text-left py-2">Details</th>
                  </tr>
                </thead>

                <tbody>
                  {logs.slice(0, 8).map((log) => (
                    <tr key={log._id} className="border-b">
                      <td className="py-2">{log.user?.name || "N/A"}</td>
                      <td>{log.action}</td>
                      <td>{log.module}</td>

                      <td>
                        {new Date(
                          log.createdAt || log.timestamp,
                        ).toLocaleString()}
                      </td>

                      <td className="text-gray-500 text-xs">
                        {log.description || log.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuditorDashboard;
