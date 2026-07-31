import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ComponentType, ReactNode } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useColorScheme, View } from "react-native";
import i18n from "@/core/infrastructure/i18n/i18n";
import { ThemeProvider } from "@/core/presentation/theme/ThemeProvider";
import { I18nProvider } from "@/core/presentation/providers/I18nProvider";
import { QueryProvider } from "@/core/presentation/providers/QueryProvider";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const providers: ComponentType<{ children: ReactNode }>[] = [
    SafeAreaProvider,
    I18nProvider,
    ThemeProvider,
    QueryProvider,
  ];

  const layoutContent = (
    <>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            title: i18n.t(($) => $.navigation.startPage),
          }}
        />
      </Stack>
      <StatusBar style={colorScheme === "light" ? "dark" : "light"} />
    </>
  );

  return (
    <View style={{ flex: 1 }}>
      {providers.reduceRight((acc: ReactNode, Provider) => {
        return <Provider>{acc}</Provider>;
      }, layoutContent)}
    </View>
  );
}
