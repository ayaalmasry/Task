import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CoreModule } from '../../core/core.module';
import { ProductComponent } from '../../details/product/product.component';
import { AboutUs } from "../about-us/about-us";
@Component({
  selector: 'app-home',
  imports: [RouterModule, CoreModule,AboutUs],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  constructor(private router: Router) { }
  isLoggedIn(): boolean {
     return localStorage.getItem('currentUser') !== null;
  }

  handleBookNow() {
    if (this.isLoggedIn()) {
      this.router.navigate(['/Book'])
    }
    else {
      this.router.navigate(['/signUp'])

    }
  }

}
