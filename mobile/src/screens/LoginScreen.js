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
import { ASSISTANCE_CONTACT_1, makePhoneCall } from "../constants/assistance";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing Fields", "Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      await login(email.trim().toLowerCase(), password);
      Alert.alert("Login Successful", "Welcome back to Rozgaar Setu!");
      navigation.navigate("Home");
    } catch (err) {
      Alert.alert(
        "Login Failed",
        err.response?.data?.message || err.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* BRAND HEADER */}
      <View style={styles.brandContainer}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>R</Text>
        </View>
        <Text style={styles.appName}>
          Rozgaar <Text style={styles.appHighlight}>Setu</Text>
        </Text>
        <Text style={styles.appTagline}>
          Local Employment & Artisan Platform
        </Text>
      </View>

      {/* FORM CARD */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Login to Your Account</Text>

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
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#94A3B8"
        />

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.loginBtnText}>Login</Text>
          )}
        </TouchableOpacity>

        <View style={styles.registerRow}>
          <Text style={styles.registerPrompt}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.registerLink}>Register Here</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* OFFLINE ASSISTANCE / DIRECT HELPLINE CARD */}
      <View style={styles.helpCard}>
        <Text style={styles.helpHeader}>📞 Having trouble logging in?</Text>
        <Text style={styles.helpSub}>
          Don't worry! You can call our assistance team directly. We will register you or find work for you over the phone.
        </Text>

        <TouchableOpacity
          style={styles.callHelplineBtn}
          onPress={() => makePhoneCall(ASSISTANCE_CONTACT_1)}
          activeOpacity={0.8}
        >
          <Text style={styles.callHelplineBtnText}>
            📞 CALL ROZGAAR SETU: {ASSISTANCE_CONTACT_1}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.openAssistanceBtn}
          onPress={() => navigation.navigate("OfflineAssistance")}
          activeOpacity={0.8}
        >
          <Text style={styles.openAssistanceBtnText}>
            Open Complete Offline Support Options
          </Text>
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
    padding: 20,
    paddingBottom: 40,
  },
  brandContainer: {
    alignItems: "center",
    marginVertical: 14,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#173B57",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  logoText: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  appName: {
    fontSize: 22,
    fontWeight: "900",
    color: "#173B57",
  },
  appHighlight: {
    color: "#0F9D8A",
  },
  appTagline: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
    fontWeight: "600",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 16,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#173B57",
    marginBottom: 12,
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
    paddingVertical: 10,
    fontSize: 13,
    color: "#1E293B",
  },
  loginBtn: {
    backgroundColor: "#173B57",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  loginBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 14,
  },
  registerPrompt: {
    fontSize: 12,
    color: "#64748B",
  },
  registerLink: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0F9D8A",
  },
  helpCard: {
    backgroundColor: "#FEF3C7",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F59E0B",
  },
  helpHeader: {
    fontSize: 13,
    fontWeight: "900",
    color: "#78350F",
  },
  helpSub: {
    fontSize: 11,
    color: "#92400E",
    lineHeight: 16,
    marginTop: 3,
    marginBottom: 12,
  },
  callHelplineBtn: {
    backgroundColor: "#B45309",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },
  callHelplineBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  openAssistanceBtn: {
    marginTop: 8,
    alignItems: "center",
  },
  openAssistanceBtnText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#92400E",
    textDecorationLine: "underline",
  },
});
