import { Linking, Platform, Alert } from "react-native";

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

// Trigger Native Phone Call
export const makePhoneCall = async (phoneNumber) => {
  const url = `tel:${phoneNumber}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Call Dialing", `Please call: ${phoneNumber}`);
    }
  } catch (err) {
    // Fallback: try opening directly
    Linking.openURL(url).catch(() => {
      Alert.alert("Unable to open dialer", `Please dial ${phoneNumber} directly from your phone.`);
    });
  }
};

// Trigger Native SMS App with Pre-filled Message
export const sendNativeSMS = async (phoneNumber, message) => {
  const encodedBody = encodeURIComponent(message);
  const separator = Platform.OS === "ios" ? "&" : "?";
  const url = `sms:${phoneNumber}${separator}body=${encodedBody}`;

  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("SMS Assistance", `Send SMS to: ${phoneNumber}\n\nMessage:\n${message}`);
    }
  } catch (err) {
    Linking.openURL(url).catch(() => {
      Alert.alert("Unable to open SMS", `Please text ${phoneNumber} with your requirement.`);
    });
  }
};
