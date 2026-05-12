import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import PendingTransfersModal from "../components/PendingTransfersModal";
import {
  FaBoxes,
  FaExchangeAlt,
  FaExclamationTriangle,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaTruck,
  FaBell,
  FaMedkit,
  FaTimes,
  FaSpinner,
  FaArrowDown,
  FaArrowUp,
  FaCalendarAlt,
  FaBoxOpen,
  FaHourglassHalf,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalHospitals: 0,
    totalStock: 0,
    nearExpiry: 0,
    pendingApproval: 0,
    lowStock: 0,
    outOfStock: 0,
  });

  const [loading, setLoading] = useState(true);
  const [showMedicineModal, setShowMedicineModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [showExpiryModal, setShowExpiryModal] = useState(false);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [showOutOfStockModal, setShowOutOfStockModal] = useState(false);
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [allTransfers, setAllTransfers] = useState([]);
  const [nearExpiryData, setNearExpiryData] = useState([]);
  const [expiryLoading, setExpiryLoading] = useState(false);
  const [allMedicines, setAllMedicines] = useState([]);
  const [allBatches, setAllBatches] = useState([]);
  const [medicinesLoading, setMedicinesLoading] = useState(false);
  const [batchesLoading, setBatchesLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [recentTransfers, setRecentTransfers] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [transfersLoading, setTransfersLoading] = useState(false);
  const [expiredData, setExpiredData] = useState([]);
  const [expiredLoading, setExpiredLoading] = useState(false);

  // Stock overview data
  const [inventory] = useState([
    {
      id: 1,
      name: "Paracetamol 500mg",
      category: "Analgesic",
      units: 42,
      max: 500,
      level: "LOW",
      expiry: "Dec 2026",
      status: "Critical",
    },
    {
      id: 2,
      name: "Amoxicillin 250mg",
      category: "Antibiotic",
      units: 310,
      max: 500,
      level: "MEDIUM",
      expiry: "28 Apr 2026",
      status: "Expiring",
    },
    {
      id: 3,
      name: "Ibuprofen 400mg",
      category: "NSAID",
      units: 870,
      max: 1000,
      level: "GOOD",
      expiry: "Aug 2027",
      status: "Healthy",
    },
    {
      id: 4,
      name: "Cetirizine 10mg",
      category: "Antihistamine",
      units: 540,
      max: 700,
      level: "GOOD",
      expiry: "Mar 2027",
      status: "Healthy",
    },
    {
      id: 5,
      name: "Metformin 500mg",
      category: "Antidiabetic",
      units: 28,
      max: 500,
      level: "LOW",
      expiry: "Oct 2026",
      status: "Critical",
    },
  ]);

  // Fetch batches from API
  const fetchBatches = async () => {
    try {
      setBatchesLoading(true);
      const token = localStorage.getItem("token");

      const batchRes = await fetch("http://localhost:5000/api/batches", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (batchRes.ok) {
        const batchData = await batchRes.json();

        let batchesArray = [];
        if (Array.isArray(batchData)) {
          batchesArray = batchData;
        } else if (batchData.batches && Array.isArray(batchData.batches)) {
          batchesArray = batchData.batches;
        } else if (batchData.data && Array.isArray(batchData.data)) {
          batchesArray = batchData.data;
        } else {
          batchesArray = [];
        }

        setAllBatches(batchesArray);
        return batchesArray;
      } else {
        setAllBatches([]);
        return [];
      }
    } catch (error) {
      console.error("Error fetching batches:", error);
      setAllBatches([]);
      return [];
    } finally {
      setBatchesLoading(false);
    }
  };

  const fetchNearExpiry = async () => {
    try {
      setExpiryLoading(true);
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/expiry/near", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      const data = await res.json();

      if (data.data) {
        setNearExpiryData(data.data);
      } else {
        setNearExpiryData([]);
      }
    } catch (error) {
      console.error("Expiry API Error:", error);
      setNearExpiryData([]);
    } finally {
      setExpiryLoading(false);
    }
  };

  // Fetch expired medicines
  const fetchExpiredMedicines = async () => {
    try {
      setExpiredLoading(true);
      const token = localStorage.getItem("token");

      // Try to fetch from API first
      const res = await fetch("http://localhost:5000/api/batches/expired", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (res.ok) {
        const data = await res.json();
        let expiredArray = [];

        if (Array.isArray(data)) {
          expiredArray = data;
        } else if (data.batches && Array.isArray(data.batches)) {
          expiredArray = data.batches;
        } else if (data.data && Array.isArray(data.data)) {
          expiredArray = data.data;
        } else {
          expiredArray = [];
        }

        setExpiredData(expiredArray);
      } else {
        // Fallback: filter from allBatches
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const expired = allBatches.filter((batch) => {
          const expiryDateStr = batch.expiryDate || batch.expiry;
          if (!expiryDateStr) return false;
          const expiryDate = new Date(expiryDateStr);
          expiryDate.setHours(0, 0, 0, 0);
          return expiryDate < today;
        });

        setExpiredData(expired);
      }
    } catch (error) {
      console.error("Error fetching expired medicines:", error);
      // Fallback: filter from allBatches
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const expired = allBatches.filter((batch) => {
        const expiryDateStr = batch.expiryDate || batch.expiry;
        if (!expiryDateStr) return false;
        const expiryDate = new Date(expiryDateStr);
        expiryDate.setHours(0, 0, 0, 0);
        return expiryDate < today;
      });

      setExpiredData(expired);
    } finally {
      setExpiredLoading(false);
    }
  };

  // Fetch alerts from API
  const fetchAlerts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/alerts", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (res.ok) {
        const data = await res.json();
        let alertsArray = [];

        if (Array.isArray(data)) {
          alertsArray = data;
        } else if (data.alerts && Array.isArray(data.alerts)) {
          alertsArray = data.alerts;
        } else if (data.data && Array.isArray(data.data)) {
          alertsArray = data.data;
        }

        setAlerts(alertsArray.slice(0, 3));
      } else {
        setAlerts([
          {
            id: 1,
            name: "Paracetamol below reorder level",
            sub: "42 units left · Today 09:14 AM",
            severity: "high",
          },
          {
            id: 2,
            name: "Amoxicillin near expiry",
            sub: "Expires in 12 days · 310 units",
            severity: "medium",
          },
          {
            id: 3,
            name: "Metformin stock critical",
            sub: "28 units left · Today 11:02 AM",
            severity: "high",
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching alerts:", error);
      setAlerts([
        {
          id: 1,
          name: "Paracetamol below reorder level",
          sub: "42 units left · Today 09:14 AM",
          severity: "high",
        },
        {
          id: 2,
          name: "Amoxicillin near expiry",
          sub: "Expires in 12 days · 310 units",
          severity: "medium",
        },
        {
          id: 3,
          name: "Metformin stock critical",
          sub: "28 units left · Today 11:02 AM",
          severity: "high",
        },
      ]);
    }
  };

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/dashboard/hospital", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      setStats((prev) => ({
        ...prev,
        totalMedicines: data.totalMedicines,
        totalStock: data.totalStockQuantity,
        nearExpiry: data.nearExpiry,
        expired: data.expired,
        outOfStock: data.outOfStockMedicines,
        incoming: data.pendingIncomingTransfers,
        outgoing: data.pendingOutgoingTransfers,
        pendingTransfers: data.pendingOutgoingTransfers,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTransfers = async () => {
    try {
      setTransfersLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/transfers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      let transfersArray = [];

      if (Array.isArray(data)) {
        transfersArray = data;
      } else if (data.transfers) {
        transfersArray = data.transfers;
      } else if (data.data) {
        transfersArray = data.data;
      }

      setAllTransfers(transfersArray);
      setRecentTransfers(transfersArray.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setTransfersLoading(false);
    }
  };

  // Fetch medicines from API
  const fetchMedicines = async (showLoading = true) => {
    try {
      if (showLoading) {
        setMedicinesLoading(true);
      }
      setApiError(null);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/medicines", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      let medicinesArray = [];
      if (Array.isArray(data)) {
        medicinesArray = data;
      } else if (data.medicines && Array.isArray(data.medicines)) {
        medicinesArray = data.medicines;
      } else if (data.data && Array.isArray(data.data)) {
        medicinesArray = data.data;
      } else {
        medicinesArray = [];
      }

      setAllMedicines(medicinesArray);

      const batchesArray = await fetchBatches();

      let totalStockCount = 0;
      let nearExpiryCount = 0;
      let outOfStockCount = 0;
      let expiredCount = 0;

      if (batchesArray.length > 0) {
        totalStockCount = batchesArray.reduce((sum, batch) => {
          return (
            sum +
            (parseInt(batch.availableQty) ||
              parseInt(batch.quantity) ||
              parseInt(batch.stock) ||
              0)
          );
        }, 0);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        batchesArray.forEach((batch) => {
          const qty =
            parseInt(batch.availableQty) || parseInt(batch.quantity) || 0;

          if (qty === 0) {
            outOfStockCount++;
          }

          const expiryDateStr = batch.expiryDate || batch.expiry;
          if (expiryDateStr) {
            const expiryDate = new Date(expiryDateStr);
            expiryDate.setHours(0, 0, 0, 0);

            if (expiryDate < today) {
              expiredCount++;
            }
          }
        });

        nearExpiryCount = batchesArray.filter((batch) => {
          const expiryDateStr = batch.expiryDate || batch.expiry;
          if (!expiryDateStr) return false;

          const expiryDate = new Date(expiryDateStr);
          expiryDate.setHours(0, 0, 0, 0);
          const daysDiff = Math.ceil(
            (expiryDate - today) / (1000 * 60 * 60 * 24),
          );

          return daysDiff <= 30 && daysDiff > 0;
        }).length;
      }

      // Update stats with calculated values
      setStats((prev) => ({
        ...prev,
        totalMedicines: medicinesArray.length,
        totalStock: totalStockCount,
        nearExpiry: nearExpiryCount,
        outOfStock: outOfStockCount,
        expired: expiredCount,
      }));
    } catch (error) {
      console.error("Error fetching medicines:", error);
      setApiError(error.message);
      setAllMedicines([]);
    } finally {
      if (showLoading) {
        setMedicinesLoading(false);
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      await Promise.all([
        fetchMedicines(true),
        fetchDashboard(),
        fetchTransfers(),
        fetchNearExpiry(),
      ]);
      setLoading(false);
    };
    loadAllData();
  }, []);

  const handleTotalMedicinesClick = () => {
    setShowMedicineModal(true);
  };

  const handleTotalStockClick = () => {
    setShowStockModal(true);
  };

  const handleNearExpiryClick = () => {
    setShowExpiryModal(true);
    fetchNearExpiry();
  };

  const handleExpiredClick = () => {
    setShowExpiredModal(true);
    fetchExpiredMedicines();
  };

  const handleViewInventory = () => {
    navigate("/medicines");
  };

  const handleRetryFetch = () => {
    fetchMedicines(true);
    fetchDashboard();
    fetchTransfers();
    fetchAlerts();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString();
    } catch (e) {
      return dateStr;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "PENDING":
        return <FaClock className="w-3 h-3" />;
      case "APPROVED":
        return <FaCheckCircle className="w-3 h-3" />;
      case "DISPATCHED":
        return <FaTruck className="w-3 h-3" />;
      default:
        return <FaClock className="w-3 h-3" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return { bg: "bg-orange-50", color: "text-orange-600" };
      case "APPROVED":
        return { bg: "bg-green-50", color: "text-green-600" };
      case "DISPATCHED":
        return { bg: "bg-blue-50", color: "text-blue-500" };
      default:
        return { bg: "bg-gray-50", color: "text-gray-500" };
    }
  };

  // Calculate out of stock data
  const outOfStockData = allBatches.filter(
    (b) => (b.availableQty || b.quantity || 0) === 0,
  );

  return (
    <div className="flex font-sans">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-gray-50">
        <Header />

        <div className="p-8 md:p-10">
          {apiError && (
            <div className="bg-red-100 rounded-2xl p-5 mb-6 flex items-center justify-between border border-red-200">
              <div className="flex items-center gap-3">
                <FaExclamationTriangle className="text-red-600 w-5 h-5" />
                <div>
                  <div className="font-semibold text-red-800 text-sm">
                    API Connection Error
                  </div>
                  <div className="text-xs text-red-700">{apiError}</div>
                </div>
              </div>
              <button
                onClick={handleRetryFetch}
                className="bg-red-600 text-white border-none rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer hover:bg-red-700 transition"
              >
                Retry
              </button>
            </div>
          )}

          {/* Alert Banner */}
          {stats.nearExpiry > 0 && !apiError && (
            <div
              className="rounded-2xl p-5 mb-8 flex items-center justify-between cursor-pointer transition-all hover:shadow-md"
              style={{
                background:
                  "linear-gradient(135deg, #e68a5e 0%, #e89b6e 50%, #eaac7e 100%)",
              }}
              onClick={handleNearExpiryClick}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <FaBell className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-extrabold text-lg text-white mb-1">
                    {stats.nearExpiry} Medicine
                    {stats.nearExpiry !== 1 ? "s" : ""} Need Attention
                  </div>
                  <div className="text-sm text-white/90">
                    Click to view near expiry medicines
                  </div>
                </div>
              </div>
              <FaArrowRight className="text-white w-5 h-5" />
            </div>
          )}

          {/* new----1 */}
          {/* District Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* TOTAL HOSPITALS */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-[#e6a07a] flex items-center justify-center mb-4">
                <FaMedkit className="text-white text-xl" />
              </div>
              <p className="text-gray-400 text-xs font-semibold mb-2">
                TOTAL HOSPITALS
              </p>
              <h2 className="text-5xl font-extrabold text-gray-800">
                {stats.totalHospitals || 0}
              </h2>
            </div>

            {/* TOTAL STOCK */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-[#eab08c] flex items-center justify-center mb-4">
                <FaBoxes className="text-white text-xl" />
              </div>
              <p className="text-gray-400 text-xs font-semibold mb-2">
                TOTAL STOCK
              </p>
              <h2 className="text-5xl font-extrabold text-gray-800">
                {stats.totalStock?.toLocaleString() || 0}
              </h2>
            </div>

            {/* NEAR EXPIRY */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-[#f59e0b] flex items-center justify-center mb-4">
                <FaHourglassHalf className="text-white text-xl" />
              </div>
              <p className="text-gray-400 text-xs font-semibold mb-2">
                NEAR EXPIRY
              </p>
              <h2 className="text-5xl font-extrabold text-[#e68a5e]">
                {stats.nearExpiry || 0}
              </h2>
            </div>

            {/* PENDING APPROVAL */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-[#a855f7] flex items-center justify-center mb-4">
                <FaClock className="text-white text-xl" />
              </div>
              <p className="text-gray-400 text-xs font-semibold mb-2">
                PENDING APPROVAL
              </p>
              <h2 className="text-5xl font-extrabold text-gray-800">
                {stats.pendingApproval || 0}
              </h2>
            </div>

            {/* LOW STOCK */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-[#f97316] flex items-center justify-center mb-4">
                <FaExclamationTriangle className="text-white text-xl" />
              </div>
              <p className="text-gray-400 text-xs font-semibold mb-2">
                LOW STOCK
              </p>
              <h2 className="text-5xl font-extrabold text-orange-500">
                {stats.lowStock || 0}
              </h2>
            </div>

            {/* OUT OF STOCK */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="w-14 h-14 rounded-xl bg-[#dc2626] flex items-center justify-center mb-4">
                <FaBoxOpen className="text-white text-xl" />
              </div>
              <p className="text-gray-400 text-xs font-semibold mb-2">
                OUT OF STOCK
              </p>
              <h2 className="text-5xl font-extrabold text-red-600">
                {stats.outOfStock || 0}
              </h2>
            </div>
          </div>

          {/* new---2 */}
          {/* Transfer Approval Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold text-gray-800">
                Intra-District Transfer Requests
              </h2>
              <button className="text-[#e68a5e] text-sm font-semibold hover:underline">
                View All →
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 text-xs border-b">
                    <th className="text-left py-3">FROM HOSPITAL</th>
                    <th className="text-left py-3">TO HOSPITAL</th>
                    <th className="text-left py-3">MEDICINE</th>
                    <th className="text-left py-3">QTY</th>
                    <th className="text-left py-3">REQUESTED</th>
                    <th className="text-left py-3">STATUS</th>
                    <th className="text-left py-3">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {/* ROW */}
                  {[
                    {
                      from: "Safdarjung",
                      to: "GTB Hospital",
                      medicine: "Amoxicillin 500mg",
                      qty: 250,
                      date: "Apr 19, 2026",
                      status: "PENDING",
                    },
                    {
                      from: "AIIMS North",
                      to: "RML Hospital",
                      medicine: "Paracetamol 650mg",
                      qty: 500,
                      date: "Apr 20, 2026",
                      status: "PENDING",
                    },
                    {
                      from: "Lok Nayak",
                      to: "Hindu Rao",
                      medicine: "Metformin 1000mg",
                      qty: 180,
                      date: "Apr 21, 2026",
                      status: "APPROVED",
                    },
                    {
                      from: "Hindu Rao",
                      to: "GTB Hospital",
                      medicine: "Atorvastatin 20mg",
                      qty: 300,
                      date: "Apr 22, 2026",
                      status: "REJECTED",
                    },
                  ].map((t, i) => (
                    <tr key={i} className="border-b last:border-none">
                      <td className="py-4 text-gray-700">{t.from}</td>
                      <td className="py-4 font-semibold text-gray-800">
                        {t.to}
                      </td>
                      <td className="py-4 text-gray-700">{t.medicine}</td>
                      <td className="py-4 font-bold text-gray-800">{t.qty}</td>
                      <td className="py-4 text-gray-400">{t.date}</td>

                      {/* STATUS */}
                      <td className="py-4">
                        {t.status === "PENDING" && (
                          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-xs font-semibold">
                            • Pending
                          </span>
                        )}
                        {t.status === "APPROVED" && (
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs font-semibold">
                            • Approved
                          </span>
                        )}
                        {t.status === "REJECTED" && (
                          <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs font-semibold">
                            • Rejected
                          </span>
                        )}
                      </td>

                      {/* ACTIONS */}
                      <td className="py-4 flex gap-2">
                        {t.status === "PENDING" && (
                          <>
                            <button className="px-4 py-1.5 rounded-xl bg-green-100 text-green-700 text-xs font-semibold">
                              ✓ Approve
                            </button>
                            <button className="px-4 py-1.5 rounded-xl bg-red-100 text-red-700 text-xs font-semibold">
                              ✕ Reject
                            </button>
                          </>
                        )}

                        {t.status !== "PENDING" && (
                          <button className="px-4 py-1.5 rounded-xl bg-gray-100 text-gray-600 text-xs font-semibold">
                            ↺ Return
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Hospital-wise Summary (Simple) */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mt-8">
            {/* Header */}
            <div className="mb-5">
              <h2 className="text-lg font-bold text-gray-800">
                Hospital-wise Summary
              </h2>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 text-xs border-b">
                    <th className="text-left py-3">#</th>
                    <th className="text-left py-3">HOSPITAL NAME</th>
                    <th className="text-left py-3">STOCK</th>
                    <th className="text-left py-3">LOW STOCK</th>
                    <th className="text-left py-3">EXPIRY</th>
                    <th className="text-left py-3">STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    {
                      name: "AIIMS North Campus",
                      stock: "18,450",
                      low: 0,
                      expiry: 3,
                      status: "GOOD",
                    },
                    {
                      name: "GTB Hospital",
                      stock: "9,210",
                      low: 4,
                      expiry: 7,
                      status: "CRITICAL",
                    },
                    {
                      name: "Lok Nayak Hospital",
                      stock: "14,880",
                      low: 1,
                      expiry: 2,
                      status: "RISK",
                    },
                    {
                      name: "Safdarjung Hospital",
                      stock: "21,300",
                      low: 0,
                      expiry: 1,
                      status: "GOOD",
                    },
                    {
                      name: "RML Hospital",
                      stock: "7,650",
                      low: 6,
                      expiry: 5,
                      status: "CRITICAL",
                    },
                    {
                      name: "Hindu Rao Hospital",
                      stock: "11,200",
                      low: 2,
                      expiry: 3,
                      status: "RISK",
                    },
                  ].map((h, i) => (
                    <tr key={i} className="border-b last:border-none">
                      {/* SERIAL */}
                      <td className="py-4 text-gray-400 font-semibold">
                        {String(i + 1).padStart(2, "0")}
                      </td>

                      {/* NAME */}
                      <td className="py-4 font-semibold text-gray-800">
                        {h.name}
                      </td>

                      {/* STOCK */}
                      <td className="py-4 text-gray-700">{h.stock}</td>

                      {/* LOW STOCK */}
                      <td
                        className={`py-4 font-semibold ${h.low > 0 ? "text-red-500" : "text-gray-700"}`}
                      >
                        {h.low}
                      </td>

                      {/* EXPIRY */}
                      <td
                        className={`py-4 font-semibold ${h.expiry > 0 ? "text-orange-500" : "text-gray-700"}`}
                      >
                        {h.expiry}
                      </td>

                      {/* STATUS */}
                      <td className="py-4">
                        {h.status === "GOOD" && (
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs font-semibold">
                            • Good
                          </span>
                        )}
                        {h.status === "CRITICAL" && (
                          <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs font-semibold">
                            • Critical
                          </span>
                        )}
                        {h.status === "RISK" && (
                          <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">
                            • Risk
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Middle Section - Recent Transfers & Alerts */}
          <div className="flex flex-col pt-4 lg:flex-row gap-6 mb-8">
            {/* Recent Transfers */}
            <div className="flex-1 bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-6 bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] rounded-full" />
                  <span className="font-bold text-lg text-gray-800">
                    Recent Transfers
                  </span>
                </div>
                <button
                  onClick={() => navigate("/transfers")}
                  className="text-[#e68a5e] text-xs font-semibold bg-none border-none cursor-pointer flex items-center gap-1.5 hover:text-[#e89b6e] transition"
                >
                  View all <FaArrowRight className="w-3 h-3" />
                </button>
              </div>
              {transfersLoading ? (
                <div className="text-center py-10">
                  <FaSpinner className="animate-spin w-6 h-6 text-[#e68a5e] mx-auto" />
                </div>
              ) : recentTransfers.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                  No recent transfers
                </div>
              ) : (
                recentTransfers.map((transfer, idx) => {
                  const statusStyle = getStatusColor(transfer.status);

                  return (
                    <div
                      key={transfer.id || idx}
                      className={`flex items-center justify-between py-4 ${idx < recentTransfers.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center text-lg font-bold text-[#e68a5e]">
                          {transfer.medicineName?.substring(0, 2) || "M"}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-gray-800 mb-1">
                            {transfer.medicineName || "Unknown Medicine"}
                          </div>
                          <div className="text-xs text-gray-400">
                            → {transfer.to || "Unknown"} ·{" "}
                            {transfer.quantity || 0} units
                          </div>
                        </div>
                      </div>
                      <div
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full ${statusStyle.bg} ${statusStyle.color}`}
                      >
                        <span className="text-xs">
                          {getStatusIcon(transfer.status)}
                        </span>
                        <span className="text-xs font-semibold">
                          {transfer.status}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Low Stock Alerts */}
            <div className="w-full lg:w-96 bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-6 bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] rounded-full" />
                  <span className="font-bold text-lg text-gray-800">
                    Low Stock Alerts
                  </span>
                </div>
                <button
                  onClick={() => navigate("/alerts")}
                  className="text-[#e68a5e] text-xs font-semibold bg-none border-none cursor-pointer flex items-center gap-1.5 hover:text-[#e89b6e] transition"
                >
                  View all <FaArrowRight className="w-3 h-3" />
                </button>
              </div>
              {alerts.length === 0 ? (
                <div className="text-center py-10 text-gray-400">No alerts</div>
              ) : (
                alerts.map((alert, idx) => (
                  <div
                    key={alert.id || idx}
                    className={`p-4 rounded-xl mb-3 ${alert.severity === "high" ? "bg-orange-50 border border-orange-100" : "bg-amber-50 border border-amber-100"}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 ${alert.severity === "high" ? "bg-[#e68a5e]" : "bg-[#e89b6e]"}`}
                      />
                      <div>
                        <div className="font-semibold text-sm text-gray-800 mb-1">
                          {alert.name}
                        </div>
                        <div className="text-xs text-gray-400">{alert.sub}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Stock Overview Table */}
          <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-6 bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] rounded-full" />
                <span className="font-bold text-lg text-gray-800">
                  Stock Overview
                </span>
              </div>
              <button
                onClick={handleViewInventory}
                className="text-[#e68a5e] text-xs font-semibold bg-none border-none cursor-pointer flex items-center gap-1.5 hover:text-[#e89b6e] transition"
              >
                Full Inventory <FaArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="text-left text-xs font-bold text-gray-400 pb-4">
                      MEDICINE
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-4">
                      CATEGORY
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-4">
                      STOCK
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-4">
                      STATUS
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-4">
                      EXPIRY
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-4">
                      ACTION
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={`${idx < inventory.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                      <td className="py-4 font-semibold text-sm text-gray-800">
                        {item.name}
                      </td>
                      <td className="py-4 text-xs text-gray-400">
                        {item.category}
                      </td>
                      <td className="py-4">
                        <div className="mb-1.5 text-xs font-semibold text-gray-800">
                          {item.units} / {item.max} units
                        </div>
                        <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.level === "LOW" ? "bg-[#e68a5e]" : item.level === "MEDIUM" ? "bg-[#e89b6e]" : "bg-green-500"}`}
                            style={{
                              width: `${(item.units / item.max) * 100}%`,
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            item.status === "Critical"
                              ? "bg-orange-50 text-[#e68a5e]"
                              : item.status === "Expiring"
                                ? "bg-amber-50 text-[#e89b6e]"
                                : "bg-green-50 text-green-500"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td
                        className={`py-4 text-xs ${item.status === "Expiring" ? "text-[#e68a5e]" : "text-gray-400"}`}
                      >
                        {item.expiry}
                      </td>
                      <td className="py-4">
                        <button className="bg-none border-none text-[#e68a5e] cursor-pointer text-xs font-semibold hover:text-[#e89b6e] transition">
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-6 mt-8 border-t border-gray-200 text-gray-400 text-xs">
            <div>Version 2.0.0</div>
            <div>© 2024 MediciTrack</div>
          </div>
        </div>
      </div>

      {/* Medicine List Modal */}
      {showMedicineModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] backdrop-blur-sm"
          onClick={() => setShowMedicineModal(false)}
        >
          <div
            className="bg-white rounded-2xl w-[90%] max-w-5xl max-h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-800 m-0">
                  Complete Medicine List
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Total {allMedicines.length} medicines in inventory
                </p>
              </div>
              <button
                onClick={() => setShowMedicineModal(false)}
                className="w-9 h-9 rounded-lg bg-gray-50 border-none cursor-pointer text-lg hover:bg-gray-100 transition"
              >
                <FaTimes className="mx-auto" />
              </button>
            </div>
            <div className="p-6 overflow-auto flex-1">
              {medicinesLoading ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                  Loading medicines...
                </div>
              ) : allMedicines.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="text-5xl mb-4">💊</div>
                  <div className="text-base font-semibold text-gray-600 mb-2">
                    No medicines found
                  </div>
                </div>
              ) : (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-100">
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        S.No
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Medicine Name
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Code
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Category
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allMedicines.map((med, index) => (
                      <tr
                        key={med._id || index}
                        className="border-b border-gray-100"
                      >
                        <td className="py-3.5 text-xs text-gray-400">
                          {index + 1}
                        </td>
                        <td className="py-3.5 font-semibold text-sm text-gray-800">
                          {med.medicineName || med.name}
                        </td>
                        <td className="py-3.5 text-xs text-gray-400">
                          {med.medicineCode || med.code}
                        </td>
                        <td className="py-3.5 text-xs text-gray-400">
                          {med.category}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="p-4 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setShowMedicineModal(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold cursor-pointer hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowMedicineModal(false);
                  navigate("/medicines");
                }}
                className="px-6 py-2.5 rounded-lg border-none bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white text-xs font-semibold cursor-pointer hover:shadow-lg transition"
              >
                View Full Inventory →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stock/Batches Modal */}
      {showStockModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] backdrop-blur-sm"
          onClick={() => setShowStockModal(false)}
        >
          <div
            className="bg-white rounded-2xl w-[90%] max-w-5xl max-h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-800 m-0">
                  Complete Stock Details
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Total {allBatches.length} batches | Total Units:{" "}
                  {stats.totalStock.toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setShowStockModal(false)}
                className="w-9 h-9 rounded-lg bg-gray-50 border-none cursor-pointer text-lg hover:bg-gray-100 transition"
              >
                <FaTimes className="mx-auto" />
              </button>
            </div>
            <div className="p-6 overflow-auto flex-1">
              {batchesLoading ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                  Loading stock data...
                </div>
              ) : allBatches.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="text-5xl mb-4">📦</div>
                  <div className="text-base font-semibold text-gray-600 mb-2">
                    No stock data found
                  </div>
                </div>
              ) : (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-100">
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        S.No
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Medicine Name
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Batch Number
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Quantity
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Expiry Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allBatches.map((batch, index) => {
                      const quantity =
                        parseInt(batch.availableQty) ||
                        parseInt(batch.quantity) ||
                        parseInt(batch.stock) ||
                        0;
                      const expiryDate = batch.expiryDate || batch.expiry;
                      return (
                        <tr
                          key={batch._id || index}
                          className="border-b border-gray-100"
                        >
                          <td className="py-3.5 text-xs text-gray-400">
                            {index + 1}
                          </td>
                          <td className="py-3.5 font-semibold text-sm text-gray-800">
                            {batch.medicine?.medicineName ||
                              batch.medicineName ||
                              "N/A"}
                          </td>
                          <td className="py-3.5 text-xs text-gray-400">
                            {batch.batchNumber || batch.batchNo || "N/A"}
                          </td>
                          <td
                            className={`py-3.5 text-xs font-semibold ${quantity < 50 ? "text-[#e68a5e]" : "text-green-500"}`}
                          >
                            {quantity} units
                          </td>
                          <td className="py-3.5 text-xs text-gray-400">
                            {formatDate(expiryDate)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
            <div className="p-4 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setShowStockModal(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold cursor-pointer hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowStockModal(false);
                  navigate("/medicines");
                }}
                className="px-6 py-2.5 rounded-lg border-none bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white text-xs font-semibold cursor-pointer hover:shadow-lg transition"
              >
                View Full Inventory →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Near Expiry Modal */}
      {showExpiryModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] backdrop-blur-sm"
          onClick={() => setShowExpiryModal(false)}
        >
          <div
            className="bg-white rounded-2xl w-[90%] max-w-4xl max-h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-800 m-0">
                  Near Expiry Medicines
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Medicines expiring within 30 days
                </p>
              </div>
              <button
                onClick={() => setShowExpiryModal(false)}
                className="w-9 h-9 rounded-lg bg-gray-50 border-none cursor-pointer text-lg hover:bg-gray-100 transition"
              >
                <FaTimes className="mx-auto" />
              </button>
            </div>
            <div className="p-6 overflow-auto flex-1">
              {expiryLoading ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                  Loading expiry data...
                </div>
              ) : nearExpiryData.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="text-5xl mb-4">✅</div>
                  <div className="text-base font-semibold text-gray-600 mb-2">
                    No near expiry medicines
                  </div>
                  <div className="text-xs">All medicines are good for now</div>
                </div>
              ) : (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-100">
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        S.No
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Medicine Name
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Batch Number
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Quantity
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Expiry Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {nearExpiryData.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-3.5 text-xs text-gray-400">
                          {index + 1}
                        </td>
                        <td className="py-3.5 font-semibold text-sm text-gray-800">
                          {item.medicine?.medicineName || "N/A"}
                        </td>
                        <td className="py-3.5 text-xs text-gray-400">
                          {item.batchNumber || "N/A"}
                        </td>
                        <td className="py-3.5 text-xs font-semibold text-[#e68a5e]">
                          {item.availableQty || 0} units
                        </td>
                        <td className="py-3.5 text-xs font-semibold text-[#e68a5e]">
                          {formatDate(item.expiryDate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="p-4 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setShowExpiryModal(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold cursor-pointer hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowExpiryModal(false);
                  navigate("/medicines");
                }}
                className="px-6 py-2.5 rounded-lg border-none bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white text-xs font-semibold cursor-pointer hover:shadow-lg transition"
              >
                View Full Inventory →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Expired Medicines Modal */}
      {showExpiredModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] backdrop-blur-sm"
          onClick={() => setShowExpiredModal(false)}
        >
          <div
            className="bg-white rounded-2xl w-[90%] max-w-4xl max-h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-800 m-0">
                  Expired Medicines
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Medicines that have passed their expiry date
                </p>
              </div>
              <button
                onClick={() => setShowExpiredModal(false)}
                className="w-9 h-9 rounded-lg bg-gray-50 border-none cursor-pointer text-lg hover:bg-gray-100 transition"
              >
                <FaTimes className="mx-auto" />
              </button>
            </div>
            <div className="p-6 overflow-auto flex-1">
              {expiredLoading ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                  Loading expired data...
                </div>
              ) : expiredData.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <div className="text-5xl mb-4">✅</div>
                  <div className="text-base font-semibold text-gray-600 mb-2">
                    No expired medicines
                  </div>
                  <div className="text-xs">
                    All medicines are within expiry date
                  </div>
                </div>
              ) : (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-100">
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        S.No
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Medicine Name
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Batch Number
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Quantity
                      </th>
                      <th className="text-left text-xs font-bold text-gray-400 pb-3">
                        Expiry Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {expiredData.map((item, index) => {
                      const quantity =
                        parseInt(item.availableQty) ||
                        parseInt(item.quantity) ||
                        0;
                      return (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-3.5 text-xs text-gray-400">
                            {index + 1}
                          </td>
                          <td className="py-3.5 font-semibold text-sm text-gray-800">
                            {item.medicine?.medicineName ||
                              item.medicineName ||
                              "N/A"}
                          </td>
                          <td className="py-3.5 text-xs text-gray-400">
                            {item.batchNumber || item.batchNo || "N/A"}
                          </td>
                          <td className="py-3.5 text-xs font-semibold text-gray-500">
                            {quantity} units
                          </td>
                          <td className="py-3.5 text-xs font-semibold text-red-500">
                            {formatDate(item.expiryDate || item.expiry)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
            <div className="p-4 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setShowExpiredModal(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold cursor-pointer hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowExpiredModal(false);
                  navigate("/medicines");
                }}
                className="px-6 py-2.5 rounded-lg border-none bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white text-xs font-semibold cursor-pointer hover:shadow-lg transition"
              >
                View Full Inventory →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pending Transfers Modal */}
      <PendingTransfersModal
        show={showPendingModal}
        onClose={() => setShowPendingModal(false)}
        transfers={allTransfers}
        loading={transfersLoading}
      />

      {/* Out of Stock Modal */}
      {showOutOfStockModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] backdrop-blur-sm"
          onClick={() => setShowOutOfStockModal(false)}
        >
          <div
            className="bg-white rounded-2xl w-[90%] max-w-4xl max-h-[85vh] overflow-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-extrabold text-gray-800">
                Out of Stock Medicines
              </h2>
              <button
                onClick={() => setShowOutOfStockModal(false)}
                className="w-9 h-9 rounded-lg bg-gray-50 border-none cursor-pointer text-lg hover:bg-gray-100 transition"
              >
                <FaTimes className="mx-auto" />
              </button>
            </div>

            {batchesLoading ? (
              <div className="text-center py-16 text-gray-400">
                <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                Loading stock data...
              </div>
            ) : outOfStockData.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <div className="text-5xl mb-4">✅</div>
                <div className="text-base font-semibold text-gray-600 mb-2">
                  No out of stock medicines
                </div>
                <div className="text-xs">
                  All medicines have sufficient stock
                </div>
              </div>
            ) : (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="text-left text-xs font-bold text-gray-400 pb-3">
                      S.No
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3">
                      Medicine Name
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3">
                      Batch Number
                    </th>
                    <th className="text-left text-xs font-bold text-gray-400 pb-3">
                      Quantity
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {outOfStockData.map((batch, index) => (
                    <tr
                      key={batch._id || index}
                      className="border-b border-gray-100"
                    >
                      <td className="py-3.5 text-xs text-gray-400">
                        {index + 1}
                      </td>
                      <td className="py-3.5 font-semibold text-sm text-gray-800">
                        {batch.medicine?.medicineName ||
                          batch.medicineName ||
                          "N/A"}
                      </td>
                      <td className="py-3.5 text-xs text-gray-400">
                        {batch.batchNumber || batch.batchNo || "N/A"}
                      </td>
                      <td className="py-3.5 text-xs font-semibold text-red-500">
                        0 units
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
              <button
                onClick={() => setShowOutOfStockModal(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold cursor-pointer hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowOutOfStockModal(false);
                  navigate("/medicines");
                }}
                className="px-6 py-2.5 rounded-lg border-none bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white text-xs font-semibold cursor-pointer hover:shadow-lg transition"
              >
                View Full Inventory →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
