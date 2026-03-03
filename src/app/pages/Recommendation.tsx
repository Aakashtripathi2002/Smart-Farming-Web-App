import { useState } from 'react';
import { RecommendationForm } from '../components/RecommendationForm';
import { RecommendationInput } from '../types';
import { getRecommendedCrops, RecommendationResult } from '../services/recommendationService';
import { Lightbulb, Info, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Recommendation() {
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [searchParams, setSearchParams] = useState<RecommendationInput | null>(null);
  const { t, language } = useLanguage();

  const handleRecommendation = (input: RecommendationInput) => {
    const recommended = getRecommendedCrops(input);
    setRecommendations(recommended);
    setSearchParams(input);
    setShowResults(true);
  };

  const handleReset = () => {
    setShowResults(false);
    setRecommendations([]);
    setSearchParams(null);
  };

  const seasonDisplay = {
    'Winter Season': language === 'en' ? 'Winter' : 'शीतकालीन',
    'Monsoon Season': language === 'en' ? 'Monsoon' : 'मानसून',
    'Summer Season': language === 'en' ? 'Summer' : 'गर्मी',
    'All Seasons': language === 'en' ? 'All Seasons' : 'सभी मौसम',
  };

  // Function to get translated soil type
  const getSoilTypeDisplay = (soilType: string) => {
    return t.soilTypes[soilType as keyof typeof t.soilTypes] || soilType;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Lightbulb className="h-8 w-8 text-[#2E7D32]" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t.recommendation.title}
            </h1>
          </div>
          <p className="text-gray-600">
            {t.recommendation.subtitle}
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 shadow-sm">
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">
                {language === 'en' ? 'How It Works' : 'यह कैसे काम करता है'}
              </h3>
              <p className="text-sm text-blue-800">
                {language === 'en' 
                  ? 'Our smart recommendation system analyzes your soil type, current season, and water availability to suggest the most suitable crops for your field. This helps you make informed decisions and maximize your yield.'
                  : 'हमारी स्मार्ट सिफारिश प्रणाली आपकी मिट्टी के प्रकार, वर्तमान मौसम और पानी की उपलब्धता का विश्लेषण करती है और आपके खेत के लिए सबसे उपयुक्त फसलों का सुझाव देती है। यह आपको सूचित निर्णय लेने और अपनी उपज को अधिकतम करने में मदद करता है।'
                }
              </p>
            </div>
          </div>
        </div>

        {!showResults ? (
          /* Recommendation Form */
          <div className="max-w-2xl mx-auto">
            <RecommendationForm onSubmit={handleRecommendation} />
          </div>
        ) : (
          /* Results */
          <div>
            {/* Results Header */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-green-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {t.recommendation.results.title}
                  </h2>
                  {searchParams && (
                    <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                        {getSoilTypeDisplay(searchParams.soilType)} {language === 'en' ? 'Soil' : 'मिट्टी'}
                      </span>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                        {seasonDisplay[searchParams.season as keyof typeof seasonDisplay]}
                      </span>
                      <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
                        {t.water[searchParams.waterAvailability.toLowerCase() as 'low' | 'medium' | 'high']} {language === 'en' ? 'Water' : 'पानी'}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-300 font-medium whitespace-nowrap shadow-sm"
                >
                  {language === 'en' ? 'New Search' : 'नई खोज'}
                </button>
              </div>
            </div>

            {/* Results Grid */}
            {recommendations.length > 0 ? (
              <>
                <div className="mb-4">
                  <p className="text-gray-600">
                    {language === 'en' ? 'Found' : 'मिला'}{' '}
                    <span className="font-semibold text-[#2E7D32]">{recommendations.length}</span>{' '}
                    {language === 'en' 
                      ? `suitable crop${recommendations.length !== 1 ? 's' : ''} for your conditions`
                      : 'आपकी स्थितियों के लिए उपयुक्त फसलें'
                    }
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendations.map((crop) => (
                    <RecommendationCard key={crop.id} crop={crop} />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center border border-green-100">
                <div className="mb-4">
                  <div className="bg-gray-100 rounded-full p-6 inline-block">
                    <Lightbulb className="h-12 w-12 text-gray-400" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {t.recommendation.results.noResults.split('.')[0]}
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {language === 'en' 
                    ? "We couldn't find crops matching your exact criteria. Try adjusting your water availability or season selection."
                    : 'हमें आपके सटीक मानदंडों से मेल खाने वाली फसलें नहीं मिलीं। अपनी पानी की उपलब्धता या मौसम चयन को समायोजित करने का प्रयास करें।'
                  }
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-[#2E7D32] text-white rounded-lg hover:bg-[#1b5e20] transition-all duration-300 font-medium shadow-md"
                >
                  {language === 'en' ? 'Try Different Criteria' : 'विभिन्न मानदंड आज़माएं'}
                </button>
              </div>
            )}

            {/* Tips Section */}
            {recommendations.length > 0 && (
              <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#2E7D32] mb-3">
                  💡 {language === 'en' ? 'Farming Tips' : 'खेती के सुझाव'}
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• {language === 'en' 
                    ? 'Consider crop rotation to maintain soil health and prevent pest buildup'
                    : 'मिट्टी के स्वास्थ्य को बनाए रखने और कीटों के संचय को रोकने के लिए फसल चक्र पर विचार करें'
                  }</li>
                  <li>• {language === 'en' 
                    ? 'Check market prices before making your final crop selection'
                    : 'अपनी अंतिम फसल का चयन करने से पहले बाजार मूल्य की जांच करें'
                  }</li>
                  <li>• {language === 'en' 
                    ? 'Ensure you have adequate resources for the entire crop duration'
                    : 'सुनिश्चित करें कि आपके पास पूरी फसल अवधि के लिए पर्याप्त संसाधन हैं'
                  }</li>
                  <li>• {language === 'en' 
                    ? 'Consult local agricultural experts for region-specific advice'
                    : 'क्षेत्र-विशिष्ट सलाह के लिए स्थानीय कृषि विशेषज्ञों से परामर्श करें'
                  }</li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface RecommendationCardProps {
  crop: RecommendationResult;
}

function RecommendationCard({ crop }: RecommendationCardProps) {
  const { t, language } = useLanguage();

  const seasonDisplay = {
    'Winter Season': language === 'en' ? 'Winter' : 'शीतकालीन',
    'Monsoon Season': language === 'en' ? 'Monsoon' : 'मानसून',
    'Summer Season': language === 'en' ? 'Summer' : 'गर्मी',
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-green-100">
      {/* Image */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <ImageWithFallback
          src={crop.image}
          alt={crop.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
            ✓ {language === 'en' ? 'Recommended' : 'अनुशंसित'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{crop.name}</h3>
          <p className="text-sm text-gray-500">{crop.nameHindi}</p>
          <span className="inline-block mt-2 px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium">
            {seasonDisplay[crop.season]}
          </span>
        </div>

        {/* Why Recommended */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            {t.recommendation.results.whyRecommended}
          </h4>
          <ul className="space-y-1">
            {crop.reasons.map((reason, index) => (
              <li key={index} className="text-xs text-gray-600 flex items-start gap-1">
                <span className="text-green-600 mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          to={`/crops/${crop.id}`}
          className="flex items-center justify-center gap-2 w-full bg-[#2E7D32] text-white px-4 py-2 rounded-lg hover:bg-[#1b5e20] transition-all duration-300 shadow-sm hover:shadow-md"
        >
          {t.crops.viewDetails}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}