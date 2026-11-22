import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useLanguage } from "../context/LanguageContext";
import { useNavigation } from "@react-navigation/native";

export default function AppHeader({ title }) {
  const { language, changeLanguage, t } = useLanguage();
  const navigation = useNavigation();

  const nextLang = () => {
    const list = ["en", "hi", "kn", "mr"];
    const currIdx = list.indexOf(language);
    const nextCode = list[(currIdx + 1) % list.length];
    changeLanguage(nextCode);
  };

  const getLangLabel = (code) => {
    switch (code) {
      case "hi":
        return "HI";
      case "kn":
        return "KN";
      case "mr":
        return "MR";
      default:
        return "EN";
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.titleContainer}>
        <Text style={styles.brand}>
          Rozgaar <Text style={styles.brandAccent}>Setu</Text>
        </Text>
        {title ? (
          <Text style={styles.pageTitle}>• {title}</Text>
        ) : (
          <Text style={styles.subtext}>Local Jobs</Text>
        )}
      </View>

      <View style={styles.actions}>
        {/* Prominent Emergency Assistance CTA */}
        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => navigation.navigate("OfflineAssistance")}
          activeOpacity={0.8}
        >
          <Text style={styles.helpIcon}>📞</Text>
          <Text style={styles.helpText}>HELP</Text>
        </TouchableOpacity>

        {/* Vernacular Language Switcher */}
        <TouchableOpacity
          style={styles.langButton}
          onPress={nextLang}
          activeOpacity={0.8}
        >
          <Text style={styles.langText}>🌐 {getLangLabel(language)}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#173B57",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#224A6D",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  brand: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  brandAccent: {
    color: "#0F9D8A",
  },
  pageTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#94A3B8",
  },
  subtext: {
    fontSize: 11,
    color: "#94A3B8",
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  helpButton: {
    backgroundColor: "#F4B942",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  helpIcon: {
    fontSize: 12,
  },
  helpText: {
    color: "#172B4D",
    fontSize: 11,
    fontWeight: "900",
  },
  langButton: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },
  langText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
});
