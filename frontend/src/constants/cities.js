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
