import "react-native-gesture-handler";
import "react-native-reanimated";

import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { COLORS } from "./src/constants/theme";
import { AppProvider, useAppContext } from "./src/context/AppContext";
import { AppNavigator } from "./src/navigation/AppNavigator";

function BootstrapGate() {
  const { ready, bootLoading, bootError, retryBootstrap } = useAppContext();

  if (bootLoading || !ready) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.title}>BiblioApp</Text>
        <Text style={styles.subtitle}>
          Preparando banco local e navegação...
        </Text>
      </SafeAreaView>
    );
  }

  if (bootError) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorTitle}>Falha ao inicializar o app</Text>
        <Text style={styles.subtitle}>{bootError}</Text>
        <Text onPress={retryBootstrap} style={styles.retry}>
          Tentar novamente
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <NavigationContainer theme={DefaultTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <AppProvider>
          <BootstrapGate />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: COLORS.background,
  },
  title: { marginTop: 16, fontSize: 28, fontWeight: "900", color: COLORS.text },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: COLORS.muted,
    textAlign: "center",
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
  },
  retry: {
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    color: "#FFFFFF",
    fontWeight: "800",
    overflow: "hidden",
  },
});
