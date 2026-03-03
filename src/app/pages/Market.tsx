import { useState, useMemo } from 'react';
import { MarketTable } from '../components/MarketTable';
import { MarketPrice } from '../types';
import marketData from '../data/marketData-large.json';
import { TrendingUp, Filter, ArrowUpDown, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Market() {
  const data = marketData as MarketPrice[];
  const { t, language } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'modalPrice' | 'crop'>('modalPrice');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Get unique crops and districts
  const crops = ['All', ...Array.from(new Set(data.map((item) => item.crop)))];
  const districts = ['All', ...Array.from(new Set(data.map((item) => item.district)))];

  // Filter and sort data
  const filteredData = useMemo(() => {
    let filtered = data.filter((item) => {
      const matchesCrop = selectedCrop === 'All' || item.crop === selectedCrop;
      const matchesDistrict = selectedDistrict === 'All' || item.district === selectedDistrict;
      return matchesCrop && matchesDistrict;
    });

    // Sort data
    filtered.sort((a, b) => {
      if (sortBy === 'modalPrice') {
        return sortOrder === 'desc'
          ? b.modalPrice - a.modalPrice
          : a.modalPrice - b.modalPrice;
      } else {
        return sortOrder === 'desc'
          ? b.crop.localeCompare(a.crop)
          : a.crop.localeCompare(b.crop);
      }
    });

    return filtered;
  }, [data, selectedCrop, selectedDistrict, sortBy, sortOrder]);

  // Find best price for each crop
  const bestPrices = useMemo(() => {
    const priceMap = new Map<string, number>();
    data.forEach((item) => {
      const currentBest = priceMap.get(item.crop);
      if (!currentBest || item.modalPrice > currentBest) {
        priceMap.set(item.crop, item.modalPrice);
      }
    });
    return priceMap;
  }, [data]);

  const toggleSort = (field: 'modalPrice' | 'crop') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-8 w-8 text-cyan-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t.market.title}
            </h1>
          </div>
          <p className="text-gray-600">
            {t.market.subtitle}
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-4 mb-6 shadow-sm">
          <p className="text-cyan-900 text-sm">
            <strong>{language === 'en' ? 'Note:' : 'नोट:'}</strong> {language === 'en' 
              ? `Prices are in ₹ per Quintal (100 kg). Data updated on ${new Date().toLocaleDateString('en-IN')}.`
              : `कीमतें ₹ प्रति क्विंटल (100 किग्रा) में हैं। डेटा ${new Date().toLocaleDateString('hi-IN')} को अपडेट किया गया।`
            }
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-green-100">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-gray-600" />
            <h2 className="font-semibold text-gray-900">
              {language === 'en' ? 'Filters' : 'फ़िल्टर'}
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {/* Crop Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.market.crop}
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent bg-gray-50"
              >
                {crops.map((crop) => (
                  <option key={crop} value={crop}>
                    {crop === 'All' ? (language === 'en' ? 'All Crops' : 'सभी फसलें') : crop}
                  </option>
                ))}
              </select>
            </div>

            {/* District Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.market.district}
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent bg-gray-50"
              >
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district === 'All' ? (language === 'en' ? 'All Districts' : 'सभी जिले') : district}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Sort By' : 'इसके अनुसार क्रमबद्ध करें'}
              </label>
              <button
                onClick={() => toggleSort('modalPrice')}
                className={`w-full px-4 py-2 border rounded-lg text-left flex items-center justify-between transition-all duration-200 ${
                  sortBy === 'modalPrice'
                    ? 'border-[#2E7D32] bg-green-50 text-[#2E7D32]'
                    : 'border-gray-300 hover:border-green-300'
                }`}
              >
                <span>{language === 'en' ? 'Price' : 'कीमत'}</span>
                {sortBy === 'modalPrice' && (
                  <ArrowUpDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'en' ? 'Order' : 'क्रम'}
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent bg-gray-50"
              >
                <option value="desc">{language === 'en' ? 'High to Low' : 'उच्च से निम्न'}</option>
                <option value="asc">{language === 'en' ? 'Low to High' : 'निम्न से उच्च'}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Best Price Info */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#2E7D32]" />
            <p className="text-sm text-gray-700">
              <strong className="text-[#2E7D32]">{language === 'en' ? 'Tip:' : 'सुझाव:'}</strong>{' '}
              {language === 'en' 
                ? 'Items with a "Best Price" badge indicate the highest market rate for that crop across all districts.'
                : '"सर्वोत्तम मूल्य" बैज वाले आइटम सभी जिलों में उस फसल के लिए उच्चतम बाजार दर को दर्शाते हैं।'
              }
            </p>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-600">
            {language === 'en' ? 'Showing' : 'दिखा रहे हैं'}{' '}
            <span className="font-semibold text-[#2E7D32]">{filteredData.length}</span>{' '}
            {language === 'en' 
              ? `result${filteredData.length !== 1 ? 's' : ''}`
              : 'परिणाम'
            }
          </p>
        </div>

        {/* Market Table */}
        <MarketTable data={filteredData} bestPrices={bestPrices} />
      </div>
    </div>
  );
}