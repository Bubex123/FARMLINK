# Getting Started Guide

## FarmLink Platform - Complete Setup Guide

### Prerequisites

- Node.js 18+ LTS
- PostgreSQL 14+
- Redis 6+
- Docker & Docker Compose (optional)
- Git
- npm/yarn

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/farmlink/farmlink-platform.git
cd farmlink-platform
```

#### 2. Environment Setup

**Backend:**
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
```

**Frontend:**
```bash
cd frontend
cp .env.example .env.local
# Edit .env.local with your configuration
```

#### 3. Database Setup

**Option A: Local PostgreSQL**
```bash
# Create database
createdb farmlink_development

# Run migrations
cd backend
npm run migration:run
```

**Option B: Docker**
```bash
docker-compose up -d postgres redis
# Wait for containers to be healthy
```

#### 4. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspaces
npm run install:all
```

#### 5. Start Development Servers

**Backend:**
```bash
cd backend
npm run start:dev
# Runs on http://localhost:3000
# API Docs: http://localhost:3000/api/docs
```

**Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:3001
```

Or use single command:
```bash
npm run dev  # Runs both backend and frontend
```

#### 6. Verify Setup

```bash
# Check backend health
curl http://localhost:3000/api/health

# Check frontend
open http://localhost:3001
```

### Quick Test

1. **Register**
   - Go to http://localhost:3001/register
   - Fill in details
   - Choose role (buyer/seller/rider)

2. **Login**
   - Use registered credentials
   - Should redirect to dashboard

3. **Browse Products**
   - Go to `/products`
   - Search for items
   - View seller details

### Database Operations

```bash
# Generate migration
npm run migration:generate -- src/migrations/AddColumn

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert

# Check migration status
npm run typeorm migration:show
```

### API Testing

**Using Swagger UI:**
- Visit: http://localhost:3000/api/docs
- Authorize with Bearer token
- Try API endpoints

**Using cURL:**
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+255741234567",
    "role": "buyer"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!"
  }'

# Get Products
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/products
```

### Docker Deployment

```bash
# Build and run all services
docker-compose up

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop all services
docker-compose down

# Clean up volumes
docker-compose down -v
```

### Development Tips

1. **Hot Reload**
   - Backend: Changes auto-reload with nodemon
   - Frontend: Next.js hot reload

2. **Debugging**
   - Backend: Use `npm run start:debug`
   - Frontend: Chrome DevTools

3. **Database Inspection**
   - Use pgAdmin: http://localhost:5050
   - Or: `psql` CLI

4. **Redis Inspection**
   - Use redis-cli: `redis-cli`
   - Or: Redis Desktop Manager

### Common Issues

**Port Already in Use**
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>
```

**Database Connection Failed**
```bash
# Check PostgreSQL is running
psql -U postgres

# Check database exists
\l
```

**Redis Connection Failed**
```bash
# Check Redis is running
redis-cli ping
# Should return: PONG
```

**Node Modules Issues**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Next Steps

1. **Read Documentation**
   - [API Documentation](./API.md)
   - [Architecture](./ARCHITECTURE.md)
   - [Deployment](./DEPLOYMENT.md)

2. **Explore Codebase**
   - `/backend/src/modules` - Business logic
   - `/frontend/src/pages` - UI screens
   - `/database` - Schema

3. **Create Admin Account**
   - Register with role: `admin`
   - Access admin panel

4. **Test Payment Flow**
   - Create seller profile
   - Upload products
   - Create order
   - Process payment

5. **Mobile Development**
   - See `/mobile/README.md`
   - Set up Flutter development environment

### Performance

**Optimize Development**
- Use VSCode REST Client extension
- Install Docker for faster setup
- Use database indexes (already configured)

**Production Ready**
- Run: `npm run build`
- Use CDN for static assets
- Enable caching headers
- Monitor with CloudWatch

### Support

- Docs: See `/docs` folder
- Issues: GitHub Issues
- Contact: support@farmlink.tz

### License

Proprietary - FarmLink Team

---

**Happy Coding! 🌾🚀**
