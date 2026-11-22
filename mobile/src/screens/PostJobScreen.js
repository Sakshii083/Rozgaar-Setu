import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { postNewJob } from "../api/services";
import { CITIES, SKILLS, JOB_TYPES } from "../constants/cities";
import { useAuth } from "../context/AuthContext";

export default function PostJobScreen({ navigation }) {
  const { isAuthenticated, isEmployer } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skill, setSkill] = useState("Painter");
  const [city, setCity] = useState("Belgaum (Belagavi)");
  const [salary, setSalary] = useState("650");
  const [jobType, setJobType] = useState("Daily Wage");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim() || !skill || !city || !salary) {
      Alert.alert("Missing Fields", "Please complete all required fields.");
      return;
    }

    try {
      setLoading(true);
      await postNewJob({
        title: title.trim(),
        description: description.trim(),
        skill,
        city,
        salary: Number(salary),
        jobType,
      });

      Alert.alert(
        "Job Posted Successfully",
        "Your job listing is now live for workers across the region.",
        [{ text: "OK", onPress: () => navigation.navigate("Jobs") }]
      );
    } catch (err) {
      Alert.alert(
        "Post Error",
        err.response?.data?.message || err.message || "Failed to post job."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || !isEmployer) {
    return (
      <View style={styles.authContainer}>
        <Text style={styles.authIcon}>🏢</Text>
        <Text style={styles.authTitle}>Employer Account Required</Text>
        <Text style={styles.authSub}>
          You must be logged in with an Employer account to post jobs on Rozgaar Setu.
        </Text>
        <TouchableOpacity
          style={styles.authBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.authBtnText}>Login as Employer</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Post a Local Job Opening</Text>
      <Text style={styles.subheading}>
        Connect directly with skilled workers in Belgaum & surrounding towns. Zero middleman commission.
      </Text>

      {/* JOB TITLE */}
      <Text style={styles.label}>Job Title *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Need 2 Experienced Painters for House"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor="#94A3B8"
      />

      {/* SELECT 7 LOCATIONS */}
      <Text style={styles.label}>Location / City (7 Supported Regions) *</Text>
      <View style={styles.chipsContainer}>
        {CITIES.map((c) => {
          const isSelected = city === c;
          return (
            <TouchableOpacity
              key={c}
              style={[styles.chip, isSelected && styles.chipActive]}
              onPress={() => setCity(c)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                📍 {c}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* SELECT TRADE / SKILL */}
      <Text style={styles.label}>Required Trade / Skill *</Text>
      <View style={styles.chipsContainer}>
        {SKILLS.map((s) => {
          const isSelected = skill === s.id;
          return (
            <TouchableOpacity
              key={s.id}
              style={[styles.chip, isSelected && styles.chipActive]}
              onPress={() => setSkill(s.id)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                {s.icon} {s.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* OFFERED WAGE */}
      <Text style={styles.label}>Offered Daily Wage (₹) *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 700"
        value={salary}
        onChangeText={setSalary}
        keyboardType="numeric"
        placeholderTextColor="#94A3B8"
      />

      {/* JOB TYPE */}
      <Text style={styles.label}>Job Arrangement *</Text>
      <View style={styles.chipsContainer}>
        {JOB_TYPES.map((t) => {
          const isSelected = jobType === t;
          return (
            <TouchableOpacity
              key={t}
              style={[styles.chip, isSelected && styles.chipActive]}
              onPress={() => setJobType(t)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                ⏱️ {t}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* DESCRIPTION */}
      <Text style={styles.label}>Description & Work Requirements *</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe the nature of work, duration, site location, tools required, etc."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        placeholderTextColor="#94A3B8"
      />

      {/* SUBMIT BUTTON */}
      <TouchableOpacity
        style={styles.submitBtn}
        onPress={handleSubmit}
        disabled={loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.submitBtnText}>Publish Job Listing</Text>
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
  heading: {
    fontSize: 18,
    fontWeight: "900",
    color: "#173B57",
  },
  subheading: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
    marginBottom: 16,
    lineHeight: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: "#1E293B",
  },
  textArea: {
    height: 90,
    textAlignVertical: "top",
  },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  chipActive: {
    backgroundColor: "#173B57",
    borderColor: "#173B57",
  },
  chipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#334155",
  },
  chipTextActive: {
    color: "#FFFFFF",
  },
  submitBtn: {
    backgroundColor: "#0F9D8A",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  submitBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  authContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  authIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  authTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#173B57",
  },
  authSub: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 16,
  },
  authBtn: {
    backgroundColor: "#173B57",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  authBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
});
