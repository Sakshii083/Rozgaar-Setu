import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Linking,
} from "react-native";
import { searchWorkers } from "../api/services";
import { CITIES, SKILLS } from "../constants/cities";
import { makePhoneCall } from "../constants/assistance";

export default function WorkersScreen({ route, navigation }) {
  const initialCity = route.params?.city || "";
  const initialSkill = route.params?.skill || "";

  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedSkill, setSelectedSkill] = useState(initialSkill);

  useEffect(() => {
    loadWorkers();
  }, [selectedCity, selectedSkill]);

  const loadWorkers = async () => {
    try {
      setLoading(true);
      const res = await searchWorkers(selectedSkill, selectedCity);
      setWorkers(res.data.workers || []);
    } catch (err) {
      console.warn("Failed to load workers", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const openWhatsApp = (phone) => {
    if (!phone) return;
    const cleanNumber = String(phone).replace(/\D/g, "");
    const formatted = cleanNumber.startsWith("91") ? cleanNumber : `91${cleanNumber}`;
    Linking.openURL(`https://wa.me/${formatted}`).catch(() => {
      makePhoneCall(phone);
    });
  };

  const renderWorkerCard = ({ item }) => {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(item.fullName || item.name || "W").charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.workerName}>{item.fullName || item.name}</Text>
            <Text style={styles.workerSkill}>🛠️ {item.skill}</Text>
            <Text style={styles.workerLocation}>
              📍 {item.area ? `${item.area}, ` : ""}{item.city}
            </Text>
          </View>
          <View style={styles.wageBox}>
            <Text style={styles.wageAmount}>₹{item.wage || "N/A"}</Text>
            <Text style={styles.wageLabel}>/day</Text>
          </View>
        </View>

        {item.experience && (
          <View style={styles.expBadge}>
            <Text style={styles.expText}>⏱️ Experience: {item.experience}</Text>
          </View>
        )}

        {item.about ? (
          <Text style={styles.aboutText} numberOfLines={2}>
            {item.about}
          </Text>
        ) : null}

        {/* DIRECT CALL & WHATSAPP BUTTONS */}
        <View style={styles.actionRow}>
          {item.phone && (
            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => makePhoneCall(item.phone)}
              activeOpacity={0.8}
            >
              <Text style={styles.callBtnText}>📞 Call {item.phone}</Text>
            </TouchableOpacity>
          )}

          {item.phone && (
            <TouchableOpacity
              style={styles.whatsappBtn}
              onPress={() => openWhatsApp(item.phone)}
              activeOpacity={0.8}
            >
              <Text style={styles.whatsappBtnText}>💬 WhatsApp</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* 7 LOCATION FILTER CHIPS */}
      <View style={styles.filterSection}>
        <Text style={styles.filterTitle}>Filter by Location:</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={["All Cities", ...CITIES]}
          keyExtractor={(item) => item}
          renderItem={({ item }) => {
            const isAll = item === "All Cities";
            const isSelected = isAll ? !selectedCity : selectedCity === item;
            return (
              <TouchableOpacity
                style={[styles.cityChip, isSelected && styles.cityChipActive]}
                onPress={() => setSelectedCity(isAll ? "" : item)}
              >
                <Text style={[styles.cityChipText, isSelected && styles.cityChipTextActive]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />

        {/* TRADE SKILL FILTER CHIPS */}
        <Text style={[styles.filterTitle, { marginTop: 8 }]}>Filter by Trade:</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={["All Trades", ...SKILLS.map((s) => s.id)]}
          keyExtractor={(item) => item}
          renderItem={({ item }) => {
            const isAll = item === "All Trades";
            const isSelected = isAll ? !selectedSkill : selectedSkill === item;
            return (
              <TouchableOpacity
                style={[styles.tradeChip, isSelected && styles.tradeChipActive]}
                onPress={() => setSelectedSkill(isAll ? "" : item)}
              >
                <Text style={[styles.tradeChipText, isSelected && styles.tradeChipTextActive]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* WORKERS LIST */}
      {loading ? (
        <View style={styles.loaderCenter}>
          <ActivityIndicator size="large" color="#0F9D8A" />
          <Text style={styles.loaderText}>Searching local workers...</Text>
        </View>
      ) : (
        <FlatList
          data={workers}
          keyExtractor={(item) => item._id || String(Math.random())}
          renderItem={renderWorkerCard}
          contentContainerStyle={styles.listContent}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            loadWorkers();
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>👷</Text>
              <Text style={styles.emptyTitle}>No workers found for this skill and location</Text>
              <Text style={styles.emptySubtitle}>
                No workers found for this skill and location. Try another skill or city.
              </Text>
              <TouchableOpacity
                style={styles.clearBtn}
                onPress={() => {
                  setSelectedCity("");
                  setSelectedSkill("");
                }}
              >
                <Text style={styles.clearBtnText}>Show All Workers</Text>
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
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  filterTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#64748B",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  cityChip: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 6,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cityChipActive: {
    backgroundColor: "#173B57",
    borderColor: "#173B57",
  },
  cityChipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
  },
  cityChipTextActive: {
    color: "#FFFFFF",
  },
  tradeChip: {
    backgroundColor: "#E6F4F1",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 6,
  },
  tradeChipActive: {
    backgroundColor: "#0F9D8A",
  },
  tradeChipText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0F9D8A",
  },
  tradeChipTextActive: {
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
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#173B57",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
  },
  headerInfo: {
    flex: 1,
  },
  workerName: {
    fontSize: 15,
    fontWeight: "900",
    color: "#173B57",
  },
  workerSkill: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F9D8A",
    marginTop: 1,
  },
  workerLocation: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 1,
  },
  wageBox: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: "center",
  },
  wageAmount: {
    fontSize: 13,
    fontWeight: "900",
    color: "#B45309",
  },
  wageLabel: {
    fontSize: 9,
    color: "#B45309",
    fontWeight: "700",
  },
  expBadge: {
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  expText: {
    fontSize: 11,
    color: "#475569",
    fontWeight: "600",
  },
  aboutText: {
    fontSize: 12,
    color: "#334155",
    marginTop: 6,
    lineHeight: 16,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  callBtn: {
    flex: 1,
    backgroundColor: "#0F9D8A",
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: "center",
  },
  callBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  whatsappBtn: {
    flex: 1,
    backgroundColor: "#10B981",
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: "center",
  },
  whatsappBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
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
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 14,
  },
  clearBtn: {
    backgroundColor: "#173B57",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  clearBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
});
