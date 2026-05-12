// import { useEffect, useState } from "react";
// import axios from "axios";
// import Sidebar from "../../components/Sidebar";
// import Header from "../../components/Header";

// const ITEMS_PER_PAGE = 10;

// /* ================= PAGINATION ================= */
// const Pagination = ({ total, currentPage, onPageChange }) => {
//   const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
//   if (totalPages <= 1) return null;

//   return (
//     <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
//       <span className="text-xs text-gray-400">
//         Showing{" "}
//         <strong className="text-gray-600">
//           {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, total)}–
//           {Math.min(currentPage * ITEMS_PER_PAGE, total)}
//         </strong>{" "}
//         of <strong className="text-gray-600">{total}</strong>
//       </span>

//       <div className="flex gap-1">
//         {/* Prev */}
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className={`w-8 h-8 rounded-md border ${
//             currentPage === 1
//               ? "bg-gray-100 text-gray-300"
//               : "bg-white text-gray-600 hover:border-orange-400"
//           }`}
//         >
//           ‹
//         </button>

//         {/* Pages */}
//         {[...Array(totalPages)].map((_, i) => {
//           const page = i + 1;
//           const active = page === currentPage;

//           return (
//             <button
//               key={page}
//               onClick={() => onPageChange(page)}
//               className={`w-8 h-8 rounded-md text-sm font-medium ${
//                 active
//                   ? "bg-orange-500 text-white shadow"
//                   : "bg-white border text-gray-600 hover:border-orange-400"
//               }`}
//             >
//               {page}
//             </button>
//           );
//         })}

//         {/* Next */}
//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className={`w-8 h-8 rounded-md border ${
//             currentPage === totalPages
//               ? "bg-gray-100 text-gray-300"
//               : "bg-white text-gray-600 hover:border-orange-400"
//           }`}
//         >
//           ›
//         </button>
//       </div>
//     </div>
//   );
// };

// /* ================= ROLE STYLES ================= */
// const getRoleStyle = (role) => {
//   const map = {
//     HOSPITAL_ADMIN: { color: "#7c3aed", bg: "#f5f3ff" },
//     MEDICAL_SUPERINTENDENT: { color: "#0369a1", bg: "#e0f2fe" },
//     STORE_MANAGER: { color: "#047857", bg: "#d1fae5" },
//     PHARMACIST: { color: "#b45309", bg: "#fef3c7" },
//     AUDITOR: { color: "#be123c", bg: "#fff1f2" },
//   };
//   return map[role] || { color: "#475569", bg: "#f1f5f9" };
// };

// /* ================= MAIN COMPONENT ================= */
// const MedicalAdmin = () => {
//   const [users, setUsers] = useState([]);
//   const [filteredUsers, setFilteredUsers] = useState([]);
//   const [activeRole, setActiveRole] = useState("ALL");
//   const [loading, setLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);

//   const token = localStorage.getItem("token");

//   const roles = [
//     "ALL",
//     "HOSPITAL_ADMIN",
//     "MEDICAL_SUPERINTENDENT",
//     "STORE_MANAGER",
//     "PHARMACIST",
//     "AUDITOR",
//   ];

//   /* ================= FETCH ================= */
//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:5000/api/hospital-team", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setUsers(res.data);
//       setFilteredUsers(res.data);
//     } catch (err) {
//       console.log(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   /* ================= FILTER ================= */
//   const handleFilter = (role) => {
//     setActiveRole(role);
//     setCurrentPage(1);
//     setFilteredUsers(
//       role === "ALL" ? users : users.filter((u) => u.role === role),
//     );
//   };

//   /* ================= DELETE ================= */
//   const deleteUser = async (id) => {
//     if (!window.confirm("Delete this user?")) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/hospital-team/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchUsers();
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//   /* ================= PAGINATION ================= */
//   const paginatedUsers = filteredUsers.slice(
//     (currentPage - 1) * ITEMS_PER_PAGE,
//     currentPage * ITEMS_PER_PAGE,
//   );

//   /* ================= STATS ================= */
//   const statCards = [
//     {
//       label: "Total Users",
//       value: users.length,
//       color: "text-orange-500",
//       bg: "bg-orange-50",
//     },
//     {
//       label: "Showing",
//       value: filteredUsers.length,
//       color: "text-blue-500",
//       bg: "bg-blue-50",
//     },
//     {
//       label: "Roles",
//       value: roles.filter((r) => r !== "ALL" && users.some((u) => u.role === r))
//         .length,
//       color: "text-green-500",
//       bg: "bg-green-50",
//     },
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />

//       <div className="flex-1 bg-gray-100 min-h-screen">
//         <Header />

//         <div className="p-6">
//           {/* HEADER */}
//           <div className="mb-6">
//             <h2 className="text-2xl font-bold">Hospital Admin Panel</h2>
//             <p className="text-sm text-gray-500">
//               Manage hospital staff and roles
//             </p>
//           </div>

//           {/* STATS */}
//           <div className="grid grid-cols-3 gap-4 mb-6">
//             {statCards.map((c) => (
//               <div
//                 key={c.label}
//                 className={`p-4 rounded-xl ${c.bg} flex justify-between`}
//               >
//                 <div>
//                   <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
//                   <p className="text-xs text-gray-500">{c.label}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* FILTER */}
//           <div className="flex gap-2 mb-4 flex-wrap">
//             {roles.map((role) => {
//               const active = role === activeRole;
//               return (
//                 <button
//                   key={role}
//                   onClick={() => handleFilter(role)}
//                   className={`px-3 py-1 text-xs rounded-lg ${
//                     active
//                       ? "bg-orange-500 text-white"
//                       : "bg-white border text-gray-600"
//                   }`}
//                 >
//                   {role === "ALL" ? "All Users" : role}
//                 </button>
//               );
//             })}
//           </div>

//           {/* TABLE */}
//           <div className="bg-white rounded-xl shadow overflow-hidden">
//             <table className="w-full">
//               <thead className="bg-orange-50 text-orange-500 text-xs">
//                 <tr>
//                   <th className="p-3 text-left">#</th>
//                   <th className="p-3 text-left">Name</th>
//                   <th className="p-3 text-left">Email</th>
//                   <th className="p-3 text-left">Phone</th>
//                   <th className="p-3 text-left">Role</th>
//                   <th className="p-3 text-center">Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {paginatedUsers.map((u, i) => {
//                   const rs = getRoleStyle(u.role);
//                   return (
//                     <tr key={u._id} className="border-b hover:bg-orange-50">
//                       <td className="p-3 text-sm text-gray-400">
//                         {(currentPage - 1) * ITEMS_PER_PAGE + i + 1}
//                       </td>
//                       <td className="p-3">
//                         {u.firstName} {u.lastName}
//                       </td>
//                       <td className="p-3">{u.email}</td>
//                       <td className="p-3">{u.phoneNumber}</td>
//                       <td className="p-3">
//                         <span
//                           className="px-2 py-1 text-xs rounded-full"
//                           style={{ color: rs.color, background: rs.bg }}
//                         >
//                           {u.role}
//                         </span>
//                       </td>
//                       <td className="p-3 text-center">
//                         <button
//                           onClick={() => deleteUser(u._id)}
//                           className="text-red-500 border border-red-200 px-2 py-1 rounded hover:bg-red-500 hover:text-white"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>

//             <Pagination
//               total={filteredUsers.length}
//               currentPage={currentPage}
//               onPageChange={setCurrentPage}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MedicalAdmin;

import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

const ITEMS_PER_PAGE = 10;

/* ================= PAGINATION ================= */
const Pagination = ({ total, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
      <span className="text-xs text-gray-400">
        Showing{" "}
        <strong className="text-gray-600">
          {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, total)}–
          {Math.min(currentPage * ITEMS_PER_PAGE, total)}
        </strong>{" "}
        of <strong className="text-gray-600">{total}</strong>
      </span>

      <div className="flex gap-1">
        {/* PREV */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`w-8 h-8 rounded-md border ${
            currentPage === 1
              ? "bg-gray-100 text-gray-300"
              : "bg-white text-gray-600 hover:border-orange-400"
          }`}
        >
          ‹
        </button>

        {/* PAGES */}
        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          const active = page === currentPage;

          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 rounded-md text-sm font-medium ${
                active
                  ? "bg-orange-500 text-white shadow"
                  : "bg-white border text-gray-600 hover:border-orange-400"
              }`}
            >
              {page}
            </button>
          );
        })}

        {/* NEXT */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`w-8 h-8 rounded-md border ${
            currentPage === totalPages
              ? "bg-gray-100 text-gray-300"
              : "bg-white text-gray-600 hover:border-orange-400"
          }`}
        >
          ›
        </button>
      </div>
    </div>
  );
};

/* ================= ROLE STYLE ================= */
const getRoleStyle = (role) => {
  const map = {
    STATE_ADMIN: {
      color: "#7c3aed",
      bg: "#f5f3ff",
    },

    STATE_INVENTORY: {
      color: "#047857",
      bg: "#d1fae5",
    },

    STATE_APPROVER: {
      color: "#b45309",
      bg: "#fef3c7",
    },
  };

  return (
    map[role] || {
      color: "#475569",
      bg: "#f1f5f9",
    }
  );
};

/* ================= MAIN COMPONENT ================= */
const StateUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [activeRole, setActiveRole] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const token = localStorage.getItem("token");

  const roles = ["ALL", "STATE_ADMIN", "STATE_INVENTORY", "STATE_APPROVER"];

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:5000/api/users${
          activeRole !== "ALL" ? `?role=${activeRole}` : ""
        }`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setUsers(res.data);
      setFilteredUsers(res.data);
    } catch (err) {
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [activeRole]);

  /* ================= FILTER ================= */
  const handleFilter = (role) => {
    setActiveRole(role);
    setCurrentPage(1);
  };

  /* ================= DELETE ================= */
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchUsers();
    } catch (err) {
      alert("Delete failed");
    }
  };

  /* ================= PAGINATION ================= */
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  /* ================= STATS ================= */
  const statCards = [
    {
      label: "Total Users",
      value: users.length,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },

    {
      label: "Showing",
      value: filteredUsers.length,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },

    {
      label: "Roles",
      value: roles.filter((r) => r !== "ALL" && users.some((u) => u.role === r))
        .length,
      color: "text-green-500",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-6">
          {/* HEADER */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold">State Users</h2>

            <p className="text-sm text-gray-500">
              Manage state users and roles
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {statCards.map((c) => (
              <div
                key={c.label}
                className={`p-4 rounded-xl ${c.bg} flex justify-between`}
              >
                <div>
                  <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>

                  <p className="text-xs text-gray-500">{c.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FILTER */}
          <div className="flex gap-2 mb-4 flex-wrap">
            {roles.map((role) => {
              const active = role === activeRole;

              return (
                <button
                  key={role}
                  onClick={() => handleFilter(role)}
                  className={`px-3 py-1 text-xs rounded-lg ${
                    active
                      ? "bg-orange-500 text-white"
                      : "bg-white border text-gray-600"
                  }`}
                >
                  {role === "ALL" ? "All Users" : role}
                </button>
              );
            })}
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-orange-50 text-orange-500 text-xs">
                <tr>
                  <th className="p-3 text-left">#</th>

                  <th className="p-3 text-left">Name</th>

                  <th className="p-3 text-left">Email</th>

                  <th className="p-3 text-left">Role</th>

                  <th className="p-3 text-left">State</th>

                  <th className="p-3 text-left">District</th>

                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="text-center p-6">
                      Loading...
                    </td>
                  </tr>
                ) : paginatedUsers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center p-6 text-gray-400">
                      No users found
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((u, i) => {
                    const rs = getRoleStyle(u.role);

                    return (
                      <tr key={u._id} className="border-b hover:bg-orange-50">
                        <td className="p-3 text-sm text-gray-400">
                          {(currentPage - 1) * ITEMS_PER_PAGE + i + 1}
                        </td>

                        <td className="p-3">
                          {u.firstName} {u.lastName}
                        </td>

                        <td className="p-3">{u.email}</td>

                        <td className="p-3">
                          <span
                            className="px-2 py-1 text-xs rounded-full"
                            style={{
                              color: rs.color,
                              background: rs.bg,
                            }}
                          >
                            {u.role}
                          </span>
                        </td>

                        <td className="p-3">{u.stateId?.name || "-"}</td>

                        <td className="p-3">{u.districtId?.name || "-"}</td>

                        <td className="p-3 text-center">
                          <button
                            onClick={() => deleteUser(u._id)}
                            className="text-red-500 border border-red-200 px-2 py-1 rounded hover:bg-red-500 hover:text-white"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>

            <Pagination
              total={filteredUsers.length}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StateUsers;
