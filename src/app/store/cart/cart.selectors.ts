import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from './cart.reducer';

export const selectCartState = createFeatureSelector<CartState>('cart');
export const selectCartItems = createSelector(
    selectCartState,
    (state: CartState) => state.items
);
export const selectCartTotal = createSelector(
  selectCartState,
  (state: CartState) => state.total
);

export const selectCartItemsCount = createSelector(
  selectCartItems,
  (items) => items.reduce((count, item) => count + item.quantity, 0)
);

export const isRoomInCart = (roomId: string) => createSelector(
  selectCartItems,
  (items) => items.some(item => item.product.id === roomId)
);