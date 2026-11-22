import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";

import HomeScreen from "../screens/HomeScreen";
import JobsScreen from "../screens/JobsScreen";
import WorkersScreen from "../screens/WorkersScreen";
import ApplicationsScreen from "../screens/ApplicationsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import JobDetailsScreen from "../screens/JobDetailsScreen";
import PostJobScreen from "../screens/PostJobScreen";
import OfflineAssistanceScreen from "../screens/OfflineAssistanceScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import AppHeader from "../components/AppHeader";
import { useAuth } from "../context/AuthContext";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabNavigator() {
  const { isEmployer } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        header: () => <AppHeader />,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E2E8F0",
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: "#0F9D8A",
        tabBarInactiveTintColor: "#64748B",
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "800",
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Jobs"
        component={JobsScreen}
        options={{
          tabBarLabel: "Jobs",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>💼</Text>,
        }}
      />
      <Tab.Screen
        name="Workers"
        component={WorkersScreen}
        options={{
          tabBarLabel: "Workers",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>👷</Text>,
        }}
      />
      {isEmployer ? (
        <Tab.Screen
          name="PostJobTab"
          component={PostJobScreen}
          options={{
            tabBarLabel: "Post Job",
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>➕</Text>,
          }}
        />
      ) : null}
      <Tab.Screen
        name="Applications"
        component={ApplicationsScreen}
        options={{
          tabBarLabel: "Applications",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>📄</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: "#FFFFFF",
        headerStyle: {
          backgroundColor: "#173B57",
        },
        headerTitleStyle: {
          fontWeight: "900",
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="JobDetails"
        component={JobDetailsScreen}
        options={{ title: "Job Details" }}
      />
      <Stack.Screen
        name="PostJob"
        component={PostJobScreen}
        options={{ title: "Post a Job Opening" }}
      />
      <Stack.Screen
        name="OfflineAssistance"
        component={OfflineAssistanceScreen}
        options={{
          title: "Offline Assistance & Helpline",
          headerStyle: { backgroundColor: "#B45309" },
        }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: "Account Login" }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: "Create Account" }}
      />
    </Stack.Navigator>
  );
}
