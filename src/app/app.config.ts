import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { cartReducer } from './store/cart/cart.reducer';
import { provideEffects } from '@ngrx/effects';
import { CartEffects } from './store/cart/cart.effects';
import { provideAnimations } from '@angular/platform-browser/animations';
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({
      cart: cartReducer,
    }),
    provideEffects([CartEffects]),
    provideHttpClient(),
    provideAnimations()
  ],
};
