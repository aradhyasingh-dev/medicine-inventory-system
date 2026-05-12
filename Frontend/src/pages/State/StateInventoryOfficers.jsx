// import { useState } from "react";
// import Sidebar from "../../components/StateSidebar";
// import Header from "../../components/Header";

// const ITEMS_PER_PAGE = 10;

// const StateInventoryOfficers = () => {
//   /* ================= STATE ================= */
//   const [officers, setOfficers] = useState([
//     {
//       _id: "1",
//       firstName: "Rahul",
//       lastName: "Sharma",
//       email: "rahul@test.com",
//       phoneNumber: "9876543210",
//       role: "inventory",
//     },
//     {
//       _id: "2",
//       firstName: "Amit",
//       lastName: "Verma",
//       email: "amit@test.com",
//       phoneNumber: "9123456780",
//       role: "inventory",
//     },
//   ]);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [showModal, setShowModal] = useState(false);

//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phoneNumber: "",
//   });

//   /* ================= CREATE ================= */
//   const createOfficer = () => {
//     if (!form.firstName || !form.email) {
//       alert("Name and Email required");
//       return;
//     }

//     const newOfficer = {
//       _id: Date.now().toString(),
//       ...form,
//       role: "inventory",
//     };

//     setOfficers((prev) => [newOfficer, ...prev]);

//     setForm({
//       firstName: "",
//       lastName: "",
//       email: "",
//       phoneNumber: "",
//     });

//     setShowModal(false);
//     setCurrentPage(1);
//   };

//   /* ================= DELETE ================= */
//   const deleteOfficer = (id) => {
//     if (!window.confirm("Delete this officer?")) return;

//     const updated = officers.filter((o) => o._id !== id);
//     setOfficers(updated);

//     if ((currentPage - 1) * ITEMS_PER_PAGE >= updated.length) {
//       setCurrentPage((prev) => Math.max(prev - 1, 1));
//     }
//   };

//   /* ================= PAGINATION ================= */
//   const paginated = officers.slice(
//     (currentPage - 1) * ITEMS_PER_PAGE,
//     currentPage * ITEMS_PER_PAGE,
//   );

//   const totalPages = Math.ceil(officers.length / ITEMS_PER_PAGE);

//   return (
//     <div className="flex">
//       <Sidebar />

//       <div className="flex-1 bg-gray-100 min-h-screen">
//         <Header />

//         <div className="p-6">
//           {/* HEADER */}
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h1 className="text-2xl font-bold">State Inventory Officers</h1>
//             </div>

//             <button
//               onClick={() => setShowModal(true)}
//               className="bg-orange-500 text-white px-4 py-2 rounded-lg shadow"
//             >
//               + Add Officer
//             </button>
//           </div>

//           {/* STATS */}
//           <div className="mb-6">
//             <div className="bg-white p-4 rounded-xl shadow w-64">
//               <p className="text-2xl font-bold text-orange-500">
//                 {officers.length}
//               </p>
//               <p className="text-sm text-gray-500">Total Officers</p>
//             </div>
//           </div>

//           {/* TABLE */}
//           <div className="bg-white rounded-xl shadow overflow-hidden">
//             <table className="w-full">
//               <thead className="bg-orange-50 text-orange-600 text-sm">
//                 <tr>
//                   <th className="p-3 text-left">#</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th className="text-center">Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {paginated.length === 0 ? (
//                   <tr>
//                     <td colSpan="5" className="text-center py-8 text-gray-400">
//                       No officers found
//                     </td>
//                   </tr>
//                 ) : (
//                   paginated.map((o, i) => (
//                     <tr key={o._id} className="border-t hover:bg-orange-50">
//                       <td className="p-3 text-sm text-gray-500">
//                         {(currentPage - 1) * ITEMS_PER_PAGE + i + 1}
//                       </td>

//                       <td className="p-3 font-medium">
//                         {o.firstName} {o.lastName}
//                       </td>

//                       <td>{o.email}</td>
//                       <td>{o.phoneNumber || "-"}</td>

//                       <td className="text-center">
//                         <button
//                           onClick={() => deleteOfficer(o._id)}
//                           className="text-red-500 border border-red-200 px-2 py-1 rounded hover:bg-red-500 hover:text-white"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>

//             {/* PAGINATION */}
//             {totalPages > 1 && (
//               <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
//                 <span className="text-sm text-gray-500">
//                   Page {currentPage} of {totalPages}
//                 </span>

//                 <div className="flex gap-2">
//                   <button
//                     disabled={currentPage === 1}
//                     onClick={() => setCurrentPage((p) => p - 1)}
//                     className="px-3 py-1 border rounded disabled:opacity-40"
//                   >
//                     Prev
//                   </button>

//                   <button
//                     disabled={currentPage === totalPages}
//                     onClick={() => setCurrentPage((p) => p + 1)}
//                     className="px-3 py-1 border rounded disabled:opacity-40"
//                   >
//                     Next
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* MODAL */}
//           {showModal && (
//             <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//               <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
//                 <h2 className="text-lg font-semibold mb-4">
//                   Add Inventory Officer
//                 </h2>

//                 <input
//                   value={form.firstName}
//                   className="w-full border p-2 mb-2 rounded"
//                   placeholder="First Name"
//                   onChange={(e) =>
//                     setForm({ ...form, firstName: e.target.value })
//                   }
//                 />

//                 <input
//                   value={form.lastName}
//                   className="w-full border p-2 mb-2 rounded"
//                   placeholder="Last Name"
//                   onChange={(e) =>
//                     setForm({ ...form, lastName: e.target.value })
//                   }
//                 />

//                 <input
//                   value={form.email}
//                   className="w-full border p-2 mb-2 rounded"
//                   placeholder="Email"
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />

//                 <input
//                   value={form.phoneNumber}
//                   className="w-full border p-2 mb-4 rounded"
//                   placeholder="Phone"
//                   onChange={(e) =>
//                     setForm({ ...form, phoneNumber: e.target.value })
//                   }
//                 />

//                 <div className="flex justify-end gap-2">
//                   <button onClick={() => setShowModal(false)}>Cancel</button>

//                   <button
//                     onClick={createOfficer}
//                     className="bg-orange-500 text-white px-4 py-1 rounded"
//                   >
//                     Create
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StateInventoryOfficers;

import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/StateSidebar";
import Header from "../../components/Header";
import { FaUserShield, FaSearch, FaTrash, FaEdit } from "react-icons/fa";

const API = "http://localhost:5000/api";
const ITEMS_PER_PAGE = 10;

const StateInventoryOfficers = () => {
  /* ================= STATE ================= */

  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });

  const token = localStorage.getItem("token");

  /* ================= FETCH OFFICERS ================= */

  const fetchOfficers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/users?role=inventory`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOfficers(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load officers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOfficers();
  }, []);

  /* ================= FILTER ================= */

  const filteredOfficers = officers.filter(
    (o) =>
      `${o.firstName} ${o.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      o.email.toLowerCase().includes(search.toLowerCase()),
  );

  /* ================= CREATE OFFICER ================= */

  const createOfficer = async () => {
    try {
      if (!form.firstName || !form.email || !form.phoneNumber) {
        alert("Please fill all required fields");
        return;
      }

      const payload = {
        ...form,
        role: "inventory",
      };

      const res = await axios.post(`${API}/users`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOfficers((prev) => [res.data, ...prev]);

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
      });

      setShowModal(false);
      setCurrentPage(1);

      alert("Officer created successfully");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Create failed");
    }
  };

  /* ================= DELETE OFFICER ================= */

  const deleteOfficer = async (id) => {
    try {
      if (!window.confirm("Delete this officer?")) return;

      await axios.delete(`${API}/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const updated = officers.filter((o) => o._id !== id);

      setOfficers(updated);

      if ((currentPage - 1) * ITEMS_PER_PAGE >= updated.length) {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
      }

      alert("Officer deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  /* ================= PAGINATION ================= */

  const paginated = filteredOfficers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const totalPages = Math.ceil(filteredOfficers.length / ITEMS_PER_PAGE);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-6">
          {/* ================= HEADER ================= */}

          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                State Inventory Officers
              </h1>

              <p className="text-sm text-gray-500">
                Manage inventory officers across the state
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl shadow"
            >
              + Add Officer
            </button>
          </div>

          {/* ================= STATS ================= */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Officers</p>

                  <h2 className="text-2xl font-bold text-orange-500">
                    {officers.length}
                  </h2>
                </div>

                <div className="bg-orange-100 text-orange-500 p-3 rounded-xl">
                  <FaUserShield />
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Officers</p>

                  <h2 className="text-2xl font-bold text-green-500">
                    {officers.filter((o) => o.status === "ACTIVE").length}
                  </h2>
                </div>

                <div className="bg-green-100 text-green-500 p-3 rounded-xl">
                  <FaUserShield />
                </div>
              </div>
            </div>
          </div>

          {/* ================= SEARCH ================= */}

          <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
            <div className="relative">
              <FaSearch className="absolute top-3 left-3 text-gray-400" />

              <input
                type="text"
                placeholder="Search officer by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
          </div>

          {/* ================= TABLE ================= */}

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-orange-50 text-orange-600 text-sm">
                  <tr>
                    <th className="p-4 text-left">#</th>
                    <th className="text-left">Officer</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="text-center py-10">
                        Loading officers...
                      </td>
                    </tr>
                  ) : paginated.length === 0 ? (
                    <tr>
                      <td
                        colSpan="7"
                        className="text-center py-10 text-gray-400"
                      >
                        No officers found
                      </td>
                    </tr>
                  ) : (
                    paginated.map((o, i) => (
                      <tr
                        key={o._id}
                        className="border-t hover:bg-orange-50 transition"
                      >
                        <td className="p-4 text-sm text-gray-500">
                          {(currentPage - 1) * ITEMS_PER_PAGE + i + 1}
                        </td>

                        <td>
                          <div>
                            <p className="font-semibold">
                              {o.firstName} {o.lastName}
                            </p>

                            <p className="text-xs text-gray-400">
                              ID : {o._id}
                            </p>
                          </div>
                        </td>

                        <td>{o.email}</td>

                        <td>{o.phoneNumber || "-"}</td>

                        <td>
                          <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs">
                            Inventory Officer
                          </span>
                        </td>

                        <td>
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              o.status === "ACTIVE"
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {o.status || "ACTIVE"}
                          </span>
                        </td>

                        <td className="text-center">
                          <div className="flex justify-center gap-2">
                            <button className="p-2 rounded bg-blue-100 text-blue-600 hover:bg-blue-500 hover:text-white transition">
                              <FaEdit />
                            </button>

                            <button
                              onClick={() => deleteOfficer(o._id)}
                              className="p-2 rounded bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* ================= PAGINATION ================= */}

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

          {/* ================= MODAL ================= */}

          {showModal && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
                <h2 className="text-xl font-bold mb-5">
                  Add Inventory Officer
                </h2>

                <div className="space-y-3">
                  <input
                    value={form.firstName}
                    className="w-full border p-3 rounded-xl"
                    placeholder="First Name"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        firstName: e.target.value,
                      })
                    }
                  />

                  <input
                    value={form.lastName}
                    className="w-full border p-3 rounded-xl"
                    placeholder="Last Name"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        lastName: e.target.value,
                      })
                    }
                  />

                  <input
                    value={form.email}
                    className="w-full border p-3 rounded-xl"
                    placeholder="Email"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                  />

                  <input
                    value={form.phoneNumber}
                    className="w-full border p-3 rounded-xl"
                    placeholder="Phone Number"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phoneNumber: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={createOfficer}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl"
                  >
                    Create Officer
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StateInventoryOfficers;
