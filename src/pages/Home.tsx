import React from 'react';
import { ArrowRight, Zap, Shield, Smartphone } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home: React.FC = () => {
  const { currentTheme } = useTheme();
  const { products, loading, error } = useProducts();

  const getThemeClasses = () => {
    switch (currentTheme) {
      case 'theme1':
        return {
          container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
          hero: 'text-center py-24 sm:py-20',
          title: 'text-4xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8 slide-up',
          subtitle: 'text-xl sm:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed fade-in-up',
          button: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-blue-500/25 pulse-glow',
          section: 'py-20 sm:py-24',
          sectionTitle: 'text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent text-center mb-16 slide-up',
          featureCard: 'bg-white/80 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 scale-hover group',
          featureIcon: 'h-14 w-14 text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300',
          featureTitle: 'text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300',
          featureText: 'text-gray-600 leading-relaxed',
          grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10'
        };
      case 'theme2':
        return {
          container: 'w-full px-4 sm:px-6 lg:px-8',
          hero: 'flex flex-col items-center justify-center text-left py-20 sm:py-32 lg:py-40 bg-gradient-to-br from-gray-900 to-black text-white',
          title: 'text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent mb-8 font-serif slide-up drop-shadow-2xl',
          subtitle: 'text-xl sm:text-2xl text-gray-300 mb-12 max-w-4xl leading-relaxed fade-in-up',
          button: 'bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black px-10 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-amber-500/30 pulse-glow',
          section: 'py-16 sm:py-24 px-4 sm:px-6 lg:px-8',
          sectionTitle: 'text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-100 to-amber-200 bg-clip-text text-transparent mb-16 font-serif text-left slide-up',
          featureCard: 'bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-7 rounded-3xl border border-gray-700/50 hover:border-amber-500/50 transition-all duration-500 shadow-2xl hover:shadow-amber-500/10 scale-hover group backdrop-blur-sm',
          featureIcon: 'h-14 w-14 text-amber-400 mb-6 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg',
          featureTitle: 'text-2xl font-bold text-gray-100 mb-4 font-serif group-hover:text-amber-300 transition-colors duration-300',
          featureText: 'text-gray-300 leading-relaxed',
          grid: 'grid grid-cols-1 md:grid-cols-2 gap-10'
        };
      case 'theme3':
        return {
          container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
          hero: 'text-center py-32',
          title: 'text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 via-indigo-500 to-cyan-500 bg-clip-text text-transparent mb-8 font-pacifico slide-up drop-shadow-2xl',
          subtitle: 'text-xl sm:text-2xl text-purple-700 mb-12 max-w-3xl mx-auto font-bold leading-relaxed fade-in-up',
          button: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white px-10 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-110 hover:shadow-2xl shadow-purple-500/30 pulse-glow',
          section: 'py-20 sm:py-24',
          sectionTitle: 'text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent text-center mb-16 font-pacifico slide-up',
          featureCard: 'bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-3xl border-2 border-purple-200/50 hover:border-pink-300/50 transition-all duration-500 shadow-2xl hover:shadow-purple-500/20 scale-hover group',
          featureIcon: 'h-14 w-14 text-pink-500 mb-6 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg',
          featureTitle: 'text-2xl font-bold text-purple-800 mb-4 group-hover:text-pink-600 transition-colors duration-300',
          featureText: 'text-purple-600 leading-relaxed',
          grid: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10'
        };
      default:
        return {};
    }
  };

  const themeClasses = getThemeClasses();

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance with modern React architecture and efficient rendering.'
    },
    {
      icon: Shield,
      title: 'Secure',
      description: 'Built with security best practices and TypeScript for type safety.'
    },
    {
      icon: Smartphone,
      title: 'Responsive',
      description: 'Perfect experience across all devices and screen sizes.'
    }
  ];

  return (
    <div className="transition-all duration-500">
      {/* Hero Section */}
      <section className={`${themeClasses.hero} relative overflow-hidden`}>
        <div className={themeClasses.container}>
          <h1 className={themeClasses.title}>Multi-Theme Switcher App</h1>
          <p className={themeClasses.subtitle}>
            Experience the power of dynamic theming with three completely different design systems.
            Switch between minimalist, professional, and creative themes with stunning animations.
          </p>
          <div className="fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button className={themeClasses.button}>
              Explore Themes
              <ArrowRight className="inline-block ml-3 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`${themeClasses.section} relative`}>
        <div className={themeClasses.container}>
          <h2 className={themeClasses.sectionTitle}>Why Choose Our App?</h2>
          <div className={themeClasses.grid}>
            {features.map((feature, index) => (
              <div
                key={index}
                className={`${themeClasses.featureCard} fade-in-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <feature.icon className={themeClasses.featureIcon} />
                <h3 className={themeClasses.featureTitle}>{feature.title}</h3>
                <p className={themeClasses.featureText}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className={`${themeClasses.section} relative`}>
        <div className={themeClasses.container}>
          <h2 className={themeClasses.sectionTitle}>Featured Products</h2>

          {loading && <LoadingSpinner />}

          {error && (
            <div className="text-center py-16">
              <p className="text-red-500 text-xl font-semibold bg-red-50 p-6 rounded-2xl inline-block">
                Error loading products: {error}
              </p>
            </div>
          )}

          {!loading && !error && (
            <div className={`${themeClasses.grid} fade-in-up`}>
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
