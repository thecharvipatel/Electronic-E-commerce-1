export interface Product {
  _id?: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  description: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}
