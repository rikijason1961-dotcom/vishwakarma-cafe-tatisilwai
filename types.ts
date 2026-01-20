
export enum ServiceCategory {
  DOCUMENT = 'Document & Printing',
  TRAVEL = 'Ticket & Travel',
  GOVERNMENT = 'Government & ID',
  DIGITAL = 'Digital & Online',
  HARDWARE = 'Hardware & Repair',
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  discountPrice?: number;
  unit: string;
  description: string;
  longDescription: string;
  process: string[];
  documents: string[];
  timeRequired: string;
  icon: string;
  imageUrl?: string; // New field for high-quality visuals
  isActive: boolean;
  offerBadge?: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName?: string;
  serviceId: string;
  serviceName: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'In Progress' | 'Completed' | 'Cancelled';
  date: string;
  time: string;
  details: string;
  createdAt: string;
  adminNotes?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Laptop' | 'Printer' | 'Part';
  image: string; // Primary image
  images?: string[]; // Multiple photos of the actual unit
  specs: string;
  stock: number;
  condition?: 'Brand New' | 'Like New' | 'Excellent' | 'Good';
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userAddress: string;
  productId: string;
  productName: string;
  amount: number;
  paymentMethod: 'COD' | 'PhonePe';
  paymentStatus: 'Pending' | 'Paid';
  orderStatus: 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  address?: string;
  role: 'user' | 'admin';
  isBlocked?: boolean;
}

export interface AppSettings {
  cafeName: string;
  announcement: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
  mapEmbedUrl: string;
}
