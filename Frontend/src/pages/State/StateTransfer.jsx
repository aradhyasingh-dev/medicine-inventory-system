// import { useState, useEffect } from "react";
// import axios from "axios";
// import Sidebar from "../../components/StateSidebar";
// import Header from "../../components/Header";

// const ITEMS_PER_PAGE = 10;

// // ================= PAGINATION =================
// const Pagination = ({ total, currentPage, onPageChange }) => {
//   const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
//   if (totalPages <= 1) return null;

//   return (
//     <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
//       <span className="text-xs text-gray-400">
//         Showing{" "}
//         <strong className="text-gray-600">
//           {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
//           {Math.min(currentPage * ITEMS_PER_PAGE, total)}
//         </strong>{" "}
//         of <strong className="text-gray-600">{total}</strong>
//       </span>

//       <div className="flex gap-2">
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="w-8 h-8 rounded-lg border text-gray-500 disabled:opacity-40"
//         >
//           ‹
//         </button>

//         {[...Array(totalPages)].map((_, i) => {
//           const page = i + 1;
//           return (
//             <button
//               key={page}
//               onClick={() => onPageChange(page)}
//               className={`w-8 h-8 rounded-lg ${
//                 currentPage === page
//                   ? "bg-orange-400 text-white"
//                   : "border text-gray-500"
//               }`}
//             >
//               {page}
//             </button>
//           );
//         })}

//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="w-8 h-8 rounded-lg border text-gray-500 disabled:opacity-40"
//         >
//           ›
//         </button>
//       </div>
//     </div>
//   );
// };

// // ================= MAIN COMPONENT =================
// const StateTransfer = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [transfers, setTransfers] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Form state
//   const [medicineName, setMedicineName] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [error, setError] = useState("");

//   // ================= FETCH DATA =================
//   useEffect(() => {
//     fetchTransfers();
//   }, []);

//   const fetchTransfers = async () => {
//     try {
//       setLoading(true);

//       const token = localStorage.getItem("token");
//       if (!token) {
//         console.error("No token found");
//         return;
//       }

//       const res = await axios.get("/api/state-transfers", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       // Safety: ensure array
//       const data = Array.isArray(res.data) ? res.data : [];
//       setTransfers(data);

//       // Fix page overflow
//       const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
//       if (currentPage > totalPages) setCurrentPage(1);
//     } catch (err) {
//       console.error("Fetch Error:", err);
//       setTransfers([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= CREATE TRANSFER =================
//   const handleCreate = async () => {
//     if (!medicineName || !quantity || !from || !to) {
//       setError("All fields are required");
//       return;
//     }

//     if (Number(quantity) <= 0) {
//       setError("Quantity must be greater than 0");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");

//       await axios.post(
//         "/api/state-transfers",
//         {
//           medicineName,
//           quantity: Number(quantity),
//           from,
//           to,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       await fetchTransfers();
//       setCurrentPage(1);

//       // Reset
//       setMedicineName("");
//       setQuantity("");
//       setFrom("");
//       setTo("");
//       setError("");
//       setShowModal(false);
//     } catch (err) {
//       console.error("Create Error:", err);
//       setError(err?.response?.data?.message || "Failed to create transfer");
//     }
//   };

//   // ================= PAGINATION =================
//   const paginatedTransfers = transfers.slice(
//     (currentPage - 1) * ITEMS_PER_PAGE,
//     currentPage * ITEMS_PER_PAGE,
//   );

//   // ================= STATUS STYLE =================
//   const getStatusStyle = (status) => {
//     switch (status) {
//       case "PENDING":
//         return "bg-orange-50 text-orange-600";
//       case "APPROVED":
//         return "bg-green-50 text-green-600";
//       case "REJECTED":
//         return "bg-red-50 text-red-600";
//       default:
//         return "bg-gray-50 text-gray-500";
//     }
//   };

//   return (
//     <div className="flex font-sans">
//       <Sidebar />

//       <div className="flex-1 bg-gray-50 min-h-screen">
//         <Header />

//         <div className="p-8 md:p-10">
//           {/* HEADER */}
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-800">
//                 State Transfers
//               </h2>
//               <p className="text-sm text-gray-500">
//                 Manage transfers across hospitals
//               </p>
//             </div>

//             <button
//               onClick={() => setShowModal(true)}
//               className="bg-gradient-to-r from-[#e68a5e] to-[#e89b6e] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md"
//             >
//               + New Transfer
//             </button>
//           </div>

//           {/* TABLE */}
//           <div className="bg-white rounded-2xl shadow border overflow-hidden border-gray-100">
//             <div className="px-6 py-4 border-b border-gray-100">
//               <h3 className="font-bold text-gray-700">Transfer History</h3>
//             </div>

//             <table className="w-full">
//               <thead>
//                 <tr className="text-left text-xs text-gray-400 border-b border-gray-100">
//                   <th className="p-4">S.No</th>
//                   <th>Medicine</th>
//                   <th>Quantity</th>
//                   <th>From</th>
//                   <th>To</th>
//                   <th>Status</th>
//                   <th>Date</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {loading ? (
//                   <tr>
//                     <td colSpan="7" className="text-center p-6">
//                       Loading...
//                     </td>
//                   </tr>
//                 ) : paginatedTransfers.length === 0 ? (
//                   <tr>
//                     <td colSpan="7" className="text-center p-6 text-gray-400">
//                       No transfers found
//                     </td>
//                   </tr>
//                 ) : (
//                   paginatedTransfers.map((t) => (
//                     <tr key={t._id} className="border-b border-gray-100">
//                       <td className="p-4">
//                         {(currentPage - 1) * ITEMS_PER_PAGE +
//                           paginatedTransfers.indexOf(t) +
//                           1}
//                       </td>
//                       <td>{t.medicineName}</td>
//                       <td>{t.quantity}</td>
//                       <td>{t.from}</td>
//                       <td>{t.to}</td>
//                       <td>
//                         <span
//                           className={`px-3 py-1 text-xs rounded-full ${getStatusStyle(
//                             t.status,
//                           )}`}
//                         >
//                           {t.status}
//                         </span>
//                       </td>
//                       <td className="text-xs text-gray-400">{t.date}</td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>

//             <Pagination
//               total={transfers.length}
//               currentPage={currentPage}
//               onPageChange={setCurrentPage}
//             />
//           </div>
//         </div>
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white rounded-xl p-6 w-[400px]"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="font-bold mb-4">Create Transfer</h3>

//             {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

//             <input
//               type="text"
//               placeholder="Medicine Name"
//               value={medicineName}
//               onChange={(e) => setMedicineName(e.target.value)}
//               className="w-full border p-2 mb-3 rounded"
//             />

//             <input
//               type="number"
//               placeholder="Quantity"
//               value={quantity}
//               onChange={(e) => setQuantity(e.target.value)}
//               className="w-full border p-2 mb-3 rounded"
//             />

//             <input
//               type="text"
//               placeholder="From Hospital"
//               value={from}
//               onChange={(e) => setFrom(e.target.value)}
//               className="w-full border p-2 mb-3 rounded"
//             />

//             <input
//               type="text"
//               placeholder="To Hospital"
//               value={to}
//               onChange={(e) => setTo(e.target.value)}
//               className="w-full border p-2 mb-4 rounded"
//             />

//             <button
//               onClick={handleCreate}
//               className="w-full bg-orange-400 text-white py-2 rounded"
//             >
//               Create
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StateTransfer;

import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

const ITEMS_PER_PAGE = 10;

const Pagination = ({ total, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
      <span className="text-xs text-gray-400">
        Showing{" "}
        <strong className="text-gray-600">
          {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
          {Math.min(currentPage * ITEMS_PER_PAGE, total)}
        </strong>{" "}
        of <strong className="text-gray-600">{total}</strong>
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-8 h-8 rounded-lg border text-gray-500 disabled:opacity-40"
        >
          ‹
        </button>

        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 rounded-lg ${currentPage === page ? "bg-orange-400 text-white" : "border text-gray-500"}`}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="w-8 h-8 rounded-lg border text-gray-500 disabled:opacity-40"
        >
          ›
        </button>
      </div>
    </div>
  );
};

const StateTransfer = () => {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchTransfers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/transfers/state-transfers/all",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setTransfers(Array.isArray(res.data) ? res.data : []);
      // ensure currentPage valid
      const totalPages = Math.ceil((res.data?.length || 0) / ITEMS_PER_PAGE);
      if (currentPage > totalPages) setCurrentPage(1);
    } catch (err) {
      console.error("Fetch error:", err);
      setTransfers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransfers();
  }, []);

  // ================= ACTIONS =================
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

      fetchTransfers();
    } catch (err) {
      console.error("Approve error:", err);
    }
  };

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

      fetchTransfers();
    } catch (err) {
      console.error("Reject error:", err);
    }
  };

  const paginated = transfers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  // ================= STATUS STYLE =================
  const getStatusStyle = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-orange-50 text-orange-600";
      case "APPROVED":
        return "bg-green-50 text-green-600";
      case "REJECTED":
        return "bg-red-50 text-red-600";
      default:
        return "bg-gray-50 text-gray-500";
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
              State Transfer Approvals
            </h2>
            <p className="text-sm text-gray-500">
              Approve or reject transfer requests
            </p>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow border overflow-hidden border-gray-100">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-400 border-b border-gray-100">
                  <th className="p-4">S.No</th>
                  <th>Medicine</th>
                  <th>Quantity</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Status</th>
                  {/* <th>Actions</th> */}
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center p-6">
                      Loading...
                    </td>
                  </tr>
                ) : paginated.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center p-6 text-gray-400">
                      No pending transfers
                    </td>
                  </tr>
                ) : (
                  paginated.map((t, index) => (
                    <tr key={t._id} className="border-b border-gray-100">
                      <td className="p-4">
                        {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                      </td>
                      <td>{t.medicine?.medicineName || "N/A"}</td>
                      <td>{t.quantity}</td>
                      <td>{t.fromHospital?.name || "N/A"}</td>
                      <td>{t.toHospital?.name || "N/A"}</td>

                      <td>
                        <span
                          className={`px-3 py-1 text-xs rounded-full ${getStatusStyle(
                            t.status,
                          )}`}
                        >
                          {t.status}
                        </span>
                      </td>

                      {/* <td className="flex gap-2">
                        <button
                          onClick={() => handleApprove(t._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded text-xs"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleReject(t._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-xs"
                        >
                          Reject
                        </button>
                      </td> */}
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <Pagination
              total={transfers.length}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StateTransfer;
