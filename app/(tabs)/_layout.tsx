import { Tabs } from "expo-router";
import React from "react";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";

export default function TabLayout() {
  const { t } = useAppTranslation();

  return (
    <Tabs backBehavior="history">
      <Tabs.Screen
        name="start"
        options={{
          title: t(($) => $.common.start),
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="instructions"
        options={{
          title: t(($) => $.common.instructions),
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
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
