CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  first_name VARCHAR NOT NULL,
  last_name VARCHAR NOT NULL,
  phone VARCHAR UNIQUE NOT NULL,
  role VARCHAR DEFAULT 'buyer',
  profile_image VARCHAR,
  bio TEXT,
  address VARCHAR,
  city VARCHAR,
  region VARCHAR,
  postal_code VARCHAR,
  kyc_verified BOOLEAN DEFAULT FALSE,
  national_id VARCHAR,
  is_active BOOLEAN DEFAULT TRUE,
  device_token VARCHAR,
  login_history TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  farm_name VARCHAR NOT NULL,
  description TEXT,
  contact_person VARCHAR NOT NULL,
  phone VARCHAR NOT NULL,
  email VARCHAR,
  address VARCHAR NOT NULL,
  city VARCHAR NOT NULL,
  region VARCHAR NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  business_license VARCHAR,
  license_number VARCHAR,
  verification_status VARCHAR DEFAULT 'pending',
  rating DECIMAL(3, 2) DEFAULT 0,
  total_orders INT DEFAULT 0,
  total_reviews INT DEFAULT 0,
  bank_account VARCHAR,
  bank_name VARCHAR,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR DEFAULT 'eggs',
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL,
  unit VARCHAR,
  images TEXT[],
  rating DECIMAL(3, 2) DEFAULT 0,
  review_count INT DEFAULT 0,
  origin VARCHAR,
  certification VARCHAR,
  tags VARCHAR,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES users(id),
  seller_id UUID NOT NULL REFERENCES sellers(id),
  product_id UUID NOT NULL REFERENCES products(id),
  order_number VARCHAR UNIQUE NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  delivery_fee DECIMAL(10, 2) DEFAULT 0,
  status VARCHAR DEFAULT 'pending',
  delivery_address VARCHAR,
  delivery_city VARCHAR,
  delivery_phone VARCHAR,
  special_instructions TEXT,
  payment_status VARCHAR DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  method VARCHAR DEFAULT 'm-pesa',
  transaction_id VARCHAR NOT NULL,
  payment_status VARCHAR DEFAULT 'pending',
  escrow_status VARCHAR DEFAULT 'held',
  payer_phone VARCHAR,
  notes TEXT,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS deliveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
  rider_id UUID REFERENCES users(id),
  tracking_number VARCHAR UNIQUE NOT NULL,
  status VARCHAR DEFAULT 'pending',
  rider_name VARCHAR,
  rider_phone VARCHAR,
  current_latitude DECIMAL(10, 8),
  current_longitude DECIMAL(11, 8),
  pickup_latitude DECIMAL(10, 8),
  pickup_longitude DECIMAL(11, 8),
  delivery_latitude DECIMAL(10, 8),
  delivery_longitude DECIMAL(11, 8),
  estimated_delivery_time TIMESTAMP,
  actual_delivery_time TIMESTAMP,
  delivery_fee DECIMAL(10, 2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS disputes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id),
  reporter_id UUID NOT NULL REFERENCES users(id),
  reason VARCHAR NOT NULL,
  description TEXT NOT NULL,
  evidence TEXT[],
  status VARCHAR DEFAULT 'open',
  resolution VARCHAR DEFAULT 'pending',
  admin_notes TEXT,
  refund_amount DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reviewer_id UUID NOT NULL REFERENCES users(id),
  seller_id UUID NOT NULL REFERENCES sellers(id),
  rating INT NOT NULL,
  comment TEXT NOT NULL,
  images TEXT[],
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_sellers_user_id ON sellers(user_id);
CREATE INDEX idx_sellers_city ON sellers(city);
CREATE INDEX idx_products_seller_id ON products(seller_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_buyer_id ON orders(buyer_id);
CREATE INDEX idx_orders_seller_id ON orders(seller_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_deliveries_order_id ON deliveries(order_id);
CREATE INDEX idx_deliveries_rider_id ON deliveries(rider_id);
CREATE INDEX idx_disputes_order_id ON disputes(order_id);
CREATE INDEX idx_reviews_seller_id ON reviews(seller_id);
