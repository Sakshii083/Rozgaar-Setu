import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import {
  fetchWorkerApplications,
  fetchEmployerApplications,
  updateApplicationStatus,
} from "../api/services";
import { useAuth } from "../context/AuthContext";
import { makePhoneCall } from "../constants/assistance";

export default function ApplicationsScreen({ navigation }) {
  const { isAuthenticated, isWorker, isEmployer, user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadApplications();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, isWorker]);

  const loadApplications = async () => {
    try {
      setLoading(true);
      if (isEmployer) {
        const res = await fetchEmployerApplications();
        setApplications(res.data.applications || []);
      } else {
        const res = await fetchWorkerApplications();
        setApplications(res.data.applications || []);
      }
    } catch (err) {
      console.warn("Failed to load applications", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await updateApplicationStatus(appId, newStatus);
      setApplications((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a))
      );
      Alert.alert("Success", `Application marked as ${newStatus}.`);
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Failed to update status.");
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "Accepted":
        return styles.statusAccepted;
      case "Rejected":
        return styles.statusRejected;
      default:
        return styles.statusPending;
    }
  };

  const renderWorkerAppCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardLeft}>
          <Text style={styles.jobTitle}>{item.job?.title || "Job Listing"}</Text>
          <Text style={styles.employerName}>
            🏢 {item.employer?.name || "Local Employer"}
          </Text>
        </View>
        <View style={[styles.statusBadge, getStatusBadgeStyle(item.status)]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>📍 {item.job?.city || "Local Area"}</Text>
        <Text style={styles.metaText}>₹{item.job?.salary}/day</Text>
        <Text style={styles.metaText}>⏱️ {item.job?.jobType}</Text>
      </View>

      {item.employer?.phone && (
        <TouchableOpacity
          style={styles.callEmployerBtn}
          onPress={() => makePhoneCall(item.employer.phone)}
        >
          <Text style={styles.callEmployerText}>📞 Call Employer: {item.employer.phone}</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderEmployerAppCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardLeft}>
          <Text style={styles.candidateName}>
            👤 {item.worker?.name || "Worker Candidate"}
          </Text>
          <Text style={styles.jobRef}>
            Applied for: {item.job?.title || "Your Job Posting"}
          </Text>
        </View>
        <View style={[styles.statusBadge, getStatusBadgeStyle(item.status)]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>🛠️ {item.worker?.skill || "Worker"}</Text>
        <Text style={styles.metaText}>📍 {item.worker?.city || "Local"}</Text>
        <Text style={styles.metaText}>₹{item.worker?.dailyWage || item.job?.salary}/day</Text>
      </View>

      {/* ACTION BUTTONS FOR EMPLOYER */}
      <View style={styles.employerActionRow}>
        {item.worker?.phone && (
          <TouchableOpacity
            style={styles.actionCallBtn}
            onPress={() => makePhoneCall(item.worker.phone)}
          >
            <Text style={styles.actionCallText}>📞 Call</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.actionAcceptBtn}
          onPress={() => handleStatusChange(item._id, "Accepted")}
        >
          <Text style={styles.actionAcceptText}>✓ Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionRejectBtn}
          onPress={() => handleStatusChange(item._id, "Rejected")}
        >
          <Text style={styles.actionRejectText}>✕ Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (!isAuthenticated) {
    return (
      <View style={styles.authPromptContainer}>
        <Text style={styles.authPromptIcon}>🔒</Text>
        <Text style={styles.authPromptTitle}>Login Required</Text>
        <Text style={styles.authPromptSub}>
          Please login to view and track your job applications.
        </Text>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginBtnText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>
          {isEmployer ? "Applications Received" : "My Job Applications"}
        </Text>
        <Text style={styles.headerCount}>{applications.length} Total</Text>
      </View>

      {loading ? (
        <View style={styles.loaderCenter}>
          <ActivityIndicator size="large" color="#0F9D8A" />
          <Text style={styles.loaderText}>Loading applications...</Text>
        </View>
      ) : (
        <FlatList
          data={applications}
          keyExtractor={(item) => item._id}
          renderItem={isEmployer ? renderEmployerAppCard : renderWorkerAppCard}
          contentContainerStyle={styles.listContent}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            loadApplications();
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📄</Text>
              <Text style={styles.emptyTitle}>No applications found</Text>
              <Text style={styles.emptySubtitle}>
                {isEmployer
                  ? "You have not received any applications for your posted jobs yet."
                  : "You have not applied for any jobs yet. Browse jobs to apply."}
              </Text>
              {!isEmployer && (
                <TouchableOpacity
                  style={styles.browseJobsBtn}
                  onPress={() => navigation.navigate("Jobs")}
                >
                  <Text style={styles.browseJobsText}>Browse Available Jobs</Text>
                </TouchableOpacity>
              )}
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
  headerBar: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#173B57",
  },
  headerCount: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0F9D8A",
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
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardLeft: {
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
    color: "#64748B",
    fontWeight: "600",
    marginTop: 2,
  },
  candidateName: {
    fontSize: 15,
    fontWeight: "900",
    color: "#173B57",
  },
  jobRef: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusPending: {
    backgroundColor: "#FEF3C7",
  },
  statusAccepted: {
    backgroundColor: "#DCFCE7",
  },
  statusRejected: {
    backgroundColor: "#FEE2E2",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#1E293B",
  },
  metaRow: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 8,
  },
  metaText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
  },
  callEmployerBtn: {
    backgroundColor: "#E6F4F1",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  callEmployerText: {
    color: "#0F9D8A",
    fontSize: 12,
    fontWeight: "800",
  },
  employerActionRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  actionCallBtn: {
    flex: 1,
    backgroundColor: "#173B57",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  actionCallText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  actionAcceptBtn: {
    flex: 1,
    backgroundColor: "#10B981",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  actionAcceptText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  actionRejectBtn: {
    flex: 1,
    backgroundColor: "#EF4444",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  actionRejectText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  loaderCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loaderText: {
    marginTop: 8,
    fontSize: 12,
    color: "#64748B",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 15,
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
  browseJobsBtn: {
    backgroundColor: "#0F9D8A",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  browseJobsText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  authPromptContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  authPromptIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  authPromptTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#173B57",
  },
  authPromptSub: {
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
