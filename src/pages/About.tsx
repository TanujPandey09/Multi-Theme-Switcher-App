import React from 'react';
import { Users, Target, Award, Lightbulb } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { currentTheme } = useTheme();

  const getThemeClasses = () => {
    switch (currentTheme) {
      case 'theme1':
        return {
          container: 'max-w-3xl mx-auto px-4 py-16 font-sans',
          title: 'text-4xl font-bold text-gray-800 text-center mb-10 slide-up',
          subtitle: 'text-lg text-gray-600 text-center mb-12 fade-in-up',
          section: 'mb-16',
          sectionTitle: 'text-2xl font-semibold text-gray-800 mb-6',
          text: 'text-base text-gray-700 leading-relaxed mb-6 fade-in-up',
          grid: 'flex flex-col gap-6',
          card: 'bg-white border border-gray-200 p-6 rounded-xl text-left shadow-sm',
          cardIcon: 'h-10 w-10 text-blue-500 mb-4',
          cardTitle: 'text-xl font-semibold text-gray-900 mb-2',
          cardText: 'text-gray-700 text-base',
        };

      case 'theme2':
        return {
          container: 'max-w-7xl mx-auto grid md:grid-cols-4 gap-10 px-6 py-16 font-serif',
          title: 'text-5xl font-bold bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent mb-8 col-span-full slide-up',
          subtitle: 'text-lg text-gray-300 col-span-full text-center mb-12 fade-in-up',
          section: 'md:col-span-3 mb-16',
          sectionTitle: 'text-3xl font-bold bg-gradient-to-r from-gray-100 to-amber-200 bg-clip-text text-transparent mb-6',
          text: 'text-base text-gray-300 leading-relaxed mb-6 fade-in-up',
          grid: 'grid grid-cols-1 sm:grid-cols-2 gap-8',
          card: 'bg-gray-900 border border-gray-700 p-8 rounded-xl text-white shadow-lg hover:shadow-amber-400/20 transition-all',
          cardIcon: 'h-12 w-12 text-amber-400 mb-4',
          cardTitle: 'text-2xl font-bold text-white mb-2',
          cardText: 'text-gray-300 text-base',
        };

      case 'theme3':
        return {
          container: 'max-w-6xl mx-auto px-4 py-16 font-pacifico',
          title: 'text-6xl font-bold text-center text-transparent bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text mb-12 slide-up',
          subtitle: 'text-xl text-purple-700 text-center mb-12 fade-in-up',
          section: 'mb-16',
          sectionTitle: 'text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-6',
          text: 'text-lg text-purple-600 mb-6 leading-relaxed fade-in-up',
          grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
          card: 'bg-pink-100 border-2 border-purple-200 p-6 rounded-3xl shadow-md hover:shadow-xl transition-all',
          cardIcon: 'h-12 w-12 text-purple-500 mb-4',
          cardTitle: 'text-xl text-purple-800 font-bold mb-2',
          cardText: 'text-purple-600 text-base',
        };

      default:
        return {};
    }
  };

  const themeClasses = getThemeClasses();

  const values = [
    { icon: Users, title: 'User-Centric Design', description: 'We prioritize user experience and accessibility in every design decision we make.' },
    { icon: Target, title: 'Purpose-Driven', description: 'Every feature and design element serves a specific purpose to enhance user interaction.' },
    { icon: Award, title: 'Quality Excellence', description: 'We maintain the highest standards of code quality and design aesthetics.' },
    { icon: Lightbulb, title: 'Innovation', description: 'We constantly explore new technologies and design patterns to stay ahead.' }
  ];

  return (
    <div className={themeClasses.container}>
      <h1 className={themeClasses.title}>About Our Mission</h1>
      <p className={themeClasses.subtitle}>
        We're passionate about creating beautiful, functional, and accessible web applications that adapt to user preferences.
      </p>

      <section className={themeClasses.section}>
        <h2 className={themeClasses.sectionTitle}>Our Story</h2>
        <p className={themeClasses.text}>
          The Multi-Theme Switcher App was born from the idea that users should have control over their digital experience.
        </p>
        <p className={themeClasses.text}>
          This project demonstrates advanced React patterns, TypeScript integration, and cutting-edge web development practices.
        </p>
      </section>

      <section className={themeClasses.section}>
        <h2 className={themeClasses.sectionTitle}>Our Values</h2>
        <div className={themeClasses.grid}>
          {values.map((value, index) => (
            <div key={index} className={themeClasses.card}>
              <value.icon className={themeClasses.cardIcon} />
              <h3 className={themeClasses.cardTitle}>{value.title}</h3>
              <p className={themeClasses.cardText}>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={themeClasses.section}>
        <h2 className={themeClasses.sectionTitle}>Technology Stack</h2>
        <p className={themeClasses.text}>
          Built with React, TypeScript, Tailwind CSS, and React Router. We use Context API for theme management and localStorage for persistence.
        </p>
        <p className={themeClasses.text}>
          Responsive design, animations, and modern UX practices are implemented across all themes.
        </p>
      </section>
    </div>
  );
};

export default About;
