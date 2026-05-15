import { create } from 'zustand';
import type { Product, CartItem, User, Review, RegisteredUser } from '../types';
import { products as initialProducts } from '../api/products';

interface StoreState {
  // Данные
  products: Product[];
  cartItems: CartItem[];
  favorites: string[];
  user: User | null;
  registeredUsers: RegisteredUser[];
  isDarkTheme: boolean;
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  reviews: Review[];
    addReview: (review: Review) => void;

  // Товары (CRUD)
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  // Корзина
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;

  // Избранное
  toggleFavorite: (productId: string) => void;

  // Авторизация
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;  // ← добавить сюда
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;

  // UI
  toggleTheme: () => void;
  setSearchQuery: (query: string) => void;
  setCategory: (category: string) => void;
  setSortBy: (sort: string) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  products: initialProducts,
  cartItems: [],
  favorites: [],
  user: null,
  registeredUsers: [                                                        // ← добавить сюда
    { id: '1', name: 'Admin', email: 'admin@store.com', password: 'admin123', isAdmin: true },
    { id: '2', name: 'User', email: 'user@store.com', password: 'user123', isAdmin: false },
  ],
  isDarkTheme: false,
  searchQuery: '',
  selectedCategory: 'Все',
  sortBy: 'default',
  reviews: [],
  addReview: (review) =>
    set((state) => ({ reviews: [...state.reviews, review] })),

  // CRUD товаров
  addProduct: (product) =>
    set((state) => ({ products: [...state.products, product] })),

  updateProduct: (product) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === product.id ? product : p)),
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  // Корзина
  addToCart: (product, size) => {
    const { cartItems } = get();
    const existing = cartItems.find(
      (item) => item.product.id === product.id && item.size === size
    );
    if (existing) {
      set({
        cartItems: cartItems.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({ cartItems: [...cartItems, { product, size, quantity: 1 }] });
    }
  },

  removeFromCart: (productId, size) =>
    set((state) => ({
      cartItems: state.cartItems.filter(
        (item) => !(item.product.id === productId && item.size === size)
      ),
    })),

  updateQuantity: (productId, size, quantity) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.product.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      ),
    })),

  clearCart: () => set({ cartItems: [] }),

  // Избранное
  toggleFavorite: (productId) =>
    set((state) => ({
      favorites: state.favorites.includes(productId)
        ? state.favorites.filter((id) => id !== productId)
        : [...state.favorites, productId],
    })),

  // Авторизация
  login: (email, password) => {
    const { registeredUsers } = get();
    const found = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
        set({ user: { email: found.email, isAdmin: found.isAdmin, name: found.name } });
      return true;
    }
    return false;
  },

  register: (name, email, password) => {
    const { registeredUsers } = get();
    const exists = registeredUsers.find((u) => u.email === email);
    if (exists) return false;
    const newUser: RegisteredUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      isAdmin: false,
    };
    set((state) => ({
      registeredUsers: [...state.registeredUsers, newUser],
      user: { email, isAdmin: false, name },
    }));
    return true;
  },

  updateProfile: (data) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    })),

  logout: () => set({ user: null }),

  // UI
  toggleTheme: () =>
    set((state) => ({ isDarkTheme: !state.isDarkTheme })),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategory: (category) => set({ selectedCategory: category }),
  setSortBy: (sort) => set({ sortBy: sort }),
}));