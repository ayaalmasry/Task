import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isLoggedIn = localStorage.getItem('currentUser') !== null;
  if (isLoggedIn) {
    return true;
  } else {
   
    localStorage.setItem('currentUser', state.url);
  
    router.navigate(['/signUp']);
    return false;
  }
  // return true;
};
