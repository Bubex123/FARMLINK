# Backend API Server
# NestJS with TypeScript

This is the core API server for FarmLink marketplace platform.

## Technology Stack
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Cache**: Redis
- **Authentication**: JWT + OTP
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI

## Project Structure

```
src/
├── auth/              # Authentication module
├── users/             # User management
├── sellers/           # Seller/Farm management
├── products/          # Product management
├── orders/            # Order processing
├── payments/          # Payment processing
├── deliveries/        # Delivery tracking
├── disputes/          # Dispute management
├── notifications/     # Notification system
├── admin/             # Admin operations
├── common/            # Shared utilities
├── config/            # Configuration
├── database/          # Database setup
└── main.ts            # Application entry point
```

## Getting Started

```bash
npm install
npm run start:dev
```

## Environment Variables

Create `.env` file:

```
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=farmlink_dev

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=3600

# API
API_PORT=3000
API_PREFIX=api

# Payment Gateways
SELCOM_API_KEY=
FLUTTERWAVE_SECRET=
PESAPAL_CONSUMER_KEY=

# AWS
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET=
```

## API Documentation

Once running, visit: `http://localhost:3000/api/docs`

## Database Migrations

```bash
npm run typeorm migration:generate -- src/migrations/migration_name
npm run typeorm migration:run
```

## Testing

```bash
npm run test
npm run test:cov
```
