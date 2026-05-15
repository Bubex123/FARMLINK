# Architecture Overview

## FarmLink Platform - System Architecture

```
                          ┌─────────────┐
                          │   Buyers    │
                          └──────┬──────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
                ┌───▼──┐    ┌────▼────┐  ┌──▼───┐
                │ Web  │    │ Mobile  │  │Admin │
                │      │    │ (iOS)   │  │Panel │
                │ App  │    │ (APK)   │  │      │
                └───┬──┘    └────┬────┘  └──┬───┘
                    │            │          │
                    └────────────┼──────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   Next.js Frontend      │
                    │   (Port 3001)           │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼──────────────────────┐
                    │     API Gateway                   │
                    │  CloudFront / AWS ALB              │
                    │  Rate Limiting, WAF                │
                    └────────────┬──────────────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          │                      │                      │
          │                      │                      │
    ┌─────▼─────┐          ┌─────▼──────┐        ┌─────▼──────┐
    │   NestJS  │          │   WebSocket│        │   Message  │
    │  Backend  │          │   Gateway  │        │   Queue    │
    │ (Port 3000)          │  (Real-time)        │  (Redis)   │
    └─────┬─────┘          └─────┬──────┘        └─────┬──────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          │                      │                      │
    ┌─────▼──────────┐    ┌─────▼──────┐        ┌─────▼──────┐
    │   PostgreSQL   │    │    Redis   │        │    S3      │
    │   Database     │    │   Cache    │        │   Storage  │
    │   (RDS)        │    │(ElastiCache)       │             │
    └────────────────┘    └────────────┘        └────────────┘
          │
          └─ Backups (Daily)
             Replicas (Multi-AZ)
             Encrypted

      ┌─────────────────────┐
      │ External Services   │
      │                     │
      │ - Selcom Payment    │
      │ - Flutterwave       │
      │ - Twilio SMS        │
      │ - SendGrid Email    │
      │ - Firebase Push     │
      └─────────────────────┘
```

## Data Flow

### Order Creation Flow
```
1. User places order
2. API validates product & inventory
3. Escrow payment created
4. Payment gateway processes
5. Order status → confirmed
6. Seller notified (Email/SMS/Push)
7. Rider assigned (later)
8. Delivery tracking started
9. Order completed
10. Payment released to seller
11. Review request sent
```

### Payment Flow
```
Buyer →  API  →  Selcom/Flutterwave  →  Verification
                        ↓
                    Escrow Hold
                        ↓
                   Order Confirmed
                        ↓
                   Seller Ships
                        ↓
                   Buyer Confirms
                        ↓
                 Escrow Released to Seller
```

## Module Dependencies

```
auth → users → sellers → products
                ↓
            orders
            ↓
        payments
        deliveries
        disputes
        reviews
```

## Database Schema Relationships

```
users (1) ──────────┐
                    │
                    (n)
                  sellers
                    (1)
                    │
                    (n)
                 products
                    │
                (1) │ (n)
                    │
                 orders
                    │
          ┌─────────┼─────────┐
          │         │         │
       payments  deliveries disputes
```

## Security Layers

1. **Network Level**
   - CloudFront (DDoS protection)
   - WAF (Web Application Firewall)
   - VPC (Private subnets)

2. **Application Level**
   - JWT Authentication
   - RBAC (Role-Based Access Control)
   - Input validation
   - Rate limiting

3. **Data Level**
   - Encryption at rest
   - Encryption in transit (HTTPS)
   - Database encryption
   - Secrets Manager

4. **Audit**
   - CloudTrail logging
   - API access logs
   - Database activity monitoring

## Scalability

### Horizontal Scaling
- Multiple ECS tasks (load balanced)
- Read replicas for database
- Redis cluster for caching
- CDN for static content

### Vertical Scaling
- Increase EC2/ECS instance size
- RDS Multi-AZ failover
- ElastiCache larger nodes

## Monitoring & Observability

- CloudWatch metrics
- X-Ray tracing
- Application logs
- Database performance insights
- Real-time dashboards

## Performance Targets

- API Response: < 200ms (p95)
- Page Load: < 2s (p95)
- Database Query: < 100ms (p95)
- Cache Hit Ratio: > 80%
- Uptime: 99.9%
