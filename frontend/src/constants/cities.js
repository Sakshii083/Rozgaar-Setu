// Predefined list of 7 primary operational locations
export const CITIES = [
  "Belgaum (Belagavi)",
  "Khanapur",
  "Chikodi",
  "Nandgad",
  "Londa",
  "Nagargali",
  "Dandeli",
];

// Multilingual localization map for the 7 locations
export const CITY_LOCALIZED = {
  "Belgaum (Belagavi)": {
    en: "Belgaum (Belagavi)",
    hi: "बेलगाम (बेलगावी)",
    kn: "ಬೆಳಗಾವಿ (ಬೆಳಗಾಂ)",
    mr: "बेळगाव (बेळगावी)",
    te: "బెల్గాం (బెళగావి)",
  },
  "Khanapur": {
    en: "Khanapur",
    hi: "खानापुर",
    kn: "ಖಾನಾಪುರ",
    mr: "खानापूर",
    te: "ఖానాపూర్",
  },
  "Chikodi": {
    en: "Chikodi",
    hi: "चिकोडी",
    kn: "ಚಿಕ್ಕೋಡಿ",
    mr: "चिकोडी",
    te: "చిక్కోడి",
  },
  "Nandgad": {
    en: "Nandgad",
    hi: "नंदगड",
    kn: "ನಂದಗಡ",
    mr: "नंदगड",
    te: "నందగడ్",
  },
  "Londa": {
    en: "Londa",
    hi: "लोंडा",
    kn: "ಲೋಂಡಾ",
    mr: "लोंढा",
    te: "లోండా",
  },
  "Nagargali": {
    en: "Nagargali",
    hi: "नागरगाली",
    kn: "ನಾಗರಗಾಳಿ",
    mr: "नागरगाळी",
    te: "నాగరగాళి",
  },
  "Dandeli": {
    en: "Dandeli",
    hi: "दांदेली",
    kn: "ದಾಂಡೇಲಿ",
    mr: "दांडेली",
    te: "దాండేలి",
  },
};

// Safe helper that always returns a clean display name
export const getCityDisplayName = (cityName, lang = "en") => {
  if (!cityName) return "";
  if (cityName === "Other") return lang === "hi" ? "अन्य" : lang === "kn" ? "ಇತರೆ" : lang === "mr" ? "इतर" : "Other";
  if (CITY_LOCALIZED[cityName] && CITY_LOCALIZED[cityName][lang]) {
    return CITY_LOCALIZED[cityName][lang];
  }
  return cityName;
};

// Offline Assistance Phone Numbers (Provided contacts)
export const ASSISTANCE_CONTACTS = [
  {
    id: "primary",
    name: "Rozgaar Setu Helpline 1",
    phone: "9113045744",
    displayPhone: "91130 45744",
  },
  {
    id: "secondary",
    name: "Rozgaar Setu Helpline 2",
    phone: "9008490558",
    displayPhone: "90084 90558",
  },
];

// Area Coordinator mappings (Mapped to the 2 configured assistance contacts)
export const LOCAL_COORDINATORS = {
  "Belgaum (Belagavi)": {
    area: "Belgaum (Belagavi)",
    name: "Belgaum Area Coordinator",
    phone: "9113045744",
    displayPhone: "91130 45744",
  },
  "Khanapur": {
    area: "Khanapur",
    name: "Khanapur Area Coordinator",
    phone: "9008490558",
    displayPhone: "90084 90558",
  },
  "Chikodi": {
    area: "Chikodi",
    name: "Chikodi Area Coordinator",
    phone: "9113045744",
    displayPhone: "91130 45744",
  },
  "Nandgad": {
    area: "Nandgad",
    name: "Nandgad Area Coordinator",
    phone: "9008490558",
    displayPhone: "90084 90558",
  },
  "Londa": {
    area: "Londa",
    name: "Londa Area Coordinator",
    phone: "9113045744",
    displayPhone: "91130 45744",
  },
  "Nagargali": {
    area: "Nagargali",
    name: "Nagargali Area Coordinator",
    phone: "9008490558",
    displayPhone: "90084 90558",
  },
  "Dandeli": {
    area: "Dandeli",
    name: "Dandeli Area Coordinator",
    phone: "9113045744",
    displayPhone: "91130 45744",
  },
};

export default CITIES;
