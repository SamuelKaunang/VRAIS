# ========================================
# Docker Quick Start Guide for VRAIS Backend
# ========================================

##  What's Included

- **Dockerfile.backend**: Multi-stage build (Go builder + Alpine production)
- **docker-compose.yml**: Full stack (Backend + PostgreSQL + Redis)
- **.dockerignore**: Excludes unnecessary files from build

##  Quick Start

### 1. Start All Services
```bash
cd d:\VRAIS
docker-compose up -d
```

**Services started:**
-  Backend API (http://localhost:8080)
-  PostgreSQL (localhost:5432)
-  Redis (localhost:6379)

### 2. Check Status
```bash
docker-compose ps
```

### 3. View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f postgres
```

### 4. Stop Services
```bash
docker-compose down
```

### 5. Stop + Remove Volumes (Clean Slate)
```bash
docker-compose down -v
```

---

##  Development Workflow

### Option 1: Using Docker Compose (Recommended)

**Start stack:**
```bash
docker-compose up -d
```

**Test API:**
```bash
curl http://localhost:8080/health
```

**Expected response:**
```json
{
  \"status\": \"healthy\",
  \"version\": \"1.0.0\"
}
```

**Rebuild after code changes:**
```bash
docker-compose up -d --build backend
```

### Option 2: Backend Only (Assumes Local DB)

```bash
# Build image
docker build -f Dockerfile.backend -t vrais-backend ./humanity-guardian-backend

# Run container
docker run -d \
  --name vrais-backend \
  -p 8080:8080 \
  -e DB_HOST=host.docker.internal \
  -e DB_PORT=5432 \
  -e DB_USER=postgres \
  -e DB_PASSWORD=your_password \
  -e DB_NAME=humanity_guardian \
  vrais-backend
```

---

##  Optional Admin Tools

Start with admin tools (pgAdmin + RedisInsight):
```bash
docker-compose --profile tools up -d
```

**Access:**
- **pgAdmin**: http://localhost:5050
  - Email: dmin@vrais.local
  - Password: dmin
  
- **RedisInsight**: http://localhost:8001

---

##  Database Management

### Access PostgreSQL
```bash
# Connect to PostgreSQL container
docker-compose exec postgres psql -U postgres -d humanity_guardian

# Run SQL commands
SELECT * FROM users;
\dt   # List tables
\q    # Quit
```

### Backup Database
```bash
docker-compose exec postgres pg_dump -U postgres humanity_guardian > backup.sql
```

### Restore Database
```bash
cat backup.sql | docker-compose exec -T postgres psql -U postgres -d humanity_guardian
```

---

##  Cleanup Commands

```bash
# Stop all containers
docker-compose down

# Remove volumes (deletes data!)
docker-compose down -v

# Remove images
docker rmi vrais-backend

# Clean up Docker system
docker system prune -a --volumes
```

---

##  Monitoring

### Container Stats
```bash
docker stats
```

### Health Check Status
```bash
docker ps --format \"table {{.Names}}\t{{.Status}}\"
```

---

##  Troubleshooting

### Backend won't start
```bash
# Check logs
docker-compose logs backend

# Common issues:
# 1. Database not ready  Wait for postgres healthcheck
# 2. Port 8080 in use  Change PORT in docker-compose.yml
# 3. Missing .env  Use environment vars in docker-compose.yml
```

### Database connection failed
```bash
# Test PostgreSQL connection
docker-compose exec postgres pg_isready -U postgres

# Check if backend can reach postgres
docker-compose exec backend ping postgres
```

### Rebuild from scratch
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

---

##  Production Deployment

### Build Production Image
```bash
docker build -f Dockerfile.backend -t vrais-backend:1.0.0 ./humanity-guardian-backend
```

### Push to Registry
```bash
# Tag for Docker Hub
docker tag vrais-backend:1.0.0 yourusername/vrais-backend:1.0.0

# Push
docker push yourusername/vrais-backend:1.0.0
```

### Deploy to Cloud
See deployment guides for:
- **Railway**: docker-compose.yml supported
- **Render**: Dockerfile deployment
- **AWS ECS**: Container orchestration
- **Google Cloud Run**: Serverless containers

---

**Created by VRAIS Backend Setup**
