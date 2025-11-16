export interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: string;
  rating: number;
  image: string;
  quantity: number;
  addedAt: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  checkInDate?: Date;
  checkOutDate?: Date;
}