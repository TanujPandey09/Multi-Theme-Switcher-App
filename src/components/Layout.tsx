import React, { ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';
import Header from './Header';
import Sidebar from './Sidebar';
import DarkThemeHeader from './DarkThemeHeader';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const getThemeClasses = () => {
    switch (currentTheme) {
      case 'theme1':
        return {
          background: 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100',
          font: 'font-sans'
        };
      case 'theme2':
        return {
          background: 'bg-gradient-to-br from-gray-900 via-slate-900 to-black',
          font: 'font-serif'
        };
      case 'theme3':
        return {
          background: 'bg-gradient-to-br from-pink-50 via-purple-50 via-indigo-50 to-cyan-50',
          font: 'font-mono'
        };
      default:
        return {
          background: 'bg-gray-50',
          font: 'font-sans'
        };
    }
  };

  const themeClasses = getThemeClasses();

  // Dark theme layout with sidebar
  if (currentTheme === 'theme2') {
    return (
      <div className={`min-h-screen transition-all duration-700 ${themeClasses.background} ${themeClasses.font} relative overflow-hidden`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <DarkThemeHeader onMenuClick={toggleSidebar} />
        <main className="lg:ml-64 pt-16 relative z-10">
          <div className="p-4 sm:p-6 lg:p-8 fade-in-up">
            {children}
          </div>
        </main>
      </div>
    );
  }

  // Default layout for other themes
  return (
    <div className={`min-h-screen transition-all duration-700 ${themeClasses.background} ${themeClasses.font} relative overflow-hidden`}>
      {/* Animated background elements */}
      {currentTheme === 'theme1' && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
        </div>
      )}
      {currentTheme === 'theme3' && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl floating-animation"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl floating-animation" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-200/20 rounded-full blur-3xl floating-animation" style={{animationDelay: '4s'}}></div>
        </div>
      )}
      <Header onMenuClick={toggleSidebar} />
      <main className="pt-16 relative z-10 fade-in-up">
        {children}
      </main>
    </div>
  );
};

export default Layout;