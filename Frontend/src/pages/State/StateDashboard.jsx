// import { useState, useEffect } from "react";
// import axios from "axios";
// import StateSidebar from "../../components/StateSidebar";
// import Header from "../../components/Header";

// import {
//   FaHospital,
//   FaBoxes,
//   FaHourglassHalf,
//   FaClock,
//   FaExclamationTriangle,
//   FaMapMarkedAlt,
// } from "react-icons/fa";

// /* ================= CARD COMPONENT ================= */
// const Card = ({ title, value, icon, color, highlight }) => {
//   return (
//     <div
//       className={`p-5 rounded-2xl flex items-center justify-between shadow-sm ${
//         highlight ? "bg-orange-50" : "bg-white"
//       }`}
//       style={{ border: `1px solid ${color}22` }}
//     >
//       {" "}
//       <div>
//         {" "}
//         <p className="text-xs text-gray-500 font-semibold">{title}</p>{" "}
//         <h3 className="text-2xl font-bold mt-1 text-gray-800">{value}</h3>{" "}
//       </div>
//       <div
//         className="text-xl p-3 rounded-xl"
//         style={{ background: `${color}20`, color }}
//       >
//         {icon}
//       </div>
//     </div>
//   );
// };

// /* ================= STATUS BADGE ================= */
// const StatusBadge = ({ status }) => {
//   const map = {
//     GOOD: "bg-green-100 text-green-600",
//     MODERATE: "bg-yellow-100 text-yellow-600",
//     CRITICAL: "bg-red-100 text-red-600",
//   };

//   return (
//     <span
//       className={`px-2 py-1 text-xs rounded font-semibold ${
//         map[status] || "bg-gray-100 text-gray-500"
//       }`}
//     >
//       {status || "UNKNOWN"}{" "}
//     </span>
//   );
// };

// /* ================= MAIN COMPONENT ================= */
// function StateDashboard() {
//   const [stats, setStats] = useState({
//     totalDistricts: 0,
//     totalHospitals: 0,
//     totalStock: 0,
//     pendingApprovals: 0,
//     nearExpiry: 0,
//     shortageCases: 0,
//   });

//   const [districts, setDistricts] = useState([]);
//   const [hospitals, setHospitals] = useState([]);
//   const [loading, setLoading] = useState(true);

//   /* ================= API ================= */
//   const fetchDashboard = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.get(
//         "http://localhost:5000/api/states/dashboard",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       const data = res.data.data;

//       /* ================= STATS ================= */
//       setStats({
//         totalDistricts: data.totalDistricts || 0,
//         totalHospitals: data.totalHospitals || 0,
//         totalStock: data.totalStock || 0,
//         pendingApprovals: data.pendingApprovals || 0,
//         nearExpiry: data.nearExpiry || 0,
//         shortageCases: data.shortageCases || 0,
//       });

//       /* ================= DISTRICT SUMMARY (REAL DATA) ================= */
//       const mappedDistricts = (data.districtSummary || []).map((d) => ({
//         name: d.districtName,
//         hospitals: d.hospitals,
//         stock: d.totalStock,
//         shortage: d.shortage,
//         expiry: d.nearExpiry,
//         status: d.status,
//       }));

//       setDistricts(mappedDistricts);

//       /* ================= HOSPITAL SUMMARY ================= */
//       const mappedHospitals = (data.hospitalChart || []).map((h) => ({
//         name: h.hospital,
//         district: h.district,
//         stock: h.totalStock,
//         status: h.hospitalStatus ? "ACTIVE" : "INACTIVE",
//         statusColor: h.hospitalStatus
//           ? "bg-green-100 text-green-600"
//           : "bg-red-100 text-red-600",
//       }));

//       setHospitals(mappedHospitals);
//     } catch (err) {
//       console.error("Dashboard Error:", err.response?.data || err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboard();
//   }, []);

//   /* ================= LOADING ================= */
//   if (loading) {
//     return (
//       <div className="flex">
//         {" "}
//         <StateSidebar />{" "}
//         <div className="flex-1 p-10">Loading dashboard...</div>{" "}
//       </div>
//     );
//   }

//   /* ================= UI ================= */
//   return (
//     <div className="flex">
//       {" "}
//       <StateSidebar />
//       <div className="flex-1 min-h-screen bg-gray-50">
//         <Header />

//         <div className="p-8 md:p-10">
//           <h1 className="text-2xl font-bold text-gray-800 mb-6">
//             State Dashboard
//           </h1>

//           {/* ================= CARDS ================= */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//             <Card
//               title="TOTAL DISTRICTS"
//               value={stats.totalDistricts}
//               icon={<FaMapMarkedAlt />}
//               color="#7c3aed"
//             />

//             <Card
//               title="TOTAL HOSPITALS"
//               value={stats.totalHospitals}
//               icon={<FaHospital />}
//               color="#3b82f6"
//             />

//             <Card
//               title="TOTAL STOCK"
//               value={stats.totalStock}
//               icon={<FaBoxes />}
//               color="#22c55e"
//             />

//             <Card
//               title="PENDING APPROVALS"
//               value={stats.pendingApprovals}
//               icon={<FaClock />}
//               color="#a855f7"
//             />

//             <Card
//               title="NEAR EXPIRY"
//               value={stats.nearExpiry}
//               icon={<FaHourglassHalf />}
//               color="#f59e0b"
//               highlight
//             />

//             <Card
//               title="SHORTAGE CASES"
//               value={stats.shortageCases}
//               icon={<FaExclamationTriangle />}
//               color="#f97316"
//               highlight
//             />
//           </div>

//           {/* ================= DISTRICT TABLE ================= */}
//           <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8">
//             <h2 className="text-lg font-bold text-gray-800 mb-5">
//               District-wise Summary
//             </h2>

//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="text-gray-400 text-xs border-b">
//                     <th className="py-2 text-left">#</th>
//                     <th className="text-left">DISTRICT</th>
//                     <th className="text-left">HOSPITALS</th>
//                     <th className="text-left">STOCK</th>
//                     <th className="text-left">SHORTAGE</th>
//                     <th className="text-left">EXPIRY</th>
//                     <th className="text-left">STATUS</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {districts.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan="7"
//                         className="py-6 text-center text-gray-400"
//                       >
//                         No data available
//                       </td>
//                     </tr>
//                   ) : (
//                     districts.map((d, i) => (
//                       <tr
//                         key={i}
//                         className="border-b hover:bg-gray-50 transition"
//                       >
//                         <td className="py-2">
//                           {String(i + 1).padStart(2, "0")}
//                         </td>

//                         <td className="font-semibold">{d.name}</td>

//                         <td>{d.hospitals}</td>

//                         <td className="font-semibold text-green-600">
//                           {d.stock}
//                         </td>

//                         <td
//                           className={
//                             d.shortage > 0 ? "text-red-500 font-semibold" : ""
//                           }
//                         >
//                           {d.shortage}
//                         </td>

//                         <td
//                           className={
//                             d.expiry > 0 ? "text-orange-500 font-semibold" : ""
//                           }
//                         >
//                           {d.expiry}
//                         </td>

//                         <td>
//                           <StatusBadge status={d.status} />
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* ================= HOSPITAL TABLE ================= */}
//           <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
//             <h2 className="text-lg font-bold text-gray-800 mb-5">
//               Hospital-wise Summary
//             </h2>

//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="text-gray-400 text-xs border-b">
//                     <th className="py-2 text-left">#</th>
//                     <th className="text-left">HOSPITAL NAME</th>
//                     <th className="text-left">DISTRICT</th>
//                     <th className="text-left">STOCK</th>
//                     <th className="text-left">STATUS</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {hospitals.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan="5"
//                         className="py-6 text-center text-gray-400"
//                       >
//                         No hospital data available
//                       </td>
//                     </tr>
//                   ) : (
//                     hospitals.map((h, i) => (
//                       <tr
//                         key={i}
//                         className="border-b hover:bg-gray-50 transition"
//                       >
//                         <td className="py-2">
//                           {String(i + 1).padStart(2, "0")}
//                         </td>

//                         <td className="font-semibold">{h.name}</td>

//                         <td>{h.district}</td>

//                         <td className="font-semibold text-green-600">
//                           {h.stock}
//                         </td>

//                         <td>
//                           <span
//                             className={`px-3 py-1 text-xs rounded-full font-semibold ${h.statusColor}`}
//                           >
//                             {h.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StateDashboard;

import { useState, useEffect } from "react";
import axios from "axios";
import StateSidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

import {
  FaHospital,
  FaBoxes,
  FaHourglassHalf,
  FaClock,
  FaExclamationTriangle,
  FaMapMarkedAlt,
  FaBell,
  FaExchangeAlt,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* ================= CARD COMPONENT ================= */
const Card = ({ title, value, icon, color, highlight }) => {
  return (
    <div
      className={`p-5 rounded-2xl flex items-center justify-between shadow-sm ${
        highlight ? "bg-orange-50" : "bg-white"
      }`}
      style={{ border: `1px solid ${color}22` }}
    >
      <div>
        <p className="text-xs text-gray-500 font-semibold">{title}</p>

        <h3 className="text-2xl font-bold mt-1 text-gray-800">{value}</h3>
      </div>

      <div
        className="text-xl p-3 rounded-xl"
        style={{ background: `${color}20`, color }}
      >
        {icon}
      </div>
    </div>
  );
};

/* ================= STATUS BADGE ================= */
const StatusBadge = ({ status }) => {
  const map = {
    GOOD: "bg-green-100 text-green-600",
    MODERATE: "bg-yellow-100 text-yellow-600",
    CRITICAL: "bg-red-100 text-red-600",
  };

  return (
    <span
      className={`px-2 py-1 text-xs rounded font-semibold ${
        map[status] || "bg-gray-100 text-gray-500"
      }`}
    >
      {status || "UNKNOWN"}
    </span>
  );
};

function StateDashboard() {
  /* ================= STATES ================= */
  const [stats, setStats] = useState({
    totalDistricts: 0,
    totalHospitals: 0,
    totalStock: 0,
    pendingApprovals: 0,
    nearExpiry: 0,
    shortageCases: 0,
  });

  const [districts, setDistricts] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= OPTIONAL PROFESSIONAL DATA ================= */

  const [notifications] = useState([
    "5 medicines nearing expiry",
    "2 transfer approvals pending",
    "Lucknow district shortage alert",
  ]);

  const [recentTransfers] = useState([
    {
      from: "Lucknow",
      to: "Kanpur",
      medicine: "Paracetamol",
      qty: 500,
      status: "APPROVED",
    },
    {
      from: "Agra",
      to: "Varanasi",
      medicine: "Insulin",
      qty: 120,
      status: "PENDING",
    },
    {
      from: "Prayagraj",
      to: "Noida",
      medicine: "Dolo 650",
      qty: 300,
      status: "REJECTED",
    },
  ]);

  const [monthlyTrend] = useState([
    { month: "Jan", stock: 4000 },
    { month: "Feb", stock: 5200 },
    { month: "Mar", stock: 4800 },
    { month: "Apr", stock: 6100 },
    { month: "May", stock: 7000 },
    { month: "Jun", stock: 8200 },
  ]);

  /* ================= API ================= */
  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/states/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = res.data.data;

      /* ================= STATS ================= */
      setStats({
        totalDistricts: data.totalDistricts || 0,
        totalHospitals: data.totalHospitals || 0,
        totalStock: data.totalStock || 0,
        pendingApprovals: data.pendingApprovals || 0,
        nearExpiry: data.nearExpiry || 0,
        shortageCases: data.shortageCases || 0,
      });

      /* ================= DISTRICT SUMMARY ================= */
      const mappedDistricts = (data.districtSummary || []).map((d) => ({
        name: d.districtName,
        hospitals: d.hospitals,
        stock: d.totalStock,
        shortage: d.shortage,
        expiry: d.nearExpiry,
        status: d.status,
      }));

      setDistricts(mappedDistricts);

      /* ================= HOSPITAL SUMMARY ================= */
      const mappedHospitals = (data.hospitalChart || []).map((h) => ({
        name: h.hospital,
        district: h.district,
        stock: h.totalStock,
        status: h.hospitalStatus ? "ACTIVE" : "INACTIVE",
        statusColor: h.hospitalStatus
          ? "bg-green-100 text-green-600"
          : "bg-red-100 text-red-600",
      }));

      setHospitals(mappedHospitals);
    } catch (err) {
      console.error("Dashboard Error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="flex">
        <StateSidebar />

        <div className="flex-1 p-10">Loading dashboard...</div>
      </div>
    );
  }

  /* ================= PIE CHART DATA ================= */
  const pieData = [
    {
      name: "Near Expiry",
      value: stats.nearExpiry,
    },
    {
      name: "Shortage",
      value: stats.shortageCases,
    },
    {
      name: "Pending",
      value: stats.pendingApprovals,
    },
  ];

  const COLORS = ["#f59e0b", "#ef4444", "#8b5cf6"];

  /* ================= UI ================= */
  return (
    <div className="flex">
      <StateSidebar />

      <div className="flex-1 min-h-screen bg-gray-50">
        <Header />

        <div className="p-8 md:p-10">
          {/* ================= HEADER ================= */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                State Dashboard
              </h1>

              <p className="text-gray-500 text-sm">
                Medicine Inventory Monitoring System
              </p>
            </div>

            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border text-sm text-gray-500">
              Last Updated : {new Date().toLocaleString()}
            </div>
          </div>

          {/* ================= CARDS ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card
              title="TOTAL DISTRICTS"
              value={stats.totalDistricts}
              icon={<FaMapMarkedAlt />}
              color="#7c3aed"
            />

            <Card
              title="TOTAL HOSPITALS"
              value={stats.totalHospitals}
              icon={<FaHospital />}
              color="#3b82f6"
            />

            <Card
              title="TOTAL STOCK"
              value={stats.totalStock}
              icon={<FaBoxes />}
              color="#22c55e"
            />

            <Card
              title="PENDING APPROVALS"
              value={stats.pendingApprovals}
              icon={<FaClock />}
              color="#a855f7"
            />

            <Card
              title="NEAR EXPIRY"
              value={stats.nearExpiry}
              icon={<FaHourglassHalf />}
              color="#f59e0b"
              highlight
            />

            <Card
              title="SHORTAGE CASES"
              value={stats.shortageCases}
              icon={<FaExclamationTriangle />}
              color="#f97316"
              highlight
            />
          </div>

          {/* ================= CHARTS ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* MONTHLY STOCK TREND */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-lg font-bold mb-5">Monthly Stock Trend</h2>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="stock"
                    stroke="#f97316"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* DISTRICT STOCK CHART */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-lg font-bold mb-5">
                District Stock Overview
              </h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={districts}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar dataKey="stock" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ================= SECOND ROW ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* PIE CHART */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-lg font-bold mb-5">
                Approval & Risk Summary
              </h2>

              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" outerRadius={90} label>
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* NOTIFICATIONS */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-5">
                <FaBell className="text-orange-500" />

                <h2 className="text-lg font-bold">Notifications</h2>
              </div>

              <div className="space-y-3">
                {notifications.map((n, i) => (
                  <div
                    key={i}
                    className="p-3 bg-orange-50 rounded-xl text-sm text-gray-700 border border-orange-100"
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>

            {/* RECENT TRANSFERS */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-5">
                <FaExchangeAlt className="text-blue-500" />

                <h2 className="text-lg font-bold">Recent Transfers</h2>
              </div>

              <div className="space-y-4">
                {recentTransfers.map((t, i) => (
                  <div key={i} className="border-b pb-3 last:border-none">
                    <p className="font-semibold text-sm">
                      {t.from} → {t.to}
                    </p>

                    <p className="text-xs text-gray-500">
                      {t.medicine} ({t.qty})
                    </p>

                    <span
                      className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                        t.status === "APPROVED"
                          ? "bg-green-100 text-green-600"
                          : t.status === "REJECTED"
                            ? "bg-red-100 text-red-600"
                            : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= DISTRICT TABLE ================= */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-5">
              District-wise Summary
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 text-xs border-b">
                    <th className="py-2 text-left">#</th>
                    <th className="text-left">DISTRICT</th>
                    <th className="text-left">HOSPITALS</th>
                    <th className="text-left">STOCK</th>
                    <th className="text-left">SHORTAGE</th>
                    <th className="text-left">EXPIRY</th>
                    <th className="text-left">STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {districts.length === 0 ? (
                    <tr>
                      <td
                        colSpan="7"
                        className="py-6 text-center text-gray-400"
                      >
                        No data available
                      </td>
                    </tr>
                  ) : (
                    districts.map((d, i) => (
                      <tr
                        key={i}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="py-2">
                          {String(i + 1).padStart(2, "0")}
                        </td>

                        <td className="font-semibold">{d.name}</td>

                        <td>{d.hospitals}</td>

                        <td className="font-semibold text-green-600">
                          {d.stock}
                        </td>

                        <td
                          className={
                            d.shortage > 0 ? "text-red-500 font-semibold" : ""
                          }
                        >
                          {d.shortage}
                        </td>

                        <td
                          className={
                            d.expiry > 0 ? "text-orange-500 font-semibold" : ""
                          }
                        >
                          {d.expiry}
                        </td>

                        <td>
                          <StatusBadge status={d.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* ================= HOSPITAL TABLE ================= */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-5">
              Hospital-wise Summary
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 text-xs border-b">
                    <th className="py-2 text-left">#</th>
                    <th className="text-left">HOSPITAL NAME</th>
                    <th className="text-left">DISTRICT</th>
                    <th className="text-left">STOCK</th>
                    <th className="text-left">STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {hospitals.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="py-6 text-center text-gray-400"
                      >
                        No hospital data available
                      </td>
                    </tr>
                  ) : (
                    hospitals.map((h, i) => (
                      <tr
                        key={i}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="py-2">
                          {String(i + 1).padStart(2, "0")}
                        </td>

                        <td className="font-semibold">{h.name}</td>

                        <td>{h.district}</td>

                        <td className="font-semibold text-green-600">
                          {h.stock}
                        </td>

                        <td>
                          <span
                            className={`px-3 py-1 text-xs rounded-full font-semibold ${h.statusColor}`}
                          >
                            {h.status}
                          </span>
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
    </div>
  );
}

export default StateDashboard;
