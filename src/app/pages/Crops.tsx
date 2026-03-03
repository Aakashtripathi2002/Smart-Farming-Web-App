import { useState, useMemo } from 'react';
import { CropCard } from '../components/CropCard';
import { Crop, Season } from '../types';
import cropsData from '../data/crops-expanded.json';
import { Search, Filter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Crops() {
  const crops = cropsData as Crop[];
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeason, setSelectedSeason] = useState<Season | 'All Seasons'>('All Seasons');

  // Filter crops based on search and season
  const filteredCrops = useMemo(() => {
    return crops.filter((crop) => {
      const matchesSearch =
        crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crop.nameHindi.includes(searchTerm);
      
      const matchesSeason =
        selectedSeason === 'All Seasons' || crop.season === selectedSeason;

      return matchesSearch && matchesSeason;
    });
  }, [crops, searchTerm, selectedSeason]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {t.crops.title}
          </h1>
          <p className="text-gray-600">
            {t.crops.subtitle}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-green-100">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={t.crops.search}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent bg-gray-50"
              />
            </div>

            {/* Season Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value as Season | 'All Seasons')}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent appearance-none bg-gray-50"
              >
                <option value="All Seasons">{t.seasons.all}</option>
                <option value="Winter Season">{t.seasons.winter}</option>
                <option value="Monsoon Season">{t.seasons.monsoon}</option>
                <option value="Summer Season">{t.seasons.summer}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {t.language === 'en' ? 'Showing' : 'दिखा रहे हैं'}{' '}
            <span className="font-semibold text-[#2E7D32]">{filteredCrops.length}</span>{' '}
            {t.language === 'en' 
              ? `crop${filteredCrops.length !== 1 ? 's' : ''}`
              : 'फसलें'
            }
          </p>
        </div>

        {/* Crops Grid */}
        {filteredCrops.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCrops.map((crop) => (
              <CropCard key={crop.id} crop={crop} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center border border-green-100">
            <p className="text-gray-500 text-lg">
              {t.language === 'en' 
                ? 'No crops found matching your criteria'
                : 'आपके मानदंडों से मेल खाने वाली कोई फसल नहीं मिली'
              }
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSeason('All Seasons');
              }}
              className="mt-4 px-6 py-2 bg-[#2E7D32] text-white rounded-lg hover:bg-[#1b5e20] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              {t.language === 'en' ? 'Clear Filters' : 'फ़िल्टर साफ़ करें'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}