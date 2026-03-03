# 🌾 Agri Analytics - AI-Powered Agriculture Dashboard

A full-stack web application that provides crop recommendations for Tamil Nadu districts using AI-powered insights and machine learning.

## 📋 Project Structure

```
agri-analytics/
├── frontend/                 # React + Vite SPA
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── SearchBox.jsx
│   │   │   ├── ResultsSection.jsx
│   │   │   ├── FeaturesSection.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   └── Footer.jsx
│   │   ├── styles/
│   │   │   └── index.css   # Tailwind + Custom CSS
│   │   ├── App.jsx         # Main App component
│   │   └── main.jsx        # Entry point
│   ├── index.html          # HTML template
│   ├── package.json        # Dependencies
│   ├── vite.config.js      # Vite configuration
│   ├── tailwind.config.js  # Tailwind CSS config
│   └── postcss.config.js   # PostCSS config
│
└── backend/                 # FastAPI Python backend
    ├── main.py            # FastAPI application & endpoints
    ├── data.py            # Tamil Nadu district data
    └── requirements.txt   # Python dependencies
```

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Modern build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **HTML5/CSS3** - Modern web standards

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Features
- ✨ Glassmorphism UI design
- 📱 Fully responsive (mobile-first)
- 🎨 Modern gradient backgrounds
- 💫 Smooth animations
- ⚡ Real-time crop recommendations
- 🔄 CORS enabled for easy integration

## 📊 Available Districts

The system supports crop recommendations for these Tamil Nadu districts:
- Coimbatore
- Thanjavur
- Madurai
- Salem
- Tirunelveli
- Chengalpattu
- Erode
- Virudhunagar

## 🛠️ Installation & Setup

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Create a Python virtual environment**
```bash
python -m venv venv
```

3. **Activate the virtual environment**

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

4. **Install dependencies**
```bash
pip install -r requirements.txt
```

5. **Run the backend server**
```bash
uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`

API Documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📝 API Endpoints

### POST /recommend
Get crop recommendations for a Tamil Nadu district.

**Request:**
```json
{
  "district": "Coimbatore"
}
```

**Response:**
```json
{
  "district": "Coimbatore",
  "recommended_crops": [
    {
      "crop": "Maize",
      "expected_yield": "6.5 tons/hectare"
    },
    {
      "crop": "Cotton",
      "expected_yield": "4.2 tons/hectare"
    },
    {
      "crop": "Sugarcane",
      "expected_yield": "60 tons/hectare"
    }
  ],
  "soil_type": "Red Loamy",
  "avg_rainfall": "650 mm",
  "avg_temperature": "22-34°C"
}
```

### GET /districts
Get all available districts.

**Response:**
```json
{
  "districts": ["Coimbatore", "Thanjavur", ...],
  "count": 8
}
```

### GET /
Health check endpoint.

## 🎨 UI/UX Features

### Design Elements
- **Hero Section** with full-screen background and gradient overlay
- **Glassmorphism Cards** with backdrop blur effect
- **Responsive Grid Layout** for all screen sizes
- **Smooth Animations** for element entry and interactions
- **Loading Spinner** during API calls
- **Error Handling** with user-friendly messages
- **Feature Cards** showcasing key functionality
- **Stats Section** with advanced analytics

### Color Scheme
- Primary: `#2d5016` (Dark Green)
- Secondary: `#6b9d3f` (Medium Green)
- Accent: `#f4a460` (Sandy Brown)
- Background: Green gradients

## 🔧 Development

### Frontend Development
```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 🖥️ Desktop (1024px and up)
- 🖥️ Large screens (1280px and up)

## 🔐 Production Deployment

### Frontend
```bash
npm run build
# Deploy the 'dist' folder to your hosting platform
```

### Backend
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
# Or use a production ASGI server like Gunicorn with Uvicorn workers
```

### CORS Configuration
Update `backend/main.py` to specify allowed origins:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # Change this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## 📖 Usage Guide

1. **Open the application** in your browser (http://localhost:5173)
2. **Enter a Tamil Nadu district** name in the search box
3. **Click "Search"** to get crop recommendations
4. **View results** including:
   - Top 3 recommended crops
   - Expected yield for each crop
   - Soil type information
   - Average rainfall data
   - Temperature range details

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure backend is running on `http://localhost:8000`
- Check if port 8000 is available
- Verify CORS configuration in `main.py`

### Frontend Build Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear browser cache

### API Errors
- Check if district name is spelled correctly
- Try one of the supported districts
- Check browser console for detailed error messages

## 📚 Data Structure

Each district contains:
- **Soil Type** - Local soil composition
- **Average Rainfall** - Annual precipitation in mm
- **Average Temperature** - Temperature range in °C
- **Recommended Crops** - List of 3 best-suited crops with expected yields

## 🚀 Future Enhancements

- [ ] User authentication and profiles
- [ ] Historical data analysis
- [ ] Weather integration
- [ ] Market price tracking
- [ ] Mobile app (React Native)
- [ ] WebSocket for real-time updates
- [ ] Advanced ML models for better recommendations
- [ ] Multi-language support
- [ ] PDF report generation
- [ ] Integration with IoT sensors

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📞 Support

For support, email support@agrianalytics.com or create an issue in the repository.

## 🎓 Educational Purpose

This application is ideal for:
- Learning full-stack web development
- Understanding CORS and API integration
- Exploring React state management
- Building responsive UIs with Tailwind CSS
- Creating FastAPI applications
- Agricultural data analysis

---

**Made with ❤️ for Farmers & Agriculture Innovation**
