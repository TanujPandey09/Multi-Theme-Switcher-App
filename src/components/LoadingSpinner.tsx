import React from 'react';
import { useTheme } from '../context/ThemeContext';

const LoadingSpinner: React.FC = () => {
  const { currentTheme } = useTheme();

  const getSpinnerColor = () => {
    switch (currentTheme) {
      case 'theme1':
        return 'border-blue-600 shadow-lg shadow-blue-500/25';
      case 'theme2':
        return 'border-amber-400 shadow-lg shadow-amber-500/25';
      case 'theme3':
        return 'border-pink-500 shadow-lg shadow-pink-500/25';
      default:
        return 'border-blue-600 shadow-lg shadow-blue-500/25';
    }
  };

  const getBackgroundColor = () => {
    switch (currentTheme) {
      case 'theme1':
        return 'bg-blue-50';
      case 'theme2':
        return 'bg-gray-800/50';
      case 'theme3':
        return 'bg-purple-50';
      default:
        return 'bg-blue-50';
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center py-16 ${getBackgroundColor()} rounded-3xl mx-4`}>
      <div className={`animate-spin rounded-full h-16 w-16 border-b-4 ${getSpinnerColor()}`}></div>
      <p className={`mt-6 text-lg font-semibold ${currentTheme === 'theme2' ? 'text-gray-300' : currentTheme === 'theme3' ? 'text-purple-600' : 'text-gray-600'}`}>
        Loading amazing products...
      </p>
    </div>
  );
};

export default LoadingSpinner;