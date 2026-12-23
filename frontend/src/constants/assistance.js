// Rozgaar Setu Official Assistance Contacts (Stored Locally for Zero-Network Offline Access)
export const ASSISTANCE_CONTACT_1 = "9113045744";
export const ASSISTANCE_CONTACT_2 = "9008490558";

export const ASSISTANCE_CONTACTS = [
  {
    id: "contact_1",
    label: "Rozgaar Setu Assistance Line 1",
    phone: ASSISTANCE_CONTACT_1,
    formattedPhone: "+91 91130 45744",
  },
  {
    id: "contact_2",
    label: "Rozgaar Setu Assistance Line 2",
    phone: ASSISTANCE_CONTACT_2,
    formattedPhone: "+91 90084 90558",
  },
];

// Area-Specific Coordinators for the 7 Regional Locations
// (Mapped to the 2 verified assistance contacts until individual coordinators are designated)
export const AREA_COORDINATORS = [
  {
    area: "Belgaum (Belagavi)",
    coordinatorName: "Belgaum Regional Coordinator",
    phone: ASSISTANCE_CONTACT_1,
    formattedPhone: "+91 91130 45744",
  },
  {
    area: "Khanapur",
    coordinatorName: "Khanapur Regional Coordinator",
    phone: ASSISTANCE_CONTACT_2,
    formattedPhone: "+91 90084 90558",
  },
  {
    area: "Chikodi",
    coordinatorName: "Chikodi Regional Coordinator",
    phone: ASSISTANCE_CONTACT_1,
    formattedPhone: "+91 91130 45744",
  },
  {
    area: "Nandgad",
    coordinatorName: "Nandgad Regional Coordinator",
    phone: ASSISTANCE_CONTACT_2,
    formattedPhone: "+91 90084 90558",
  },
  {
    area: "Londa",
    coordinatorName: "Londa Regional Coordinator",
    phone: ASSISTANCE_CONTACT_1,
    formattedPhone: "+91 91130 45744",
  },
  {
    area: "Nagargali",
    coordinatorName: "Nagargali Regional Coordinator",
    phone: ASSISTANCE_CONTACT_2,
    formattedPhone: "+91 90084 90558",
  },
  {
    area: "Dandeli",
    coordinatorName: "Dandeli Regional Coordinator",
    phone: ASSISTANCE_CONTACT_1,
    formattedPhone: "+91 91130 45744",
  },
];

export const DEFAULT_SMS_TEMPLATE = (requirement = "", location = "", name = "") => {
  const reqText = requirement.trim() || "________";
  const locText = location.trim() || "________";
  const namePart = name.trim() ? ` My name is: ${name.trim()}.` : "";
  return `Hello Rozgaar Setu team. I need assistance.${namePart} My requirement is: ${reqText}. My location is: ${locText}.`;
};
