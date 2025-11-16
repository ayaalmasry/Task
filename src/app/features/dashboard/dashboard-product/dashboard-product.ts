import { Component } from '@angular/core';
import { AllproductComponent } from '../../../details/allproduct/allproduct.component';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
@Component({
  selector: 'app-dashboard-product',
  imports: [AllproductComponent, MatButtonModule],
  templateUrl: './dashboard-product.html',
  styleUrl: './dashboard-product.css',
})
export class DashboardProduct {
  constructor(private dialog: MatDialog) {}
  addnewProduct() {
    // const dialogRef = this.dialog.open(DashboardAddProduct, {});

    // dialogRef.afterClosed().subscribe((result) => {
    //   console.log('The dialog was closed');
     
    // });
  }
}
