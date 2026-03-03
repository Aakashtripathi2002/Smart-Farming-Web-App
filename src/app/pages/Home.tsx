import { HeroSection } from '../components/HeroSection';
import { Link } from 'react-router';
import { TrendingUp, Cloud, BookOpen, Award, Smartphone, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Home() {
  const { t } = useLanguage();
  
  return (
    <div>
      <HeroSection />

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.home.features.title}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t.home.hero.subtitle.split('.')[0]}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard
            icon={<Cloud className="h-8 w-8" />}
            title={t.home.features.weather.title}
            description={t.home.features.weather.description}
            to="/weather"
          />
          <ServiceCard
            icon={<TrendingUp className="h-8 w-8" />}
            title={t.home.features.market.title}
            description={t.home.features.market.description}
            to="/market"
          />
          <ServiceCard
            icon={<BookOpen className="h-8 w-8" />}
            title={t.home.features.crop.title}
            description={t.home.features.crop.description}
            to="/crops"
          />
          <ServiceCard
            icon={<Award className="h-8 w-8" />}
            title={t.home.features.schemes.title}
            description={t.home.features.schemes.description}
            to="/schemes"
          />
          <ServiceCard
            icon={<Smartphone className="h-8 w-8" />}
            title={t.home.features.recommendation.title}
            description={t.home.features.recommendation.description}
            to="/recommendation"
          />
          <ServiceCard
            icon={<Users className="h-8 w-8" />}
            title={t.contact.title}
            description={t.contact.subtitle}
            to="/contact"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <StatCard number="50K+" label="Active Farmers" />
            <StatCard number="20+" label="Crops Database" />
            <StatCard number="10+" label="Districts Covered" />
            <StatCard number="15+" label="Govt Schemes" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-[#2E7D32] to-[#1b5e20] rounded-2xl p-8 md:p-12 text-white text-center shadow-xl">
          <h2 className="text-3xl font-bold mb-4">
            {t.language === 'en' ? 'Ready to Transform Your Farming?' : 'अपनी खेती को बदलने के लिए तैयार हैं?'}
          </h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            {t.language === 'en' 
              ? "Join thousands of farmers who are already benefiting from KrishiMitra's smart farming solutions" 
              : 'हजारों किसानों में शामिल हों जो पहले से ही कृषिमित्र के स्मार्ट खेती समाधानों से लाभ उठा रहे हैं'}
          </p>
          <Link
            to="/recommendation"
            className="inline-block bg-white text-[#2E7D32] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:-translate-y-0.5"
          >
            {t.language === 'en' ? 'Get Started Now' : 'अभी शुरू करें'}
          </Link>
        </div>
      </section>
    </div>
  );
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  to: string;
}

function ServiceCard({ icon, title, description, to }: ServiceCardProps) {
  return (
    <Link
      to={to}
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-green-100"
    >
      <div className="bg-green-50 text-[#2E7D32] rounded-lg p-3 inline-block mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Link>
  );
}

interface StatCardProps {
  number: string;
  label: string;
}

function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-[#2E7D32] mb-2">{number}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}