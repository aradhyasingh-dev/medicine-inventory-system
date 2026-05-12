// import { useState } from "react";
// import StateSidebar from "../../components/StateSidebar";
// import Header from "../../components/Header";

// function StateInventory() {
//   // ================= STATE =================
//   const [filters, setFilters] = useState({
//     district: "",
//     hospital: "",
//     medicine: "",
//   });

//   // ================= DATA =================
//   const [data] = useState([
//     {
//       district: "Central Delhi",
//       hospital: "LNJP Hospital",
//       medicine: "Paracetamol",
//       batch: "B101",
//       expiry: "2026-12-01",
//       quantity: 200,
//       location: "Main Store",
//     },
//     {
//       district: "South Delhi",
//       hospital: "AIIMS",
//       medicine: "Ibuprofen",
//       batch: "B202",
//       expiry: "2025-06-01",
//       quantity: 50,
//       location: "Store A",
//     },
//   ]);

//   // ================= FILTER LOGIC =================
//   const filteredData = data.filter((item) => {
//     return (
//       (filters.district === "" || item.district === filters.district) &&
//       (filters.hospital === "" || item.hospital === filters.hospital) &&
//       (filters.medicine === "" ||
//         item.medicine.toLowerCase().includes(filters.medicine.toLowerCase()))
//     );
//   });

//   // ================= EXPIRY CALCULATION =================
//   const getDaysLeft = (expiryDate) => {
//     const today = new Date();
//     const exp = new Date(expiryDate);
//     const diff = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
//     return diff;
//   };

//   const getStatus = (item) => {
//     const days = getDaysLeft(item.expiry);

//     if (days <= 0) return "Expired";
//     if (days <= 30) return "Near Expiry";
//     if (item.quantity < 100) return "Low Stock";
//     return "Healthy";
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Expired":
//         return "bg-red-500 text-white";
//       case "Near Expiry":
//         return "bg-yellow-400 text-black";
//       case "Low Stock":
//         return "bg-orange-400 text-white";
//       default:
//         return "bg-green-500 text-white";
//     }
//   };

//   // ================= UI =================
//   return (
//     <div className="flex">
//       <StateSidebar />

//       <div className="flex-1 bg-gray-100 min-h-screen">
//         <Header />

//         <div className="p-6">
//           {/* TITLE */}
//           <h2 className="text-2xl font-bold mb-6">
//             State Inventory Management
//           </h2>

//           {/* FILTERS */}
//           <div className="bg-white p-4 rounded shadow mb-6 flex gap-4 flex-wrap">
//             <select
//               className="border p-2 rounded"
//               onChange={(e) =>
//                 setFilters({ ...filters, district: e.target.value })
//               }
//             >
//               <option value="">All Districts</option>
//               <option>Central Delhi</option>
//               <option>South Delhi</option>
//             </select>

//             <select
//               className="border p-2 rounded"
//               onChange={(e) =>
//                 setFilters({ ...filters, hospital: e.target.value })
//               }
//             >
//               <option value="">All Hospitals</option>
//               <option>LNJP Hospital</option>
//               <option>AIIMS</option>
//             </select>

//             <input
//               type="text"
//               placeholder="Search Medicine"
//               className="border p-2 rounded"
//               onChange={(e) =>
//                 setFilters({ ...filters, medicine: e.target.value })
//               }
//             />
//           </div>

//           {/* TABLE */}
//           <div className="bg-white rounded shadow overflow-x-auto">
//             <table className="w-full text-left">
//               <thead className="bg-gray-200">
//                 <tr>
//                   <th className="p-3">District</th>
//                   <th className="p-3">Hospital</th>
//                   <th className="p-3">Medicine</th>
//                   <th className="p-3">Batch</th>
//                   <th className="p-3">Expiry</th>
//                   <th className="p-3">Days Left</th>
//                   <th className="p-3">Qty</th>
//                   <th className="p-3">Location</th>
//                   <th className="p-3">Status</th>
//                   <th className="p-3">Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredData.map((item, index) => {
//                   const status = getStatus(item);

//                   return (
//                     <tr key={index} className="border-t">
//                       <td className="p-3">{item.district}</td>
//                       <td className="p-3">{item.hospital}</td>
//                       <td className="p-3">{item.medicine}</td>
//                       <td className="p-3">{item.batch}</td>
//                       <td className="p-3">{item.expiry}</td>
//                       <td className="p-3">{getDaysLeft(item.expiry)} days</td>
//                       <td className="p-3">{item.quantity}</td>
//                       <td className="p-3">{item.location}</td>

//                       {/* STATUS */}
//                       <td className="p-3">
//                         <span
//                           className={`px-2 py-1 rounded text-sm ${getStatusColor(
//                             status,
//                           )}`}
//                         >
//                           {status}
//                         </span>
//                       </td>

//                       {/* ACTION */}
//                       <td className="p-3 space-x-2">
//                         <button className="bg-blue-500 text-white px-2 py-1 rounded">
//                           View
//                         </button>
//                         <button className="bg-purple-500 text-white px-2 py-1 rounded">
//                           Transfer
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}

//                 {filteredData.length === 0 && (
//                   <tr>
//                     <td colSpan="10" className="text-center p-4">
//                       No data found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StateInventory;

import { useState, useEffect } from "react";
import axios from "axios";
import StateSidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

function StateInventory() {
  // ================= STATE =================
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    district: "",
    hospital: "",
    medicine: "",
  });

  // ================= API CALL =================
  const fetchInventory = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/states/inventory",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // ✅ Map API response to UI format
      const mappedInventory = (res.data.data.inventory || []).map((item) => ({
        district: item.district,
        hospital: item.hospital,
        medicine: item.medicine,
        batchNo: item.batchNo,
        expiryDate: item.expiryDate,
        quantity: item.quantity,
        location: item.location,
        nearExpiry: item.nearExpiry,
        lowStock: item.lowStock,
      }));

      setInventory(mappedInventory);
    } catch (err) {
      console.error("Inventory Error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // ================= FILTER LOGIC =================
  const filteredData = inventory.filter((item) => {
    return (
      (filters.district === "" || item.district === filters.district) &&
      (filters.hospital === "" || item.hospital === filters.hospital) &&
      (filters.medicine === "" ||
        item.medicine.toLowerCase().includes(filters.medicine.toLowerCase()))
    );
  });

  // ================= STATUS BADGE =================
  const getStatusBadge = (item) => {
    if (item.nearExpiry) {
      return { text: "Near Expiry", color: "bg-yellow-100 text-yellow-700" };
    }
    if (item.lowStock) {
      return { text: "Low Stock", color: "bg-orange-100 text-orange-700" };
    }
    return { text: "Healthy", color: "bg-green-100 text-green-700" };
  };

  // ================= FORMAT DATE =================
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // ================= DAYS LEFT =================
  const getDaysLeft = (expiryDate) => {
    const today = new Date();
    const exp = new Date(expiryDate);
    const diff = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  // ================= GET UNIQUE VALUES =================
  const getUniqueDistricts = () => {
    return [...new Set(inventory.map((item) => item.district))].sort();
  };

  const getUniqueHospitals = () => {
    return [...new Set(inventory.map((item) => item.hospital))].sort();
  };

  const getUniqueMedicines = () => {
    return [...new Set(inventory.map((item) => item.medicine))].sort();
  };

  // ================= UI =================
  if (loading) {
    return (
      <div className="flex">
        <StateSidebar />
        <div className="flex-1 p-10">Loading inventory...</div>
      </div>
    );
  }

  return (
    <div className="flex">
      <StateSidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">
            State Inventory Management
          </h2>

          {/* FILTERS */}
          <div className="bg-white p-4 rounded shadow mb-6 flex gap-4 flex-wrap items-end">
            <div className="flex flex-col">
              <label className="text-xs text-gray-600 mb-1 font-semibold">
                District
              </label>
              <select
                className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                value={filters.district}
                onChange={(e) =>
                  setFilters({ ...filters, district: e.target.value })
                }
              >
                <option value="">All Districts</option>
                {getUniqueDistricts().map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-gray-600 mb-1 font-semibold">
                Hospital
              </label>
              <select
                className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                value={filters.hospital}
                onChange={(e) =>
                  setFilters({ ...filters, hospital: e.target.value })
                }
              >
                <option value="">All Hospitals</option>
                {getUniqueHospitals().map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col flex-1 min-w-max">
              <label className="text-xs text-gray-600 mb-1 font-semibold">
                Medicine
              </label>
              <input
                type="text"
                placeholder="Search Medicine"
                className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                value={filters.medicine}
                onChange={(e) =>
                  setFilters({ ...filters, medicine: e.target.value })
                }
              />
            </div>

            <button
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              onClick={() =>
                setFilters({ district: "", hospital: "", medicine: "" })
              }
            >
              Clear Filters
            </button>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded shadow overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-200 text-gray-700 text-xs font-semibold">
                <tr className="border-b border-gray-300">
                  <th className="p-3">#</th>
                  <th className="p-3">District</th>
                  <th className="p-3">Hospital</th>
                  <th className="p-3">Medicine</th>
                  <th className="p-3">Batch No</th>
                  <th className="p-3">Expiry Date</th>
                  <th className="p-3">Days Left</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="text-center p-4 text-gray-400">
                      No inventory data found
                    </td>
                  </tr>
                ) : (
                  filteredData.map((item, index) => {
                    const status = getStatusBadge(item);
                    const daysLeft = getDaysLeft(item.expiryDate);

                    return (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td className="p-3 font-semibold">{item.district}</td>
                        <td className="p-3">{item.hospital}</td>
                        <td className="p-3">{item.medicine}</td>
                        <td className="p-3 font-mono text-xs">
                          {item.batchNo}
                        </td>
                        <td className="p-3">{formatDate(item.expiryDate)}</td>
                        <td className="p-3">
                          <span
                            className={
                              daysLeft <= 0
                                ? "text-red-600 font-semibold"
                                : daysLeft <= 30
                                  ? "text-orange-600 font-semibold"
                                  : ""
                            }
                          >
                            {daysLeft} days
                          </span>
                        </td>
                        <td className="p-3 font-semibold">{item.quantity}</td>
                        <td className="p-3 text-gray-600">{item.location}</td>
                        <td className="p-3">
                          <span
                            className={`px-3 py-1 rounded text-xs font-semibold ${status.color}`}
                          >
                            {status.text}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* SUMMARY */}
          {filteredData.length > 0 && (
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredData.length} of {inventory.length} items
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StateInventory;
