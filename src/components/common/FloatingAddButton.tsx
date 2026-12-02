import { Plus } from "lucide-react-native";
import { Pressable, StyleSheet } from "react-native";

import type { AppColors } from "../../constants/theme";

interface FloatingAddButtonProps {
  colors: AppColors;
  onPress: () => void;
}

export default function FloatingAddButton({
  colors,
  onPress,
}: FloatingAddButtonProps) {
  return (
    <Pressable
      style={[
        styles.button,
        {
          backgroundColor: colors.primary,
          shadowColor: colors.text,
        },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Add shopping item"
      hitSlop={8}
    >
      <Plus size={26} color={colors.primaryText} strokeWidth={2.5} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
});
