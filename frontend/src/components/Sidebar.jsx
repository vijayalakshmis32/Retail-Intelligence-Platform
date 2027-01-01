import React, { useState } from "react";
import { FaHome, FaBox, FaShoppingCart, FaUsers, FaCog, FaChevronDown } from "react-icons/fa";
import { FaBarcode, FaMoneyBillTrendUp } from "react-icons/fa6";
import { NavLink, useNavigate, useLocation } from "react-router-dom";

const menu = [
  { title: "Dashboard", path: "/", icon: <FaHome /> },
  { title: "Stocks", path: "/stocks", icon: <FaBox /> },
  { title: "Sales", path: "/sales", icon: <FaBarcode /> },
  { title: "Analytics", path: "/analytics", icon: <FaMoneyBillTrendUp /> },
];

const settingsSubMenu = [
  { title: "Store Info", key: "store" },
  { title: "User Profile", key: "profile" },
  { title: "Notifications", key: "notifications" },
  { title: "Appearance", key: "appearance" },
  { title: "Security & Auth", key: "security" },
  { title: "About App", key: "about" },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(
    location.pathname.startsWith("/settings")
  );

  const handleSubTabClick = (key) => {
    navigate(`/settings?tab=${key}`);
  };

  return (
    <aside className="w-64 h-screen bg-slate-900 text-white fixed top-0 left-0 flex flex-col justify-between z-50">
      <div>
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold tracking-wide">RetailHub</h1>
        </div>

        <nav className="mt-4">
          {menu.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3.5 transition font-medium ${
                  isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              {item.icon}
              <span>{item.title}</span>
            </NavLink>
          ))}

          {/* Expandable Settings Dropdown Item */}
          <div>
            <button
              onClick={() => {
                setIsSettingsOpen(!isSettingsOpen);
                if (!location.pathname.startsWith("/settings")) {
                  navigate("/settings?tab=profile");
                }
              }}
              className={`w-full flex items-center justify-between px-6 py-3.5 transition font-medium ${
                location.pathname.startsWith("/settings")
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3">
                <FaCog />
                <span>Settings</span>
              </div>
              <FaChevronDown
                className={`text-xs transition-transform duration-200 ${
                  isSettingsOpen ? "rotate-180 text-blue-400" : "text-slate-500"
                }`}
              />
            </button>

            {/* Dropdown Sub-Items */}
            {isSettingsOpen && (
              <div className="bg-slate-950/60 py-1 border-l-2 border-blue-600 ml-6 my-1">
                {settingsSubMenu.map((subItem) => {
                  const currentQuery = new URLSearchParams(location.search).get("tab") || "profile";
                  const isSubActive = location.pathname.startsWith("/settings") && currentQuery === subItem.key;

                  return (
                    <button
                      key={subItem.key}
                      onClick={() => handleSubTabClick(subItem.key)}
                      className={`w-full text-left pl-6 pr-4 py-2 text-xs font-medium transition ${
                        isSubActive
                          ? "text-blue-400 font-bold bg-blue-950/30"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/40"
                      }`}
                    >
                      {subItem.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;