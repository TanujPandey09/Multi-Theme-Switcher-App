import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Package, Menu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeType } from '../types';

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { currentTheme, setTheme } = useTheme();
  const location = useLocation();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const getThemeClasses = () => {
    switch (currentTheme) {
      case 'theme1':
        return {
          header: 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 text-gray-800 shadow-lg shadow-blue-500/5',
          brand: 'text-blue-600 font-bold text-xl hover:text-blue-700 transform hover:scale-105 transition-all duration-300',
          nav: 'text-gray-600 hover:text-blue-600 font-medium transition-all duration-300 px-3 py-2 rounded-lg',
          navActive: 'text-blue-600 font-semibold',
          dropdown: 'bg-white/95 backdrop-blur-xl border border-gray-200/50 text-gray-800 shadow-xl rounded-xl',
          dropdownItem: 'hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-all duration-200',
          mobileNavActive: 'text-blue-700 font-semibold',
        };
      case 'theme2':
        return {
          header: 'bg-gray-900/90 backdrop-blur-xl border-b border-gray-700/50 text-gray-100 shadow-2xl shadow-amber-500/10',
          brand: 'text-amber-400 font-bold text-xl hover:text-amber-300 transform hover:scale-105 transition-all duration-300',
          nav: 'text-gray-300 hover:text-amber-400 font-medium transition-all duration-300 px-3 py-2 rounded-lg',
          navActive: 'text-amber-400 font-semibold',
          dropdown: 'bg-gray-800/95 backdrop-blur-xl border border-gray-600/50 text-gray-100 shadow-2xl rounded-xl',
          dropdownItem: 'hover:bg-gray-700 hover:text-amber-300 rounded-lg mx-1 transition-all duration-200',
          mobileNavActive: 'text-amber-300 font-semibold',
        };
      case 'theme3':
        return {
          header: 'bg-gradient-to-r from-pink-500/90 via-purple-600/90 to-indigo-600/90 backdrop-blur-xl text-white shadow-2xl shadow-purple-500/20',
          brand: 'text-yellow-300 font-bold text-xl hover:text-yellow-200 transform hover:scale-105 transition-all duration-300 drop-shadow-lg',
          nav: 'text-pink-100 hover:text-yellow-300 font-medium transition-all duration-300 px-3 py-2 rounded-lg',
          navActive: 'text-yellow-300 font-semibold',
          dropdown: 'bg-purple-800/95 backdrop-blur-xl border border-purple-500/50 text-white shadow-2xl rounded-xl',
          dropdownItem: 'hover:bg-purple-600 hover:text-yellow-200 rounded-lg transition-all duration-200',
          mobileNavActive: 'text-yellow-300 font-semibold',
        };
      default:
        return {};
    }
  };

  const themeClasses = getThemeClasses();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !(dropdownRef.current as any).contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (currentTheme === 'theme2') return null;

  const handleThemeChange = (theme: ThemeType) => {
    setTheme(theme);
    setIsDropdownOpen(false);
    setMobileMenuOpen(false); // close mobile menu too
  };

  const getThemeLabel = (theme: ThemeType) => {
    switch (theme) {
      case 'theme1': return 'Minimalist';
      case 'theme2': return 'Dark Professional';
      case 'theme3': return 'Colorful Creative';
      default: return 'Theme';
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${themeClasses.header}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className={`flex items-center space-x-2 ${themeClasses.brand}`}>
            <Package className="h-8 w-8 drop-shadow-lg" />
            <span className="drop-shadow-lg">Multi-Theme Switcher</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden transition-all duration-300 hover:scale-110 ${themeClasses.nav}`}
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-2">
            <Link 
              to="/" 
              className={`${themeClasses.nav} ${isActive('/') ? themeClasses.navActive : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`${themeClasses.nav} ${isActive('/about') ? themeClasses.navActive : ''}`}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`${themeClasses.nav} ${isActive('/contact') ? themeClasses.navActive : ''}`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${themeClasses.nav}`}
            >
              <span className="text-sm font-medium">{getThemeLabel(currentTheme)}</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className={`absolute right-0 mt-2 w-56 py-2 ${themeClasses.dropdown}`}>
                {['theme1', 'theme2', 'theme3'].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => handleThemeChange(theme as ThemeType)}
                    className={`block w-full text-left px-4 py-3 text-sm font-medium ${themeClasses.dropdownItem} ${
                      currentTheme === theme ? 'font-bold bg-opacity-20' : ''
                    }`}
                  >
                    {theme === 'theme1' && '✨ Minimalist Theme'}
                    {theme === 'theme2' && '🌙 Dark Professional'}
                    {theme === 'theme3' && '🎨 Colorful Creative'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden absolute top-16 left-0 right-0 px-6 py-4 z-40 ${themeClasses.dropdown}`}>
          <nav className="flex flex-col space-y-2">
            <Link 
              to="/" 
              className={`px-4 py-3 rounded-lg transition-all duration-200 ${themeClasses.dropdownItem} ${
                isActive('/') ? themeClasses.mobileNavActive : ''
              }`} 
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`px-4 py-3 rounded-lg transition-all duration-200 ${themeClasses.dropdownItem} ${
                isActive('/about') ? themeClasses.mobileNavActive : ''
              }`} 
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`px-4 py-3 rounded-lg transition-all duration-200 ${themeClasses.dropdownItem} ${
                isActive('/contact') ? themeClasses.mobileNavActive : ''
              }`} 
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <hr className="border-t my-4 opacity-50" />
            <p className="text-sm px-2 font-semibold opacity-70 mb-2">Switch Theme</p>
            {['theme1', 'theme2', 'theme3'].map((theme) => (
              <button
                key={theme}
                onClick={() => handleThemeChange(theme as ThemeType)}
                className={`text-left px-4 py-3 text-sm font-medium w-full rounded-lg transition-all duration-200 ${themeClasses.dropdownItem} ${
                  currentTheme === theme ? 'font-bold bg-opacity-20' : ''
                }`}
              >
                {theme === 'theme1' && '✨ Minimalist Theme'}
                {theme === 'theme2' && '🌙 Dark Professional'}
                {theme === 'theme3' && '🎨 Colorful Creative'}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;