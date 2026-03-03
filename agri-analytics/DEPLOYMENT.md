# Agri Analytics - Deployment Guide

This guide covers deployment of the Agri Analytics application to various platforms.

## Table of Contents
1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Cloud Deployment](#cloud-deployment)
4. [Production Configuration](#production-configuration)

## Local Development

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Quick Start

1. **Clone/Navigate to project directory**
```bash
cd agri-analytics
```

2. **Setup Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

3. **Setup Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## Docker Deployment

### Prerequisites
- Docker 20.10+
- Docker Compose 1.29+

### Using Docker Compose (Recommended)

1. **Build and run services**
```bash
docker-compose up -d
```

2. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

3. **View logs**
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

4. **Stop services**
```bash
docker-compose down
```

### Manual Docker Build

**Backend:**
```bash
cd backend
docker build -t agri-backend:latest .
docker run -p 8000:8000 agri-backend:latest
```

**Frontend:**
```bash
cd frontend
docker build -t agri-frontend:latest .
docker run -p 5173:80 agri-frontend:latest
```

## Cloud Deployment

### Heroku Deployment

**Backend:**

1. Create `Procfile` in backend directory:
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

2. Create `.env`
3. Deploy:
```bash
heroku create agri-analytics-api
git push heroku main
```

**Frontend:**

1. Update API URL in environment
2. Build:
```bash
npm run build
```

3. Deploy to Netlify/Vercel:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### AWS Deployment

**Backend on EC2:**
```bash
# SSH into EC2 instance
ssh -i key.pem ec2-user@your-instance-ip

# Setup
sudo yum install python3 -y
git clone your-repo
cd agri-analytics/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Start with gunicorn
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

**Frontend on S3 + CloudFront:**
```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name/

# Create CloudFront distribution pointing to S3
```

### Azure Deployment

**Backend on Azure App Service:**
```bash
# Using Azure CLI
az webapp up --name agri-analytics-api --runtime "PYTHON:3.11"
```

**Frontend on Azure Static Web Apps:**
```bash
# Using CLI
az staticwebapp create \
  --name agri-analytics-web \
  --resource-group myroup \
  --source https://github.com/yourrepo
```

### Google Cloud Deployment

**Backend on Cloud Run:**
```bash
gcloud run deploy agri-analytics-backend \
  --source ./backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**Frontend on Firebase Hosting:**
```bash
firebase init hosting
firebase deploy
```

## Production Configuration

### Environment Variables

**Backend (.env):**
```
DEBUG=false
DATABASE_URL=your_database_url
ALLOWED_ORIGINS=https://yourdomain.com
LOG_LEVEL=info
```

**Frontend (.env.production):**
```
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=Agri Analytics
VITE_ENABLE_ANALYTICS=true
```

### CORS Configuration

Update `backend/main.py` for production:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://yourdomain.com",
        "https://www.yourdomain.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Security Best Practices

1. **HTTPS Only**
   - Use SSL/TLS certificates
   - Implement HTTP to HTTPS redirect

2. **API Security**
   - Add rate limiting
   - Implement authentication if needed
   - Use API keys for sensitive endpoints
   - Add request validation

3. **Frontend Security**
   - Minimize and obfuscate JavaScript
   - Set security headers
   - Implement CSP (Content Security Policy)

4. **Database Security**
   - Use environment variables for credentials
   - Enable encryption at rest
   - Regular backups

5. **Monitoring**
   - Setup error logging (Sentry, DataDog)
   - Monitor API performance
   - Setup alerts for issues

### Performance Optimization

**Backend:**
```python
# Add caching
from fastapi_cache2 import FastAPICache2

@app.get("/recommend")
@cached(expire=3600)  # Cache for 1 hour
async def get_crop_recommendation(request: RecommendationRequest):
    ...
```

**Frontend:**
```bash
# Build optimization
npm run build  # Builds with minification

# Enable compression
gzip on;  # In nginx config
```

### Database Setup (Optional)

If you want to add database support:

```python
# Install SQLAlchemy
pip install sqlalchemy psycopg2-binary

# Create models.py
from sqlalchemy import Column, String, Integer
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class District(Base):
    __tablename__ = "districts"
    id = Column(Integer, primary_key=True)
    name = Column(String)
    soil_type = Column(String)
    # ... other fields
```

### Backup Strategy

1. **Database Backups**
   - Automated daily backups
   - Test restore procedures
   - Keep backups in separate location

2. **Code Backup**
   - Use version control (Git)
   - Tag releases

3. **Configuration Backup**
   - Store secrets in secure vault
   - Document configuration steps

### Monitoring & Logging

**Backend Logging:**
```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.post("/recommend")
async def get_crop_recommendation(request: RecommendationRequest):
    logger.info(f"Recommendation requested for: {request.district}")
    ...
```

**Frontend Monitoring:**
```javascript
// Setup error tracking
if (process.env.VITE_ENABLE_ANALYTICS) {
  // Connect to Sentry or similar
}
```

### Scaling Considerations

1. **Horizontal Scaling**
   - Use load balancer (Nginx, HAProxy)
   - Run multiple backend instances
   - Use CDN for static files

2. **Caching**
   - Redis for API response caching
   - Browser caching for static assets

3. **Database**
   - Connection pooling
   - Read replicas for load distribution

### Maintenance

1. **Regular Updates**
   - Keep dependencies updated
   - Apply security patches

2. **Monitoring**
   - Check logs regularly
   - Monitor resource usage
   - Set up alerts

3. **Testing**
   - Perform load testing
   - Test recovery procedures
   - Security audits

## Troubleshooting

### CORS Issues
- Check API URL in frontend env
- Verify CORS configuration in backend
- Clear browser cache

### Deployment Failures
- Check logs
- Verify environment variables
- Test locally first

### Performance Issues
- Check API response times
- Monitor server resources
- Optimize database queries
- Enable caching

## Support & Resources

- Documentation: See README.md
- API Docs: http://localhost:8000/docs
- Vite Docs: https://vitejs.dev
- FastAPI Docs: https://fastapi.tiangolo.com
- Docker Docs: https://docs.docker.com

---

Last Updated: 2026
