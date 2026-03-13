import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],          // Array of { id, name, price, emoji, bg, category, quantity }
    totalQuantity: 0,
    totalAmount: 0,
  },
  reducers: {
    addItem(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      if (!existingItem) {
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          emoji: newItem.emoji,
          bg: newItem.bg,
          category: newItem.category,
          quantity: 1,
          totalPrice: newItem.price,
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      }
      state.totalQuantity++;
      state.totalAmount = parseFloat(
        state.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
      );
    },

    removeItem(state, action) {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.items = state.items.filter(item => item.id !== id);
        state.totalAmount = parseFloat(
          state.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
        );
      }
    },

    increaseQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity++;
        item.totalPrice += item.price;
        state.totalQuantity++;
        state.totalAmount = parseFloat(
          state.items.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2)
        );
      }
    },

    decreaseQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        if (item.quantity === 1) {
          state.items = state.items.filter(i => i.id !== id);
        } else {
          item.quantity--;
          item.totalPrice -= item.price;
        }
        state.totalQuantity--;
        state.totalAmount = parseFloat(
          state.items.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2)
        );
      }
    },
  },
});

export const { addItem, removeItem, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
