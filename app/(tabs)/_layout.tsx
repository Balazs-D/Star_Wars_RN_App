import { Tabs } from "expo-router";
import React from "react";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function TabLayout() {
  return (
    <Tabs backBehavior="history">
      <Tabs.Screen
        name="start"
        options={{
          title: "Start",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="instructions"
        options={{
          title: "Instructions",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name="information-circle-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
