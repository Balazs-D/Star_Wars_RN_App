import { Stack } from "expo-router";

export default function StartLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[category]" options={{ headerShown: true }} />
    </Stack>
  );
}
