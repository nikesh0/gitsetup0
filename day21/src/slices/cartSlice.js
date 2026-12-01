import { createSelector, createSlice } from '@reduxjs/toolkit'
import { products } from '../data/products'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find((entry) => entry.productId === action.payload)
      if (item) {
        item.quantity += 1
      } else {
        state.items.push({ productId: action.payload, quantity: 1 })
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.items.find((entry) => entry.productId === action.payload)
      if (item) item.quantity += 1
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find((entry) => entry.productId === action.payload)
      if (!item) return
      if (item.quantity <= 1) {
        state.items = state.items.filter((entry) => entry.productId !== action.payload)
      } else {
        item.quantity -= 1
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.productId !== action.payload)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

const selectCartState = (state) => state.cart

export const selectCartItems = createSelector(
  [selectCartState],
  (cart) => cart.items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId)
    return product ? [{ product, quantity: item.quantity }] : []
  }),
)

export const selectCartCount = createSelector(
  [selectCartState],
  (cart) => cart.items.reduce((total, item) => total + item.quantity, 0),
)

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.product.price * item.quantity, 0),
)

export const {
  addToCart,
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} = cartSlice.actions

export default cartSlice.reducer
