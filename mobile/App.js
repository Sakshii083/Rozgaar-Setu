import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer, createNavigationContainerRef } from "@react-navigation/native";
import { View, StyleSheet } from "react-native";

import { AuthProvider } from "./src/context/AuthContext";
import { LanguageProvider } from "./src/context/LanguageContext";
import AppNavigator from "./src/navigation/AppNavigator";
import OfflineBanner from "./src/components/OfflineBanner";
import OfflineAssistanceScreen from "./src/screens/OfflineAssistanceScreen";
import useNetworkStatus from "./src/hooks/useNetworkStatus";
import { addUnauthorizedHandler, initApiUrl } from "./src/api/client";

const navigationRef = createNavigationContainerRef();

export default function App() {
  const { isOffline, refreshStatus } = useNetworkStatus();
  const [showFullOfflineScreen, setShowFullOfflineScreen] = useState(false);

  useEffect(() => {
    initApiUrl();
    return addUnauthorizedHandler(() => {
      if (navigationRef.isReady()) {
        navigationRef.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
      }
    });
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
              <NavigationContainer ref={navigationRef}>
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
