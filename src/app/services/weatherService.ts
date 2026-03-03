import { WeatherData } from "../types";

const GEO_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_BASE_URL = "https://api.open-meteo.com/v1/forecast";

async function fetchCoordinates(
  location: string,
): Promise<{ lat: number; lon: number; name: string }> {
  const geoUrl = `${GEO_BASE_URL}?name=${encodeURIComponent(
    location,
  )}&count=1&language=en&format=json&country=IN`;

  const response = await fetch(geoUrl);

  if (!response.ok) {
    throw new Error(
      `Location lookup failed: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();
  const results = data?.results;

  if (!Array.isArray(results) || results.length === 0) {
    throw new Error(
      "Location not found. Please enter a valid city or village name in Madhya Pradesh.",
    );
  }

  const { latitude, longitude, name } = results[0];

  return { lat: latitude, lon: longitude, name };
}

function mapWmoCode(
  code: number | undefined,
): { condition: string; description: string; icon: string } {
  if (code === undefined || code === null) {
    return {
      condition: "Clear",
      description: "clear sky",
      icon: "01d",
    };
  }

  if (code === 0) {
    return { condition: "Clear", description: "clear sky", icon: "01d" };
  }

  if ([1, 2, 3].includes(code)) {
    return {
      condition: "Clouds",
      description: "partly cloudy",
      icon: "02d",
    };
  }

  if ([45, 48].includes(code)) {
    return {
      condition: "Mist",
      description: "foggy or misty",
      icon: "50d",
    };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      condition: "Drizzle",
      description: "light rain or drizzle",
      icon: "09d",
    };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return {
      condition: "Rain",
      description: "rainy conditions",
      icon: "10d",
    };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      condition: "Snow",
      description: "snowy conditions",
      icon: "13d",
    };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      condition: "Thunderstorm",
      description: "thunderstorm",
      icon: "11d",
    };
  }

  return {
    condition: "Clouds",
    description: "cloudy conditions",
    icon: "03d",
  };
}

/**
 * Fetches real-time weather data for a given MP city or village using
 * Open-Meteo (no API key required).
 *
 * @param location - City or village name in Madhya Pradesh
 * @returns Promise with WeatherData
 */
export async function fetchWeatherData(
  location: string,
): Promise<WeatherData> {
  try {
    const { lat, lon, name } = await fetchCoordinates(location);

    const url = `${FORECAST_BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&forecast_days=1&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `Weather API error: ${response.statusText}`,
      );
    }

    const data = await response.json();

    const current = data.current || {};
    const mapped = mapWmoCode(current.weather_code);

    // Transform Open-Meteo "current" response to our WeatherData format
    return {
      city: name || location,
      temperature: Math.round(current.temperature_2m),
      feelsLike: Math.round(
        current.apparent_temperature ?? current.temperature_2m,
      ),
      humidity: current.relative_humidity_2m,
      rainfall: current.precipitation ?? 0,
      weatherCondition: mapped.condition,
      weatherIcon: mapped.icon,
      windSpeed: current.wind_speed_10m,
      description: mapped.description,
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}

/**
 * Get farming advice based on weather conditions
 * @param weatherCondition - Current weather condition
 * @returns Farming advice string
 */
export function getFarmingAdvice(
  weatherCondition: string,
): string {
  const adviceMap: Record<string, string> = {
    Clear:
      "Perfect day for irrigation and spraying pesticides. Monitor crop water needs.",
    Clouds:
      "Good conditions for fieldwork. Consider applying fertilizers today.",
    Rain: "Avoid field operations. Good time for planning and equipment maintenance.",
    Drizzle:
      "Light rain - delay spraying operations. Check drainage in fields.",
    Thunderstorm:
      "Stay safe indoors. Postpone all field activities until weather clears.",
    Snow: "Protect crops from frost. Ensure proper covering for sensitive plants.",
    Mist: "High humidity - monitor for fungal diseases. Delay spraying operations.",
    Fog: "Limited visibility - avoid heavy machinery operation. Good for irrigation.",
    Haze: "Moderate conditions. Regular field monitoring recommended.",
  };

  return (
    adviceMap[weatherCondition] ||
    "Monitor your crops regularly and follow seasonal best practices."
  );
}

/**
 * Mock weather data for development/testing when API key is not available
 */
export function getMockWeatherData(city: string): WeatherData {
  const mockData: Record<string, WeatherData> = {
    Bhopal: {
      city: "Bhopal",
      temperature: 28,
      feelsLike: 30,
      humidity: 45,
      rainfall: 0,
      weatherCondition: "Clear",
      weatherIcon: "01d",
      windSpeed: 12,
      description: "clear sky",
    },
    Indore: {
      city: "Indore",
      temperature: 26,
      feelsLike: 27,
      humidity: 50,
      rainfall: 0,
      weatherCondition: "Clouds",
      weatherIcon: "02d",
      windSpeed: 8,
      description: "few clouds",
    },
    Jabalpur: {
      city: "Jabalpur",
      temperature: 29,
      feelsLike: 31,
      humidity: 42,
      rainfall: 0,
      weatherCondition: "Clear",
      weatherIcon: "01d",
      windSpeed: 10,
      description: "clear sky",
    },
  };

  return mockData[city] || mockData.Bhopal;
}