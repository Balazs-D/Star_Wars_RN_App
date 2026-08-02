import { Tabs } from "expo-router";
import React from "react";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { TabNavItem } from "@/core/presentation/components/atoms/TabNavItem/TabNavItem";
import { useTheme } from "@/core/presentation/theme/ThemeProvider";

export default function TabLayout() {
  const { t } = useAppTranslation();
  const theme = useTheme();

  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: theme.colors.primary,
          borderTopColor: theme.colors.primary,
        },
        tabBarActiveTintColor: theme.colors.secondary,
        tabBarInactiveTintColor: theme.colors.tertiary,
      }}
    >
      <Tabs.Screen
        name="start"
        options={{
          title: t(($) => $.common.start),
          headerShown: false,
          tabBarIcon: ({ size, focused, color }) => (
            <TabNavItem
              iconName="home"
              focused={focused}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="readme"
        options={{
          title: t(($) => $.common.instructions),
          headerShown: false,
          tabBarIcon: ({ size, focused, color }) => (
            <TabNavItem
              iconName="information-circle-outline"
              focused={focused}
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
