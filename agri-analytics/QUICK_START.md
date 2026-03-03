# 🚀 Quick Start Guide - Agri Analytics

Get started with the Agri Analytics application in minutes!

## Windows Users

### 1. Open PowerShell or Command Prompt
```bash
cd "C:\Users\[YourUsername]\OneDrive\Desktop - Copy\Ai crop recommendation\agri-analytics"
```

### 2. Run Setup Script (Automatic)
Double-click `setup.bat` or run:
```bash
setup.bat
```

### 3. Start Backend (Terminal 1)
```bash
cd backend
venv\Scripts\activate
uvicorn main:app --reload
```

### 4. Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

### 5. Open in Browser
Visit: **http://localhost:5173**

---

## macOS/Linux Users

### 1. Open Terminal
```bash
cd ~/Desktop/ai-crop-recommendation/agri-analytics
```

### 2. Run Setup Script (Automatic)
```bash
chmod +x setup.sh
./setup.sh
```

### 3. Start Backend (Terminal 1)
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

### 4. Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

### 5. Open in Browser
Visit: **http://localhost:5173**

---

## Manual Setup (If Script Fails)

### Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate it:
**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run server:
```bash
uvicorn main:app --reload
```

✅ Backend ready at: `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

✅ Frontend ready at: `http://localhost:5173`

---

## Testing the Application

### 1. Go to Frontend
Open http://localhost:5173 in your browser

### 2. Search for a District
Try these Tamil Nadu districts:
- Coimbatore
- Thanjavur
- Madurai
- Salem
- Tirunelveli
- Chengalpattu
- Erode
- Virudhunagar

### 3. Click Search
You should see crop recommendations within 2-3 seconds.

### 4. View Results
- Top 3 recommended crops
- Expected yield
- Soil type
- Average rainfall
- Temperature range

---

## API Testing

### Using Browser
Visit: http://localhost:8000/docs

### Using curl (Command Line)

**Get all districts:**
```bash
curl http://localhost:8000/districts
```

**Get crop recommendations:**
```bash
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d "{\"district\": \"Coimbatore\"}"
```

### Using Postman
1. Open Postman
2. Create new POST request
3. URL: `http://localhost:8000/recommend`
4. Body (raw JSON):
```json
{
  "district": "Coimbatore"
}
```
5. Click Send

---

## Common Issues & Solutions

### Issue: "Port 5173 already in use"
**Solution:**
```bash
# Kill the process using port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5173 | xargs kill -9
```

### Issue: "Backend not responding"
**Solution:**
1. Make sure backend is running
2. Check firewall settings
3. Try: `http://localhost:8000/` in browser

### Issue: "ModuleNotFoundError: No module named 'fastapi'"
**Solution:**
```bash
cd backend
pip install -r requirements.txt
```

### Issue: "npm install fails"
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json  # macOS/Linux: rm -rf
npm install
```

### Issue: "CORS error in browser console"
**Solution:**
- Make sure backend is running on port 8000
- Check CORS configuration in `backend/main.py`

---

## Project Structure Overview

```
agri-analytics/
├── frontend/          # React + Vite
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── styles/         # CSS files
│   │   └── App.jsx         # Main app
│   ├── package.json
│   └── vite.config.js
│
├── backend/           # FastAPI
│   ├── main.py        # FastAPI server
│   ├── data.py        # District data
│   └── requirements.txt
│
├── README.md          # Full documentation
├── DEPLOYMENT.md      # Deployment guide
└── QUICK_START.md     # This file
```

---

## Next Steps

1. **Explore the UI**
   - Check out all sections
   - Try different districts
   - Responsive design on mobile

2. **Read the Code**
   - Frontend: `frontend/src/components/`
   - Backend: `backend/main.py`

3. **Customize**
   - Add more districts in `backend/data.py`
   - Modify colors in `frontend/tailwind.config.js`
   - Add more features

4. **Deploy (Optional)**
   - See `DEPLOYMENT.md` for cloud deployment
   - Docker setup included

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl+C` | Stop server |
| `Ctrl+L` | Clear terminal |
| `F12` | Open browser dev tools |

---

## File Locations

**Windows:**
```
C:\Users\[YourUsername]\OneDrive\Desktop - Copy\Ai crop recommendation\agri-analytics\
```

**macOS:**
```
~/Desktop/ai-crop-recommendation/agri-analytics/
```

**Linux:**
```
~/Desktop/ai-crop-recommendation/agri-analytics/
```

---

## Need Help?

1. **Check Logs**
   - Frontend console: Press F12 in browser
   - Backend console: Check terminal output

2. **Read Documentation**
   - Full docs: See `README.md`
   - Deployment: See `DEPLOYMENT.md`

3. **Debug API**
   - Visit http://localhost:8000/docs
   - Test endpoints directly

4. **Contact Support**
   - Create an issue in repository
   - Email: support@agrianalytics.com

---

## Performance Tips

1. **For faster builds:**
   ```bash
   # Frontend
   npm run build  # Optimized for production
   ```

2. **For better performance:**
   - Use Chrome DevTools
   - Check Network tab
   - Monitor performance metrics

3. **For development:**
   - Both servers support hot reload
   - Changes appear automatically
   - No need to restart

---

## Useful Commands

```bash
# Backend
cd backend
source venv/bin/activate      # macOS/Linux
venv\Scripts\activate          # Windows
uvicorn main:app --reload      # Start server
pip list                        # Show installed packages
pip install package-name       # Install new package

# Frontend
cd frontend
npm start                       # Alias for npm run dev
npm run build                   # Build for production
npm run preview                 # Preview production build
npm list                        # Show installed packages
npm install package-name       # Install new package
```

---

## What's Next?

- ✅ Application is running
- ✅ Try different districts
- ✅ Explore the API docs
- ✅ Read the full README.md
- ✅ Customize the application
- ✅ Deploy to the cloud

**Enjoy using Agri Analytics! 🌾**

---

**Last Updated:** March 2026
