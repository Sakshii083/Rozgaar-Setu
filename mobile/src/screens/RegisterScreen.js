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
import { useAuth } from "../context/AuthContext";
import { CITIES } from "../constants/cities";
import { ASSISTANCE_CONTACT_1, makePhoneCall } from "../constants/assistance";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();

  const [role, setRole] = useState("worker");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("Belgaum (Belagavi)");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !phone.trim() || !email.trim() || !password) {
      Alert.alert("Missing Fields", "Please complete all required fields.");
      return;
    }

    if (phone.trim().length !== 10) {
      Alert.alert("Invalid Phone", "Please enter a valid 10-digit Indian phone number.");
      return;
    }

    try {
      setLoading(true);
      await register({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        city,
      });

      Alert.alert(
        "Registration Successful",
        "Your account has been created! Please login to proceed.",
        [{ text: "OK", onPress: () => navigation.navigate("Login") }]
      );
    } catch (err) {
      Alert.alert(
        "Registration Error",
        err.response?.data?.message || err.message || "Failed to create account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Create Rozgaar Setu Account</Text>
      <Text style={styles.subheading}>
        Connect directly with local opportunities without any middlemen.
      </Text>

      {/* ROLE SELECTION */}
      <Text style={styles.label}>Select Your Role *</Text>
      <View style={styles.roleRow}>
        <TouchableOpacity
          style={[styles.roleBtn, role === "worker" && styles.roleBtnActive]}
          onPress={() => setRole("worker")}
          activeOpacity={0.8}
        >
          <Text style={styles.roleIcon}>👷</Text>
          <Text style={[styles.roleText, role === "worker" && styles.roleTextActive]}>
            I am a Worker
          </Text>
          <Text style={styles.roleDesc}>Find daily or local trade jobs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.roleBtn, role === "employer" && styles.roleBtnActive]}
          onPress={() => setRole("employer")}
          activeOpacity={0.8}
        >
          <Text style={styles.roleIcon}>🏢</Text>
          <Text style={[styles.roleText, role === "employer" && styles.roleTextActive]}>
            I am an Employer
          </Text>
          <Text style={styles.roleDesc}>Post jobs & hire workers</Text>
        </TouchableOpacity>
      </View>

      {/* FORM INPUTS */}
      <Text style={styles.label}>Full Name *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Ramesh Patil"
        value={name}
        onChangeText={setName}
        placeholderTextColor="#94A3B8"
      />

      <Text style={styles.label}>Phone Number (10 digits) *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 9876543210"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={10}
        placeholderTextColor="#94A3B8"
      />

      <Text style={styles.label}>Email Address *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. yourname@example.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#94A3B8"
      />

      <Text style={styles.label}>Password *</Text>
      <TextInput
        style={styles.input}
        placeholder="Minimum 6 characters"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#94A3B8"
      />

      {/* 7 LOCATION OPTIONS */}
      <Text style={styles.label}>Your Town / Location (7 Supported Regions) *</Text>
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

      {/* REGISTER BUTTON */}
      <TouchableOpacity
        style={styles.submitBtn}
        onPress={handleRegister}
        disabled={loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.submitBtnText}>Create Account</Text>
        )}
      </TouchableOpacity>

      <View style={styles.loginRow}>
        <Text style={styles.loginPrompt}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginLink}>Login Here</Text>
        </TouchableOpacity>
      </View>

      {/* OFFLINE ASSISTANCE NOTICE */}
      <View style={styles.helpBox}>
        <Text style={styles.helpText}>
          Need help registering? Call our team directly at{" "}
          <Text
            style={styles.helpPhone}
            onPress={() => makePhoneCall(ASSISTANCE_CONTACT_1)}
          >
            {ASSISTANCE_CONTACT_1}
          </Text>
        </Text>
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
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 20,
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
  roleRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },
  roleBtn: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1.5,
    borderColor: "#CBD5E1",
    alignItems: "center",
  },
  roleBtnActive: {
    borderColor: "#0F9D8A",
    backgroundColor: "#F2FAF8",
  },
  roleIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  roleText: {
    fontSize: 12,
    fontWeight: "900",
    color: "#334155",
  },
  roleTextActive: {
    color: "#0F9D8A",
  },
  roleDesc: {
    fontSize: 10,
    color: "#64748B",
    textAlign: "center",
    marginTop: 2,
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
  },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 14,
  },
  loginPrompt: {
    fontSize: 12,
    color: "#64748B",
  },
  loginLink: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0F9D8A",
  },
  helpBox: {
    backgroundColor: "#FEF3C7",
    borderRadius: 12,
    padding: 12,
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#FDE68A",
  },
  helpText: {
    fontSize: 11,
    color: "#78350F",
    textAlign: "center",
  },
  helpPhone: {
    fontWeight: "900",
    color: "#B45309",
    textDecorationLine: "underline",
  },
});
