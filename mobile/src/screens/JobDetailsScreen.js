import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { applyForJob } from "../api/services";
import { useAuth } from "../context/AuthContext";
import { makePhoneCall } from "../constants/assistance";

export default function JobDetailsScreen({ route, navigation }) {
  const { job } = route.params;
  const { isAuthenticated, isWorker } = useAuth();
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Login Required",
        "Please login as a worker to apply for this job.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Login", onPress: () => navigation.navigate("Login") },
        ]
      );
      return;
    }

    try {
      setApplying(true);
      await applyForJob(job._id);
      setApplied(true);
      Alert.alert("Success", "✅ Application submitted! The employer will contact you.");
    } catch (err) {
      Alert.alert(
        "Application Error",
        err.response?.data?.message || err.message || "Failed to submit application."
      );
    } finally {
      setApplying(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* HEADER CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>{job.title}</Text>
        <Text style={styles.employerName}>
          🏢 {job.employer?.name || "Verified Local Employer"}
        </Text>

        <View style={styles.wageBox}>
          <Text style={styles.wageAmount}>₹{job.salary}</Text>
          <Text style={styles.wageUnit}>Daily Wage / Rate</Text>
        </View>

        <View style={styles.pillRow}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>🛠️ {job.skill}</Text>
          </View>
          <View style={[styles.pill, styles.pillLocation]}>
            <Text style={styles.pillLocationText}>📍 {job.city}</Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillText}>⏱️ {job.jobType}</Text>
          </View>
        </View>
      </View>

      {/* DESCRIPTION */}
      <View style={styles.card}>
        <Text style={styles.sectionHeader}>Job Requirements & Details</Text>
        <Text style={styles.descriptionText}>{job.description}</Text>
      </View>

      {/* EMPLOYER CONTACT CARD */}
      {job.employer && (
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Employer Details</Text>
          <Text style={styles.employerContactName}>👤 {job.employer.name}</Text>
          {job.employer.city && (
            <Text style={styles.employerContactSub}>📍 Based in: {job.employer.city}</Text>
          )}

          {job.employer.phone && (
            <TouchableOpacity
              style={styles.employerCallBtn}
              onPress={() => makePhoneCall(job.employer.phone)}
              activeOpacity={0.8}
            >
              <Text style={styles.employerCallBtnText}>
                📞 Call Employer: {job.employer.phone}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* APPLY BUTTON */}
      <TouchableOpacity
        style={[styles.applyBtn, applied && styles.applyBtnDisabled]}
        disabled={applied || applying}
        onPress={handleApply}
        activeOpacity={0.8}
      >
        {applying ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.applyBtnText}>
            {applied ? "✓ Application Submitted" : "⚡ Apply for this Job"}
          </Text>
        )}
      </TouchableOpacity>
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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "900",
    color: "#173B57",
  },
  employerName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#64748B",
    marginTop: 4,
  },
  wageBox: {
    backgroundColor: "#E6F4F1",
    borderRadius: 12,
    padding: 12,
    marginVertical: 12,
    alignItems: "center",
  },
  wageAmount: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0F9D8A",
  },
  wageUnit: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0F9D8A",
    marginTop: 2,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  pillText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
  },
  pillLocation: {
    backgroundColor: "#FEF3C7",
  },
  pillLocationText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#92400E",
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: "900",
    color: "#173B57",
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 13,
    color: "#334155",
    lineHeight: 20,
  },
  employerContactName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#172B4D",
  },
  employerContactSub: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
    marginBottom: 10,
  },
  employerCallBtn: {
    backgroundColor: "#173B57",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  employerCallBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  applyBtn: {
    backgroundColor: "#0F9D8A",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  applyBtnDisabled: {
    backgroundColor: "#94A3B8",
  },
  applyBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
});
