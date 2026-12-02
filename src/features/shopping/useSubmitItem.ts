import { useAppDispatch } from "../../store/hooks";
import type { ShoppingItem, ShoppingItemInput } from "../../types/shopping";
import { showToast } from "../../utils/toast";
import { addItem, updateItem } from "./shoppingSlice";

export default function useSubmitItem() {
  const dispatch = useAppDispatch();

  function submitItem(
    data: ShoppingItemInput,
    editingItem: ShoppingItem | null,
  ) {
    if (editingItem) {
      dispatch(
        updateItem({
          id: editingItem.id,
          updates: data,
        }),
      );

      showToast("success", "Changes saved", `${data.name} was updated.`);
    } else {
      dispatch(addItem(data));

      showToast(
        "success",
        "Item added",
        `${data.name} was added to your list.`,
      );
    }
  }

  return submitItem;
}
