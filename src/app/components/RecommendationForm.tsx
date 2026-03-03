import { useState } from 'react';
import { RecommendationInput } from '../types';
import { getSoilTypes, getSeasons, getWaterLevels } from '../services/recommendationService';
import { Sprout } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RecommendationFormProps {
  onSubmit: (input: RecommendationInput) => void;
}

export function RecommendationForm({ onSubmit }: RecommendationFormProps) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState<RecommendationInput>({
    soilType: '',
    season: '',
    waterAvailability: '',
  });

  const soilTypes = getSoilTypes();
  const seasons = getSeasons();
  const waterLevels = getWaterLevels();

  const seasonDisplay = {
    'All Seasons': t.seasons.all,
    'Winter Season': t.seasons.winter,
    'Monsoon Season': t.seasons.monsoon,
    'Summer Season': t.seasons.summer,
  };

  const waterDisplay = {
    'Low': t.water.low,
    'Medium': t.water.medium,
    'High': t.water.high,
  };

  // Function to get translated soil type
  const getSoilTypeDisplay = (soilType: string) => {
    return t.soilTypes[soilType as keyof typeof t.soilTypes] || soilType;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.soilType && formData.season && formData.waterAvailability) {
      onSubmit(formData);
    }
  };

  const isFormValid = formData.soilType && formData.season && formData.waterAvailability;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-green-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-green-100 p-3 rounded-lg">
          <Sprout className="h-6 w-6 text-[#2E7D32]" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t.recommendation.title}</h2>
          <p className="text-gray-600 text-sm">{t.recommendation.subtitle.split('.')[0]}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Soil Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {t.recommendation.form.soilType}
          </label>
          <select
            value={formData.soilType}
            onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all bg-gray-50"
            required
          >
            <option value="">{t.recommendation.form.selectSoil}</option>
            {soilTypes.map((soil) => (
              <option key={soil} value={soil}>
                {getSoilTypeDisplay(soil)}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            {language === 'en' 
              ? 'Choose the predominant soil type in your field'
              : 'अपने खेत में प्रमुख मिट्टी के प्रकार को चुनें'
            }
          </p>
        </div>

        {/* Season */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {t.recommendation.form.season}
          </label>
          <select
            value={formData.season}
            onChange={(e) => setFormData({ ...formData, season: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all bg-gray-50"
            required
          >
            <option value="">{t.recommendation.form.selectSeason}</option>
            {seasons.map((season) => (
              <option key={season} value={season}>
                {seasonDisplay[season as keyof typeof seasonDisplay]}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            {language === 'en' 
              ? 'Winter (Oct-Mar), Monsoon (Jun-Oct), Summer (Mar-Jun)'
              : 'शीतकालीन (अक्टूबर-मार्च), मानसून (जून-अक्टूबर), गर्मी (मार्च-जून)'
            }
          </p>
        </div>

        {/* Water Availability */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {t.recommendation.form.waterAvailability}
          </label>
          <select
            value={formData.waterAvailability}
            onChange={(e) => setFormData({ ...formData, waterAvailability: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all bg-gray-50"
            required
          >
            <option value="">{t.recommendation.form.selectWater}</option>
            {waterLevels.map((level) => (
              <option key={level} value={level}>
                {waterDisplay[level as keyof typeof waterDisplay]}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            {language === 'en' 
              ? 'Estimate irrigation water availability for the season'
              : 'मौसम के लिए सिंचाई पानी की उपलब्धता का अनुमान लगाएं'
            }
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
            isFormValid
              ? 'bg-[#2E7D32] text-white hover:bg-[#1b5e20] shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {t.recommendation.form.submit}
        </button>
      </form>
    </div>
  );
}