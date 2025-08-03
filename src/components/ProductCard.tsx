import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currentTheme } = useTheme();

  const getThemeClasses = () => {
    switch (currentTheme) {
      case 'theme1':
        return {
          card: 'bg-white/90 backdrop-blur-sm border border-gray-200/50 hover:shadow-2xl hover:shadow-blue-500/10 rounded-3xl overflow-hidden group',
          title: 'text-gray-900 font-bold group-hover:text-blue-600',
          price: 'text-blue-600 font-extrabold text-3xl',
          description: 'text-gray-600 leading-relaxed',
          button: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl',
          rating: 'text-yellow-500 drop-shadow-sm'
        };
      case 'theme2':
        return {
          card: 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 hover:shadow-2xl hover:shadow-amber-500/20 rounded-3xl overflow-hidden group backdrop-blur-sm',
          title: 'text-gray-100 font-bold group-hover:text-amber-300 font-serif',
          price: 'text-amber-400 font-extrabold text-3xl drop-shadow-lg',
          description: 'text-gray-300 leading-relaxed',
          button: 'bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black shadow-lg hover:shadow-xl',
          rating: 'text-yellow-400 drop-shadow-sm'
        };
      case 'theme3':
        return {
          card: 'bg-white/95 backdrop-blur-md border-2 border-purple-200/50 hover:border-pink-300/50 hover:shadow-2xl hover:shadow-purple-500/20 rounded-3xl overflow-hidden group',
          title: 'text-purple-800 font-bold group-hover:text-pink-600',
          price: 'text-pink-600 font-extrabold text-3xl drop-shadow-lg',
          description: 'text-purple-600 leading-relaxed',
          button: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white shadow-lg hover:shadow-xl',
          rating: 'text-yellow-500 drop-shadow-sm'
        };
      default:
        return {};
    }
  };

  const themeClasses = getThemeClasses();

  return (
   <div className={`p-2 sm:p-4 transition-all duration-500 scale-hover ${themeClasses.card}`}>
  <div className="aspect-square w-full mb-4 overflow-hidden rounded-xl bg-gray-200 group-hover:scale-105 transition-transform duration-500">
    <img
      src={product.image}
      alt={product.title}
      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
    />
  </div>

  <div className="flex items-center mb-3">
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.floor(product.rating.rate) ? themeClasses.rating : 'text-gray-300'} fill-current transition-colors duration-300`}
        />
      ))}
    </div>
    <span className="ml-2 text-xs text-gray-500 font-medium">({product.rating.count})</span>
  </div>

  <h3 className={`text-base mb-2 line-clamp-1 transition-colors duration-300 ${themeClasses.title}`}>
    {product.title}
  </h3>

  <p className={`text-xs mb-4 line-clamp-2 transition-colors duration-300 ${themeClasses.description}`}>
    {product.description}
  </p>

  <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
    <span className={`text-xl transition-colors duration-300 ${themeClasses.price}`}>
      ${product.price}
    </span>
    <button className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 font-semibold text-xs ${themeClasses.button}`}>
      <ShoppingCart className="h-4 w-4" />
      <span>Add</span>
    </button>
  </div>
</div>

  );
};

export default ProductCard;