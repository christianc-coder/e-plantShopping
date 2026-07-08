import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  // 3 - Definir el reducer
  reducers: {

    //Aumenta si esta en al array , y coloca si no esta en el array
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

    //Elimina los articulos del array
    removeItem: (state, action) => {
      const productoLimpio = state.items.filter((i) => i.name !== action.payload);
      if (productoLimpio) {
        productoLimpio.quantity--;
      }
    },

    //Actualiza propiedad quantity del estado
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
