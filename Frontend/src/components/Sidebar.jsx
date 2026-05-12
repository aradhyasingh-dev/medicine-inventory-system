import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { FaUsers, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaPills,
  FaBoxes,
  FaExchangeAlt,
  FaBell,
  FaHospital,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isUsersOpen, setIsUsersOpen] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  // ✅ ROLE
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = jwtDecode(token);
        setRole(decoded.role); // ✅ role set
      } catch (err) {
        console.log("Invalid token");
      }
    }
  }, []);
  console.log("ROLE:", role);
  // ✅ ROLE BASED MENU ITEMS ONLY
  let menuItems = [];

  if (role === "HOSPITAL_ADMIN") {
    menuItems = [
      {
        path: "/hospital-dashboard",
        icon: <FaTachometerAlt />,
        label: "Dashboard",
      },
      { path: "/medicines", icon: <FaPills />, label: "Medicines" },
      { path: "/inventory", icon: <FaBoxes />, label: "Inventory" },
      { path: "/transfers", icon: <FaExchangeAlt />, label: "Transfers" },
      { path: "/hospitals", icon: <FaHospital />, label: "Hospitals" },
      { path: "/alerts", icon: <FaBell />, label: "Alerts" },
      { path: "/reports", icon: <FaChartLine />, label: "Reports" },
    ];
  } else if (role === "MEDICAL_SUPERINTENDENT") {
    menuItems = [
      { path: "/ms-dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
      { path: "/transfers", icon: <FaExchangeAlt />, label: "Transfers" },
      { path: "/alerts", icon: <FaBell />, label: "Alerts" },
      { path: "/reports", icon: <FaChartLine />, label: "Reports" },
    ];
  } else if (role === "STORE_MANAGER") {
    menuItems = [
      {
        path: "/store-dashboard",
        icon: <FaTachometerAlt />,
        label: "Dashboard",
      },
      { path: "/medicines", icon: <FaPills />, label: "Medicines" },
      { path: "/inventory", icon: <FaBoxes />, label: "Inventory" },
      { path: "/transfers", icon: <FaExchangeAlt />, label: "Transfers" },
      { path: "/alerts", icon: <FaBell />, label: "Alerts" },
    ];
  } else if (role === "PHARMACIST") {
    menuItems = [
      {
        path: "/pharma-dashboard",
        icon: <FaTachometerAlt />,
        label: "Dashboard",
      },
      { path: "/inventory", icon: <FaBoxes />, label: "Inventory" },
      { path: "/transfers", icon: <FaExchangeAlt />, label: "Transfers" },
    ];
  } else if (role === "AUDITOR") {
    menuItems = [
      {
        path: "/audit-dashboard",
        icon: <FaTachometerAlt />,
        label: "Dashboard",
      },
      { path: "/reports", icon: <FaChartLine />, label: "Reports" },
      { path: "/alerts", icon: <FaBell />, label: "Alerts" },
    ];
  }

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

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
        {/* Logo Section */}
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
              background: "linear-gradient(135deg, #e68a5e 0%, #e89b6e 100%)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              boxShadow: "0 4px 15px rgba(230,138,94,0.3)",
              flexShrink: 0,
            }}
          >
            💊
          </div>

          {!isCollapsed && (
            <div>
              <h2
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  margin: 0,
                  color: "#e89b6e",
                }}
              >
                MediciTrack
              </h2>

              <p
                style={{
                  fontSize: 10,
                  opacity: 0.6,
                  margin: "4px 0 0 0",
                  color: "#94a3b8",
                }}
              >
                Inventory System
              </p>
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <nav
          style={{
            flex: 1,
            padding: isCollapsed ? "0 8px" : "0 16px",
          }}
        >
          <div style={{ marginBottom: 28 }}>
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
                Main Menu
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
                  padding: isCollapsed ? "10px" : "10px 12px",
                  margin: "4px 0",
                  borderRadius: 10,
                  textDecoration: "none",
                  color: isActive ? "#e68a5e" : "rgba(226,232,240,0.7)",
                  background: isActive
                    ? "rgba(230,138,94,0.12)"
                    : "transparent",
                  transition: "all 0.2s ease",
                  borderLeft: isActive
                    ? "3px solid #e68a5e"
                    : "3px solid transparent",
                })}
                title={isCollapsed ? item.label : ""}
              >
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                {!isCollapsed && (
                  <span style={{ fontSize: 13 }}>{item.label}</span>
                )}
              </NavLink>
            ))}

            {/* ✅ USERS DROPDOWN - ONLY FOR HOSPITAL_ADMIN */}
            {role === "HOSPITAL_ADMIN" && (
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
                    color: "rgba(226,232,240,0.7)",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <FaUsers />
                    {!isCollapsed && <span>Users</span>}
                  </div>

                  {!isCollapsed &&
                    (isUsersOpen ? (
                      <FaChevronUp size={12} />
                    ) : (
                      <FaChevronDown size={12} />
                    ))}
                </div>

                {/* SUB MENU */}
                {isUsersOpen && !isCollapsed && (
                  <div style={{ marginLeft: 30 }}>
                    <NavLink to="/users/medical-Admin" style={subItemStyle}>
                      Medical Admin
                    </NavLink>
                    <NavLink
                      to="/users/medical-superintendent"
                      style={subItemStyle}
                    >
                      Medical Superintendent
                    </NavLink>
                    <NavLink to="/users/store-manager" style={subItemStyle}>
                      Store Manager
                    </NavLink>
                    <NavLink to="/users/pharmacist" style={subItemStyle}>
                      Pharmacist
                    </NavLink>
                    <NavLink to="/users/auditor" style={subItemStyle}>
                      Auditor
                    </NavLink>
                  </div>
                )}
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

        {/* Footer */}
        {!isCollapsed && (
          <div
            style={{
              padding: "20px",
              borderTop: "1px solid rgba(230,138,94,0.08)",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                borderRadius: 10,
                padding: "10px",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: 10,
                  opacity: 0.5,
                  margin: 0,
                  color: "#94a3b8",
                }}
              >
                Version 2.0.0
              </p>
              <p
                style={{
                  fontSize: 9,
                  opacity: 0.3,
                  margin: "4px 0 0 0",
                  color: "#94a3b8",
                }}
              >
                © 2024 MediciTrack
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Content margin */}
      <div
        style={{
          marginLeft: isCollapsed ? 80 : 260,
          transition: "margin-left 0.3s ease",
        }}
      />

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        style={{
          position: "fixed",
          left: isCollapsed ? 80 : 260,
          top: "50%",
          transform: "translateY(-50%)",
          width: 30,
          height: 60,
          backgroundColor: "#e68a5e",
          border: "none",
          borderRadius: "0 8px 8px 0",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: 16,
          zIndex: 1000,
          transition: "left 0.3s ease, background 0.2s",
          boxShadow: "2px 0 10px rgba(0,0,0,0.2)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#e89b6e";
          e.currentTarget.style.width = "35px";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#e68a5e";
          e.currentTarget.style.width = "30px";
        }}
      >
        {isCollapsed ? (
          <FaChevronRight size={18} />
        ) : (
          <FaChevronLeft size={18} />
        )}
      </button>
    </div>
  );
}

export default Sidebar;
