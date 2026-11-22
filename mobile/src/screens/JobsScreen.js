import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";
import { fetchJobs, applyForJob, fetchWorkerApplications } from "../api/services";
import { CITIES, SKILLS, JOB_TYPES } from "../constants/cities";
import { useAuth } from "../context/AuthContext";

export default function JobsScreen({ route, navigation }) {
  const initialCity = route.params?.city || "";
  const initialSkill = route.params?.skill || "";

  const { isAuthenticated, isWorker } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [appliedJobIds, setAppliedJobIds] = useState(new Set());
  const [applyingId, setApplyingId] = useState(null);

  // Filters
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedSkill, setSelectedSkill] = useState(initialSkill);
  const [selectedType, setSelectedType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadJobs();
    if (isAuthenticated && isWorker) {
      loadMyApplications();
    }
  }, [selectedCity, selectedSkill, selectedType]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCity) params.city = selectedCity;
      if (selectedSkill) params.skill = selectedSkill;
      if (selectedType) params.jobType = selectedType;
      if (searchQuery.trim()) params.search = searchQuery.trim();

      const res = await fetchJobs(params);
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.warn("Failed to load jobs", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadMyApplications = async () => {
    try {
      const res = await fetchWorkerApplications();
      const apps = res.data.applications || [];
      const ids = new Set(apps.map((a) => (a.job?._id || a.job)));
      setAppliedJobIds(ids);
    } catch {}
  };

  const handleApply = async (jobId) => {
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
      setApplyingId(jobId);
      await applyForJob(jobId);
      setAppliedJobIds((prev) => new Set([...prev, jobId]));
      Alert.alert("Success", "✅ Application submitted! The employer will contact you.");
    } catch (err) {
      Alert.alert(
        "Application Error",
        err.response?.data?.message || err.message || "Failed to submit application."
      );
    } finally {
      setApplyingId(null);
    }
  };

  const renderJobCard = ({ item }) => {
    const isApplied = appliedJobIds.has(item._id);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            <Text style={styles.jobTitle}>{item.title}</Text>
            <Text style={styles.employerName}>
              🏢 {item.employer?.name || "Local Employer"}
            </Text>
          </View>
          <View style={styles.wageBadge}>
            <Text style={styles.wageText}>₹{item.salary}</Text>
            <Text style={styles.wageSub}>/day</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>🛠️ {item.skill}</Text>
          </View>
          <View style={styles.tagLocation}>
            <Text style={styles.tagLocationText}>📍 {item.city}</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>⏱️ {item.jobType}</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <TouchableOpacity
            style={styles.detailsBtn}
            onPress={() => navigation.navigate("JobDetails", { job: item })}
            activeOpacity={0.7}
          >
            <Text style={styles.detailsBtnText}>View Details</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.applyBtn,
              isApplied && styles.applyBtnDisabled,
            ]}
            disabled={isApplied || applyingId === item._id}
            onPress={() => handleApply(item._id)}
            activeOpacity={0.8}
          >
            {applyingId === item._id ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.applyBtnText}>
                {isApplied ? "✓ Applied" : "Apply Now"}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* FILTER CONTROLS */}
      <View style={styles.filterSection}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search jobs by trade, city, title..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={loadJobs}
          placeholderTextColor="#94A3B8"
        />

        {/* 7 Location Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          <TouchableOpacity
            style={[styles.filterChip, !selectedCity && styles.filterChipActive]}
            onPress={() => setSelectedCity("")}
          >
            <Text style={[styles.filterChipText, !selectedCity && styles.filterChipTextActive]}>
              All Cities
            </Text>
          </TouchableOpacity>
          {CITIES.map((city) => (
            <TouchableOpacity
              key={city}
              style={[styles.filterChip, selectedCity === city && styles.filterChipActive]}
              onPress={() => setSelectedCity(selectedCity === city ? "" : city)}
            >
              <Text style={[styles.filterChipText, selectedCity === city && styles.filterChipTextActive]}>
                📍 {city}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* JOBS LIST */}
      {loading ? (
        <View style={styles.loaderCenter}>
          <ActivityIndicator size="large" color="#0F9D8A" />
          <Text style={styles.loaderText}>Finding available jobs...</Text>
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item._id}
          renderItem={renderJobCard}
          contentContainerStyle={styles.listContent}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            loadJobs();
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyTitle}>No matching jobs found</Text>
              <Text style={styles.emptySubtitle}>
                No jobs matching this exact criteria. Try selecting "All Cities" or another trade.
              </Text>
              <TouchableOpacity
                style={styles.clearFiltersBtn}
                onPress={() => {
                  setSelectedCity("");
                  setSelectedSkill("");
                  setSelectedType("");
                  setSearchQuery("");
                }}
              >
                <Text style={styles.clearFiltersText}>Clear All Filters</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FB",
  },
  filterSection: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  searchInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: "row",
  },
  filterChip: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 6,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  filterChipActive: {
    backgroundColor: "#173B57",
    borderColor: "#173B57",
  },
  filterChipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
  },
  filterChipTextActive: {
    color: "#FFFFFF",
  },
  listContent: {
    padding: 14,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 6,
  },
  headerLeft: {
    flex: 1,
    paddingRight: 8,
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#173B57",
  },
  employerName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#64748B",
    marginTop: 2,
  },
  wageBadge: {
    backgroundColor: "#E6F4F1",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    alignItems: "center",
  },
  wageText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#0F9D8A",
  },
  wageSub: {
    fontSize: 9,
    color: "#0F9D8A",
    fontWeight: "700",
  },
  description: {
    fontSize: 12,
    color: "#475569",
    lineHeight: 16,
    marginVertical: 6,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginVertical: 6,
  },
  tag: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#475569",
  },
  tagLocation: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagLocationText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#92400E",
  },
  cardFooter: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  detailsBtn: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  detailsBtnText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#475569",
  },
  applyBtn: {
    flex: 1,
    backgroundColor: "#0F9D8A",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  applyBtnDisabled: {
    backgroundColor: "#94A3B8",
  },
  applyBtnText: {
    fontSize: 12,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  loaderCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  loaderText: {
    marginTop: 8,
    fontSize: 12,
    color: "#64748B",
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#173B57",
  },
  emptySubtitle: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 16,
  },
  clearFiltersBtn: {
    backgroundColor: "#173B57",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  clearFiltersText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
});
