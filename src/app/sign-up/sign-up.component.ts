import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { DataService } from '../data.service';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { SharedOperation } from '../services/shared-operation';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
})
export class SignUpComponent {
  SignUpForm!: FormGroup;
  signUpValue: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean | undefined;
  constructor(
    private fb: FormBuilder,
    private apiSrv: ApiService,
    private router: Router,
    private sharedOperationSrv: SharedOperation
  ) {}
  formItem = [
    {
      label: 'Name',
      type: 'string',
      name: 'from_name',
      placeholder: 'Enter Your Name',
      validation: 'required',
      signUpValue: true,
      signInValue: true,
    },

    {
      label: 'Email',
      type: 'email',
      name: 'from_email',
      placeholder: 'example@email.com',
      validation: 'required',
      designPattern: 'email',
      signUpValue: true,
      signInValue: true,
    },

    // {
    //   label: 'Password',
    //   type: 'password',
    //   name: 'password',
    //   placeholder: 'Enter Your password here......',
    //   validation: 'required',
    //   signUpValue: true,
    //   signInValue: true,
    // },
    // {
    //   label: 'Confirm Password',
    //   type: 'password',
    //   name: 'confirmPassword',
    //   placeholder: 'Enter Your password here......',
    //   validation: 'required',
    //   signUpValue: true,
    //   signInValue: false,
    // },
  ];
  initializeForm() {
    const formControls: any = {};
    this.getVisibleFormItem().forEach((item) => {
      const validators = [];
      if (item.validation === 'required') {
        validators.push(Validators.required);
      }
      if (item.validation === 'email') {
        validators.push(Validators.required, Validators.email);
      }
      formControls[item.name] = ['', validators];
    });

    this.SignUpForm = this.fb.group(formControls, {
      validators: this.passwordMatchValidator('password', 'confirmPassword'),
    });
  }
  ngOnInit() {
    this.initializeForm();
  }

  getVisibleFormItem() {
    return this.formItem.filter((item) => (this.signUpValue ? item.signUpValue : item.signInValue));
  }
  passwordMatchValidator(password: string, confirmPassword: string): ValidatorFn {
    return (formGroup: AbstractControl): { [key: string]: any } | null => {
      const passwordControl = formGroup.get(password);
      const confirmPasswordControl = formGroup.get(confirmPassword);

      if (!passwordControl || !confirmPasswordControl) {
        return null;
      }

      if (confirmPasswordControl.errors && !confirmPasswordControl.errors['passwordMismatch']) {
        return null;
      }

      if (passwordControl.value !== confirmPasswordControl.value) {
        confirmPasswordControl.setErrors({ passwordMismatch: true });
        return { passwordMismatch: true };
      } else {
        confirmPasswordControl.setErrors(null);
        return null;
      }
    };
  }
  markFormGroupTouched() {
    Object.keys(this.SignUpForm.controls).forEach((key) => {
      this.SignUpForm.get(key)?.markAsTouched();
    });
  }
  isFieldValid(fieldName: string): boolean {
    const field = this.SignUpForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  onSubmit() {
    this.markFormGroupTouched();
    this.errorMessage = '';

    if (this.SignUpForm.valid) {
      if (this.signUpValue) {
        // this.handleSignUp();
      } else {
        this.handleSignIn();
      }
    } else {
      console.log('Form is invalid');
    }
  }

  handleSignIn() {
    const formData = this.SignUpForm.value;
    console.log(formData);

    this.apiSrv.login(formData.from_email, formData.from_name).subscribe({
      next: (response) => {
        this.loading = false;

        if (response.success) {
          this.sharedOperationSrv.showSuccess('تم تسجيل الدخول بنجاح');

          if (response.isAdmin) {
            setTimeout(() => {
              this.router.navigate(['/dashboard']);
            }, 1500);
          } else {
            setTimeout(() => {
              this.router.navigate(['/cart']);
            }, 1500);
          }
        } else {
          this.sharedOperationSrv.showError('حدث خطأ أثناء عملية تسجيل الدخول');
        }
      },
      error: (error) => {
        this.loading = false;
        this.sharedOperationSrv.showError('خطأ في العملية المحاولة مجددا');
      },
    });
  }

  signIn() {
    (this.signUpValue = false), (this.errorMessage = '');
    this.initializeForm();
  }
  // signUp() {
  //   (this.signUpValue = true), (this.errorMessage = '');
  //   this.initializeForm();
  // }
}
