import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
  ActivityIndicator,
} from "react-native";
import { fetchUserProfile, updateUserProfile } from "../api/services";
import { CITIES, SKILLS } from "../constants/cities";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen({ navigation }) {
  const { user, isAuthenticated, logout, updateUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [city, setCity] = useState(user?.city || "Belgaum (Belagavi)");
  const [skill, setSkill] = useState(user?.skill || "Painter");
  const [experience, setExperience] = useState(String(user?.experience || 2));
  const [dailyWage, setDailyWage] = useState(String(user?.dailyWage || 600));
  const [available, setAvailable] = useState(user?.available ?? true);
  const [about, setAbout] = useState(user?.about || "");

  useEffect(() => {
    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const res = await fetchUserProfile();
      if (res.data?.user) {
        const u = res.data.user;
        setName(u.name || "");
        setPhone(u.phone || "");
        setCity(u.city || "Belgaum (Belagavi)");
        setSkill(u.skill || "Painter");
        setExperience(String(u.experience || 0));
        setDailyWage(String(u.dailyWage || 0));
        setAvailable(u.available ?? true);
        setAbout(u.about || "");
      }
    } catch (err) {
      console.warn("Failed to fetch profile", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Missing Fields", "Name and Phone number are required.");
      return;
    }

    try {
      setSaving(true);
      const updateData = {
        name: name.trim(),
        phone: phone.trim(),
        city,
        skill,
        experience: Number(experience) || 0,
        dailyWage: Number(dailyWage) || 0,
        available,
        about: about.trim(),
      };

      const res = await updateUserProfile(updateData);
      if (res.data?.user) {
        updateUser(res.data.user);
      }
      Alert.alert("Success", "✅ Profile updated successfully!");
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.authContainer}>
        <Text style={styles.authIcon}>👤</Text>
        <Text style={styles.authTitle}>Account Login</Text>
        <Text style={styles.authSub}>
          Log in to view and manage your Rozgaar Setu worker/employer profile.
        </Text>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginBtnText}>Login / Register</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name ? name.charAt(0).toUpperCase() : "U"}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>{name}</Text>
          <Text style={styles.userRole}>
            {user?.role === "employer" ? "🏢 Employer Account" : "👷 Skilled Worker"}
          </Text>
          <Text style={styles.userPhone}>📞 {phone}</Text>
        </View>
      </View>

      {/* FULL NAME */}
      <Text style={styles.label}>Full Name *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Your Full Name"
        placeholderTextColor="#94A3B8"
      />

      {/* PHONE NUMBER */}
      <Text style={styles.label}>Phone Number *</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholder="10-digit mobile number"
        placeholderTextColor="#94A3B8"
      />

      {/* LOCATION SELECTOR (7 REGIONAL LOCATIONS) */}
      <Text style={styles.label}>Your Location / Town (7 Supported Regions) *</Text>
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

      {user?.role === "worker" && (
        <>
          {/* PRIMARY SKILL */}
          <Text style={styles.label}>Primary Trade / Skill *</Text>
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

          {/* EXPERIENCE & DAILY WAGE ROW */}
          <View style={styles.twoCol}>
            <View style={styles.col}>
              <Text style={styles.label}>Experience (Years)</Text>
              <TextInput
                style={styles.input}
                value={experience}
                onChangeText={setExperience}
                keyboardType="numeric"
                placeholder="Years"
                placeholderTextColor="#94A3B8"
              />
            </View>

            <View style={styles.col}>
              <Text style={styles.label}>Expected Daily Wage (₹)</Text>
              <TextInput
                style={styles.input}
                value={dailyWage}
                onChangeText={setDailyWage}
                keyboardType="numeric"
                placeholder="e.g. 650"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* AVAILABILITY TOGGLE */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleTitle}>Available for Work Today</Text>
              <Text style={styles.toggleSub}>
                Employers can see you are ready for local assignments
              </Text>
            </View>
            <Switch
              value={available}
              onValueChange={setAvailable}
              trackColor={{ false: "#CBD5E1", true: "#0F9D8A" }}
              thumbColor={available ? "#FFFFFF" : "#F1F5F9"}
            />
          </View>

          {/* ABOUT / SUMMARY */}
          <Text style={styles.label}>Short Work Experience / About</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={about}
            onChangeText={setAbout}
            multiline
            numberOfLines={3}
            placeholder="Describe your trade background, past projects, tools you own, etc."
            placeholderTextColor="#94A3B8"
          />
        </>
      )}

      {/* SAVE BUTTON */}
      <TouchableOpacity
        style={styles.saveBtn}
        onPress={handleSave}
        disabled={saving}
        activeOpacity={0.8}
      >
        {saving ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.saveBtnText}>Save Profile Changes</Text>
        )}
      </TouchableOpacity>

      {/* LOGOUT BUTTON */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => {
          Alert.alert("Logout", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            { text: "Logout", style: "destructive", onPress: logout },
          ]);
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.logoutBtnText}>🚪 Logout of Account</Text>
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
  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#0F9D8A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  headerInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "900",
    color: "#173B57",
  },
  userRole: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F9D8A",
    marginTop: 1,
  },
  userPhone: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 1,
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
    height: 75,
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
  twoCol: {
    flexDirection: "row",
    gap: 10,
  },
  col: {
    flex: 1,
  },
  toggleRow: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  toggleTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  toggleTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#173B57",
  },
  toggleSub: {
    fontSize: 10,
    color: "#64748B",
    marginTop: 1,
  },
  saveBtn: {
    backgroundColor: "#0F9D8A",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  logoutBtn: {
    backgroundColor: "#FEE2E2",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
  },
  logoutBtnText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "900",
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
  loginBtn: {
    backgroundColor: "#173B57",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  loginBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});
