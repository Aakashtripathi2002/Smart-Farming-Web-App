import { Scheme } from '../types';

export const schemes: Scheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    nameHindi: 'प्रधानमंत्री किसान सम्मान निधि',
    description: 'A central sector scheme providing income support to all landholding farmers\' families to supplement their financial needs.',
    benefits: [
      '₹6,000 per year in three equal installments',
      'Direct transfer to bank account',
      'No need to visit government offices',
      'Financial support for agricultural inputs'
    ],
    eligibility: [
      'All landholding farmers',
      'Valid Aadhaar card required',
      'Bank account linked with Aadhaar',
      'Land ownership records'
    ],
    category: 'Income Support'
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    nameHindi: 'प्रधानमंत्री फसल बीमा योजना',
    description: 'A crop insurance scheme providing financial support to farmers suffering crop loss/damage due to unforeseen events.',
    benefits: [
      'Coverage for pre-sowing to post-harvest losses',
      'Very low premium rates (1.5% to 5%)',
      'Protection against natural calamities',
      'Quick claim settlement',
      'Coverage for localized calamities'
    ],
    eligibility: [
      'All farmers including sharecroppers and tenant farmers',
      'Applicable for notified crops in notified areas',
      'Enrollment before cut-off date',
      'Premium payment required'
    ],
    category: 'Crop Insurance'
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    nameHindi: 'किसान क्रेडिट कार्ड',
    description: 'A credit scheme to provide timely and adequate credit support to farmers for cultivation and other needs.',
    benefits: [
      'Easy access to credit',
      'Low interest rates (7% per annum)',
      'Flexible repayment options',
      'Additional 3% interest subvention',
      'Insurance coverage included'
    ],
    eligibility: [
      'Farmers - Individual/Joint borrowers',
      'Tenant farmers, oral lessees and sharecroppers',
      'Self Help Groups or Joint Liability Groups',
      'Age: 18 to 75 years'
    ],
    category: 'Credit Scheme'
  },
  {
    id: 'soil-health',
    name: 'Soil Health Card Scheme',
    nameHindi: 'मृदा स्वास्थ्य कार्ड योजना',
    description: 'Provides soil health cards to farmers carrying crop-wise recommendations on nutrients and fertilizers.',
    benefits: [
      'Free soil testing',
      'Crop-wise nutrient recommendations',
      'Improved soil health and productivity',
      'Reduction in fertilizer costs',
      'Better crop yields'
    ],
    eligibility: [
      'All farmers across India',
      'Both irrigated and rainfed areas',
      'Small and marginal farmers priority',
      'Registration at local agriculture office'
    ],
    category: 'Soil Management'
  }
];
