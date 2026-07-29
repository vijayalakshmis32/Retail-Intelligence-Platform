import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

// Icons
import {
  FaStore,
  FaUserCircle,
  FaBell,
  FaPalette,
  FaShieldAlt,
  FaInfoCircle,
  FaCamera,
  FaLock,
  FaKey,
  FaHistory,
  FaTrashAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Settings() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "profile";

  // Form State Placeholders
  const [storeInfo, setStoreInfo] = useState({
    storeName: "RetailHub Mysuru",
    ownerName: "John Doe",
    email: "store@retailhub.com",
    phone: "+91 9876543210",
    address: "123 Jayalakshmipuram, Mysuru, KA",
    currency: "₹",
    timezone: "IST (UTC+5:30)",
  });

  const [notifications, setNotifications] = useState({
    lowStock: true,
    dailySummary: true,
    weeklyReport: false,
    monthlyReport: true,
    emailAlerts: true,
    inAppAlerts: true,
  });

  const [theme, setTheme] = useState("dark");

  return (
    <div className="ml-64 bg-[#0f172a] min-h-screen text-slate-100 p-8 flex flex-col justify-start">
      <main className="max-w-5xl w-full mx-auto">
        
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white tracking-wide">Settings</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage your store configurations and application preferences.
          </p>
        </div>

        {/* Active Tab Panel Card */}
        <div className="bg-[#1e293b] p-8 rounded-2xl border border-slate-800 shadow-2xl">
          
          {/* 1. STORE INFO */}
          {activeTab === "store" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaStore className="text-blue-500" /> Store Details
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Configure store credentials and regional settings.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Store Name</label>
                  <input
                    type="text"
                    value={storeInfo.storeName}
                    onChange={(e) => setStoreInfo({ ...storeInfo, storeName: e.target.value })}
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Owner Name</label>
                  <input
                    type="text"
                    value={storeInfo.ownerName}
                    onChange={(e) => setStoreInfo({ ...storeInfo, ownerName: e.target.value })}
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Currency</label>
                  <select
                    value={storeInfo.currency}
                    onChange={(e) => setStoreInfo({ ...storeInfo, currency: e.target.value })}
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="₹">₹ (INR - Rupee)</option>
                    <option value="$">$ (USD - Dollar)</option>
                    <option value="€">€ (EUR - Euro)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Time Zone</label>
                  <input
                    type="text"
                    value={storeInfo.timezone}
                    onChange={(e) => setStoreInfo({ ...storeInfo, timezone: e.target.value })}
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-blue-600/20">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* 2. USER PROFILE */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaUserCircle className="text-blue-500" /> Account Profile
                </h2>
                <p className="text-xs text-slate-400 mt-1">Manage personal user details.</p>
              </div>

              <div className="flex items-center gap-5 p-4 bg-[#0f172a] rounded-xl border border-slate-800">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center font-extrabold text-xl text-white shadow-md">
                  JD
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">John Doe</h4>
                  <p className="text-xs text-slate-400">System Administrator</p>
                  <button className="mt-2 text-xs text-blue-400 hover:underline flex items-center gap-1">
                    <FaCamera /> Change Picture
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    defaultValue="admin@retailhub.com"
                    className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="p-4 bg-[#0f172a] rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                    <FaLock className="text-emerald-500 text-xs" /> Two-Factor Authentication (2FA)
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">Secure account with TOTP verification.</p>
                </div>
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
                  Enable 2FA
                </button>
              </div>
            </div>
          )}

          {/* 3. NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaBell className="text-blue-500" /> Notification Preferences
                </h2>
                <p className="text-xs text-slate-400 mt-1">Configure alert thresholds and daily reports.</p>
              </div>

              <div className="space-y-3">
                {[
                  { key: "lowStock", title: "Low Stock Alerts", desc: "Alert when inventory drops below safety limits." },
                  { key: "dailySummary", title: "Daily Sales Summary", desc: "Automated daily recap email." },
                  { key: "weeklyReport", title: "Weekly Executive Report", desc: "Weekly analytics summary." },
                  { key: "monthlyReport", title: "Monthly Performance Report", desc: "Monthly revenue statements." },
                ].map(({ key, title, desc }) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-[#0f172a] rounded-xl border border-slate-800">
                    <div>
                      <p className="text-sm font-semibold text-slate-200">{title}</p>
                      <p className="text-xs text-slate-400">{desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications[key]}
                        onChange={() => setNotifications({ ...notifications, [key]: !notifications[key] })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. APPEARANCE */}
          {activeTab === "appearance" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaPalette className="text-blue-500" /> Appearance & Theme Mode
                </h2>
                <p className="text-xs text-slate-400 mt-1">Select visual style for your RetailHub dashboard.</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: "dark", label: "Dark Mode" },
                  { id: "light", label: "Light Mode" },
                  { id: "system", label: "System Default" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTheme(item.id)}
                    className={`p-4 rounded-xl border text-sm font-semibold transition ${
                      theme === item.id
                        ? "bg-blue-600/10 border-blue-500 text-blue-400"
                        : "bg-[#0f172a] border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5. SECURITY */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaShieldAlt className="text-blue-500" /> Password & Security
                </h2>
                <p className="text-xs text-slate-400 mt-1">Manage passwords and active login sessions.</p>
              </div>

              <div className="p-5 bg-[#0f172a] rounded-xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <FaKey className="text-yellow-500" /> Update Password
                </h3>
                <input
                  type="password"
                  placeholder="Current Password"
                  className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                />
                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition"
                />
                <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
                  Update Password
                </button>
              </div>

              <button className="w-full flex items-center justify-between p-4 bg-[#0f172a] rounded-xl border border-slate-800 text-left hover:bg-slate-800/50 transition">
                <div className="flex items-center gap-3">
                  <FaHistory className="text-slate-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">Active Sessions & Login History</p>
                    <p className="text-xs text-slate-400">View logged-in devices and access logs.</p>
                  </div>
                </div>
                <FaExternalLinkAlt className="text-xs text-slate-500" />
              </button>
            </div>
          )}

          {/* 6. ABOUT */}
          {activeTab === "about" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaInfoCircle className="text-blue-500" /> About System
                </h2>
                <p className="text-xs text-slate-400 mt-1">System release details and support resources.</p>
              </div>

              <div className="p-5 bg-[#0f172a] rounded-xl border border-slate-800 space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Application Name</span>
                  <span className="font-semibold text-white">RetailHub ERP</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Version</span>
                  <span className="font-semibold text-blue-400">v1.0.0 (Enterprise)</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}