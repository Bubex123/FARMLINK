# FarmLink - Egg & Poultry Marketplace Platform

A professional multi-vendor agriculture marketplace platform for farmers, egg sellers, chicken suppliers, buyers, and delivery riders in Tanzania.

## 🏗️ Project Structure

```
farmlink-platform/
├── backend/           # NestJS API Server
├── frontend/          # Next.js Web Application
├── mobile/            # Flutter Mobile App
├── database/          # PostgreSQL & Redis Configuration
├── docs/              # Documentation
└── docker/            # Docker compose files
```

## 🛠️ Tech Stack

### Backend
- **Framework**: NestJS (Enterprise-grade Node.js)
- **Language**: TypeScript
- **Database**: PostgreSQL (Primary)
- **Cache**: Redis (Sessions, OTP, Caching)
- **Authentication**: JWT + OTP

### Frontend
- **Framework**: Next.js 14
- **UI Library**: React
- **Styling**: Tailwind CSS
- **Component Library**: Shadcn UI
- **Animation**: Framer Motion
- **State Management**: Zustand

### Mobile
- **Framework**: Flutter
- **Platforms**: Android & iOS

### Cloud & Hosting
- **Cloud**: AWS
- **Storage**: AWS S3
- **Payment**: Selcom, Flutterwave, Pesapal

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- Flutter 3+
- Docker (Optional)

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📋 Core Modules

1. **User Module** - Authentication, KYC, Profile Management
2. **Seller Module** - Product Upload, Inventory, Analytics
3. **Buyer Module** - Search, Orders, Reviews, Tracking
4. **Delivery Module** - Rider Assignment, GPS Tracking
5. **Escrow System** - Payment Holding & Release
6. **Dispute Management** - Evidence Upload, Mediation
7. **Admin Dashboard** - System Control & Monitoring
8. **Notification System** - Email, SMS, Push, WhatsApp
9. **Analytics & AI** - Trends, Predictions, Recommendations

## 🔐 Security Features

- JWT Authentication with Refresh Tokens
- OTP Verification
- Device Tracking
- Fraud Detection
- Login Alerts
- Rate Limiting
- CSRF/XSS Protection
- SQL Injection Prevention
- Encrypted Passwords (bcrypt)
- HTTPS Enforcement

## 💳 Payment System

**Escrow Flow**:
1. Buyer Pays → Platform Holds Money
2. Seller Ships Products
3. Buyer Confirms Delivery
4. Platform Releases Payment to Seller

**Supported Gateways**:
- Selcom Tanzania (M-Pesa, Airtel Money, Tigo Pesa, Cards)
- Flutterwave
- Pesapal

## 📊 Database Schema

Main tables:
- `users` - User accounts and authentication
- `sellers` - Seller/Farm information
- `products` - Products (eggs, chickens)
- `orders` - Customer orders
- `payments` - Transaction records
- `deliveries` - Delivery tracking
- `disputes` - Dispute management
- `escrow_wallets` - Payment escrow

## 📱 API Architecture

```
/api/auth          - Authentication & OTP
/api/products      - Product Management
/api/orders        - Order Processing
/api/payments      - Payment Processing
/api/users         - User Management
/api/reviews       - Reviews & Ratings
/api/deliveries    - Delivery Tracking
/api/disputes      - Dispute Management
/api/sellers       - Seller Management
/api/admin         - Admin Operations
/api/notifications - Notifications
/api/analytics     - Analytics & Reports
```

## 🎯 Development Phases

### Phase 1 - MVP (Current)
- Authentication
- Product Listing
- Orders
- Basic Payments
- Simple Delivery

### Phase 2
- Escrow System
- Advanced Ratings
- Analytics Dashboard
- Full Notifications

### Phase 3
- AI Price Prediction
- Advanced Fraud Detection
- Machine Learning Models
- Smart Logistics

## 👨‍💻 Development

```bash
# Start all services with Docker
docker-compose up

# Or run individually
npm run backend:dev
npm run frontend:dev
```

## 📚 Documentation

See `/docs` folder for:
- API Documentation
- Database Schema
- Architecture Diagrams
- Deployment Guide
- Payment Integration Guide

## 🤝 Contributing

This is a real-world project. Please follow Git conventions and create detailed commit messages.

## 📧 Contact

For questions about this project, contact the development team.

---

**Status**: 🚀 Active Development
**Last Updated**: May 14, 2026
