# API DOCUMENTATION

## FarmLink REST API

Complete API documentation for the FarmLink marketplace platform.

### Base URL
```
Development: http://localhost:3000/api
Production: https://api.farmlink.tz/api
```

### Authentication

All protected endpoints require JWT Bearer token:

```bash
Authorization: Bearer <token>
```

### Response Format

```json
{
  "data": {},
  "error": null,
  "meta": {
    "timestamp": "2024-01-01T00:00:00Z",
    "status": 200
  }
}
```

## Endpoints

### Authentication

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+255741234567",
  "role": "buyer"
}

Response: { user, accessToken, refreshToken }
```

#### Login
```
POST /auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### Refresh Token
```
POST /auth/refresh
{
  "refreshToken": "..."
}
```

### Users

#### Get Profile
```
GET /users/me
Authentication: Required
```

#### Update Profile
```
PUT /users/me
Authentication: Required

{
  "firstName": "Jane",
  "lastName": "Smith",
  "bio": "Fresh egg producer",
  "address": "123 Farm Lane"
}
```

### Products

#### Get All Products
```
GET /products?limit=20&offset=0

Response: {
  "data": [],
  "total": 100,
  "limit": 20,
  "offset": 0
}
```

#### Search Products
```
GET /products/search?q=eggs&limit=20&offset=0
```

#### Get Product by Category
```
GET /products/category/eggs?limit=20&offset=0
```

#### Get Featured Products
```
GET /products/featured
```

### Orders

#### Create Order
```
POST /orders
Authentication: Required

{
  "productId": "uuid",
  "sellerId": "uuid",
  "quantity": 10,
  "deliveryAddress": "123 Main St",
  "deliveryCity": "Dar es Salaam",
  "deliveryPhone": "+255741234567"
}
```

#### Get My Orders
```
GET /orders
Authentication: Required
Query: limit=20&offset=0
```

#### Get Order Details
```
GET /orders/:orderId
```

### Payments

#### Create Payment
```
POST /payments
Authentication: Required

{
  "orderId": "uuid",
  "amount": 50000,
  "method": "m-pesa",
  "payerPhone": "+255741234567"
}
```

#### Release Escrow
```
PUT /payments/:paymentId/release-escrow
Authentication: Required
Admin Role
```

### Deliveries

#### Track Delivery
```
GET /deliveries/TRK-xxxx-xxxx

Response: {
  "id": "uuid",
  "trackingNumber": "TRK-xxxx-xxxx",
  "status": "in_transit",
  "riderName": "Ahmed",
  "currentLatitude": -6.8000,
  "currentLongitude": 39.2667,
  "estimatedDeliveryTime": "2024-01-15T14:00:00Z"
}
```

### Sellers

#### Create Seller Profile
```
POST /sellers
Authentication: Required

{
  "farmName": "Green Valley Farm",
  "description": "Organic egg producer",
  "phone": "+255741234567",
  "city": "Dar es Salaam",
  "region": "Dar es Salaam",
  "address": "123 Farm Road"
}
```

#### Get Verified Sellers
```
GET /sellers/verified
```

### Disputes

#### Report Dispute
```
POST /disputes
Authentication: Required

{
  "orderId": "uuid",
  "reason": "product_not_delivered",
  "description": "Product not received",
  "evidence": ["image_url1", "image_url2"]
}
```

## Error Codes

| Code | Message | Solution |
|------|---------|----------|
| 400  | Bad Request | Check request format |
| 401  | Unauthorized | Provide valid token |
| 403  | Forbidden | Insufficient permissions |
| 404  | Not Found | Resource doesn't exist |
| 429  | Too Many Requests | Wait before retrying |
| 500  | Server Error | Contact support |

## Rate Limiting

- Standard: 1000 requests/minute
- Premium: 10000 requests/minute
- Headers: `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## Pagination

```
GET /products?limit=20&offset=0

Limit max: 100
Default: 20
```

## Sorting

```
GET /orders?sort=-createdAt
sort: -field (descending), field (ascending)
```

## Filtering

```
GET /sellers?verificationStatus=verified&city=Dar%20es%20Salaam
```

## Webhooks

Coming soon - for order updates, payment confirmations, etc.

## SDK & Libraries

- JavaScript: `npm install farmlink-sdk`
- Python: `pip install farmlink-sdk`
- Flutter: `pub add farmlink_sdk`

## Changelog

### v1.0.0 (Jan 2024)
- Initial release
- Core marketplace features
- Payment integration
- Delivery tracking
