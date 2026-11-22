import { useState, useEffect } from "react";
import NetInfo from "@react-native-community/netinfo";

export function useNetworkStatus() {
  const [isOffline, setIsOffline] = useState(false);
  const [connectionType, setConnectionType] = useState("unknown");

  useEffect(() => {
    // Subscribe to network state updates
    const unsubscribe = NetInfo.addEventListener((state) => {
      const offline = state.isConnected === false || state.isInternetReachable === false;
      setIsOffline(offline);
      setConnectionType(state.type || "unknown");
    });

    // Initial check
    NetInfo.fetch().then((state) => {
      const offline = state.isConnected === false || state.isInternetReachable === false;
      setIsOffline(offline);
      setConnectionType(state.type || "unknown");
    }).catch(() => {});

    return () => {
      unsubscribe();
    };
  }, []);

  const refreshStatus = async () => {
    try {
      const state = await NetInfo.fetch();
      const offline = state.isConnected === false || state.isInternetReachable === false;
      setIsOffline(offline);
      return !offline;
    } catch {
      return true;
    }
  };

  return { isOffline, connectionType, refreshStatus };
}

export default useNetworkStatus;
