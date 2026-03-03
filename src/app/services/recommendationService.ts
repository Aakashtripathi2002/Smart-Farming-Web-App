import { Crop, RecommendationInput } from '../types';
import cropsData from '../data/crops-expanded.json';

export interface RecommendationResult extends Crop {
  reasons: string[];
}

/**
 * Get crop recommendations based on soil type, season, and water availability
 * @param input - Recommendation input parameters
 * @returns Array of recommended crops with reasons
 */
export function getRecommendedCrops(input: RecommendationInput): RecommendationResult[] {
  const { soilType, season, waterAvailability } = input;
  const crops = cropsData as Crop[];

  const recommendations: RecommendationResult[] = [];

  crops.forEach(crop => {
    const reasons: string[] = [];
    let isRecommended = true;

    // Check soil type compatibility
    const soilMatch = crop.soilType.includes(soilType);
    if (soilMatch) {
      reasons.push(`Suitable for ${soilType} soil`);
    } else {
      isRecommended = false;
    }

    // Check season match (if "All Seasons" is selected, include all seasons)
    const seasonMatch = season === 'All Seasons' || crop.season === season;
    if (seasonMatch && season !== 'All Seasons') {
      reasons.push(`Perfect for ${season}`);
    } else if (!seasonMatch) {
      isRecommended = false;
    }

    // Check water requirement compatibility
    const waterMatch = isWaterCompatible(crop.waterRequirement, waterAvailability);
    if (waterMatch) {
      reasons.push(`Requires ${crop.waterRequirement} water availability`);
    } else {
      isRecommended = false;
    }

    // Add bonus reasons for good matches
    if (isRecommended) {
      if (crop.waterRequirement === 'Low' && waterAvailability === 'Low') {
        reasons.push('Excellent choice for water-scarce conditions');
      }
      if (crop.expectedYield) {
        reasons.push(`High yield potential: ${crop.expectedYield}`);
      }
    }

    if (isRecommended) {
      recommendations.push({
        ...crop,
        reasons,
      });
    }
  });

  // Sort by number of reasons (better matches first)
  return recommendations.sort((a, b) => b.reasons.length - a.reasons.length);
}

/**
 * Check if crop water requirement is compatible with available water
 * @param cropRequirement - Crop's water requirement
 * @param availability - Available water level
 * @returns boolean indicating compatibility
 */
function isWaterCompatible(cropRequirement: string, availability: string): boolean {
  const waterLevels: Record<string, number> = {
    Low: 1,
    Medium: 2,
    High: 3,
  };

  const required = waterLevels[cropRequirement] || 2;
  const available = waterLevels[availability] || 2;

  // Crop is suitable if available water meets or exceeds requirement
  return available >= required;
}

/**
 * Get all unique soil types from crops data
 */
export function getSoilTypes(): string[] {
  const crops = cropsData as Crop[];
  const soilTypes = new Set<string>();
  
  crops.forEach(crop => {
    crop.soilType.forEach(soil => soilTypes.add(soil));
  });

  return Array.from(soilTypes).sort();
}

/**
 * Get all seasons
 */
export function getSeasons(): string[] {
  return ['All Seasons', 'Winter Season', 'Monsoon Season', 'Summer Season'];
}

/**
 * Get water availability levels
 */
export function getWaterLevels(): string[] {
  return ['Low', 'Medium', 'High'];
}