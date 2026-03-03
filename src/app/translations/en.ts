export const en = {
  // Navigation
  nav: {
    home: 'Home',
    crops: 'Crops',
    market: 'Market',
    weather: 'Weather',
    schemes: 'Schemes',
    recommendation: 'Recommendation',
    contact: 'Contact',
  },
  
  // Seasons
  seasons: {
    winter: 'Winter Season',
    monsoon: 'Monsoon Season',
    summer: 'Summer Season',
    all: 'All Seasons',
  },
  
  // Water levels
  water: {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  },
  
  // Soil types
  soilTypes: {
    'Loamy': 'Loamy',
    'Clay': 'Clay',
    'Sandy': 'Sandy',
    'Black': 'Black',
    'Red': 'Red',
    'Alluvial': 'Alluvial',
    'Laterite': 'Laterite',
    'Mountain': 'Mountain',
    'Desert': 'Desert',
    'Peaty': 'Peaty',
  },
  
  // Home page
  home: {
    hero: {
      title: 'Your Smart Farming Companion',
      subtitle: 'Empowering Indian farmers with modern technology, real-time insights, and expert guidance for better yields and sustainable farming.',
      ctaPrimary: 'Explore Crops',
      ctaSecondary: 'Get Recommendations',
    },
    features: {
      title: 'Our Features',
      crop: {
        title: 'Crop Information',
        description: 'Comprehensive details about various crops, seasons, and best practices',
      },
      market: {
        title: 'Market Prices',
        description: 'Real-time market prices from different districts to help you get the best deals',
      },
      weather: {
        title: 'Weather Updates',
        description: 'Live weather data and farming advice based on current conditions',
      },
      schemes: {
        title: 'Government Schemes',
        description: 'Information about government schemes and subsidies for farmers',
      },
      recommendation: {
        title: 'Smart Recommendations',
        description: 'Get personalized crop recommendations based on your soil and resources',
      },
    },
  },
  
  // Crops page
  crops: {
    title: 'Explore Crops',
    subtitle: 'Browse through our comprehensive crop database',
    filterSeason: 'Filter by Season',
    search: 'Search crops...',
    viewDetails: 'View Details',
    season: 'Season',
    waterReq: 'Water Requirement',
    soilType: 'Suitable Soil',
    duration: 'Duration',
    yield: 'Expected Yield',
    fertilizerTips: 'Fertilizer Tips',
    backToCrops: 'Back to Crops',
  },
  
  // Market page
  market: {
    title: 'Market Prices',
    subtitle: 'Current market prices from various districts',
    updated: 'Updated',
    crop: 'Crop',
    variety: 'Variety',
    district: 'District',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    modalPrice: 'Modal Price',
    perQuintal: '₹/quintal',
    bestPrice: 'Best Price',
    searchCrop: 'Search by crop name...',
    searchDistrict: 'Search by district...',
  },
  
  // Weather page
  weather: {
    title: 'Weather Information',
    subtitle: 'Real-time weather data and farming advice',
    searchPlaceholder: 'Enter city name',
    getWeather: 'Get Weather',
    temperature: 'Temperature',
    feelsLike: 'Feels Like',
    humidity: 'Humidity',
    windSpeed: 'Wind Speed',
    rainfall: 'Rainfall',
    farmingAdvice: 'Farming Advice',
    loading: 'Fetching weather data...',
    error: 'Unable to fetch weather data. Please try again.',
  },
  
  // Schemes page
  schemes: {
    title: 'Government Schemes',
    subtitle: 'Explore various government schemes and subsidies for farmers',
    benefits: 'Benefits',
    eligibility: 'Eligibility',
    category: 'Category',
  },
  
  // Recommendation page
  recommendation: {
    title: 'Smart Crop Recommendation',
    subtitle: 'Get personalized crop recommendations based on your farming conditions',
    form: {
      soilType: 'Soil Type',
      selectSoil: 'Select your soil type',
      season: 'Season',
      selectSeason: 'Select farming season',
      waterAvailability: 'Water Availability',
      selectWater: 'Select water availability',
      submit: 'Get Recommendations',
    },
    results: {
      title: 'Recommended Crops',
      whyRecommended: 'Why Recommended?',
      soilMatch: 'Suitable for {soil} soil',
      seasonMatch: 'Perfect for {season}',
      waterMatch: 'Requires {water} water availability',
      noResults: 'No crops found matching your criteria. Try adjusting your selections.',
    },
  },
  
  // Contact page
  contact: {
    title: 'Contact Us',
    subtitle: 'Get in touch with us for any queries or support',
    form: {
      name: 'Full Name',
      namePlaceholder: 'Enter your name',
      email: 'Email',
      emailPlaceholder: 'Enter your email',
      phone: 'Phone Number',
      phonePlaceholder: 'Enter your phone',
      message: 'Message',
      messagePlaceholder: 'Enter your message',
      submit: 'Send Message',
      success: 'Your message has been sent successfully!',
    },
    info: {
      title: 'Contact Information',
      address: 'Address',
      addressDetail: 'Agriculture Department, New Delhi, India',
      phone: 'Phone',
      email: 'Email',
      hours: 'Working Hours',
      hoursDetail: 'Monday - Friday: 9:00 AM - 6:00 PM',
    },
  },
  
  // Footer
  footer: {
    tagline: 'Your Smart Farming Companion',
    description: 'Empowering Indian farmers with modern technology and expert guidance.',
    quickLinks: 'Quick Links',
    support: 'Support',
    helpCenter: 'Help Center',
    faq: 'FAQ',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    allRights: 'All rights reserved.',
  },
  
  // Common
  common: {
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    tryAgain: 'Try Again',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    view: 'View',
    search: 'Search',
  },
};

export type TranslationKeys = typeof en;