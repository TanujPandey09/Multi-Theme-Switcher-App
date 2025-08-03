import React from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeType } from '../types';

interface DarkThemeHeaderProps {
  onMenuClick: () => void;
}

const DarkThemeHeader: React.FC<DarkThemeHeaderProps> = ({ onMenuClick }) => {
  const { currentTheme, setTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const handleThemeChange = (theme: ThemeType) => {
    setTheme(theme);
    setIsDropdownOpen(false);
  };

  const getThemeLabel = (theme: ThemeType) => {
    switch (theme) {
      case 'theme1': return 'Minimalist';
      case 'theme2': return 'Dark Professional';
      case 'theme3': return 'Colorful Creative';
      default: return 'Theme';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 z-30 bg-gray-800/95 backdrop-blur-sm border-b border-gray-700 text-gray-100">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden text-gray-300 hover:text-amber-400 transition-colors duration-300"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Page title - will be updated based on current page */}
          <div className="flex-1 lg:flex-none">
            <h1 className="text-xl font-bold text-gray-100 font-serif lg:hidden">
              ThemeSwitcher
            </h1>
          </div>

          {/* Theme Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 text-gray-300 hover:text-amber-400"
            >
              <span className="text-sm font-medium font-serif">{getThemeLabel(currentTheme)}</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg transition-all duration-200 bg-gray-800 border border-gray-600 text-gray-100">
                <div className="py-1">
                  <button
                    onClick={() => handleThemeChange('theme1')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-200 hover:bg-gray-700 font-serif ${currentTheme === 'theme1' ? 'font-bold text-amber-400' : ''}`}
                  >
                    Minimalist Theme
                  </button>
                  <button
                    onClick={() => handleThemeChange('theme2')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-200 hover:bg-gray-700 font-serif ${currentTheme === 'theme2' ? 'font-bold text-amber-400' : ''}`}
                  >
                    Dark Professional
                  </button>
                  <button
                    onClick={() => handleThemeChange('theme3')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-200 hover:bg-gray-700 font-serif ${currentTheme === 'theme3' ? 'font-bold text-amber-400' : ''}`}
                  >
                    Colorful Creative
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DarkThemeHeader;