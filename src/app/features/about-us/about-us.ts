import { Component, Input } from '@angular/core';
import { ProductComponent } from "../../details/product/product.component";
import { TranslatePipe } from "../../../pipe/translate-pipe";
import {MatDividerModule} from '@angular/material/divider';

@Component({
  selector: 'app-about-us',
  imports: [ProductComponent, TranslatePipe,MatDividerModule],
  templateUrl: './about-us.html',
  styleUrl: './about-us.scss',
})
export class AboutUs {
  @Input() title: string = '';
}
