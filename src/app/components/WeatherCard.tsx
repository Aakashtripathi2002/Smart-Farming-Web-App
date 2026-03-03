import { WeatherData } from '../types';
import { Thermometer, Droplets, Wind, CloudRain, AlertCircle } from 'lucide-react';
import { getFarmingAdvice } from '../services/weatherService';

interface WeatherCardProps {
  weather: WeatherData;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const farmingAdvice = getFarmingAdvice(weather.weatherCondition);

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-xl p-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">{weather.city}</h2>
          <p className="text-blue-100 capitalize">{weather.description}</p>
        </div>
      </div>

      {/* Temperature */}
      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          <span className="text-6xl font-bold">{weather.temperature}°</span>
          <span className="text-2xl text-blue-100">C</span>
        </div>
        <p className="text-blue-100 mt-1">Feels like {weather.feelsLike}°C</p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <WeatherDetail
          icon={<Droplets className="h-5 w-5" />}
          label="Humidity"
          value={`${weather.humidity}%`}
        />
        <WeatherDetail
          icon={<Wind className="h-5 w-5" />}
          label="Wind Speed"
          value={`${weather.windSpeed} km/h`}
        />
        <WeatherDetail
          icon={<CloudRain className="h-5 w-5" />}
          label="Rainfall"
          value={weather.rainfall > 0 ? `${weather.rainfall} mm` : 'No rain'}
        />
        <WeatherDetail
          icon={<Thermometer className="h-5 w-5" />}
          label="Condition"
          value={weather.weatherCondition}
        />
      </div>

      {/* Farming Advice */}
      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold mb-1">Farming Advice</h4>
            <p className="text-sm text-blue-50">{farmingAdvice}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface WeatherDetailProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function WeatherDetail({ icon, label, value }: WeatherDetailProps) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
      <div className="flex items-center gap-2 mb-1 text-blue-100">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
