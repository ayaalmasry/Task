import { Component } from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { TranslatePipe } from '../../pipe/translate-pipe';

@Component({
  selector: 'app-setting',
  imports: [CommonModule, RouterLink, RouterLink,TranslatePipe],
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.css'
})
export class SettingComponent {
  itemValue: any[] = [];
  totalPrice: any;
  constructor(private dataSrv: DataService) { }
  ngOnInit() {
    this.loadData();
  }
  loadData() {

    const storedData = sessionStorage.getItem('cartItems');
    if (storedData) {
      const parsedData = JSON.parse(storedData);

      this.itemValue = this.transformProductToRoomFormat(parsedData);
      console.log(this.itemValue);
      this.calculate()
    }

  }
  transformProductToRoomFormat(products: any[]): any[] {
    return products.map(product => {
      if (product.header && product.header.img) {
        return product;
      }
      return {
        id: product.id,
        header: {
          img: Array.isArray(product.image) ? product.image[0] : product.image,
          header: product.title,
          text: product.category
        },
        footer: {
          title: `Rating: ${product.rating}`,
          description: `Price: ${product.price} ${product.currency}`,
          contactInfo: `Category: ${product.category}`
        },
        price: product.price
      };
    });
  }


  getItemId(item: any): string {
    return item.id || item.originalId;
  }
  removeFromCart(itemId: string) {
    console.log("remove")
    try {

      const storedData = sessionStorage.getItem('cartItems');
      if (storedData) {
        let cartItems = JSON.parse(storedData);


        const updatedItems = cartItems.filter((item: any) => item.id !== itemId);


        sessionStorage.setItem('cartItems', JSON.stringify(updatedItems));

        this.itemValue = this.transformProductToRoomFormat(updatedItems);
      }
    } catch (error) {

    }
  }


  calculate() {
   this.totalPrice = this.itemValue.reduce((total, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 1
    return total + (price * quantity);
  }, 0);
  }

}
