export interface User {
  email: string;
  username: string;
  avatar: string;
  bio?: string;
  balance?: number;
}

export type Category = 'All' | 'Gaming' | 'Photography' | 'Audio' | 'Computers';

export interface GearItem {
  id: string;
  title: string;
  description: string;
  specs: string[];
  imageUrl: string;
  category: Exclude<Category, 'All'>;
  dailyPrice: number;
  isAvailable: boolean;
  ownerName: string;
  ownerRating: number;
  ownerAvatar: string;
}

export interface Rental {
  id: string;
  itemId: string;
  itemTitle: string;
  itemImageUrl: string;
  dailyPrice: number;
  startDate: string;
  totalDays: number;
  totalCost: number;
  status: 'active' | 'completed';
  daysRemaining: number;
}
