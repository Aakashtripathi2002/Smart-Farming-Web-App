// TypeScript type definitions for KrishiMitra

export interface Crop {
  id: string;
  name: string;
  nameHindi: string;
  season: 'Winter Season' | 'Monsoon Season' | 'Summer Season';
  soilType: string[];
  waterRequirement: 'Low' | 'Medium' | 'High';
  fertilizerTips: string[];
  expectedYield: string;
  duration: string;
  image: string;
  description: string;
}

export interface MarketPrice {
  id: string;
  crop: string;
  district: string;
  variety: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  date: string;
}

export interface WeatherData {
  city: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  rainfall: number;
  weatherCondition: string;
  weatherIcon: string;
  windSpeed: number;
  description: string;
}

export interface Scheme {
  id: string;
  name: string;
  nameHindi: string;
  description: string;
  benefits: string[];
  eligibility: string[];
  category: string;
}

export interface RecommendationInput {
  soilType: string;
  season: string;
  waterAvailability: string;
}

export type Season = 'Winter Season' | 'Monsoon Season' | 'Summer Season' | 'All Seasons';
export type SoilType = 'Loamy' | 'Clay' | 'Sandy' | 'Black' | 'Red' | 'Alluvial';
export type WaterAvailability = 'Low' | 'Medium' | 'High';