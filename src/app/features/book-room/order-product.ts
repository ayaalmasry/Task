import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../data.service';
import { TranslatePipe } from '../../../pipe/translate-pipe';
import { ApiService } from '../../services/api.service';
import { SharedOperation } from '../../services/shared-operation';

@Component({
  selector: 'app-order-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
  templateUrl: './order-product.html',
  styleUrls: ['./order-product.scss'],
})
export class OrderProduct {
  optionItem = [1, 2, 3, 4, 5, 6];
  orderingForm: FormGroup;
  selectedPaymentMethod: string = 'cash';
  showElectronicDetails: boolean = false;

  formItem = [
    {
      label: 'Full Name',
      type: 'text',
      name: 'fullName',
      placeholder: 'Enter Your Full Name Please',
      validation: 'required',
    },
    {
      label: 'Address',
      type: 'text',
      name: 'address',
      placeholder: 'Enter Your Address Please',
      validation: 'required',
    },
    {
      label: 'Contact Name',
      type: 'text',
      name: 'contactName',
      placeholder: 'Enter Your Contact Name',
      validation: 'required',
    },
    {
      label: 'Email',
      type: 'email',
      name: 'email',
      placeholder: 'example@email.com',
      validation: 'required',
      designPattern: 'email',
    },
    {
      label: 'Phone',
      type: 'tel',
      name: 'phone',
      placeholder: 'Enter Your Phone Number',
      validation: 'required',
    },
  ];
  currentUser: any;
  constructor(
    private fb: FormBuilder,
    private apiSrv: ApiService,
    private sharedOperationSrv: SharedOperation
  ) {
    this.orderingForm = this.createForm();
  }

  getCurrentUser() {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  }

  createForm(): FormGroup {
    const formControls: any = {};

    this.formItem.forEach((field) => {
      const validators = field.validation === 'required' ? [Validators.required] : [];
      formControls[field.name] = ['', validators];
    });

    return this.fb.group(formControls);
  }

  onPaymentMethodChange(method: string): void {
    this.selectedPaymentMethod = method;
    this.showElectronicDetails = method === 'electronic';
  }

  onSubmit() {
    if (this.orderingForm.valid) {
      const formData = {
        ...this.orderingForm.value,
        paymentMethod: this.selectedPaymentMethod,
        userId: this.currentUser?.id,
        orderDate: new Date().toISOString(),
        status: 'processing',
      };

      this.apiSrv.createBook(formData).subscribe(
        (res) => {
          this.sharedOperationSrv.showSuccess('تمحجز المنتجات بنجاح');
          this.orderingForm.reset();
        },
        (error) => {
          this.sharedOperationSrv.showError('يوجد خطأ ما!');
        }
      );
    } else {
      this.markFormGroupTouched();
    }
  }

  markFormGroupTouched() {
    Object.keys(this.orderingForm.controls).forEach((key) => {
      this.orderingForm.get(key)?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.orderingForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
