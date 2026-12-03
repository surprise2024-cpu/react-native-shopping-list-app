import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Provider } from "react-redux";

import ShoplifyToast from "../components/common/ShoplifyToast";
import { hydrateShoppingStore, store } from "../store/store";

// Prevent duplicate hydration while an attempt is running.
let hydrationPromise: Promise<boolean> | null = null;

function hydrateOnce(): Promise<boolean> {
  if (!hydrationPromise) {
    hydrationPromise = hydrateShoppingStore().then((success) => {
      if (!success) {
        hydrationPromise = null;
      }

      return success;
    });
  }

  return hydrationPromise;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [isReady, setIsReady] = useState(false);
  const [hasHydrationError, setHasHydrationError] = useState(false);

  const backgroundColor = isDark ? "#000000" : "#FFFFFF";
  const textColor = isDark ? "#FFFFFF" : "#111111";
  const secondaryColor = isDark ? "#AAAAAA" : "#666666";
  const borderColor = isDark ? "#444444" : "#DDDDDD";

  useEffect(() => {
    let isMounted = true;

    hydrateOnce().then((success) => {
      if (isMounted) {
        setHasHydrationError(!success);
        setIsReady(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleRetry() {
    setIsReady(false);

    const success = await hydrateOnce();

    setHasHydrationError(!success);
    setIsReady(true);
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style={isDark ? "light" : "dark"} />

        {!isReady ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              gap: 16,
              backgroundColor,
            }}
          >
            <ActivityIndicator
              size="large"
              color={secondaryColor}
              accessible={false}
            />

            <Text
              style={{
                color: secondaryColor,
                fontSize: 14,
              }}
              accessibilityLiveRegion="polite"
            >
              Loading your shopping list...
            </Text>
          </View>
        ) : hasHydrationError ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              padding: 28,
              backgroundColor,
            }}
          >
            <Text
              style={{
                color: textColor,
                fontSize: 20,
                fontWeight: "600",
                textAlign: "center",
                marginBottom: 12,
              }}
              accessibilityRole="header"
            >
              Unable to load your shopping list
            </Text>

            <Text
              style={{
                color: secondaryColor,
                fontSize: 14,
                textAlign: "center",
                lineHeight: 21,
                marginBottom: 24,
              }}
              accessibilityLiveRegion="assertive"
            >
              Your saved items could not be accessed. Your existing shopping
              data has been protected. Please try again.
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Retry loading shopping list"
              accessibilityHint="Tries loading your saved shopping list again."
              onPress={handleRetry}
              style={{
                borderWidth: 1,
                borderColor,
                paddingVertical: 12,
                paddingHorizontal: 28,
                borderRadius: 8,
              }}
            >
              <Text
                style={{
                  color: textColor,
                  fontSize: 15,
                  fontWeight: "600",
                }}
              >
                Try Again
              </Text>
            </Pressable>
          </View>
        ) : (
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor,
              },
            }}
          />
        )}

        <Toast config={ShoplifyToast} />
      </SafeAreaProvider>
    </Provider>
  );
}
