import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { useColorScheme, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";

import ShoplifyToast from "../components/common/ShoplifyToast";
import { hydrateShoppingStore, store } from "../store/store";

// Prevent duplicate hydration during development.
let hydrationPromise: Promise<void> | null = null;

function hydrateOnce(): Promise<void> {
  if (!hydrationPromise) {
    hydrationPromise = hydrateShoppingStore();
  }

  return hydrationPromise;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    hydrateOnce().finally(() => {
      if (isMounted) {
        setIsReady(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style={isDark ? "light" : "dark"} />

        {isReady ? (
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: isDark ? "#000000" : "#FFFFFF",
              },
            }}
          />
        ) : (
          <View
            style={{
              flex: 1,
              backgroundColor: isDark ? "#000000" : "#FFFFFF",
            }}
          />
        )}

        <Toast config={ShoplifyToast} />
      </SafeAreaProvider>
    </Provider>
  );
}
