import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  // 3 - Definir el reducer
  reducers: {
    addItem: (state, action) => {
      const { name, img, cost } = action.payload;
      const encontrarSimilitudes = state.items.find((i) => i.name === name);
      if (encontrarSimilitudes) {
        encontrarSimilitudes.quantity++;
      } else {
        state.items.push({
          name, img, cost, quantity: 1
        })
      }
    },
    removeItem: (state, action) => {
      const productoLimpio = state.items.filter((i) => i.name !== action.payload);
      if (productoLimpio) {
        productoLimpio.quantity--;
      }
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const coincidencia = state.items.find((i) => (i.name === name));
      if (coincidencia) {
        coincidencia.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
