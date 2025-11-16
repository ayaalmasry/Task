import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap } from 'rxjs/operators';
import * as CartActions from './cart.actions';
import { DataService } from '../../data.service';

@Injectable()
export class CartEffects {

  private actions$ = inject(Actions);
  private dataService = inject(DataService);

 
  debugActions$ = createEffect(() => 
    this.actions$.pipe(
     
      map(() => ({ type: '[Effects] No Action' }))
    ),
    { dispatch: false }
  );

 
  addRoomToApi$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addRoomToApi),
   
      mergeMap(({ room }) => {
        console.log('📡 Making API call for room:', room);
        return this.dataService.addRooms(room).pipe(
          tap(response => console.log('✅ API Response:', response)),
          map((addedRoom) => {
            console.log('🚀 Dispatching addRoomToApiSuccess');
            return CartActions.addRoomToApiSuccess({ room: addedRoom });
          }),
          catchError((error) => {
            
            return of(CartActions.addRoomToApiFailure({ error: error.message }));
          })
        );
      })
    )
  );

  
  addRoomSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addRoomToApiSuccess),
      tap(({ room }) => {
        console.log('✅ Room added successfully to API, now adding to cart:', room);
      }),
      map(({ room }) => CartActions.addToCart({ room }))
    )
  );

 
  addRoomFailure$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addRoomToApiFailure),
      tap(({ error }) => {
        
      })
    ),
    { dispatch: false }
  );

  constructor() {
    console.log('🔄 CartEffects initialized');
  }
}