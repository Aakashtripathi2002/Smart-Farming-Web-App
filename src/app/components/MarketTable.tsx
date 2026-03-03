import { MarketPrice } from '../types';
import { TrendingUp, Calendar, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MarketTableProps {
  data: MarketPrice[];
  bestPrices: Map<string, number>;
}

export function MarketTable({ data, bestPrices }: MarketTableProps) {
  const { t, language } = useLanguage();
  
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center border border-green-100">
        <p className="text-gray-500">
          {language === 'en' 
            ? 'No market data available for the selected filters.'
            : 'चयनित फ़िल्टर के लिए कोई बाज़ार डेटा उपलब्ध नहीं है।'
          }
        </p>
      </div>
    );
  }

  // Find highest modal price for highlighting
  const maxModalPrice = Math.max(...data.map(item => item.modalPrice));

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-green-100">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-[#2E7D32] to-[#1b5e20] text-white">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">{t.market.crop}</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">{t.market.district}</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">{t.market.variety}</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">
                {t.market.minPrice} {t.market.perQuintal}
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold">
                {t.market.maxPrice} {t.market.perQuintal}
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold">
                {t.market.modalPrice} {t.market.perQuintal}
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                {language === 'en' ? 'Date' : 'तारीख'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((item) => {
              const isBestPrice = bestPrices.get(item.crop) === item.modalPrice;
              const isHighest = item.modalPrice === maxModalPrice;
              return (
                <tr
                  key={item.id}
                  className={`hover:bg-green-50 transition-all duration-200 ${
                    isBestPrice ? 'bg-green-50/50' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{item.crop}</span>
                      {isBestPrice && (
                        <span className="inline-flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded-full text-xs font-medium">
                          <Award className="h-3 w-3" />
                          {t.market.bestPrice}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{item.district}</td>
                  <td className="px-6 py-4 text-gray-600">{item.variety}</td>
                  <td className="px-6 py-4 text-right text-gray-900">
                    ₹{item.minPrice.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-900">
                    ₹{item.maxPrice.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-semibold ${isBestPrice ? 'text-green-600' : 'text-gray-900'}`}>
                      ₹{item.modalPrice.toLocaleString('en-IN')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-4 w-4" />
                      {new Date(item.date).toLocaleDateString(language === 'en' ? 'en-IN' : 'hi-IN')}
                    </div>
                  </td>
                </tr>
              );
            })}</tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
          <div className="flex items-center gap-1">
            <Award className="h-4 w-4 text-green-600" />
            <span>{language === 'en' ? 'Best price for crop' : 'फसल के लिए सर्वोत्तम मूल्य'}</span>
          </div>
          <span className="text-gray-400">•</span>
          <span>Q = {language === 'en' ? 'Quintal (100 kg)' : 'क्विंटल (100 किग्रा)'}</span>
        </div>
      </div>
    </div>
  );
}