import { Stack } from "expo-router";

import "@/global.css";
import { NAV_THEME } from "@/lib/theme";
import { ThemeProvider } from "@react-navigation/native";
import { PortalHost } from "@rn-primitives/portal";
import { StatusBar } from "react-native";

export default function RootLayout() {
  const colorScheme = "dark";
  return (
    <ThemeProvider value={NAV_THEME[colorScheme]}>
      <StatusBar />
      <Stack />
      <PortalHost />
    </ThemeProvider>
  );
}
