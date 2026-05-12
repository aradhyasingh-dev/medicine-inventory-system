import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Medicines from "./pages/Medicines";
import Inventory from "./pages/Inventory";
import Hospitals from "./pages/Hospitals";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import ProtectedRoute from "./components/ProtectedRoute";

// ✅ NEW IMPORTS
import AddTransfer from "./pages/AddTransfer";
import Transfers from "./pages/Transfers";
import DistrictDashboard from "./pages/DistrictDashboard";
import MedicalSuperintendent from "./pages/users/MedicalSuperintendent";
import StoreManager from "./pages/users/StoreManager";
import Pharmacist from "./pages/users/Pharmacist";
import Auditor from "./pages/users/Auditor";
import MedicalAdmin from "./pages/users/MedicalAdmin";
import ResetPassword from "./pages/ResetPassword";
import MSDashboard from "./pages/MSDashboard";
import StoreDashboard from "./pages/StoreDashboard";
import PharmaDashboard from "./pages/PharmaDashboard";
import AuditDashboard from "./pages/AuditDashboard";
import Dashboard from "./pages/DistrictDashboard";
import StateDashboard from "./pages/State/StateDashboard";
import StateInventory from "./pages/State/StateInventory";
import StateTransfer from "./pages/State/StateTransfer";
import StateReports from "./pages/State/StateReports";
import StateAdmin from "./pages/State/StateAdmin";
// import Dashboard from "./pages/DistrictDashboard";
import StateApprovals from "./pages/State/StateApprovals";
import StateInventoryOfficers from "./pages/State/StateInventoryOfficers";
import StateApprover from "./pages/State/StateApprover";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH ROUTES */}

        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* users route */}
        <Route path="/users/medical-Admin" element={<MedicalAdmin />} />
        <Route
          path="/users/medical-superintendent"
          element={<MedicalSuperintendent />}
        />
        <Route path="/users/store-manager" element={<StoreManager />} />
        <Route path="/users/pharmacist" element={<Pharmacist />} />
        <Route path="/users/auditor" element={<Auditor />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* dashboard */}

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/hospital-dashboard" element={<Dashboard />} />
        <Route path="/ms-dashboard" element={<MSDashboard />} />
        <Route path="/store-dashboard" element={<StoreDashboard />} />
        <Route path="/pharma-dashboard" element={<PharmaDashboard />} />
        <Route path="/audit-dashboard" element={<AuditDashboard />} />
        <Route path="/state" element={<StateDashboard />} />
        <Route path="/district-dashboard" element={<DistrictDashboard />} />

        <Route
          path="State/inventory"
          element={
            <ProtectedRoute>
              <StateInventory />
            </ProtectedRoute>
          }
        />

        <Route
          path="State/transfer"
          element={
            <ProtectedRoute>
              <StateTransfer />
            </ProtectedRoute>
          }
        />

        {/* state approvals */}
        <Route
          path="state/approvals"
          element={
            <ProtectedRoute>
              <StateApprovals />
            </ProtectedRoute>
          }
        />

        <Route
          path="state/reports"
          element={
            <ProtectedRoute>
              <StateReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="state-admin"
          element={
            <ProtectedRoute>
              <StateAdmin />
            </ProtectedRoute>
          }
        />

        <Route
          path="state-inventory-officers"
          element={
            <ProtectedRoute>
              <StateInventoryOfficers />
            </ProtectedRoute>
          }
        />

        <Route
          path="state-approver"
          element={
            <ProtectedRoute>
              <StateApprover />
            </ProtectedRoute>
          }
        />
        {/* PROTECTED ROUTES */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicines"
          element={
            <ProtectedRoute>
              <Medicines />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory"
          element={
            <ProtectedRoute>
              <Inventory />
            </ProtectedRoute>
          }
        />

        {/* ❌ OLD TRANSFER REMOVED */}
        {/* <Route path="/transfer" ... /> */}

        {/* ✅ NEW TRANSFER ROUTES */}

        <Route
          path="/transfers"
          element={
            <ProtectedRoute>
              <Transfers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospitals"
          element={
            <ProtectedRoute>
              <Hospitals />
            </ProtectedRoute>
          }
        />

        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <Alerts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/DistrictDashbaord"
          element={
            <ProtectedRoute>
              <DistrictDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/state-dashboard"
          element={
            <ProtectedRoute>
              <StateDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
