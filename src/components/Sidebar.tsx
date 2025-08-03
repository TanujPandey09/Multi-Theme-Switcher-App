import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Mail, Package, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navigationItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/about', icon: User, label: 'About' },
    { path: '/contact', icon: Mail, label: 'Contact' }
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 border-r border-gray-700/50 z-50 transform transition-all duration-500 shadow-2xl shadow-black/50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50 bg-gradient-to-r from-amber-600/10 to-amber-400/10">
          <div className="flex items-center space-x-2">
            <Package className="h-8 w-8 text-amber-400 drop-shadow-lg floating-animation" />
            <span className="text-xl font-bold text-amber-400 font-serif drop-shadow-lg">ThemeSwitcher</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-90"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-8 px-2">
          <div className="px-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-6 font-serif opacity-75">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center space-x-3 px-4 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                      location.pathname === item.path
                        ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-black font-bold shadow-lg shadow-amber-500/30 scale-105'
                        : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-700 hover:text-amber-400 hover:scale-105 hover:shadow-lg'
                    }`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ${location.pathname === item.path ? 'scale-110' : 'group-hover:scale-110'}`} />
                    <span className="font-serif font-medium">{item.label}</span>
                    {location.pathname === item.path && (
                      <div className="absolute right-2 w-2 h-2 bg-black rounded-full animate-pulse"></div>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700/50 bg-gradient-to-t from-gray-900 to-transparent">
          <div className="text-center">
            <p className="text-xs text-gray-400 font-serif opacity-75">
              © 2025 Hipster
            </p>
            <p className="text-xs text-gray-500 mt-1 opacity-60">
              Dark Professional Theme
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;