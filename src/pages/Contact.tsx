import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Contact: React.FC = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const getThemeClasses = () => {
  switch (currentTheme) {
    case 'theme1':
      return {
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16',
        title: 'text-5xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-center mb-6 slide-up',
        subtitle: 'text-xl sm:text-2xl text-gray-600 text-center mb-20 max-w-4xl mx-auto leading-relaxed fade-in-up',
        card: 'bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl',
        contactCard: 'bg-white/90 p-6 sm:p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center',
        form: 'bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-xl border border-gray-100',
        input: 'w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg',
        textarea: 'w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 h-40 resize-none transition-all duration-300 text-lg',
        button: 'w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg',
        label: 'block text-lg font-bold text-gray-700 mb-3',
        icon: 'h-10 w-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300',
        contactTitle: 'text-lg font-semibold text-gray-900 mb-1',
        contactText: 'text-gray-600 text-sm',
        successMessage: 'bg-green-50 border-2 border-green-200 text-green-800 p-6 rounded-2xl mb-8 shadow-lg'
      };

    case 'theme2':
      return {
        container: 'max-w-7xl mx-auto py-16',
        title: 'text-5xl sm:text-6xl font-bold bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent text-center mb-6 font-serif slide-up drop-shadow-2xl',
        subtitle: 'text-xl sm:text-2xl text-gray-300 text-center mb-20 max-w-4xl mx-auto leading-relaxed fade-in-up',
        card: 'bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-10 rounded-3xl border border-gray-700/50 shadow-2xl',
        contactCard: 'bg-gradient-to-br from-gray-800 to-gray-900 p-6 sm:p-6 rounded-2xl border border-gray-700 hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center backdrop-blur-sm',
        form: 'bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-14 rounded-3xl border border-gray-700/50 shadow-2xl backdrop-blur-sm',
        input: 'w-full px-6 py-4 bg-gray-700/50 border-2 border-gray-600 rounded-2xl text-gray-100 focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 placeholder-gray-400 transition-all duration-300 text-lg backdrop-blur-sm',
        textarea: 'w-full px-6 py-4 bg-gray-700/50 border-2 border-gray-600 rounded-2xl text-gray-100 focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 h-40 resize-none placeholder-gray-400 transition-all duration-300 text-lg backdrop-blur-sm',
        button: 'w-full bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg',
        label: 'block text-lg font-bold text-gray-300 mb-3 font-serif',
        icon: 'h-10 w-10 text-amber-400 mb-4 group-hover:scale-110 transition-transform duration-300',
        contactTitle: 'text-lg font-semibold text-gray-100 mb-1',
        contactText: 'text-gray-400 text-sm',
        successMessage: 'bg-green-900/50 border-2 border-green-600 text-green-300 p-6 rounded-2xl mb-8 shadow-lg backdrop-blur-sm'
      };

    case 'theme3':
      return {
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16',
        title: 'text-5xl sm:text-6xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent text-center mb-6 font-mono slide-up drop-shadow-2xl',
        subtitle: 'text-xl sm:text-2xl text-purple-700 text-center mb-20 max-w-4xl mx-auto font-bold leading-relaxed fade-in-up',
        card: 'bg-white/95 backdrop-blur-md p-8 sm:p-10 rounded-3xl border-2 border-purple-200/50 shadow-2xl',
        contactCard: 'bg-white/95 p-6 sm:p-8 rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center',
        form: 'bg-white/95 backdrop-blur-md p-8 sm:p-10 rounded-3xl border-2 border-purple-200/50 shadow-2xl',
        input: 'w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-400 transition-all duration-300 text-lg',
        textarea: 'w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-400 h-40 resize-none transition-all duration-300 text-lg',
        button: 'w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg',
        label: 'block text-lg font-bold text-purple-800 mb-3',
        icon: 'h-10 w-10 text-pink-500 mb-4 group-hover:scale-110 transition-transform duration-300',
        contactTitle: 'text-lg font-semibold text-purple-900 mb-1',
        contactText: 'text-purple-600 text-sm',
        successMessage: 'bg-pink-50 border-2 border-pink-200 text-pink-800 p-6 rounded-2xl mb-8 shadow-lg'
      };

    default:
      return {};
  }
};


  const themeClasses = getThemeClasses();

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'hello@themeswitcher.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'San Francisco, CA'
    }
  ];

  return (
    <div className={currentTheme === 'theme2' ? 'max-w-7xl mx-auto py-12' : themeClasses.container}>
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className={`${themeClasses.title} leading-tight`}>
          Get In Touch
        </h1>
        <p className={`${themeClasses.subtitle} text-base sm:text-lg`}>
          We'd love to hear from you. Reach out for collaborations, feedback, or just say hi.
        </p>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Contact Information */}
        <div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 slide-up ${currentTheme === 'theme1' ? 'text-gray-900' : currentTheme === 'theme2' ? 'bg-gradient-to-r from-gray-100 to-amber-200 bg-clip-text text-transparent font-serif' : 'bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent'}`}>
            Contact Information
          </h2>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className={`${themeClasses.contactCard} p-6 sm:p-3.5 transition-all duration-300 hover:shadow-xl`}
                >
                  <info.icon className={`${themeClasses.icon} mb-2`} />
                  <h3 className={`${themeClasses.contactTitle} text-base sm:text-xl`}>{info.title}</h3>
                  <p className={`${themeClasses.contactText} text-sm sm:text-base`}>{info.content}</p>
                </div>

              ))}
            </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 slide-up ${currentTheme === 'theme1' ? 'text-gray-900' : currentTheme === 'theme2' ? 'bg-gradient-to-r from-gray-100 to-amber-200 bg-clip-text text-transparent font-serif' : 'bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent'}`}>
            Send Us a Message
          </h2>
          <form onSubmit={handleSubmit} className={`${themeClasses.form} fade-in-up`} style={{ animationDelay: '0.3s' }}>
            {isSubmitted && (
              <div className={`${themeClasses.successMessage} animate-pulse`}>
                <div className="flex items-center text-base sm:text-lg">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 mr-2" />
                  <span>Thanks! We'll get back to you shortly.</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className={themeClasses.label}>Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                  className={themeClasses.input}
                />
              </div>

              <div>
                <label htmlFor="email" className={themeClasses.label}>Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="john@example.com"
                  className={themeClasses.input}
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className={themeClasses.label}>Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Your message..."
                className={themeClasses.textarea}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitted}
              className={`${themeClasses.button} flex items-center justify-center gap-2`}
            >
              {isSubmitted ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Sent!
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Send Message
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Contact;