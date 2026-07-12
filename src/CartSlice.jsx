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
      const { id, name, img, cost } = action.payload;
      const encontrarSimilitudes = state.items.find((i) => i.id === id);
      if (encontrarSimilitudes) {
        encontrarSimilitudes.quantity++;
      } else {
        state.items.push({
          id, name, img, cost, quantity: 1
        })
      }
    },

    //Elimina los articulos del array
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    //Actualiza propiedad quantity del estado
    updateQuantity: (state, action) => { 
      const { id, quantity } = action.payload;
      const coincidencia = state.items.find((i) => i.id === id);
      if (coincidencia) {
        const newQuantity = Number(quantity); //Esto hace que no sea null 
        coincidencia.quantity = Number.isNaN(newQuantity) ? coincidencia.quantity : Math.max(1, newQuantity);
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
