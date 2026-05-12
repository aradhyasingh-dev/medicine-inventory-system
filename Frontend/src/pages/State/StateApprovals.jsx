import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

const StateApprovals = () => {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= FETCH DATA =================
  const fetchTransfers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/transfers/state-transfers",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setTransfers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load approvals");
      setTransfers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransfers();
  }, []);

  // ================= APPROVE =================
  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/transfers/approve/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      // remove row instantly
      setTransfers((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  // ================= REJECT =================
  const handleReject = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/transfers/reject/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      // remove row instantly
      setTransfers((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="flex font-sans">
      {" "}
      <Sidebar />
      <div className="flex-1 bg-gray-50 min-h-screen">
        <Header />

        <div className="p-8 md:p-10">
          {/* HEADER */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              State Approvals
            </h2>
            <p className="text-sm text-gray-500">
              Review and approve pending transfer requests
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="bg-red-100 text-red-600 px-4 py-2 mb-4 rounded">
              {error}
            </div>
          )}

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-400 border-b border-gray-100">
                  <th className="p-4">#</th>
                  <th>Medicine</th>
                  <th>Qty</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Requested By</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center p-6">
                      Loading...
                    </td>
                  </tr>
                ) : transfers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center p-6 text-gray-400">
                      No pending approvals
                    </td>
                  </tr>
                ) : (
                  transfers.map((t, index) => (
                    <tr key={t._id} className="border-b border-gray-100">
                      <td className="p-4">{index + 1}</td>
                      <td>{t.medicine?.medicineName || "N/A"}</td>
                      <td>{t.quantity}</td>
                      <td>{t.fromHospital?.name || "N/A"}</td>
                      <td>{t.toHospital?.name || "N/A"}</td>
                      <td>{t.requestedBy?.name || "N/A"}</td>

                      <td className="flex gap-2">
                        <button
                          onClick={() => handleApprove(t._id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleReject(t._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StateApprovals;
