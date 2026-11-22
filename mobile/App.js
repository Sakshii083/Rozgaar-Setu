import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { View, StyleSheet } from "react-native";

import { AuthProvider } from "./src/context/AuthContext";
import { LanguageProvider } from "./src/context/LanguageContext";
import AppNavigator from "./src/navigation/AppNavigator";
import OfflineBanner from "./src/components/OfflineBanner";
import OfflineAssistanceScreen from "./src/screens/OfflineAssistanceScreen";
import useNetworkStatus from "./src/hooks/useNetworkStatus";
import { initApiUrl } from "./src/api/client";

export default function App() {
  const { isOffline, refreshStatus } = useNetworkStatus();
  const [showFullOfflineScreen, setShowFullOfflineScreen] = useState(false);

  useEffect(() => {
    initApiUrl();
  }, []);

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <AuthProvider>
          <SafeAreaView style={styles.container}>
            <StatusBar style="light" backgroundColor="#173B57" />

            {/* Top persistent offline warning banner when network is down */}
            {isOffline && (
              <OfflineBanner
                onOpenAssistance={() => setShowFullOfflineScreen(true)}
              />
            )}

            {showFullOfflineScreen ? (
              <View style={styles.fullOfflineModal}>
                <OfflineAssistanceScreen isTriggeredByOffline={isOffline} />
              </View>
            ) : (
              <NavigationContainer>
                <AppNavigator />
              </NavigationContainer>
            )}
          </SafeAreaView>
        </AuthProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#173B57",
  },
  fullOfflineModal: {
    flex: 1,
    backgroundColor: "#F4F8FB",
  },
});
