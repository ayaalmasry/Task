import { createAction, props } from '@ngrx/store';
import { Product, CartItem } from '../../models/room.model';
export const addToCart = createAction(
    '[Cart] Add to Cart',        
    props<{ room: any }>()        
)


export const removeFromCart = createAction(
    '[Cart] Remove from Cart',
    props<{ roomId: string }>()
)


export const updateQuantity = createAction(
    '[Cart] Update Quantity',
    props<{ roomId: string; quantity: number }>()
);
export const clearCart = createAction('[Cart] Clear Cart');




export const addRoomToApi = createAction(
    '[Rooms API] Add Room',
    props<{ room: Product }>()
);

export const addRoomToApiSuccess = createAction(
    '[Rooms API] Add Room Success',
    props<{ room: any }>()
);

export const addRoomToApiFailure = createAction(
    '[Rooms API] Add Room Failure',
    props<{ error: string }>()
);

export const loadRoomsFromApi = createAction('[Rooms API] Load Rooms');

export const loadRoomsFromApiSuccess = createAction(
    '[Rooms API] Load Rooms Success',
    props<{ rooms: Product[] }>()
);

export const loadRoomsFromApiFailure = createAction(
    '[Rooms API] Load Rooms Failure',
    props<{ error: string }>()
);