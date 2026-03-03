import { Link } from 'react-router';
import { Crop } from '../types';
import { Droplet, Calendar, Sprout } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

interface CropCardProps {
  crop: Crop;
}

export function CropCard({ crop }: CropCardProps) {
  const { t, language } = useLanguage();
  
  const waterLevelColors = {
    Low: 'bg-yellow-100 text-yellow-800',
    Medium: 'bg-blue-100 text-blue-800',
    High: 'bg-cyan-100 text-cyan-800',
  };

  const seasonColors = {
    'Winter Season': 'bg-orange-100 text-orange-800',
    'Monsoon Season': 'bg-green-100 text-green-800',
    'Summer Season': 'bg-purple-100 text-purple-800',
  };
  
  const seasonDisplay = {
    'Winter Season': language === 'en' ? 'Winter' : 'शीतकालीन',
    'Monsoon Season': language === 'en' ? 'Monsoon' : 'मानसून',
    'Summer Season': language === 'en' ? 'Summer' : 'गर्मी',
  };

  return (
    <Link
      to={`/crops/${crop.id}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group border border-green-100"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <ImageWithFallback
          src={crop.image}
          alt={crop.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${seasonColors[crop.season]}`}>
            {seasonDisplay[crop.season]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{crop.name}</h3>
        <p className="text-sm text-gray-500 mb-4">{crop.nameHindi}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Droplet className="h-4 w-4 text-blue-600" />
            <span>{t.crops.waterReq}:</span>
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${waterLevelColors[crop.waterRequirement]}`}>
              {t.water[crop.waterRequirement.toLowerCase() as 'low' | 'medium' | 'high']}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4 text-green-600" />
            <span>{t.crops.duration}: {crop.duration}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Sprout className="h-4 w-4 text-amber-600" />
            <span>{t.crops.yield}: {crop.expectedYield}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {crop.soilType.slice(0, 3).map((soil) => (
            <span
              key={soil}
              className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs border border-green-200"
            >
              {soil}
            </span>
          ))}
          {crop.soilType.length > 3 && (
            <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs border border-green-200">
              +{crop.soilType.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}