import { Copy, Pencil, Trash2 } from "lucide-react-native";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import type { AppColors } from "../../constants/theme";

export interface MenuPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ItemActionMenuProps {
  visible: boolean;
  position: MenuPosition | null;
  colors: AppColors;
  onClose: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete?: () => void;
}

const MENU_WIDTH = 176;
const MENU_HEIGHT = 156;
const SCREEN_MARGIN = 12;

export default function ItemActionMenu({
  visible,
  position,
  colors,
  onClose,
  onEdit,
  onDuplicate,
  onDelete,
}: ItemActionMenuProps) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  if (!position) {
    return null;
  }

  const spaceBelow = screenHeight - (position.y + position.height);
  const showBelow = spaceBelow >= MENU_HEIGHT + SCREEN_MARGIN;

  const top = showBelow
    ? position.y + position.height + 6
    : Math.max(SCREEN_MARGIN, position.y - MENU_HEIGHT - 6);

  const left = Math.min(
    Math.max(SCREEN_MARGIN, position.x + position.width - MENU_WIDTH),
    screenWidth - MENU_WIDTH - SCREEN_MARGIN,
  );

  function handleAction(action: () => void) {
    onClose();
    action();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close item actions"
          accessibilityHint="Dismisses the item actions menu"
        />

        <View
          style={[
            styles.menu,
            {
              top,
              left,
              width: MENU_WIDTH,
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}
          accessibilityRole="menu"
          accessibilityLabel="Item actions"
        >
          <Pressable
            style={styles.menuItem}
            onPress={() => handleAction(onEdit)}
            accessibilityRole="button"
            accessibilityLabel="Edit item"
          >
            <Pencil size={17} color={colors.text} />
            <Text style={[styles.menuLabel, { color: colors.text }]}>Edit</Text>
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => handleAction(onDuplicate)}
            accessibilityRole="button"
            accessibilityLabel="Duplicate item"
          >
            <Copy size={17} color={colors.text} />
            <Text style={[styles.menuLabel, { color: colors.text }]}>
              Duplicate
            </Text>
          </Pressable>

          {onDelete && (
            <>
              <View
                style={[styles.divider, { backgroundColor: colors.border }]}
              />

              <Pressable
                style={styles.menuItem}
                onPress={() => handleAction(onDelete)}
                accessibilityRole="button"
                accessibilityLabel="Delete item"
              >
                <Trash2 size={17} color={colors.danger} />
                <Text style={[styles.menuLabel, { color: colors.danger }]}>
                  Delete
                </Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  menu: {
    position: "absolute",
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 6,
    elevation: 8,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
  },
  menuItem: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 12,
  },
});
