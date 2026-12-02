import { useState } from "react";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { showToast } from "../../utils/toast";
import { clearPurchased } from "./shoppingSlice";

export default function useClearPurchased() {
  const dispatch = useAppDispatch();

  const purchasedCount = useAppSelector(
    (state) => state.shopping.items.filter((item) => item.purchased).length,
  );

  const [isConfirmationVisible, setIsConfirmationVisible] = useState(false);

  function requestClearPurchased() {
    if (purchasedCount > 0) {
      setIsConfirmationVisible(true);
    }
  }

  function closeConfirmation() {
    setIsConfirmationVisible(false);
  }

  function confirmClearPurchased() {
    if (purchasedCount === 0) return;

    const count = purchasedCount;

    dispatch(clearPurchased());
    closeConfirmation();

    showToast(
      "delete",
      "Purchased items cleared",
      `${count} ${count === 1 ? "item was" : "items were"} removed from your list.`,
    );
  }

  return {
    purchasedCount,
    isConfirmationVisible,
    requestClearPurchased,
    closeConfirmation,
    confirmClearPurchased,
  };
}
