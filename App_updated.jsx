import { useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { Menu, X } from 'lucide-react';

// Import components
import Dashboard from "@/pages/Dashboard";
import Mandanten from "@/pages/Mandanten";
import Akten from "@/pages/Akten";
import Belgeler from "@/pages/Belgeler";
import Reports from "@/pages/Reports";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Mandanten (CRM)', path: '/mandanten', icon: '👥' },
    { name: 'Akten (Cases)', path: '/akten', icon: '📁' },
    { name: 'Belgeler (Docs)', path: '/belgeler', icon: '📄' },
    { name: 'Reports', path: '/reports', icon: '📈' }
  ];

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-blue-700 to-blue-900 text-white transition-all duration-300 shadow-lg`}>
          <div className="p-6 border-b border-blue-600">
            <div className="flex items-center justify-between">
              <h1 className={`font-bold text-2xl ${!sidebarOpen && 'hidden'}`}>⚖️ LexAuto</h1>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-blue-600 rounded transition"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <nav className="mt-8 space-y-2 px-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-blue-600 transition text-white"
              >
                <span className="text-xl">{item.icon}</span>
                <span className={`${!sidebarOpen && 'hidden'}`}>{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/mandanten" element={<Mandanten />} />
            <Route path="/akten" element={<Akten />} />
            <Route path="/belgeler" element={<Belgeler />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
