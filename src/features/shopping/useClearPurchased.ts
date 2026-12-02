import { useState } from "react";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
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
    dispatch(clearPurchased());
    closeConfirmation();
  }

  return {
    purchasedCount,
    isConfirmationVisible,
    requestClearPurchased,
    closeConfirmation,
    confirmClearPurchased,
  };
}
