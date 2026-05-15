export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
    sizes: string[];
    color: string;
    inStock: boolean;
  }
  
  export interface CartItem {
    product: Product;
    quantity: number;
    size: string;
  }
  
  export interface User {
    email: string;
    isAdmin: boolean;
    name?: string;
    phone?: string;
    city?: string;
  }

  export interface Review {
    id: string;
    productId: string;
    author: string;
    rating: number;
    text: string;
    date: string;
  }
  export interface RegisteredUser {
    id: string;
    name: string;
    email: string;
    password: string;
    isAdmin: boolean;
  }