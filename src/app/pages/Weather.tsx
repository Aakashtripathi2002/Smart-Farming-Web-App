import { useState, useEffect } from 'react';
import { WeatherCard } from '../components/WeatherCard';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';
import { WeatherData } from '../types';
import { fetchWeatherData } from '../services/weatherService';
import { CloudSun, MapPin } from 'lucide-react';

export function Weather() {
  const [locationInput, setLocationInput] = useState('Bhopal');
  const [selectedLocation, setSelectedLocation] = useState('Bhopal');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadWeatherData(selectedLocation);
  }, [selectedLocation]);

  const loadWeatherData = async (location: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherData(location);
      setWeatherData(data);
    } catch (err: any) {
      console.error('Error loading weather data:', err);
      setWeatherData(null);
      setError(
        err?.message ||
          'Unable to fetch weather data. Please check the location name and try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    loadWeatherData(selectedLocation);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationInput.trim()) return;
    setSelectedLocation(locationInput.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <CloudSun className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Weather Forecast
            </h1>
          </div>
          <p className="text-gray-600">
            Real-time weather updates with farming advice (powered by Open-Meteo)
          </p>
        </div>

        {/* Location Selector */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-gray-600" />
            <label className="font-semibold text-gray-900">
              Select City or Village in Madhya Pradesh
            </label>
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent"
              placeholder="e.g., Bhopal, Indore, Rewa, your village name"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#2E7D32] text-white font-semibold shadow-md hover:bg-[#256628] transition-colors"
            >
              Get Weather
            </button>
          </form>
          <p className="mt-2 text-xs text-gray-500">
            This uses Open-Meteo&apos;s free geocoding, so you can enter any
            city or village name in Madhya Pradesh (no API key needed).
          </p>
        </div>

        {/* Weather Display */}
        {loading && <Loader message="Fetching weather data..." />}
        
        {error && !loading && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {weatherData && !loading && !error && (
          <WeatherCard weather={weatherData} />
        )}

        {/* Info Note */}
        <div className="mt-6 bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold text-gray-900 mb-3">About Weather Data</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>
              • Weather data is updated in real-time from the free Open-Meteo API
            </p>
            <p>
              • Farming advice is customized based on current weather conditions
            </p>
            <p>
              • Temperature is shown in Celsius (°C)
            </p>
            <p>
              • Rainfall data shows precipitation in the last hour (if any)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
