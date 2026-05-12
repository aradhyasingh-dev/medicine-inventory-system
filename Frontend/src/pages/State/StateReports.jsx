// import { useState } from "react";
// import Sidebar from "../../components/StateSidebar";
// import Header from "../../components/Header";

// const ITEMS_PER_PAGE = 10;

// // Pagination
// const Pagination = ({ total, currentPage, onPageChange }) => {
//   const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
//   if (totalPages <= 1) return null;

//   return (
//     <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
//       <span className="text-xs text-gray-400">
//         Showing{" "}
//         <strong className="text-gray-600">
//           {total === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}–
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

// const StateReports = () => {
//   const [activeTab, setActiveTab] = useState("stock");

//   // ✅ No API, no dummy
//   const [stock] = useState([]);
//   const [expiry] = useState([]);
//   const [transfers] = useState([]);

//   const [stockPage, setStockPage] = useState(1);
//   const [expiryPage, setExpiryPage] = useState(1);
//   const [transfersPage, setTransfersPage] = useState(1);

//   const [loading] = useState(false); // prevent crash

//   // Pagination slices
//   const paginatedStock = stock.slice(
//     (stockPage - 1) * ITEMS_PER_PAGE,
//     stockPage * ITEMS_PER_PAGE,
//   );

//   const paginatedExpiry = expiry.slice(
//     (expiryPage - 1) * ITEMS_PER_PAGE,
//     expiryPage * ITEMS_PER_PAGE,
//   );

//   const paginatedTransfers = transfers.slice(
//     (transfersPage - 1) * ITEMS_PER_PAGE,
//     transfersPage * ITEMS_PER_PAGE,
//   );

//   // ✅ PDF DOWNLOAD FUNCTION
//   const handleDownloadPDF = () => {
//     const printWindow = window.open("", "_blank");

//     const tabLabel = activeTab.charAt(0).toUpperCase() + activeTab.slice(1);
//     const today = new Date().toLocaleDateString("en-IN", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });

//     let tableHTML = "";

//     if (activeTab === "stock") {
//       tableHTML = `
//         <table>
//           <thead>
//             <tr><th>Medicine</th><th>Quantity</th></tr>
//           </thead>
//           <tbody>
//             ${
//               stock.length > 0
//                 ? stock
//                     .map(
//                       (item) =>
//                         `<tr><td>${item.medicine?.medicineName || "Unknown"}</td><td>${item.totalQuantity}</td></tr>`,
//                     )
//                     .join("")
//                 : `<tr><td colspan="2" class="empty">No Data</td></tr>`
//             }
//           </tbody>
//         </table>`;
//     } else if (activeTab === "expiry") {
//       tableHTML = `
//         <table>
//           <thead>
//             <tr><th>Medicine</th><th>Expiry Date</th><th>Status</th></tr>
//           </thead>
//           <tbody>
//             ${
//               expiry.length > 0
//                 ? expiry
//                     .map((item) => {
//                       const exp = new Date(item.expiryDate);
//                       const isExpired = exp < new Date();
//                       return `<tr>
//                     <td>${item.medicine?.medicineName || "Unknown"}</td>
//                     <td>${exp.toDateString()}</td>
//                     <td class="${isExpired ? "badge-expired" : "badge-expiring"}">${isExpired ? "Expired" : "Expiring Soon"}</td>
//                   </tr>`;
//                     })
//                     .join("")
//                 : `<tr><td colspan="3" class="empty">No expired medicines</td></tr>`
//             }
//           </tbody>
//         </table>`;
//     } else {
//       tableHTML = `
//         <table>
//           <thead>
//             <tr><th>Medicine</th><th>From Hospital</th><th>To Hospital</th></tr>
//           </thead>
//           <tbody>
//             ${
//               transfers.length > 0
//                 ? transfers
//                     .map(
//                       (t) => `<tr>
//                   <td>${t.medicine?.name || "Medicine"}</td>
//                   <td>${t.fromHospital?.name || "—"}</td>
//                   <td>${t.toHospital?.name || "—"}</td>
//                 </tr>`,
//                     )
//                     .join("")
//                 : `<tr><td colspan="3" class="empty">No transfers</td></tr>`
//             }
//           </tbody>
//         </table>`;
//     }

//     printWindow.document.write(`
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <title>MediciTrack — ${tabLabel} Report</title>
//           <style>
//             * { margin: 0; padding: 0; box-sizing: border-box; }
//             body { font-family: 'Segoe UI', sans-serif; background: #fff; color: #1e293b; padding: 40px; }
//             .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; border-bottom: 2px solid #f97316; padding-bottom: 16px; }
//             .brand { display: flex; align-items: center; gap: 12px; }
//             .brand-icon { width: 44px; height: 44px; background: linear-gradient(135deg, #f97316, #fb923c); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 18px; }
//             .brand-name { font-size: 22px; font-weight: 800; color: #f97316; }
//             .brand-sub { font-size: 11px; color: #94a3b8; }
//             .meta { text-align: right; font-size: 12px; color: #64748b; }
//             .meta strong { display: block; font-size: 18px; color: #1e293b; font-weight: 700; margin-bottom: 4px; }
//             table { width: 100%; border-collapse: collapse; margin-top: 8px; }
//             thead tr { background: #fff7ed; }
//             th { padding: 12px 16px; text-align: left; font-size: 12px; font-weight: 700; color: #f97316; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 2px solid #fed7aa; }
//             td { padding: 11px 16px; font-size: 13px; border-bottom: 1px solid #f1f5f9; color: #334155; }
//             tr:nth-child(even) td { background: #fafafa; }
//             .empty { text-align: center; color: #94a3b8; font-style: italic; padding: 24px; }
//             .badge-expired { color: #ef4444; font-weight: 600; }
//             .badge-expiring { color: #f97316; font-weight: 600; }
//             .footer { margin-top: 40px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 16px; }
//           </style>
//         </head>
//         <body>
//           <div class="header">
//             <div class="brand">
//               <div class="brand-icon">M</div>
//               <div>
//                 <div class="brand-name">MediciTrack</div>
//                 <div class="brand-sub">Inventory System</div>
//               </div>
//             </div>
//             <div class="meta">
//               <strong>${tabLabel} Report</strong>
//               Generated on ${today}
//             </div>
//           </div>
//           ${tableHTML}
//           <div class="footer">This report was auto-generated by MediciTrack Inventory System</div>
//         </body>
//       </html>
//     `);
//     printWindow.document.close();
//     printWindow.focus();
//     setTimeout(() => {
//       printWindow.print();
//       printWindow.close();
//     }, 400);
//   };

//   const tabs = [
//     { id: "stock", label: "Stock", icon: "📦" },
//     { id: "expiry", label: "Expiry", icon: "⏰" },
//     { id: "transfers", label: "Transfers", icon: "🔄" },
//   ];

//   const statCards = [
//     {
//       label: "Total Medicines",
//       value: stock.length,
//       color: "#f97316",
//       bg: "#fff7ed",
//       icon: "💊",
//     },
//     {
//       label: "Expiry Items",
//       value: expiry.length,
//       color: "#ef4444",
//       bg: "#fef2f2",
//       icon: "⚠️",
//     },
//     {
//       label: "Total Transfers",
//       value: transfers.length,
//       color: "#3b82f6",
//       bg: "#eff6ff",
//       icon: "🔄",
//     },
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />

//       <div className="flex-1 bg-gray-100 min-h-screen">
//         <Header />

//         <div className="p-6">
//           {/* Header */}
//           <div className="flex justify-between mb-6">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-800">
//                 State Reports
//               </h2>
//               <p className="text-sm text-gray-500">
//                 Overview of state inventory
//               </p>
//             </div>

//             {/* DOWNLOAD PDF BUTTON */}
//             <button
//               onClick={handleDownloadPDF}
//               style={{
//                 background: "linear-gradient(135deg, #f97316, #fb923c)",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "10px",
//                 padding: "10px 20px",
//                 fontWeight: "600",
//                 fontSize: "14px",
//                 cursor: "pointer",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "8px",
//                 boxShadow: "0 4px 14px rgba(249,115,22,0.35)",
//                 transition: "opacity 0.2s",
//               }}
//               onMouseOver={(e) => (e.currentTarget.style.opacity = "0.88")}
//               onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
//             >
//               <svg
//                 width="16"
//                 height="16"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2.2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
//                 <polyline points="7 10 12 15 17 10" />
//                 <line x1="12" y1="15" x2="12" y2="3" />
//               </svg>
//               Download PDF
//             </button>
//           </div>

//           {/* ── Stat Cards ── */}
//           <div className="grid grid-cols-3 gap-4 mb-6">
//             {statCards.map((card) => (
//               <div
//                 key={card.label}
//                 className="rounded-xl p-4 flex items-center gap-4"
//                 style={{
//                   background: card.bg,
//                   border: `1px solid ${card.color}22`,
//                 }}
//               >
//                 <div
//                   className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center"
//                   style={{ background: `${card.color}18` }}
//                 >
//                   {card.icon}
//                 </div>
//                 <div>
//                   <p
//                     className="text-2xl font-bold"
//                     style={{ color: card.color }}
//                   >
//                     {card.value}
//                   </p>
//                   <p className="text-xs text-gray-500 font-medium">
//                     {card.label}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* ── Tabs ── */}
//           <div className="flex gap-2 mb-5">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
//                 style={
//                   activeTab === tab.id
//                     ? {
//                         background: "linear-gradient(135deg, #f97316, #fb923c)",
//                         color: "white",
//                         boxShadow: "0 4px 12px rgba(249,115,22,0.3)",
//                       }
//                     : {
//                         background: "white",
//                         color: "#64748b",
//                         border: "1px solid #e2e8f0",
//                       }
//                 }
//               >
//                 <span>{tab.icon}</span>
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//           {/* ── STOCK TABLE ── */}
//           {activeTab === "stock" && (
//             <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
//               <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                 <div>
//                   <h3 className="font-bold text-gray-800 text-lg">
//                     Stock Report
//                   </h3>
//                   <p className="text-xs text-gray-400 mt-0.5">
//                     {stock.length} medicines tracked
//                   </p>
//                 </div>
//                 <span className="text-2xl">📦</span>
//               </div>

//               {loading ? (
//                 <div className="py-16 text-center text-gray-400">
//                   Loading...
//                 </div>
//               ) : (
//                 <>
//                   <table className="w-full">
//                     <thead>
//                       <tr style={{ background: "#fff7ed" }}>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">
//                           #
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">
//                           Medicine
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">
//                           Quantity
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-orange-500 uppercase tracking-wider">
//                           Stock Level
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {paginatedStock.length > 0 ? (
//                         paginatedStock.map((item, i) => {
//                           const globalIndex =
//                             (stockPage - 1) * ITEMS_PER_PAGE + i + 1;
//                           const qty = item.totalQuantity;
//                           const level =
//                             qty >= 200 ? "High" : qty >= 100 ? "Medium" : "Low";
//                           const levelColor =
//                             qty >= 100
//                               ? "#22c55e"
//                               : qty >= 50
//                                 ? "#f97316"
//                                 : "#ef4444";
//                           const levelBg =
//                             qty >= 100
//                               ? "#f0fdf4"
//                               : qty >= 50
//                                 ? "#fff7ed"
//                                 : "#fef2f2";
//                           return (
//                             <tr
//                               key={i}
//                               className="border-b border-gray-50 hover:bg-orange-50 transition-colors"
//                             >
//                               <td className="py-3.5 px-6 text-sm text-gray-400">
//                                 {globalIndex}
//                               </td>
//                               <td className="py-3.5 px-6 text-sm font-medium text-gray-700">
//                                 {item.medicine?.medicineName || "Unknown"}
//                               </td>
//                               <td className="py-3.5 px-6 text-sm font-bold text-gray-800">
//                                 {qty}
//                               </td>
//                               <td className="py-3.5 px-6">
//                                 <span
//                                   className="text-xs font-semibold px-2.5 py-1 rounded-full"
//                                   style={{
//                                     color: levelColor,
//                                     background: levelBg,
//                                   }}
//                                 >
//                                   {level}
//                                 </span>
//                               </td>
//                             </tr>
//                           );
//                         })
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan="4"
//                             className="py-12 text-center text-gray-400"
//                           >
//                             No stock data available
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                   <Pagination
//                     total={stock.length}
//                     currentPage={stockPage}
//                     onPageChange={setStockPage}
//                     accentColor="#f97316"
//                   />
//                 </>
//               )}
//             </div>
//           )}

//           {/* ── EXPIRY TABLE ── */}
//           {activeTab === "expiry" && (
//             <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
//               <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                 <div>
//                   <h3 className="font-bold text-gray-800 text-lg">
//                     Expired Medicines
//                   </h3>
//                   <p className="text-xs text-gray-400 mt-0.5">
//                     {expiry.length} records found
//                   </p>
//                 </div>
//                 <span className="text-2xl">⏰</span>
//               </div>

//               {loading ? (
//                 <div className="py-16 text-center text-gray-400">
//                   Loading...
//                 </div>
//               ) : (
//                 <>
//                   <table className="w-full">
//                     <thead>
//                       <tr style={{ background: "#fef2f2" }}>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-red-400 uppercase tracking-wider">
//                           #
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-red-400 uppercase tracking-wider">
//                           Medicine
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-red-400 uppercase tracking-wider">
//                           Expiry Date
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-red-400 uppercase tracking-wider">
//                           Status
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {paginatedExpiry.length > 0 ? (
//                         paginatedExpiry.map((item, i) => {
//                           const globalIndex =
//                             (expiryPage - 1) * ITEMS_PER_PAGE + i + 1;
//                           const exp = new Date(item.expiryDate);
//                           const isExpired = exp < new Date();
//                           return (
//                             <tr
//                               key={i}
//                               className="border-b border-gray-50 hover:bg-red-50 transition-colors"
//                             >
//                               <td className="py-3.5 px-6 text-sm text-gray-400">
//                                 {globalIndex}
//                               </td>
//                               <td className="py-3.5 px-6 text-sm font-medium text-gray-700">
//                                 {item.medicine?.medicineName || "Unknown"}
//                               </td>
//                               <td className="py-3.5 px-6 text-sm text-gray-600">
//                                 {exp.toDateString()}
//                               </td>
//                               <td className="py-3.5 px-6">
//                                 <span
//                                   className="text-xs font-semibold px-2.5 py-1 rounded-full"
//                                   style={
//                                     isExpired
//                                       ? {
//                                           color: "#ef4444",
//                                           background: "#fef2f2",
//                                         }
//                                       : {
//                                           color: "#f97316",
//                                           background: "#fff7ed",
//                                         }
//                                   }
//                                 >
//                                   {isExpired
//                                     ? "🔴 Expired"
//                                     : "🟠 Expiring Soon"}
//                                 </span>
//                               </td>
//                             </tr>
//                           );
//                         })
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan="4"
//                             className="py-12 text-center text-gray-400"
//                           >
//                             No expired medicines found
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                   <Pagination
//                     total={expiry.length}
//                     currentPage={expiryPage}
//                     onPageChange={setExpiryPage}
//                     accentColor="#ef4444"
//                   />
//                 </>
//               )}
//             </div>
//           )}

//           {/* ── TRANSFERS TABLE ── */}
//           {activeTab === "transfers" && (
//             <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
//               <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                 <div>
//                   <h3 className="font-bold text-gray-800 text-lg">
//                     Transfer History
//                   </h3>
//                   <p className="text-xs text-gray-400 mt-0.5">
//                     {transfers.length} transfers logged
//                   </p>
//                 </div>
//                 <span className="text-2xl">🔄</span>
//               </div>

//               {loading ? (
//                 <div className="py-16 text-center text-gray-400">
//                   Loading...
//                 </div>
//               ) : (
//                 <>
//                   <table className="w-full">
//                     <thead>
//                       <tr style={{ background: "#eff6ff" }}>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-blue-400 uppercase tracking-wider">
//                           #
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-blue-400 uppercase tracking-wider">
//                           Medicine
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-blue-400 uppercase tracking-wider">
//                           From Hospital
//                         </th>
//                         <th className="py-3 px-6 text-left text-xs font-bold text-blue-400 uppercase tracking-wider">
//                           To Hospital
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {paginatedTransfers.length > 0 ? (
//                         paginatedTransfers.map((t, i) => {
//                           const globalIndex =
//                             (transfersPage - 1) * ITEMS_PER_PAGE + i + 1;
//                           return (
//                             <tr
//                               key={i}
//                               className="border-b border-gray-50 hover:bg-blue-50 transition-colors"
//                             >
//                               <td className="py-3.5 px-6 text-sm text-gray-400">
//                                 {globalIndex}
//                               </td>
//                               <td className="py-3.5 px-6 text-sm font-medium text-gray-700">
//                                 {t.medicine?.medicineName || "Medicine"}
//                               </td>
//                               <td className="py-3.5 px-6 text-sm text-gray-600">
//                                 <span className="flex items-center gap-1.5">
//                                   <span className="w-2 h-2 rounded-full bg-blue-400 inline-block"></span>
//                                   {t.fromHospital?.name || "—"}
//                                 </span>
//                               </td>
//                               <td className="py-3.5 px-6 text-sm text-gray-600">
//                                 <span className="flex items-center gap-1.5">
//                                   <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
//                                   {t.toHospital?.name || "—"}
//                                 </span>
//                               </td>
//                             </tr>
//                           );
//                         })
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan="4"
//                             className="py-12 text-center text-gray-400"
//                           >
//                             No transfers found
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                   <Pagination
//                     total={transfers.length}
//                     currentPage={transfersPage}
//                     onPageChange={setTransfersPage}
//                     accentColor="#3b82f6"
//                   />
//                 </>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StateReports;

import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../../components/StateSidebar";
import Header from "../../components/Header";

const ITEMS_PER_PAGE = 10;

// ================= PAGINATION =================
const Pagination = ({ total, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-between items-center px-6 py-3 border-t">
      <span className="text-xs text-gray-500">
        Showing{" "}
        <b>
          {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
          {Math.min(currentPage * ITEMS_PER_PAGE, total)}
        </b>{" "}
        of {total}
      </span>

      <div className="flex gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-2 border rounded"
        >
          ‹
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i + 1)}
            className={`px-2 border rounded ${
              currentPage === i + 1 ? "bg-orange-400 text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-2 border rounded"
        >
          ›
        </button>
      </div>
    </div>
  );
};

// ================= MAIN =================
const StateReports = () => {
  const [activeTab, setActiveTab] = useState("stock");
  const [stock, setStock] = useState([]);
  const [expiry, setExpiry] = useState([]);
  const [transfers, setTransfers] = useState([]);

  const [stockPage, setStockPage] = useState(1);
  const [expiryPage, setExpiryPage] = useState(1);
  const [transferPage, setTransferPage] = useState(1);

  const [loading, setLoading] = useState(true);

  // ✅ FETCH REPORTS ON MOUNT
  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      // Stock Report
      const stockRes = await axios.get(
        "http://localhost:5000/api/states/reports/stock",
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setStock(stockRes.data.data || []);

      // Expiry Report
      const expiryRes = await axios.get(
        "http://localhost:5000/api/states/reports/expiry?days=90",
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setExpiry(expiryRes.data.data || []);

      // Transfer Report
      const transferRes = await axios.get(
        "http://localhost:5000/api/states/reports/transfers",
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setTransfers(transferRes.data.data || []);

      console.log(
        "✅ Reports Loaded - Stock:",
        stockRes.data.data?.length,
        "Expiry:",
        expiryRes.data.data?.length,
      );
    } catch (err) {
      console.error(
        "❌ Error fetching reports:",
        err.response?.data || err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= PAGINATION =================
  const paginatedStock = stock.slice(
    (stockPage - 1) * ITEMS_PER_PAGE,
    stockPage * ITEMS_PER_PAGE,
  );

  const paginatedExpiry = expiry.slice(
    (expiryPage - 1) * ITEMS_PER_PAGE,
    expiryPage * ITEMS_PER_PAGE,
  );

  const paginatedTransfers = transfers.slice(
    (transferPage - 1) * ITEMS_PER_PAGE,
    transferPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-6">
          {/* HEADER */}
          <h2 className="text-2xl font-bold mb-4">State Reports</h2>

          {/* TABS */}
          <div className="flex gap-3 mb-6">
            {["stock", "expiry", "transfers"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded ${
                  activeTab === tab
                    ? "bg-orange-400 text-white"
                    : "bg-white border"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          {/* ================= STOCK ================= */}
          {activeTab === "stock" && (
            <div className="bg-white rounded shadow overflow-hidden">
              {loading ? (
                <div className="p-12 text-center text-gray-400">Loading...</div>
              ) : (
                <>
                  <table className="w-full text-sm">
                    <thead className="bg-orange-50 border-b">
                      <tr className="text-orange-600 font-semibold">
                        <th className="px-6 py-3 text-left">#</th>
                        <th className="px-6 py-3 text-left">Medicine</th>
                        <th className="px-6 py-3 text-left">Hospital</th>
                        <th className="px-6 py-3 text-left">Batch</th>
                        <th className="px-6 py-3 text-left">Quantity</th>
                        <th className="px-6 py-3 text-left">Expiry Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedStock.length > 0 ? (
                        paginatedStock.map((item, i) => {
                          const index =
                            (stockPage - 1) * ITEMS_PER_PAGE + i + 1;
                          return (
                            <tr key={i} className="border-b hover:bg-orange-50">
                              <td className="px-6 py-3 text-gray-500">
                                {index}
                              </td>
                              <td className="px-6 py-3 font-semibold">
                                {item.medicine}
                              </td>
                              <td className="px-6 py-3">{item.hospital}</td>
                              <td className="px-6 py-3 text-xs font-mono text-gray-600">
                                {item.batch}
                              </td>
                              <td className="px-6 py-3 font-bold text-green-600">
                                {item.quantity}
                              </td>
                              <td className="px-6 py-3">
                                {new Date(item.expiryDate).toLocaleDateString()}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center py-8 text-gray-400"
                          >
                            No stock data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <Pagination
                    total={stock.length}
                    currentPage={stockPage}
                    onPageChange={setStockPage}
                  />
                </>
              )}
            </div>
          )}

          {/* ================= EXPIRY ================= */}
          {activeTab === "expiry" && (
            <div className="bg-white rounded shadow overflow-hidden">
              {loading ? (
                <div className="p-12 text-center text-gray-400">Loading...</div>
              ) : (
                <>
                  <table className="w-full text-sm">
                    <thead className="bg-red-50 border-b">
                      <tr className="text-red-600 font-semibold">
                        <th className="px-6 py-3 text-left">#</th>
                        <th className="px-6 py-3 text-left">Medicine</th>
                        <th className="px-6 py-3 text-left">Quantity</th>
                        <th className="px-6 py-3 text-left">Expiry Date</th>
                        <th className="px-6 py-3 text-left">District</th>
                        <th className="px-6 py-3 text-left">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedExpiry.length > 0 ? (
                        paginatedExpiry.map((item, i) => {
                          const index =
                            (expiryPage - 1) * ITEMS_PER_PAGE + i + 1;
                          const exp = new Date(item.expiryDate);
                          const isExpired = exp < new Date();
                          return (
                            <tr
                              key={i}
                              className={`border-b ${isExpired ? "bg-red-50" : "hover:bg-red-50"}`}
                            >
                              <td className="px-6 py-3 text-gray-500">
                                {index}
                              </td>
                              <td className="px-6 py-3 font-semibold">
                                {item.medicine}
                              </td>
                              <td className="px-6 py-3 font-bold text-orange-600">
                                {item.quantity}
                              </td>
                              <td className="px-6 py-3">
                                {exp.toLocaleDateString()}
                              </td>
                              <td className="px-6 py-3">{item.district}</td>
                              <td className="px-6 py-3">
                                <span
                                  className={`px-2 py-1 text-xs rounded ${isExpired ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}
                                >
                                  {isExpired ? "🔴 Expired" : "🟠 Expiring"}
                                </span>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td
                            colSpan="6"
                            className="text-center py-8 text-gray-400"
                          >
                            No expiry data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <Pagination
                    total={expiry.length}
                    currentPage={expiryPage}
                    onPageChange={setExpiryPage}
                  />
                </>
              )}
            </div>
          )}

          {/* ================= TRANSFERS ================= */}
          {activeTab === "transfers" && (
            <div className="bg-white rounded shadow overflow-hidden">
              {loading ? (
                <div className="p-12 text-center text-gray-400">Loading...</div>
              ) : (
                <>
                  <table className="w-full text-sm">
                    <thead className="bg-blue-50 border-b">
                      <tr className="text-blue-600 font-semibold">
                        <th className="px-6 py-3 text-left">#</th>
                        <th className="px-6 py-3 text-left">Medicine</th>
                        <th className="px-6 py-3 text-left">From Hospital</th>
                        <th className="px-6 py-3 text-left">To Hospital</th>
                        <th className="px-6 py-3 text-left">Quantity</th>
                        <th className="px-6 py-3 text-left">Status</th>
                        <th className="px-6 py-3 text-left">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedTransfers.length > 0 ? (
                        paginatedTransfers.map((t, i) => {
                          const index =
                            (transferPage - 1) * ITEMS_PER_PAGE + i + 1;
                          const statusColor =
                            t.status === "APPROVED"
                              ? "bg-green-100 text-green-700"
                              : t.status === "REJECTED"
                                ? "bg-red-100 text-red-700"
                                : t.status === "PENDING"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-blue-100 text-blue-700";
                          return (
                            <tr key={i} className="border-b hover:bg-blue-50">
                              <td className="px-6 py-3 text-gray-500">
                                {index}
                              </td>
                              <td className="px-6 py-3 font-semibold">
                                {t.medicine}
                              </td>
                              <td className="px-6 py-3">{t.from}</td>
                              <td className="px-6 py-3">{t.to}</td>
                              <td className="px-6 py-3 font-bold text-blue-600">
                                {t.quantity}
                              </td>
                              <td className="px-6 py-3">
                                <span
                                  className={`px-2 py-1 text-xs rounded font-semibold ${statusColor}`}
                                >
                                  {t.status}
                                </span>
                              </td>
                              <td className="px-6 py-3">
                                {new Date(t.date).toLocaleDateString()}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td
                            colSpan="7"
                            className="text-center py-8 text-gray-400"
                          >
                            No transfer data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <Pagination
                    total={transfers.length}
                    currentPage={transferPage}
                    onPageChange={setTransferPage}
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StateReports;
