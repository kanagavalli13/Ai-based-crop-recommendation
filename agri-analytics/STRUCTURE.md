# 📁 Project Structure & File Guide

Complete breakdown of all files in the Agri Analytics project.

## Directory Tree

```
agri-analytics/
│
├── 📄 README.md                      # Main project documentation
├── 📄 QUICK_START.md                 # Quick start guide
├── 📄 DEPLOYMENT.md                  # Deployment & production guide
├── 📄 STRUCTURE.md                   # This file
├── 📄 setup.sh                       # Bash setup script (macOS/Linux)
├── 📄 setup.bat                      # Batch setup script (Windows)
├── 📄 docker-compose.yml             # Docker orchestration
│
├── 📁 frontend/                      # React + Vite Frontend
│   │
│   ├── 📄 package.json               # NPM dependencies & scripts
│   ├── 📄 index.html                 # HTML template
│   ├── 📄 vite.config.js             # Vite configuration
│   ├── 📄 tailwind.config.js         # Tailwind CSS configuration
│   ├── 📄 postcss.config.js          # PostCSS configuration
│   ├── 📄 Dockerfile                 # Docker image for frontend
│   ├── 📄 .gitignore                 # Git ignore rules
│   ├── 📄 .env.example               # Environment variables example
│   │
│   └── 📁 src/                       # Source code
│       │
│       ├── 📄 main.jsx               # React entry point
│       ├── 📄 App.jsx                # Main App component
│       │
│       ├── 📁 components/            # Reusable components
│       │   ├── Navbar.jsx            # Navigation bar
│       │   ├── HeroSection.jsx       # Hero section with search
│       │   ├── SearchBox.jsx         # District search component
│       │   ├── ResultsSection.jsx    # Results display component
│       │   ├── FeaturesSection.jsx   # Features showcase
│       │   ├── StatsSection.jsx      # Analytics & stats section
│       │   └── Footer.jsx            # Footer component
│       │
│       └── 📁 styles/                # Stylesheets
│           └── index.css             # Global styles & Tailwind imports
│
├── 📁 backend/                       # FastAPI Python Backend
│   │
│   ├── 📄 main.py                    # FastAPI application & endpoints
│   ├── 📄 data.py                    # Tamil Nadu district data
│   ├── 📄 requirements.txt           # Python dependencies
│   ├── 📄 Dockerfile                 # Docker image for backend
│   ├── 📄 .gitignore                 # Git ignore rules
│   │
│   └── 📁 [tests/]                   # Tests (optional)
│       └── test_main.py              # API tests
│
└── 📁 .github/                       # GitHub configuration
    └── 📁 workflows/                 # CI/CD workflows
        └── 📄 ci-cd.yml              # GitHub Actions workflow
```

---

## File Descriptions

### Root Files

#### `README.md` (1,200+ lines)
- **Purpose:** Complete project documentation
- **Contents:**
  - Project overview
  - Tech stack details
  - Installation instructions
  - API documentation
  - Feature descriptions
  - Troubleshooting
  - Future enhancements

#### `QUICK_START.md` (400+ lines)
- **Purpose:** Get started in minutes
- **Contents:**
  - Quick setup for Windows/Mac/Linux
  - Common issues & solutions
  - Testing instructions
  - Keyboard shortcuts

#### `DEPLOYMENT.md` (500+ lines)
- **Purpose:** Production deployment guide
- **Contents:**
  - Docker deployment
  - Cloud deployment (AWS, Azure, GCP, Heroku)
  - Environment configuration
  - Security best practices
  - Scaling considerations

#### `STRUCTURE.md`
- **Purpose:** This file - project structure documentation

#### `setup.sh` (50 lines)
- **Purpose:** Automated setup for macOS/Linux
- **Contents:**
  - Virtual environment creation
  - Dependency installation
  - Instructions for running

#### `setup.bat` (50 lines)
- **Purpose:** Automated setup for Windows
- **Contents:**
  - Virtual environment creation
  - Dependency installation
  - Instructions for running

#### `docker-compose.yml`
- **Purpose:** Docker orchestration
- **Contents:**
  - Backend service configuration
  - Frontend service configuration
  - Network setup
  - Port mapping

---

## Frontend (`frontend/`)

### Configuration Files

#### `package.json`
- **Type:** NPM Configuration
- **Key Dependencies:**
  - react: ^18.2.0
  - react-dom: ^18.2.0
  - axios: ^1.6.2
- **ScriptsMavens:**
  - `dev`: Start development server
  - `build`: Build for production
  - `preview`: Preview production build

#### `vite.config.js`
- **Purpose:** Vite build configuration
- **Contents:**
  - React plugin
  - Dev server configuration
  - Proxy settings for API

#### `tailwind.config.js`
- **Purpose:** Tailwind CSS customization
- **Customizations:**
  - Custom color palette (primary, secondary)
  - Extended theme options

#### `postcss.config.js`
- **Purpose:** CSS processing configuration
- **Contents:**
  - Tailwind CSS plugin
  - Autoprefixer

#### `Dockerfile`
- **Purpose:** Build production Docker image
- **Strategy:** Multi-stage build
- **Base:** node:20-alpine

#### `.env.example`
- **Purpose:** Environment variables template
- **Variables:**
  - VITE_API_URL

#### `.gitignore`
- **Purpose:** Git ignore rules
- **Ignores:** node_modules, dist, .env, logs

### HTML & Styles

#### `index.html`
- **Purpose:** HTML template
- **Contents:**
  - Root div for React mounting
  - Meta tags
  - Favicon setup

#### `src/styles/index.css` (400+ lines)
- **Purpose:** Global styles
- **Contents:**
  - Tailwind imports
  - Custom glassmorphism effects
  - Animations (fadeInUp, slideInDown, spin)
  - Custom utilities
  - Responsive breakpoints

### React Components

#### `src/main.jsx`
- **Purpose:** React entry point
- **Contents:** Mounts React app to DOM

#### `src/App.jsx` (100+ lines)
- **Purpose:** Root component
- **Responsibilities:**
  - State management (results, loading, error)
  - Component composition
  - Callbacks for child components

#### `src/components/Navbar.jsx` (60 lines)
- **Purpose:** Navigation bar
- **Features:**
  - Logo
  - Navigation links
  - Responsive design
  - Glassmorphism style

#### `src/components/HeroSection.jsx` (100+ lines)
- **Purpose:** Landing page hero section
- **Features:**
  - Full-screen background
  - Hero heading & subheading
  - Search box integration
  - Quick stats cards
  - Scroll indicator

#### `src/components/SearchBox.jsx` (50 lines)
- **Purpose:** District search input
- **Features:**
  - Form submission
  - Axios API call
  - Loading state
  - Error handling
  - Helper text with example districts

#### `src/components/ResultsSection.jsx` (150+ lines)
- **Purpose:** Display crop recommendations
- **Features:**
  - Loading spinner
  - Error messages
  - District info cards
  - Crop recommendation cards
  - Responsive grid layout
  - Download button

#### `src/components/FeaturesSection.jsx` (60 lines)
- **Purpose:** Showcase key features
- **Features:**
  - 3 feature cards
  - Icons & descriptions
  - Hover animations
  - Glassmorphism cards

#### `src/components/StatsSection.jsx` (100+ lines)
- **Purpose:** Advanced analytics section
- **Features:**
  - Real-time data info
  - Custom reports info
  - Advanced insights info
  - Feature checklists
  - Call-to-action button

#### `src/components/Footer.jsx` (80 lines)
- **Purpose:** Footer section
- **Features:**
  - About section
  - Quick links
  - Resources
  - Newsletter signup
  - Social links
  - Copyright info

---

## Backend (`backend/`)

### Configuration Files

#### `main.py` (150+ lines)
- **Purpose:** FastAPI application
- **Contains:**
  - FastAPI initialization
  - CORS middleware setup
  - Pydantic models
  - All API endpoints
  - Request/response handling

#### `data.py` (150+ lines)
- **Purpose:** Tamil Nadu data repository
- **Contains:**
  - TAMIL_NADU_DATA dictionary
  - 8 district records
  - Crop recommendations
  - Soil & climate data
  - Helper function: `get_district_data()`

#### `requirements.txt`
- **Dependencies:**
  - fastapi==0.104.1
  - uvicorn==0.24.0
  - pydantic==2.5.0
  - python-multipart==0.0.6

#### `Dockerfile`
- **Purpose:** Build production Docker image
- **Base:** python:3.11-slim
- **Includes:**
  - Health check
  - WSGI/ASGI configuration

#### `.gitignore`
- **Purpose:** Git ignore rules
- **Ignores:** __pycache__, .venv, *.pyc, .env

### API Endpoints

#### `GET /`
- **Purpose:** Health check
- **Response:**
  ```json
  {
    "message": "Agri Analytics API is running",
    "status": "healthy",
    "endpoints": {"recommend": "POST /recommend"}
  }
  ```

#### `POST /recommend`
- **Purpose:** Get crop recommendations
- **Input:**
  ```json
  {"district": "Coimbatore"}
  ```
- **Output:** Crop recommendations + metadata

#### `GET /districts`
- **Purpose:** List all available districts
- **Response:** List of districts with count

---

## GitHub Configuration (`.github/`)

#### `.github/workflows/ci-cd.yml`
- **Purpose:** GitHub Actions CI/CD pipeline
- **Jobs:**
  1. Backend tests (Python 3.9, 3.10, 3.11)
  2. Frontend tests (Node 16, 18, 20)
  3. Docker build
  4. Security scanning with Trivy
- **Triggers:** Push to main/develop, PRs

---

## File Statistics

| Category | Count | Purpose |
|----------|-------|---------|
| Config Files | 8 | Build & dependency configuration |
| React Components | 7 | UI components |
| Python Files | 2 | Backend logic |
| Documentation | 4 | Guides & references |
| Scripts | 2 | Setup automation |
| Docker Files | 3 | Container configuration |
| Other | 5 | Git, env, workflows |
| **Total** | **31 files** | **Complete application** |

---

## File Dependencies

### Frontend Dependencies
```
App.jsx
├── Navbar.jsx
├── HeroSection.jsx
│   ├── Navbar.jsx
│   └── SearchBox.jsx
│       └── axios (HTTP client)
├── ResultsSection.jsx
├── FeaturesSection.jsx
├── StatsSection.jsx
└── Footer.jsx
```

### Backend Dependencies
```
main.py
├── fastapi (web framework)
├── uvicorn (ASGI server)
├── pydantic (validation)
└── data.py (district data)
```

---

## Lines of Code by File

| File | Type | Lines |
|------|------|-------|
| App.jsx | React | 45 |
| Navbar.jsx | React | 60 |
| HeroSection.jsx | React | 110 |
| SearchBox.jsx | React | 55 |
| ResultsSection.jsx | React | 140 |
| FeaturesSection.jsx | React | 55 |
| StatsSection.jsx | React | 100 |
| Footer.jsx | React | 85 |
| index.css | CSS | 200 |
| main.py | Python | 140 |
| data.py | Python | 120 |
| **Total** | - | **~1,100** |

---

## File Sizes (Approximate)

| File | Size |
|------|------|
| Frontend (src/) | ~50 KB |
| Backend | ~30 KB |
| node_modules | ~500-800 MB |
| venv | ~100-300 MB |
| dist (build) | ~100-150 KB |

---

## How to Navigate the Project

1. **Start Here:** `QUICK_START.md`
2. **Understand:** `README.md`
3. **Build Frontend:** See `frontend/src/`
4. **Build Backend:** See `backend/`
5. **Deploy:** `DEPLOYMENT.md`
6. **Understand Structure:** This file (`STRUCTURE.md`)

---

## Key Features by File

### Frontend Features
- **Navbar.jsx**: Navigation & branding
- **HeroSection.jsx**: Landing page appeal
- **SearchBox.jsx**: User input handling
- **ResultsSection.jsx**: Data presentation
- **FeaturesSection.jsx**: Marketing content
- **StatsSection.jsx**: Additional services
- **Footer.jsx**: Site navigation & info

### Backend Features
- **main.py**: REST API endpoints
- **data.py**: Data repository (crops, soil, climate)
- **CORS**: Cross-origin requests allowed
- **Validation**: Pydantic models

---

## Configuration Files Quick Reference

### React Configuration
- **vite.config.js**: Build settings, proxy
- **tailwind.config.js**: Theme customization
- **postcss.config.js**: CSS processing

### Python Configuration
- **requirements.txt**: Dependencies list

### Docker Configuration
- **Dockerfile** (Backend): Container setup
- **Dockerfile** (Frontend): Container setup
- **docker-compose.yml**: Service orchestration

### Git Configuration
- **.gitignore** (Frontend): Ignore rules
- **.gitignore** (Backend): Ignore rules
- **.github/workflows/**: CI/CD pipeline

---

## Environment Variables

### Frontend
- `VITE_API_URL`: Backend API URL (default: http://localhost:8000)

### Backend
- Database URL (if added)
- Debug mode
- CORS origins

---

## Adding New Features

### Add a New Route (Backend)
1. Edit `backend/main.py`
2. Add new endpoint function
3. Test at http://localhost:8000/docs

### Add a New Component (Frontend)
1. Create file in `frontend/src/components/`
2. Import in `App.jsx`
3. Add to component tree

### Add a New District (Backend)
1. Edit `backend/data.py`
2. Add entry to `TAMIL_NADU_DATA`
3. Include soil, rainfall, temp, crops

---

## Testing the Files

### Backend Testing
```bash
# Health check
curl http://localhost:8000/

# Get districts
curl http://localhost:8000/districts

# Get recommendations
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{"district": "Coimbatore"}'
```

### Frontend Testing
- Open http://localhost:5173
- Try searching for districts
- Check browser console (F12) for errors
- Test responsive design

---

## File Modification Guide

### To Customize Colors
Edit: `frontend/tailwind.config.js`

### To Customize Hero Text
Edit: `frontend/src/components/HeroSection.jsx`

### To Add More Districts
Edit: `backend/data.py`

### To Modify API Response
Edit:Edit `backend/main.py`

### To Change UI Layout
Edit: `frontend/src/App.jsx`

---

## Deployment File Routes

### Docker Deployment
- `docker-compose.yml`: Main orchestration file
- `backend/Dockerfile`: Backend image
- `frontend/Dockerfile`: Frontend image

### CI/CD Deployment
- `.github/workflows/ci-cd.yml`: GitHub Actions

### Manual Deployment
- `DEPLOYMENT.md`: Detailed instructions

---

## File Relationships

```
User Request
    ↓
Frontend (SearchBox.jsx)
    ↓
axios POST request
    ↓
Backend (main.py)
    ↓
data.py lookup
    ↓
Response JSON
    ↓
React State (App.jsx)
    ↓
ResultsSection.jsx Display
    ↓
User sees recommendations
```

---

## Versioning

- **Frontend:** React 18.2.0, Vite 5.0.8
- **Backend:** FastAPI 0.104.1, Python 3.11
- **Node:** 16.x, 18.x, 20.x
- **Python:** 3.8+

---

## Performance Considerations

- **Frontend:** Vite for fast builds
- **Backend:** FastAPI for async performance
- **Styles:** Tailwind CSS (purged in production)
- **Assets:** Minified and optimized in build

---

## Security Files

- `.gitignore` files: Protect secrets
- `requirements.txt`: Lock exact versions
- `CORS`: Controlled in `main.py`
- `Dockerfile`: Slim base images

---

**Last Updated:** March 2026  
**Total Files:** 31  
**Total Lines:** ~1,100  
**Project Size:** ~700MB (with dependencies)
