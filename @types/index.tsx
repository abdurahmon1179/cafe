export interface ProductType {
  id: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  category: CategoryType
  name: string
  description: string
  price: string
  image: string
  rating: number
  reviewsCount: number
  isAvailable: boolean
}

export interface CategoryType {
  id: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  name: string
}


export type User = {
  id: number
  firstName: string
  lastName: string | null
  email: string
  username: string
  avatar: string
  address: string
  position: string
  role: "ADMIN" | "USER" | string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type NewsType = {
  id: number
  description: string
  image: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  author: User
}


export type GalleryType = {
  id: number;
  image: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};



export type Table = {
  id: number;
  tableNumber: number;
  capacity: number;
  location: string;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export interface LogInType {
  firstname: string,
  lastName: string,
  email: string,
  username: string,
  password: string
}

export interface ProductsType  {
  id: number;
  name: string;
  description?: string;
  price: number;
  image?: string;
  category?: { id: number; name: string };
};


export interface NewsTypeAdmin {
  id: number;
  title: string;
  description?: string;
  image?: string;
  createdAt?: string;
};

export interface OrderType {
  id: number;
  customerName?: string;
  customer?: { name: string };
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cooking' | 'delivered' | 'cancelled';
  createdAt?: string;
  items?: any[];
};


export interface ContactType{
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status?: 'new' | 'read';
  createdAt?: string;
};