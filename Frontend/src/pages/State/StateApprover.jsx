import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Sidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

const API = "http://localhost:5000/api";
const ITEMS_PER_PAGE = 10;

const StateApprover = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const token = localStorage.getItem("token");

  /* ================= FETCH REQUESTS ================= */
  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/transfers`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRequests(res.data || []);
    } catch (err) {
      console.error(err);
      //alert("Failed to load requests");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  /* ================= APPROVE ================= */
  const handleApprove = async (id) => {
    try {
      await axios.put(
        `${API}/transfers/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      updateStatus(id, "APPROVED");
    } catch (err) {
      console.error(err);
      alert("Approve failed");
    }
  };

  /* ================= REJECT ================= */
  const handleReject = async (id) => {
    const reason = prompt("Enter rejection reason:");
    if (!reason) return;

    try {
      await axios.put(
        `${API}/transfers/${id}/reject`,
        { reason },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      updateStatus(id, "REJECTED");
    } catch (err) {
      console.error(err);
      alert("Reject failed");
    }
  };

  /* ================= LOCAL UPDATE ================= */
  const updateStatus = (id, status) => {
    setRequests((prev) =>
      prev.map((r) => (r._id === id ? { ...r, status } : r)),
    );
  };

  /* ================= PAGINATION ================= */
  const paginated = requests.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const totalPages = Math.ceil(requests.length / ITEMS_PER_PAGE);

  /* ================= STATUS STYLE ================= */
  const getStatusStyle = (status) => {
    const map = {
      PENDING: "bg-yellow-100 text-yellow-600",
      APPROVED: "bg-green-100 text-green-600",
      REJECTED: "bg-red-100 text-red-600",
    };
    return map[status] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-6">
          {/* HEADER */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold">State Approver Panel</h1>
            <p className="text-sm text-gray-500">
              Approve or reject inter-district transfer requests
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <Stat label="Total" value={requests.length} color="orange" />
            <Stat
              label="Pending"
              value={requests.filter((r) => r.status === "PENDING").length}
              color="yellow"
            />
            <Stat
              label="Approved"
              value={requests.filter((r) => r.status === "APPROVED").length}
              color="green"
            />
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-orange-50 text-orange-600 text-sm">
                <tr>
                  <th className="p-3 text-left">#</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Medicine</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8">
                      Loading...
                    </td>
                  </tr>
                ) : paginated.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-gray-400">
                      No requests found
                    </td>
                  </tr>
                ) : (
                  paginated.map((r, i) => (
                    <tr key={r._id} className="border-t hover:bg-orange-50">
                      <td className="p-3 text-sm text-gray-500">
                        {(currentPage - 1) * ITEMS_PER_PAGE + i + 1}
                      </td>

                      <td>{r.fromDistrict || "-"}</td>
                      <td>{r.toDistrict || "-"}</td>
                      <td>{r.medicineName || "-"}</td>
                      <td>{r.quantity}</td>

                      <td>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${getStatusStyle(
                            r.status,
                          )}`}
                        >
                          {r.status}
                        </span>
                      </td>

                      <td className="text-center">
                        {r.status === "PENDING" ? (
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleApprove(r._id)}
                              className="px-2 py-1 text-xs bg-green-500 text-white rounded"
                            >
                              Approve
                            </button>

                            <button
                              onClick={() => handleReject(r._id)}
                              className="px-2 py-1 text-xs bg-red-500 text-white rounded"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
                <span className="text-sm text-gray-500">
                  Page {currentPage} of {totalPages}
                </span>

                <div className="flex gap-2">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    className="px-3 py-1 border rounded disabled:opacity-40"
                  >
                    Prev
                  </button>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="px-3 py-1 border rounded disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= SMALL STAT COMPONENT ================= */
const Stat = ({ label, value, color }) => {
  const map = {
    orange: "text-orange-500 bg-orange-50",
    yellow: "text-yellow-500 bg-yellow-50",
    green: "text-green-500 bg-green-50",
  };

  return (
    <div className={`p-4 rounded-xl ${map[color]}`}>
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
};

export default StateApprover;
