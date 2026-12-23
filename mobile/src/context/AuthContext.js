import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser, registerUser, fetchUserProfile } from "../api/services";
import { addUnauthorizedHandler } from "../api/client";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
    return addUnauthorizedHandler(() => {
      setToken(null);
      setUser(null);
    });
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem("token");
      const storedUser = await AsyncStorage.getItem("user");

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        // Refresh profile in background
        fetchUserProfile()
          .then((res) => {
            if (res.data?.user) {
              setUser(res.data.user);
              AsyncStorage.setItem("user", JSON.stringify(res.data.user));
            }
          })
          .catch(() => {});
      }
    } catch (err) {
      console.warn("Failed to load stored authentication", err);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await loginUser(email, password);
    const { token: receivedToken, user: receivedUser } = res.data;

    setToken(receivedToken);
    setUser(receivedUser);

    await AsyncStorage.setItem("token", receivedToken);
    await AsyncStorage.setItem("user", JSON.stringify(receivedUser));

    return receivedUser;
  };

  const register = async (userData) => {
    const res = await registerUser(userData);
    return res.data;
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
  };

  const updateUser = async (updatedFields) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      AsyncStorage.setItem("user", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token,
        isWorker: user?.role === "worker",
        isEmployer: user?.role === "employer",
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
