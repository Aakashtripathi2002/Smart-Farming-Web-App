import { TranslationKeys } from './en';

export const hi: TranslationKeys = {
  // Navigation
  nav: {
    home: 'मुखपृष्ठ',
    crops: 'फसलें',
    market: 'बाज़ार',
    weather: 'मौसम',
    schemes: 'योजनाएं',
    recommendation: 'सिफारिश',
    contact: 'संपर्क',
  },
  
  // Seasons
  seasons: {
    winter: 'शीतकालीन मौसम',
    monsoon: 'मानसून मौसम',
    summer: 'गर्मी का मौसम',
    all: 'सभी मौसम',
  },
  
  // Water levels
  water: {
    low: 'कम',
    medium: 'मध्यम',
    high: 'अधिक',
  },
  
  // Soil types
  soilTypes: {
    'Loamy': 'दोमट',
    'Clay': 'चिकनी मिट्टी',
    'Sandy': 'रेतीली',
    'Black': 'काली मिट्टी',
    'Red': 'लाल मिट्टी',
    'Alluvial': 'जलोढ़',
    'Laterite': 'लैटेराइट',
    'Mountain': 'पहाड़ी',
    'Desert': 'रेगिस्तानी',
    'Peaty': 'पीटी',
  },
  
  // Home page
  home: {
    hero: {
      title: 'आपका स्मार्ट खेती साथी',
      subtitle: 'आधुनिक तकनीक, वास्तविक समय की जानकारी और विशेषज्ञ मार्गदर्शन के साथ भारतीय किसानों को सशक्त बनाना।',
      ctaPrimary: 'फसलें देखें',
      ctaSecondary: 'सिफारिश प्राप्त करें',
    },
    features: {
      title: 'हमारी विशेषताएं',
      crop: {
        title: 'फसल की जानकारी',
        description: 'विभिन्न फसलों, मौसमों और सर्वोत्तम प्रथाओं के बारे में व्यापक विवरण',
      },
      market: {
        title: 'बाज़ार मूल्य',
        description: 'सर्वोत्तम सौदे पाने में मदद के लिए विभिन्न जिलों से वास्तविक समय बाज़ार मूल्य',
      },
      weather: {
        title: 'मौसम अपडेट',
        description: 'वर्तमान स्थितियों के आधार पर लाइव मौसम डेटा और खेती सलाह',
      },
      schemes: {
        title: 'सरकारी योजनाएं',
        description: 'किसानों के लिए सरकारी योजनाओं और सब्सिडी के बारे में जानकारी',
      },
      recommendation: {
        title: 'स्मार्ट सिफारिशें',
        description: 'अपनी मिट्टी और संसाधनों के आधार पर व्यक्तिगत फसल सिफारिशें प्राप्त करें',
      },
    },
  },
  
  // Crops page
  crops: {
    title: 'फसलें देखें',
    subtitle: 'हमारे व्यापक फसल डेटाबेस को ब्राउज़ करें',
    filterSeason: 'मौसम द्वारा फ़िल्टर करें',
    search: 'फसलें खोजें...',
    viewDetails: 'विवरण देखें',
    season: 'मौसम',
    waterReq: 'पानी की आवश्यकता',
    soilType: 'उपयुक्त मिट्टी',
    duration: 'अवधि',
    yield: 'अपेक्षित उपज',
    fertilizerTips: 'उर्वरक सुझाव',
    backToCrops: 'फसलों पर वापस जाएं',
  },
  
  // Market page
  market: {
    title: 'बाज़ार मूल्य',
    subtitle: 'विभिन्न जिलों से वर्तमान बाज़ार मूल्य',
    updated: 'अपडेट किया गया',
    crop: 'फसल',
    variety: 'किस्म',
    district: 'जिला',
    minPrice: 'न्यूनतम मूल्य',
    maxPrice: 'अधिकतम मूल्य',
    modalPrice: 'मोडल मूल्य',
    perQuintal: '₹/क्विंटल',
    bestPrice: 'सर्वोत्तम मूल्य',
    searchCrop: 'फसल के नाम से खोजें...',
    searchDistrict: 'जिले के नाम से खोजें...',
  },
  
  // Weather page
  weather: {
    title: 'मौसम की जानकारी',
    subtitle: 'वास्तविक समय मौसम डेटा और खेती सलाह',
    searchPlaceholder: 'शहर का नाम दर्ज करें',
    getWeather: 'मौसम देखें',
    temperature: 'तापमान',
    feelsLike: 'महसूस होता है',
    humidity: 'आर्द्रता',
    windSpeed: 'हवा की गति',
    rainfall: 'वर्षा',
    farmingAdvice: 'खेती सलाह',
    loading: 'मौसम डेटा प्राप्त कर रहे हैं...',
    error: 'मौसम डेटा प्राप्त करने में असमर्थ। कृपया पुनः प्रयास करें।',
  },
  
  // Schemes page
  schemes: {
    title: 'सरकारी योजनाएं',
    subtitle: 'किसानों के लिए विभिन्न सरकारी योजनाओं और सब्सिडी की खोज करें',
    benefits: 'लाभ',
    eligibility: 'पात्रता',
    category: 'श्रेणी',
  },
  
  // Recommendation page
  recommendation: {
    title: 'स्मार्ट फसल सिफारिश',
    subtitle: 'अपनी खेती की स्थितियों के आधार पर व्यक्तिगत फसल सिफारिशें प्राप्त करें',
    form: {
      soilType: 'मिट्टी का प्रकार',
      selectSoil: 'अपनी मिट्टी का प्रकार चुनें',
      season: 'मौसम',
      selectSeason: 'खेती का मौसम चुनें',
      waterAvailability: 'पानी की उपलब्धता',
      selectWater: 'पानी की उपलब्धता चुनें',
      submit: 'सिफारिशें प्राप्त करें',
    },
    results: {
      title: 'अनुशंसित फसलें',
      whyRecommended: 'क्यों अनुशंसित?',
      soilMatch: '{soil} मिट्टी के लिए उपयुक्त',
      seasonMatch: '{season} के लिए एकदम सही',
      waterMatch: '{water} पानी की उपलब्धता की आवश्यकता है',
      noResults: 'आपके मानदंडों से मेल खाने वाली कोई फसल नहीं मिली। अपने चयन को समायोजित करने का प्रयास करें।',
    },
  },
  
  // Contact page
  contact: {
    title: 'संपर्क करें',
    subtitle: 'किसी भी प्रश्न या सहायता के लिए हमसे संपर्क करें',
    form: {
      name: 'पूरा नाम',
      namePlaceholder: 'अपना नाम दर्ज करें',
      email: 'ईमेल',
      emailPlaceholder: 'अपना ईमेल दर्ज करें',
      phone: 'फ़ोन नंबर',
      phonePlaceholder: 'अपना फ़ोन दर्ज करें',
      message: 'संदेश',
      messagePlaceholder: 'अपना संदेश दर्ज करें',
      submit: 'संदेश भेजें',
      success: 'आपका संदेश सफलतापूर्वक भेज दिया गया है!',
    },
    info: {
      title: 'संपर्क जानकारी',
      address: 'पता',
      addressDetail: 'कृषि विभाग, नई दिल्ली, भारत',
      phone: 'फ़ोन',
      email: 'ईमेल',
      hours: 'कार्य समय',
      hoursDetail: 'सोमवार - शुक्रवार: सुबह 9:00 - शाम 6:00',
    },
  },
  
  // Footer
  footer: {
    tagline: 'आपका स्मार्ट खेती साथी',
    description: 'आधुनिक तकनीक और विशेषज्ञ मार्गदर्शन के साथ भारतीय किसानों को सशक्त बनाना।',
    quickLinks: 'त्वरित लिंक',
    support: 'सहायता',
    helpCenter: 'सहायता केंद्र',
    faq: 'अक्सर पूछे जाने वाले प्रश्न',
    terms: 'सेवा की शर्तें',
    privacy: 'गोपनीयता नीति',
    allRights: 'सर्वाधिकार सुरक्षित।',
  },
  
  // Common
  common: {
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    tryAgain: 'पुनः प्रयास करें',
    close: 'बंद करें',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    delete: 'हटाएं',
    edit: 'संपादित करें',
    view: 'देखें',
    search: 'खोजें',
  },
};