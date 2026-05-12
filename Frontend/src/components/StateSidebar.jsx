import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBoxes,
  FaExchangeAlt,
  FaBell,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
  FaUsers,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

function StateSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isUsersOpen, setIsUsersOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { path: "/state-dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
    { path: "/state/approvals", icon: <FaBell />, label: "Approvals" },
    { path: "/state/inventory", icon: <FaBoxes />, label: "Inventory" },
    { path: "/state/transfer", icon: <FaExchangeAlt />, label: "Transfers" },
    { path: "/state/reports", icon: <FaChartLine />, label: "Reports" },
  ];

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  const subItemStyle = ({ isActive }) => ({
    display: "block",
    padding: "8px 12px",
    margin: "4px 0",
    borderRadius: 8,
    textDecoration: "none",
    fontSize: 12,
    color: isActive ? "#e68a5e" : "rgba(226,232,240,0.6)",
    background: isActive ? "rgba(230,138,94,0.12)" : "transparent",
  });

  return (
    <div style={{ position: "relative" }}>
      {/* Sidebar */}
      <div
        style={{
          width: isCollapsed ? 80 : 260,
          height: "100vh",
          background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
          color: "#e2e8f0",
          position: "fixed",
          top: 0,
          left: 0,
          display: "flex",
          flexDirection: "column",
          boxShadow: "4px 0 20px rgba(0,0,0,0.2)",
          borderRight: "1px solid rgba(230,138,94,0.1)",
          transition: "width 0.3s ease",
          zIndex: 99,
          overflow: "hidden",
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: isCollapsed ? "24px 0" : "28px 20px",
            borderBottom: "1px solid rgba(230,138,94,0.15)",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: isCollapsed ? "center" : "flex-start",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              background: "linear-gradient(135deg, #e68a5e, #e89b6e)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            💊
          </div>

          {!isCollapsed && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#e89b6e" }}>
                MediciTrack
              </h2>
              <p style={{ fontSize: 10, color: "#94a3b8" }}>State Panel</p>
            </div>
          )}
        </div>

        {/* MENU */}
        <nav style={{ flex: 1, padding: isCollapsed ? "0 8px" : "0 16px" }}>
          {!isCollapsed && (
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "rgba(148,163,184,0.5)",
                padding: "0 12px",
                marginBottom: 12,
              }}
            >
              MAIN MENU
            </p>
          )}

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                justifyContent: isCollapsed ? "center" : "flex-start",
                gap: 12,
                fontSize: 13,
                padding: isCollapsed ? "10px" : "10px 12px",
                margin: "4px 0",
                borderRadius: 10,
                textDecoration: "none",
                color: isActive ? "#e68a5e" : "rgba(226,232,240,0.7)",
                background: isActive ? "rgba(230,138,94,0.12)" : "transparent",
                borderLeft: isActive
                  ? "3px solid #e68a5e"
                  : "3px solid transparent",
              })}
            >
              {item.icon}
              {!isCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}

          {/* USERS DROPDOWN */}
          <div style={{ marginTop: 10 }}>
            <div
              onClick={() => setIsUsersOpen(!isUsersOpen)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: isCollapsed ? "center" : "space-between",
                padding: isCollapsed ? "10px" : "10px 12px",
                cursor: "pointer",
                borderRadius: 10,
                fontSize: 15,
                color: "rgba(226,232,240,0.7)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <FaUsers />
                {!isCollapsed && <span>Users</span>}
              </div>

              {!isCollapsed &&
                (isUsersOpen ? <FaChevronUp /> : <FaChevronDown />)}
            </div>

            {isUsersOpen && !isCollapsed && (
              <div style={{ marginLeft: 30 }}>
                <NavLink to="/state-admin" style={subItemStyle}>
                  State Admin
                </NavLink>
                <NavLink to="/state-inventory-officers" style={subItemStyle}>
                  State Inventory Officers
                </NavLink>
                <NavLink to="/state-approver" style={subItemStyle}>
                  State Approver
                </NavLink>
              </div>
            )}
          </div>

          {/* Settings Section */}
          <div>
            {!isCollapsed && (
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  color: "rgba(148,163,184,0.5)",
                  padding: "0 12px",
                  marginBottom: 12,
                }}
              >
                Settings
              </p>
            )}

            <NavLink
              to="/settings"
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                justifyContent: isCollapsed ? "center" : "flex-start",
                gap: 12,
                padding: isCollapsed ? "10px" : "10px 12px",
                margin: "4px 0",
                borderRadius: 10,
                textDecoration: "none",
                color: isActive ? "#e68a5e" : "rgba(226,232,240,0.7)",
                background: isActive ? "rgba(230,138,94,0.12)" : "transparent",
              })}
              title={isCollapsed ? "Settings" : ""}
            >
              <FaCog style={{ fontSize: 16 }} />
              {!isCollapsed && <span style={{ fontSize: 13 }}>Settings</span>}
            </NavLink>

            <button
              onClick={handleLogout}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: isCollapsed ? "center" : "flex-start",
                gap: 12,
                padding: isCollapsed ? "10px" : "10px 12px",
                margin: "4px 0",
                borderRadius: 10,
                width: "100%",
                background: "transparent",
                border: "none",
                color: "rgba(226,232,240,0.7)",
                cursor: "pointer",
                fontSize: 13,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(239,68,68,0.15)";
                e.currentTarget.style.color = "#ef4444";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "rgba(226,232,240,0.7)";
              }}
            >
              <FaSignOutAlt style={{ fontSize: 16 }} />
              {!isCollapsed && <span>Logout</span>}
            </button>
          </div>
        </nav>
      </div>

      {/* CONTENT SHIFT */}
      <div
        style={{
          marginLeft: isCollapsed ? 80 : 260,
          transition: "0.3s",
        }}
      />

      {/* TOGGLE */}
      <button
        onClick={toggleSidebar}
        style={{
          position: "fixed",
          left: isCollapsed ? 80 : 260,
          top: "50%",
          transform: "translateY(-50%)",
          background: "#e68a5e",
          color: "#fff",
          border: "none",
          borderRadius: "0 8px 8px 0",
          width: 30,
          height: 60,
          cursor: "pointer",
        }}
      >
        {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
      </button>
    </div>
  );
}

export default StateSidebar;
