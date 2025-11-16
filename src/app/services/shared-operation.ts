import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SharedOperation {
  constructor(private snackBar: MatSnackBar) {}

  showSuccess(message: string){
    this.snackBar.open(message, 'إغلاق', {
      duration: 1000,
      panelClass: ['success-snackbar'],
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  showError(message: string){
    this.snackBar.open(message, 'إغلاق', {
      duration: 1000,
      panelClass: ['error-snackbar'],
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }
}
