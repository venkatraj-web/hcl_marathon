import React from 'react';
import { Link } from 'react-router-dom';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, activePage, onNavigate, onLogout }) => {
  const menuItems = role === UserRole.PATIENT 
    ? [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'profile', label: 'My Profile' },
        { id: 'goals', label: 'Wellness Goals' },
        { id: 'messages', label: 'Messages' },
      ]
    : [
        { id: 'dashboard', label: 'Provider Dashboard' },
        { id: 'patients', label: 'My Patients' },
        { id: 'messages', label: 'Messages' },
      ];

  return (
    <div className="w-64 bg-sky-600 text-white h-screen flex flex-col fixed left-0 top-0 shadow-xl z-20">
      <div className="p-6 border-b border-sky-500">
        <Link to="/" className="block group">
          <h1 className="text-2xl font-bold tracking-tight group-hover:text-sky-100 transition-colors">Health<span className="text-sky-200">Portal</span></h1>
          <p className="text-xs text-sky-100 mt-1 uppercase tracking-wider flex items-center gap-1">
            {role} <span className="opacity-60">↗ Home</span>
          </p>
        </Link>
      </div>
      
      <nav className="flex-1 py-6">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full text-left px-6 py-3 transition-colors duration-200 flex items-center space-x-3
                  ${activePage === item.id 
                    ? 'bg-sky-700 border-l-4 border-white font-medium' 
                    : 'hover:bg-sky-500 border-l-4 border-transparent text-sky-100 hover:text-white'
                  }`}
              >
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-sky-500">
        <button 
          onClick={onLogout}
          className="w-full px-4 py-2 bg-sky-700 hover:bg-sky-800 rounded text-sm font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
};