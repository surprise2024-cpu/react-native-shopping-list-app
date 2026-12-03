import { Settings2, ShoppingBasket } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AppColors } from "../../constants/theme";

interface AppHeaderProps {
  colors: AppColors;
  onSettingsPress: () => void;
}

export default function AppHeader({ colors, onSettingsPress }: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View
          style={[styles.logo, { backgroundColor: colors.surfaceSecondary }]}
        >
          <ShoppingBasket size={23} color={colors.text} />
        </View>

        <View>
          <Text style={[styles.name, { color: colors.text }]}>shoplify</Text>

          <Text style={[styles.tagline, { color: colors.secondaryText }]}>
            Shopping made simpler.
          </Text>
        </View>
      </View>

      <Pressable
        style={[styles.settingsButton, { backgroundColor: colors.surface }]}
        onPress={onSettingsPress}
        accessibilityRole="button"
        accessibilityLabel="Appearance settings"
      >
        <Settings2 size={22} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  tagline: {
    fontSize: 11,
    marginTop: 1,
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
