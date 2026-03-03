import { Link } from 'react-router';
import { ArrowRight, Sprout, CloudSun, TrendingUp, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function HeroSection() {
  const { t, language } = useLanguage();
  
  return (
    <div className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 animate-pulse">
          <Sprout className="h-32 w-32 text-[#2E7D32]" />
        </div>
        <div className="absolute bottom-10 right-10 animate-pulse delay-75">
          <Sprout className="h-40 w-40 text-[#2E7D32]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <div className="inline-block bg-green-100 text-[#2E7D32] px-4 py-2 rounded-full font-medium mb-6 shadow-sm">
              🌾 {t.home.hero.title}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {language === 'en' ? (
                <>Welcome to <span className="text-[#2E7D32]">KrishiMitra</span></>
              ) : (
                <><span className="text-[#2E7D32]">कृषिमित्र</span> में आपका स्वागत है</>
              )}
            </h1>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              {t.home.hero.subtitle}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                to="/recommendation"
                className="inline-flex items-center gap-2 bg-[#2E7D32] text-white px-6 py-3 rounded-xl hover:bg-[#1b5e20] transition-all duration-300 shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 hover:-translate-y-0.5"
              >
                {t.home.hero.ctaSecondary}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/crops"
                className="inline-flex items-center gap-2 bg-white text-[#2E7D32] px-6 py-3 rounded-xl hover:bg-gray-50 transition-all duration-300 border-2 border-[#2E7D32] hover:-translate-y-0.5"
              >
                {t.home.hero.ctaPrimary}
              </Link>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            <FeatureCard
              icon={<CloudSun className="h-6 w-6" />}
              title={t.nav.weather}
              description={t.weather.subtitle.split(' ').slice(0, 2).join(' ')}
              to="/weather"
            />
            <FeatureCard
              icon={<TrendingUp className="h-6 w-6" />}
              title={t.nav.market}
              description={t.market.subtitle.split(' ').slice(0, 2).join(' ')}
              to="/market"
            />
            <FeatureCard
              icon={<BookOpen className="h-6 w-6" />}
              title={t.nav.crops}
              description={t.crops.subtitle.split(' ').slice(0, 2).join(' ')}
              to="/crops"
            />
            <FeatureCard
              icon={<Sprout className="h-6 w-6" />}
              title={t.nav.schemes}
              description={t.schemes.subtitle.split(' ').slice(0, 2).join(' ')}
              to="/schemes"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  to: string;
}

function FeatureCard({ icon, title, description, to }: FeatureCardProps) {
  return (
    <Link
      to={to}
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="bg-green-50 rounded-lg p-3 inline-block mb-3 text-[#2E7D32]">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  );
}