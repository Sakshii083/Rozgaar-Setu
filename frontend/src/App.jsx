import { RouterProvider } from "react-router-dom";
import router from "./router";
import useOfflineStatus from "./hooks/useOfflineStatus";
import OfflineAssistanceModal from "./components/OfflineAssistanceModal";

function App() {
  const { isOffline, checkConnection } = useOfflineStatus();

  return (
    <>
      <RouterProvider router={router} />
      <OfflineAssistanceModal
        isOpen={isOffline}
        isNetworkOffline={isOffline}
        onRetry={checkConnection}
      />
    </>
  );
}

export default App;
