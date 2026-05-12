import React from "react";
import {
  LayoutDashboard,
  Building2,
  Pill,
  Boxes,
  ArrowLeftRight,
  Bell,
  FileText,
  Users,
  Settings,
} from "lucide-react";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Hospitals", icon: Building2 },
  { name: "Medicines", icon: Pill },
  { name: "Inventory", icon: Boxes },
  { name: "Transfers", icon: ArrowLeftRight },
  { name: "Alerts", icon: Bell },
  { name: "Reports", icon: FileText },
  { name: "Users", icon: Users },
  { name: "Settings", icon: Settings },
];

const DistrictSidebar = () => {
  return (
    <div className="h-screen w-64 bg-[#0f172a] text-white p-5">
      {/* Logo */}
      <h1 className="text-xl font-bold mb-10">MediTrack</h1>

      {/* Menu */}
      <div className="space-y-3">
        {menu.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 cursor-pointer transition"
          >
            <item.icon size={18} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DistrictSidebar;
