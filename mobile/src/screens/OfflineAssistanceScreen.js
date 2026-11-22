import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import {
  ASSISTANCE_CONTACT_1,
  ASSISTANCE_CONTACT_2,
  AREA_COORDINATORS,
  DEFAULT_SMS_TEMPLATE,
  makePhoneCall,
  sendNativeSMS,
} from "../constants/assistance";
import { CITIES } from "../constants/cities";
import { useLanguage } from "../context/LanguageContext";

export default function OfflineAssistanceScreen({ isTriggeredByOffline = false }) {
  const { t } = useLanguage();
  const [selectedLocation, setSelectedLocation] = useState("Belgaum (Belagavi)");
  const [requirement, setRequirement] = useState("");
  const [userName, setUserName] = useState("");
  const [selectedContactPhone, setSelectedContactPhone] = useState(ASSISTANCE_CONTACT_1);

  const matchedCoordinator =
    AREA_COORDINATORS.find((c) => c.area === selectedLocation) ||
    AREA_COORDINATORS[0];

  const handleSendSMS = () => {
    const message = DEFAULT_SMS_TEMPLATE(requirement, selectedLocation, userName);
    sendNativeSMS(selectedContactPhone, message);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* STATUS BADGE */}
      <View style={styles.badgeContainer}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {isTriggeredByOffline ? "⚠️ OFFLINE MODE" : "📞 ZERO DATA HELPLINE"}
          </Text>
        </View>
      </View>

      {/* HEADING */}
      <Text style={styles.heading}>
        {isTriggeredByOffline ? "NO INTERNET CONNECTION" : "ROZGAAR SETU ASSISTANCE"}
      </Text>

      {/* MESSAGE BOX */}
      <View style={styles.messageBox}>
        <Text style={styles.messageText}>
          {isTriggeredByOffline
            ? "Internet connection is currently unavailable.\n\nDon't worry! You can still contact the Rozgaar Setu assistance team directly by phone.\n\nTell us what job, worker, service, or help you need. Our team will assist you."
            : "Need help finding work, finding a worker, or using the app?\n\nYou can contact our assistance team directly by phone or SMS without needing active mobile data. We are here to support local workers and employers."}
        </Text>
      </View>

      {/* TWO PRIMARY CONTACT CARDS */}
      <View style={styles.cardsRow}>
        {/* Contact Card 1 */}
        <View style={[styles.card, styles.cardPrimary]}>
          <Text style={styles.cardTag}>ASSISTANCE LINE 1</Text>
          <Text style={styles.phoneNumber}>{ASSISTANCE_CONTACT_1}</Text>
          <Text style={styles.phoneSub}>Direct phone assistance</Text>

          <TouchableOpacity
            style={styles.callButtonPrimary}
            onPress={() => makePhoneCall(ASSISTANCE_CONTACT_1)}
            activeOpacity={0.8}
          >
            <Text style={styles.callButtonText}>📞 CALL NOW</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Card 2 */}
        <View style={[styles.card, styles.cardSecondary]}>
          <Text style={styles.cardTagSecondary}>ASSISTANCE LINE 2</Text>
          <Text style={styles.phoneNumber}>{ASSISTANCE_CONTACT_2}</Text>
          <Text style={styles.phoneSub}>Direct employer support</Text>

          <TouchableOpacity
            style={styles.callButtonSecondary}
            onPress={() => makePhoneCall(ASSISTANCE_CONTACT_2)}
            activeOpacity={0.8}
          >
            <Text style={styles.callButtonText}>📞 CALL NOW</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* AREA COORDINATOR SUPPORT SYSTEM */}
      <View style={styles.coordinatorSection}>
        <Text style={styles.sectionTitle}>📍 Local Area Coordinator</Text>
        <Text style={styles.sectionSubtitle}>
          Select your town or village to connect with your regional assistance coordinator:
        </Text>

        <View style={styles.cityChipsContainer}>
          {CITIES.map((city) => {
            const isSelected = selectedLocation === city;
            return (
              <TouchableOpacity
                key={city}
                style={[styles.cityChip, isSelected && styles.cityChipActive]}
                onPress={() => setSelectedLocation(city)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.cityChipText,
                    isSelected && styles.cityChipTextActive,
                  ]}
                >
                  {city}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.matchedCard}>
          <View style={styles.matchedInfo}>
            <Text style={styles.matchedName}>
              {matchedCoordinator.coordinatorName}
            </Text>
            <Text style={styles.matchedPhone}>{matchedCoordinator.phone}</Text>
            <Text style={styles.matchedArea}>
              Area: {matchedCoordinator.area}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.coordinatorCallBtn}
            onPress={() => makePhoneCall(matchedCoordinator.phone)}
            activeOpacity={0.8}
          >
            <Text style={styles.coordinatorCallBtnText}>Call</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SMS ASSISTANCE FEATURE */}
      <View style={styles.smsSection}>
        <View style={styles.smsHeader}>
          <Text style={styles.sectionTitle}>💬 SMS Assistance</Text>
          <Text style={styles.smsBadge}>No Data Plan Needed</Text>
        </View>
        <Text style={styles.sectionSubtitle}>
          Send a native SMS directly to our assistance team. Your phone's SMS app will open with your details ready to send.
        </Text>

        <Text style={styles.label}>Your Name (Optional):</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Ramesh Patil"
          value={userName}
          onChangeText={setUserName}
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>What do you need help with? *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="e.g. Need a skilled mason for 3 days in Khanapur / Looking for driving jobs"
          value={requirement}
          onChangeText={setRequirement}
          multiline
          numberOfLines={3}
          placeholderTextColor="#94A3B8"
        />

        <View style={styles.previewBox}>
          <Text style={styles.previewLabel}>SMS Preview:</Text>
          <Text style={styles.previewText}>
            "{DEFAULT_SMS_TEMPLATE(requirement, selectedLocation, userName)}"
          </Text>
        </View>

        <TouchableOpacity
          style={styles.smsButton}
          onPress={handleSendSMS}
          activeOpacity={0.8}
        >
          <Text style={styles.smsButtonText}>✉️ SEND SMS FOR HELP</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FB",
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  badgeContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  badge: {
    backgroundColor: "#FEE2E2",
    borderColor: "#EF4444",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    color: "#B91C1C",
    fontWeight: "900",
    fontSize: 11,
    letterSpacing: 0.5,
  },
  heading: {
    fontSize: 22,
    fontWeight: "900",
    color: "#173B57",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  messageBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    padding: 14,
    marginTop: 10,
    marginBottom: 16,
  },
  messageText: {
    fontSize: 13,
    color: "#334155",
    lineHeight: 20,
    fontWeight: "600",
  },
  cardsRow: {
    gap: 12,
    marginBottom: 18,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 3,
  },
  cardPrimary: {
    borderColor: "#0F9D8A",
    backgroundColor: "#F2FAF8",
  },
  cardSecondary: {
    borderColor: "#173B57",
    backgroundColor: "#F8FAFC",
  },
  cardTag: {
    fontSize: 11,
    fontWeight: "900",
    color: "#0F9D8A",
    letterSpacing: 0.5,
  },
  cardTagSecondary: {
    fontSize: 11,
    fontWeight: "900",
    color: "#173B57",
    letterSpacing: 0.5,
  },
  phoneNumber: {
    fontSize: 26,
    fontWeight: "900",
    color: "#173B57",
    letterSpacing: 1,
    marginVertical: 4,
  },
  phoneSub: {
    fontSize: 11,
    color: "#64748B",
    marginBottom: 10,
  },
  callButtonPrimary: {
    backgroundColor: "#0F9D8A",
    width: "100%",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  callButtonSecondary: {
    backgroundColor: "#173B57",
    width: "100%",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  callButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 0.5,
  },
  coordinatorSection: {
    backgroundColor: "#FEF3C7",
    borderColor: "#F59E0B",
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#78350F",
  },
  sectionSubtitle: {
    fontSize: 11,
    color: "#92400E",
    marginTop: 2,
    marginBottom: 10,
    lineHeight: 16,
  },
  cityChipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 12,
  },
  cityChip: {
    backgroundColor: "#FFFFFF",
    borderColor: "#FCD34D",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  cityChipActive: {
    backgroundColor: "#B45309",
    borderColor: "#B45309",
  },
  cityChipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#78350F",
  },
  cityChipTextActive: {
    color: "#FFFFFF",
  },
  matchedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#FDE68A",
  },
  matchedInfo: {
    flex: 1,
  },
  matchedName: {
    fontSize: 13,
    fontWeight: "800",
    color: "#173B57",
  },
  matchedPhone: {
    fontSize: 15,
    fontWeight: "900",
    color: "#0F9D8A",
    marginTop: 1,
  },
  matchedArea: {
    fontSize: 10,
    color: "#64748B",
  },
  coordinatorCallBtn: {
    backgroundColor: "#0F9D8A",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  coordinatorCallBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
  },
  smsSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderColor: "#CBD5E1",
    borderWidth: 1,
    padding: 16,
  },
  smsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  smsBadge: {
    backgroundColor: "#E2E8F0",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    fontSize: 10,
    fontWeight: "800",
    color: "#475569",
  },
  label: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: "#1E293B",
  },
  textArea: {
    height: 70,
    textAlignVertical: "top",
  },
  previewBox: {
    backgroundColor: "#F1F5F9",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  previewLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#64748B",
  },
  previewText: {
    fontSize: 11,
    color: "#334155",
    marginTop: 2,
    fontStyle: "italic",
  },
  smsButton: {
    backgroundColor: "#F4B942",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  smsButtonText: {
    color: "#172B4D",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});
