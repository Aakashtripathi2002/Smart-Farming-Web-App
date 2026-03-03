import { Link, useLocation } from 'react-router';
import { Menu, X, Sprout, Languages } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.crops, path: '/crops' },
    { name: t.nav.market, path: '/market' },
    { name: t.nav.weather, path: '/weather' },
    { name: t.nav.schemes, path: '/schemes' },
    { name: t.nav.recommendation, path: '/recommendation' },
    { name: t.nav.contact, path: '/contact' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-[#2E7D32] rounded-lg p-2">
              <Sprout className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-[#2E7D32]">
              KrishiMitra
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${ isActive(item.path)
                    ? 'bg-[#2E7D32] text-white'
                    : 'text-gray-700 hover:bg-green-50 hover:text-[#2E7D32]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Language Selector */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="ml-2 gap-2 border-[#2E7D32] text-[#2E7D32] hover:bg-green-50"
            >
              <Languages className="h-4 w-4" />
              <span>{language === 'en' ? 'हिं' : 'EN'}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="border-[#2E7D32] text-[#2E7D32]"
            >
              <Languages className="h-4 w-4" />
              <span className="ml-1">{language === 'en' ? 'हिं' : 'EN'}</span>
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-[#2E7D32] text-white'
                    : 'text-gray-700 hover:bg-green-50 hover:text-[#2E7D32]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}