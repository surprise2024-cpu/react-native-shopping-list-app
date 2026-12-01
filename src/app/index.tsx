import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import {
  addItem,
  deleteItem,
  togglePurchased,
  updateItem,
} from "../features/shopping/shoppingSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.shopping.items);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [message, setMessage] = useState("");

  const colors = {
    background: isDark ? "#000000" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#000000",
    secondary: isDark ? "#AAAAAA" : "#666666",
    border: isDark ? "#444444" : "#DDDDDD",
    button: isDark ? "#FFFFFF" : "#000000",
    buttonText: isDark ? "#000000" : "#FFFFFF",
  };

  function addTestItem() {
    dispatch(
      addItem({
        name: "Persistence Test Item",
        quantity: 2,
        unitPrice: 18.99,
      }),
    );

    setMessage("Test item added.");
  }

  function updateTestItem(id: string) {
    dispatch(
      updateItem({
        id,
        updates: {
          name: "Persistence Test Item Updated",
          quantity: 3,
          unitPrice: 25.99,
        },
      }),
    );

    setMessage("Test item updated.");
  }

  function removeTestItem(id: string) {
    dispatch(deleteItem(id));
    setMessage("Test item deleted.");
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, { color: colors.text }]}>Shoplify</Text>

      <Text style={[styles.subtitle, { color: colors.secondary }]}>
        Persistence Test
      </Text>

      <Text style={[styles.description, { color: colors.secondary }]}>
        Add and manage test items. Your changes should survive an app restart.
      </Text>

      <Pressable
        style={[styles.primaryButton, { backgroundColor: colors.button }]}
        onPress={addTestItem}
      >
        <Text style={[styles.buttonText, { color: colors.buttonText }]}>
          Add Test Item
        </Text>
      </Pressable>

      {message ? (
        <Text style={[styles.message, { color: colors.secondary }]}>
          {message}
        </Text>
      ) : null}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Saved Items ({items.length})
      </Text>

      {items.length === 0 ? (
        <Text style={{ color: colors.secondary }}>No saved items yet.</Text>
      ) : (
        items.map((item) => (
          <View
            key={item.id}
            style={[styles.item, { borderColor: colors.border }]}
          >
            <View style={styles.itemInfo}>
              <Text
                style={[
                  styles.itemName,
                  {
                    color: colors.text,
                    textDecorationLine: item.purchased
                      ? "line-through"
                      : "none",
                  },
                ]}
              >
                {item.name}
              </Text>

              <Text style={{ color: colors.secondary }}>
                Quantity: {item.quantity} · Price:{" "}
                {item.unitPrice === null
                  ? "Not set"
                  : `R${item.unitPrice.toFixed(2)}`}
              </Text>

              <Text style={{ color: colors.secondary }}>
                {item.purchased ? "Purchased" : "Not purchased"}
              </Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                onPress={() => {
                  dispatch(togglePurchased(item.id));
                  setMessage("Purchase status changed.");
                }}
              >
                <Text style={[styles.actionText, { color: colors.text }]}>
                  Toggle
                </Text>
              </Pressable>

              <Pressable onPress={() => updateTestItem(item.id)}>
                <Text style={[styles.actionText, { color: colors.text }]}>
                  Update
                </Text>
              </Pressable>

              <Pressable onPress={() => removeTestItem(item.id)}>
                <Text style={[styles.actionText, { color: colors.text }]}>
                  Delete
                </Text>
              </Pressable>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 64,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 18,
    marginTop: 6,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
    marginBottom: 24,
  },
  primaryButton: {
    padding: 16,
    alignItems: "center",
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  message: {
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 32,
    marginBottom: 16,
  },
  item: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  itemInfo: {
    gap: 6,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: 20,
    marginTop: 16,
  },
  actionText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
