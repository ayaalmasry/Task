import { createReducer, on } from '@ngrx/store';
import { CartItem } from '../../models/room.model';
import * as CartActions from './cart.actions';

export interface CartState {
    items: CartItem[];
    total: number;
}

export const initialState: CartState = {
    items: [],
    total: 0
}


export const cartReducer = createReducer(
    initialState,
    on(CartActions.addToCart, (state, { room }) => {
        const existingItem = state.items.find(item => item.product.id === room.id);
        if (existingItem) {
            const updatedItems = state.items.map(item =>
                item.product.id === room.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

            return {
                ...state,
                items: updatedItems,
                total: calculateTotal(updatedItems)
            };
        } else {
            const newItem: CartItem = {
                product: { ...room, id: room.id || generateId() },
                quantity: 1,
                id: ''
            };
            const updatedItems = [...state.items, newItem];

            return {
                ...state,
                items: updatedItems,
                total: calculateTotal(updatedItems)
            };
        }


    }),


     on(CartActions.removeFromCart, (state, { roomId }) => {
        const updatedItems = state.items.filter(item => item.product.id !== roomId);
        return {
            ...state,
            items: updatedItems,
            total: calculateTotal(updatedItems)
        };
    }),

    on(CartActions.updateQuantity, (state, { roomId, quantity }) => {
        const updatedItems = state.items.map(item =>
            item.product.id === roomId ? { ...item, quantity } : item
        ).filter(item => item.quantity > 0);

        return {
            ...state,
            items: updatedItems,
            total: calculateTotal(updatedItems)
        };
    }),

    on(CartActions.clearCart, () => initialState)


)

function calculateTotal(items: CartItem[]): number {
    return items.reduce((total, item) => {
        const price = item.product.price || 100; 
        return total + (price * item.quantity);
    }, 0);
}

function generateId(): string {
    return Math.random().toString(36).substr(2, 9);
}