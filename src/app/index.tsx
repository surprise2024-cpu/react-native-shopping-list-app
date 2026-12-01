import { StyleSheet, Text, View, useColorScheme } from "react-native";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? "#000000" : "#FFFFFF",
        },
      ]}
    >
      <Text
        style={[
          styles.title,
          {
            color: isDark ? "#FFFFFF" : "#000000",
          },
        ]}
      >
        Shoplify
      </Text>

      <Text
        style={[
          styles.tagline,
          {
            color: isDark ? "#AAAAAA" : "#666666",
          },
        ]}
      >
        Shopping made simpler.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 15,
    marginTop: 8,
  },
});
