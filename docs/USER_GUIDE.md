# Shoplify — User Guide

## 1. Introduction

Shoplify is a shopping list application that helps users organise shopping items, manage quantities, track purchases and estimate shopping costs.

The application provides a simple interface for managing a shopping list. Items are saved locally on the device so that they remain available when the application is reopened.

## 2. Opening the Application

1. Start Shoplify using the Expo development server.
2. Open the application on your mobile device using Expo Go or a supported emulator.
3. The application loads your previously saved shopping list.
4. Once loading is complete, your shopping list is displayed.

If the application cannot access saved shopping data, it displays an error message and provides an option to retry loading.

## 3. Adding a Shopping Item

1. Tap the floating **Add** button.
2. Enter the name of the shopping item.
3. Enter the desired quantity.
4. Optionally enter the unit price.
5. Tap **Add to List**.

The new item appears in your shopping list, and the application displays feedback confirming the action.

### Input Requirements

| Field      | Requirement                           |
| ---------- | ------------------------------------- |
| Item name  | Required; between 1 and 60 characters |
| Quantity   | Required; positive whole number       |
| Unit price | Optional; must be zero or greater     |

Duplicate item names are allowed.

The application displays validation messages when entered information is invalid.

## 4. Editing a Shopping Item

1. Locate the item you want to update.
2. Open its **More Actions** menu.
3. Select **Edit**.
4. Update the item name, quantity or unit price.
5. Tap **Save Changes**.

The updated information appears in the shopping list, and a confirmation message is displayed.

## 5. Changing Item Quantities

Each shopping item has quantity controls.

- Tap the **+** button to increase its quantity by one.
- Tap the **−** button to decrease its quantity by one.

The quantity cannot be reduced below one.

When an item has a unit price, its total price updates according to its quantity.

## 6. Marking Items as Purchased

Each shopping item has a checkbox.

1. Tap the checkbox to mark an item as purchased.
2. Tap it again to mark the item as not purchased.

Purchased items are visually distinguished from items that have not yet been purchased.

The purchased item count in the shopping summary updates automatically.

## 7. Deleting an Individual Item

1. Locate the item you want to remove.
2. Open its **More Actions** menu.
3. Select **Delete**.
4. Confirm the deletion when prompted.

The item is removed from the shopping list, and the application displays feedback.

## 8. Duplicating an Item

1. Open the **More Actions** menu for the item.
2. Select **Duplicate**.

A copy of the item is added to the shopping list. The duplicated item can then be edited independently.

## 9. Clearing Purchased Items

Shoplify allows you to remove all purchased items at once.

1. Locate the shopping summary.
2. Tap **Clear purchased**.
3. Review the confirmation prompt.
4. Confirm the action.

All purchased items are removed from the shopping list. Items that have not been purchased remain.

If there are no purchased items, the clear-purchased action is not displayed.

## 10. Understanding the Shopping Summary

The shopping summary displays important information about your list.

| Summary information | Description                                          |
| ------------------- | ---------------------------------------------------- |
| Estimated total     | Combined estimated cost of items with prices entered |
| Item count          | Total number of shopping items                       |
| Purchased count     | Number of items marked as purchased                  |

The estimated total is calculated using the unit price multiplied by the quantity for each item with a price entered.

Items without a unit price are excluded from the estimated total.

## 11. Data Persistence

Shoplify automatically saves shopping list changes on the device using local storage.

This means:

- Shopping items remain saved when the application is closed.
- Saved items are restored when the application is reopened.
- Internet connectivity is not required for local data persistence.

The application uses AsyncStorage to store shopping list data.

**Important:** Clearing application data or uninstalling the application may remove locally stored shopping items.

## 12. Notifications and Error Messages

Shoplify provides visual feedback when users perform actions.

Examples include:

- Item added successfully.
- Changes saved successfully.
- Item removed successfully.
- Purchased items cleared.
- Saving failed.

Validation messages explain when information entered into the item form needs correction.

If saved data cannot be loaded, follow the retry option displayed by the application.

## 13. Appearance

Shoplify follows the device's system appearance setting where supported.

The interface uses a minimal monochrome design with neutral colours and contrasting visual indicators.

## 14. Troubleshooting

| Problem                                   | Suggested action                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Application does not start                | Check that dependencies are installed and restart the Expo development server                    |
| Shopping list is not loading              | Use the retry option displayed on the error screen                                               |
| Item cannot be added                      | Check that the name and quantity meet the validation requirements                                |
| Estimated total does not change           | Confirm that the item has a valid unit price                                                     |
| Changes are not appearing after reopening | Check that the application has completed its loading process and that local storage is available |

## 15. Conclusion

Shoplify provides a straightforward way to manage shopping lists, track purchased items, manage quantities and estimate shopping costs.

Its Redux-based state management and local persistence allow users to maintain their shopping lists without requiring an online account or remote database.
