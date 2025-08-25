import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  addItemToShopCart,
  removeItemToShopCart,
} from "../../../utils/functions";
import { RootState } from "../../Store";

interface CartState {
  cartItems: IProduct[];
}

const getCartFromLocalStorage = (): IProduct[] => {
  const stored = localStorage.getItem("cartItems");
  return stored ? JSON.parse(stored) : [];
};

const initialState: CartState = {
  cartItems: getCartFromLocalStorage(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCartAction: (state, action: PayloadAction<IProduct>) => {
      state.cartItems = addItemToShopCart(state.cartItems, action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    removeItemFromCartAction: (state, action: PayloadAction<IProduct>) => {
      state.cartItems = removeItemToShopCart(state.cartItems, action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
  },
});

export const { addItemToCartAction, removeItemFromCartAction } =
  cartSlice.actions;
export const CartSelector = ({ cart }: RootState) => cart;
export default cartSlice.reducer;
