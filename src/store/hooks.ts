import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "./store";

// Use the store's types automatically when dispatching actions or selecting state.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
