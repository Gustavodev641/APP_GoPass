import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useFonts, Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";

import Home from "./src/screens/Home";
import Events from "./src/screens/Events";
import Wishlist from "./src/screens/Wishlist";
import Profile from "./src/screens/Profile";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={Home} />
    </Stack.Navigator>
  );
}

function Menu() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === "Inicio") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Shows") {
            iconName = focused ? "musical-notes" : "musical-notes-outline";
          } else if (route.name === "Desejos") {
            iconName = focused ? "heart" : "heart-outline";
          } else if (route.name === "Perfil") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#A78BFA",
        tabBarInactiveTintColor: "#475569",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0F0F1A",
          borderTopColor: "#1E1E2E",
          borderTopWidth: 1,
          height: 68,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: "Inter-Regular",
          fontSize: 11,
          marginTop: 2,
        },
      })}
    >
      <Tab.Screen name="Inicio" component={HomeStack} />
      <Tab.Screen name="Shows" component={Events} />
      <Tab.Screen name="Desejos" component={Wishlist} />
      <Tab.Screen name="Perfil" component={Profile} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fonteCarregada] = useFonts({
    "Inter-Regular": Inter_400Regular,
    "Inter-Bold": Inter_700Bold,
  });

  if (!fonteCarregada) {
    return <View style={{ flex: 1, backgroundColor: "#0A0A0A" }} />;
  }

  return (
    <NavigationContainer>
      <Menu />
    </NavigationContainer>
  );
}
