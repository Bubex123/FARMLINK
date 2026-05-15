// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'buyer' | 'seller' | 'rider' | 'admin';
  profileImage?: string;
  kycVerified: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Auth Types
export interface AuthResponse {
  message: string;
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

// Product Types
export interface Product {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  category: 'eggs' | 'chicken' | 'other';
  price: number;
  quantity: number;
  unit: string;
  images: string[];
  rating: number;
  reviewCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Seller Types
export interface Seller {
  id: string;
  userId: string;
  farmName: string;
  description: string;
  city: string;
  region: string;
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'suspended';
  rating: number;
  totalOrders: number;
  totalReviews: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Order Types
export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  productId: string;
  orderNumber: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  deliveryFee: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'disputed';
  deliveryAddress: string;
  createdAt: string;
  updatedAt: string;
}

// Payment Types
export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: 'mpesa' | 'airtel' | 'tigo' | 'card' | 'bank';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'cancelled';
  escrowStatus: 'held' | 'released' | 'refunded';
  createdAt: string;
  updatedAt: string;
}

// Delivery Types
export interface Delivery {
  id: string;
  orderId: string;
  trackingNumber: string;
  status: 'pending' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'failed';
  riderName?: string;
  riderPhone?: string;
  estimatedDeliveryTime: string;
  actualDeliveryTime?: string;
  createdAt: string;
  updatedAt: string;
}

// Dispute Types
export interface Dispute {
  id: string;
  orderId: string;
  reporterId: string;
  reason: string;
  description: string;
  status: 'open' | 'under_review' | 'resolved' | 'closed';
  resolution?: string;
  refundAmount?: number;
  createdAt: string;
  updatedAt: string;
}
