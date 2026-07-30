import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs backBehavior="history">
      <Tabs.Screen
        name="start"
        options={{
          title: "Start",
          headerShown: true,
        }}
      />
    </Tabs>
  );
}
