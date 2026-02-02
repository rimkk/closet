import { User } from 'firebase/auth';

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClothingItem {
  id: string;
  name: string;
  categoryId: string;
  imageUrl: string;
  size?: string;
  brand?: string;
  store?: string;
  color?: string;
  price?: number;
  purchaseDate?: Date;
  notes?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Outfit {
  id: string;
  name: string;
  items: string[]; // Array of ClothingItem IDs
  occasions: string[]; // Tags like "wedding", "casual", etc.
  imageUrl?: string; // Combined outfit preview
  notes?: string;
  isFavorite: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
