import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { CITIES, SKILLS } from "../constants/cities";
import { ASSISTANCE_CONTACT_1, makePhoneCall } from "../constants/assistance";
import { fetchPlatformStats } from "../api/services";

export default function HomeScreen({ navigation }) {
  const { t } = useLanguage();
  const { user, isAuthenticated, isWorker, isEmployer } = useAuth();

  const [stats, setStats] = useState({ workers: 0, jobs: 0, employers: 0, cities: 7 });
  const [loadingStats, setLoadingStats] = useState(true);
  const [selectedCity, setSelectedCity] = useState("Belgaum (Belagavi)");

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await fetchPlatformStats();
      if (res.data) {
        setStats({
          workers: res.data.workers || 0,
          jobs: res.data.jobs || 0,
          employers: res.data.employers || 0,
          cities: res.data.cities || 7,
        });
      }
    } catch {
      // Use fallback defaults
    } finally {
      setLoadingStats(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* PROMINENT EMERGENCY HELPLINE CALLOUT */}
      <TouchableOpacity
        style={styles.helplineBar}
        onPress={() => navigation.navigate("OfflineAssistance")}
        activeOpacity={0.85}
      >
        <View style={styles.helplineIconBox}>
          <Text style={styles.helplineIcon}>📞</Text>
        </View>
        <View style={styles.helplineTextBox}>
          <Text style={styles.helplineTitle}>NEED HELP? CALL ROZGAAR SETU</Text>
          <Text style={styles.helplineSubtitle}>
            Toll-free 9113045744 • Works without internet
          </Text>
        </View>
        <Text style={styles.helplineArrow}>→</Text>
      </TouchableOpacity>

      {/* WELCOME HERO BANNER */}
      <View style={styles.heroBanner}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>LOCAL TALENT • LOCAL JOBS</Text>
        </View>
        <Text style={styles.heroTitle}>
          Connecting Local Workers with{" "}
          <Text style={styles.heroHighlight}>Local Opportunities.</Text>
        </Text>
        <Text style={styles.heroDesc}>
          Direct connection between workers & employers across Belgaum, Khanapur, Chikodi, Nandgad, Londa, Nagargali, and Dandeli. Zero commission.
        </Text>

        {/* PRIMARY ACTION BUTTONS */}
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={styles.primaryCta}
            onPress={() => navigation.navigate("Jobs", { city: selectedCity })}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryCtaText}>💼 Find Jobs</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryCta}
            onPress={() => navigation.navigate("Workers", { city: selectedCity })}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryCtaText}>👷 Find Workers</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 7 OPERATIONAL LOCATIONS FILTER BAR */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📍 Select Your Location</Text>
          <Text style={styles.sectionCount}>7 Regions</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {CITIES.map((city) => {
            const isSelected = selectedCity === city;
            return (
              <TouchableOpacity
                key={city}
                style={[styles.locationChip, isSelected && styles.locationChipActive]}
                onPress={() => setSelectedCity(city)}
                activeOpacity={0.7}
              >
                <Text style={[styles.locationText, isSelected && styles.locationTextActive]}>
                  📍 {city}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* POPULAR TRADES / SKILLS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🛠️ Explore by Trade</Text>
          <Text style={styles.sectionCount}>All Verified</Text>
        </View>

        <View style={styles.skillsGrid}>
          {SKILLS.slice(0, 8).map((skill) => (
            <TouchableOpacity
              key={skill.id}
              style={styles.skillCard}
              onPress={() => navigation.navigate("Workers", { skill: skill.id, city: selectedCity })}
              activeOpacity={0.7}
            >
              <Text style={styles.skillIcon}>{skill.icon}</Text>
              <Text style={styles.skillLabel} numberOfLines={1}>
                {skill.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* LIVE PLATFORM METRICS */}
      <View style={styles.statsCard}>
        <Text style={styles.statsHeader}>📊 LIVE ROZGAAR NETWORK</Text>
        {loadingStats ? (
          <ActivityIndicator size="small" color="#0F9D8A" style={{ marginVertical: 10 }} />
        ) : (
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.workers}</Text>
              <Text style={styles.statLabel}>Workers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.jobs}</Text>
              <Text style={styles.statLabel}>Open Jobs</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.employers}</Text>
              <Text style={styles.statLabel}>Employers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.cities}</Text>
              <Text style={styles.statLabel}>Cities</Text>
            </View>
          </View>
        )}
      </View>

      {/* QUICK HOW IT WORKS */}
      <View style={styles.howItWorksBox}>
        <Text style={styles.howItWorksTitle}>🤝 How Rozgaar Setu Works</Text>
        <View style={styles.stepsList}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}><Text style={styles.stepNumText}>1</Text></View>
            <Text style={styles.stepText}>Choose your trade and location (or post a requirement)</Text>
          </View>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}><Text style={styles.stepNumText}>2</Text></View>
            <Text style={styles.stepText}>Browse verified workers or apply for jobs with 1 tap</Text>
          </View>
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}><Text style={styles.stepNumText}>3</Text></View>
            <Text style={styles.stepText}>Direct phone contact or call our offline helpline</Text>
          </View>
        </View>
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
    paddingBottom: 30,
  },
  helplineBar: {
    backgroundColor: "#F4B942",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  helplineIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  helplineIcon: {
    fontSize: 18,
  },
  helplineTextBox: {
    flex: 1,
  },
  helplineTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: "#172B4D",
    letterSpacing: 0.3,
  },
  helplineSubtitle: {
    fontSize: 11,
    color: "#334155",
    fontWeight: "600",
    marginTop: 1,
  },
  helplineArrow: {
    fontSize: 18,
    fontWeight: "900",
    color: "#172B4D",
    marginLeft: 6,
  },
  heroBanner: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  badge: {
    backgroundColor: "#E6F4F1",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#0F9D8A",
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#173B57",
    lineHeight: 26,
  },
  heroHighlight: {
    color: "#0F9D8A",
  },
  heroDesc: {
    fontSize: 12,
    color: "#64748B",
    lineHeight: 18,
    marginTop: 6,
    marginBottom: 16,
  },
  ctaRow: {
    flexDirection: "row",
    gap: 10,
  },
  primaryCta: {
    flex: 1,
    backgroundColor: "#0F9D8A",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryCtaText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  secondaryCta: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#173B57",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryCtaText: {
    color: "#173B57",
    fontSize: 13,
    fontWeight: "900",
  },
  section: {
    marginBottom: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#173B57",
  },
  sectionCount: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0F9D8A",
  },
  chipScroll: {
    flexDirection: "row",
  },
  locationChip: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  locationChipActive: {
    backgroundColor: "#173B57",
    borderColor: "#173B57",
  },
  locationText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  locationTextActive: {
    color: "#FFFFFF",
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillCard: {
    width: "23%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  skillIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  skillLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#334155",
  },
  statsCard: {
    backgroundColor: "#173B57",
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
  },
  statsHeader: {
    fontSize: 11,
    fontWeight: "900",
    color: "#F4B942",
    letterSpacing: 0.8,
    marginBottom: 10,
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 10,
    color: "#94A3B8",
    marginTop: 2,
    fontWeight: "600",
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  howItWorksBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  howItWorksTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#173B57",
    marginBottom: 10,
  },
  stepsList: {
    gap: 8,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#0F9D8A",
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  stepText: {
    flex: 1,
    fontSize: 11,
    color: "#475569",
    fontWeight: "600",
  },
});
