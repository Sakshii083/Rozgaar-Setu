import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ASSISTANCE_CONTACT_1, makePhoneCall } from "../constants/assistance";

export default function OfflineBanner({ onOpenAssistance }) {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>⚠️ NO INTERNET CONNECTION</Text>
        <Text style={styles.subtitle}>
          Helpline is active offline: {ASSISTANCE_CONTACT_1}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.callButton}
          onPress={() => makePhoneCall(ASSISTANCE_CONTACT_1)}
          activeOpacity={0.8}
        >
          <Text style={styles.callButtonText}>📞 CALL</Text>
        </TouchableOpacity>
        {onOpenAssistance && (
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={onOpenAssistance}
            activeOpacity={0.8}
          >
            <Text style={styles.detailsButtonText}>HELP</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#DC2626",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textContainer: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  subtitle: {
    color: "#FEE2E2",
    fontSize: 11,
    marginTop: 2,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: 6,
  },
  callButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  callButtonText: {
    color: "#DC2626",
    fontSize: 11,
    fontWeight: "900",
  },
  detailsButton: {
    backgroundColor: "#991B1B",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  detailsButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
});
