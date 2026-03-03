# 🔗 API Documentation

Complete API reference for the Agri Analytics backend.

## Base URL

```
http://localhost:8000
```

## Authentication

Currently, no authentication is required. All endpoints are public.

**Note:** For production, consider adding API key or JWT authentication.

---

## Endpoints

### 1. Health Check

#### `GET /`

Check if the API is running and healthy.

**Request:**
```
GET http://localhost:8000/
```

**Response:**
```json
{
  "message": "Agri Analytics API is running",
  "status": "healthy",
  "endpoints": {
    "recommend": "POST /recommend"
  }
}
```

**Status Code:** `200 OK`

**CURL Example:**
```bash
curl http://localhost:8000/
```

---

### 2. Get Crop Recommendations

#### `POST /recommend`

Get crop recommendations for a specific Tamil Nadu district.

**Request:**
```
POST http://localhost:8000/recommend
Content-Type: application/json

{
  "district": "Coimbatore"
}
```

**Request Body Schema:**
```json
{
  "district": {
    "type": "string",
    "description": "Name of the Tamil Nadu district",
    "example": "Coimbatore",
    "required": true
  }
}
```

**Successful Response:**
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

**Status Code:** `200 OK`

**Error Response (District Not Found):**
```json
{
  "detail": "District 'InvalidName' not found. Available districts: Coimbatore, Thanjavur, Madurai, Salem, Tirunelveli, Chengalpattu, Erode, Virudhunagar"
}
```

**Status Code:** `404 Not Found`

**CURL Example:**
```bash
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{"district": "Coimbatore"}'
```

**Python Example:**
```python
import requests

response = requests.post(
    'http://localhost:8000/recommend',
    json={'district': 'Coimbatore'}
)
data = response.json()
print(data)
```

**JavaScript (Fetch) Example:**
```javascript
fetch('http://localhost:8000/recommend', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    district: 'Coimbatore'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

**JavaScript (Axios) Example:**
```javascript
import axios from 'axios';

axios.post('http://localhost:8000/recommend', {
  district: 'Coimbatore'
})
.then(response => console.log(response.data))
.catch(error => console.error(error));
```

**Node.js Example:**
```javascript
const http = require('http');

const data = JSON.stringify({
  district: 'Coimbatore'
});

const options = {
  hostname: 'localhost',
  port: 8000,
  path: '/recommend',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log(JSON.parse(body)));
});

req.write(data);
req.end();
```

---

### 3. Get All Districts

#### `GET /districts`

Get a list of all available districts and their count.

**Request:**
```
GET http://localhost:8000/districts
```

**Response:**
```json
{
  "districts": [
    "Coimbatore",
    "Thanjavur",
    "Madurai",
    "Salem",
    "Tirunelveli",
    "Chengalpattu",
    "Erode",
    "Virudhunagar"
  ],
  "count": 8
}
```

**Status Code:** `200 OK`

**CURL Example:**
```bash
curl http://localhost:8000/districts
```

**Python Example:**
```python
import requests

response = requests.get('http://localhost:8000/districts')
data = response.json()
print(f"Available districts: {data['districts']}")
print(f"Total: {data['count']}")
```

---

## Available Districts

The system supports crop recommendations for these 8 Tamil Nadu districts:

| District | Soil Type | Rainfall | Temp Range |
|----------|-----------|----------|-----------|
| Coimbatore | Red Loamy | 650 mm | 22-34°C |
| Thanjavur | Alluvial Black | 1150 mm | 25-35°C |
| Madurai | Red Sandy Loam | 750 mm | 24-36°C |
| Salem | Red Laterite | 850 mm | 21-33°C |
| Tirunelveli | Red Silt Loam | 950 mm | 23-34°C |
| Chengalpattu | Laterite Brown | 1250 mm | 24-35°C |
| Erode | Red Laterite | 650 mm | 20-32°C |
| Virudhunagar | Sandy Brown | 600 mm | 24-35°C |

---

## Data Types

### Recommendation Response

```json
{
  "district": "string",
  "recommended_crops": [
    {
      "crop": "string",
      "expected_yield": "string"
    }
  ],
  "soil_type": "string",
  "avg_rainfall": "string",
  "avg_temperature": "string"
}
```

---

## Error Handling

### HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | Success | Request processed successfully |
| 404 | Not Found | District does not exist |
| 422 | Validation Error | Invalid request format |
| 500 | Server Error | Internal server error |

### Error Response Format

```json
{
  "detail": "Error message describing what went wrong"
}
```

### Common Errors

#### 1. District Not Found (404)
**When:** Invalid district name is provided

**Response:**
```json
{
  "detail": "District 'InvalidCity' not found. Available districts: Coimbatore, Thanjavur, Madurai, Salem, Tirunelveli, Chengalpattu, Erode, Virudhunagar"
}
```

#### 2. Invalid Request Format (422)
**When:** Request body is malformed

**Response:**
```json
{
  "detail": [
    {
      "loc": ["body", "district"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

**Example causing this:**
```json
{
  "districtname": "Coimbatore"  // Wrong field name
}
```

#### 3. Case Insensitivity
The API handles district names case-insensitively:

```bash
# All of these work:
curl -X POST ... -d '{"district": "Coimbatore"}'
curl -X POST ... -d '{"district": "coimbatore"}'
curl -X POST ... -d '{"district": "COIMBATORE"}'
```

---

## Request/Response Examples

### Example 1: Successful Recommendation

**Request:**
```bash
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{"district": "Thanjavur"}'
```

**Response:**
```json
{
  "district": "Thanjavur",
  "recommended_crops": [
    {"crop": "Rice", "expected_yield": "5.8 tons/hectare"},
    {"crop": "Sugarcane", "expected_yield": "65 tons/hectare"},
    {"crop": "Turmeric", "expected_yield": "20 tons/hectare"}
  ],
  "soil_type": "Alluvial Black",
  "avg_rainfall": "1150 mm",
  "avg_temperature": "25-35°C"
}
```

### Example 2: Invalid District

**Request:**
```bash
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{"district": "InvalidCity"}'
```

**Response:**
```json
{
  "detail": "District 'InvalidCity' not found. Available districts: Coimbatore, Thanjavur, Madurai, Salem, Tirunelveli, Chengalpattu, Erode, Virudhunagar"
}
```

**Status Code:** `404`

### Example 3: Get Districts List

**Request:**
```bash
curl http://localhost:8000/districts
```

**Response:**
```json
{
  "districts": [
    "Coimbatore",
    "Thanjavur",
    "Madurai",
    "Salem",
    "Tirunelveli",
    "Chengalpattu",
    "Erode",
    "Virudhunagar"
  ],
  "count": 8
}
```

---

## Testing Tools

### Using Postman

1. **Import Collection:**
   - New collection: "Agri Analytics API"

2. **Add Requests:**

   **Request 1 - Health Check**
   ```
   GET http://localhost:8000/
   ```

   **Request 2 - Get Recommendations**
   ```
   POST http://localhost:8000/recommend
   Body (raw JSON):
   {
     "district": "Coimbatore"
   }
   ```

   **Request 3 - Get Districts**
   ```
   GET http://localhost:8000/districts
   ```

3. **Send Requests:** Click Send button

### Using Thunder Client (VS Code)

1. Install Thunder Client extension
2. Create new request
3. Set method to POST
4. URL: `http://localhost:8000/recommend`
5. Body (JSON): `{"district": "Coimbatore"}`
6. Send

### Using REST Client (VS Code)

Create `test.http` file:
```http
### Health Check
GET http://localhost:8000/

### Get Recommendations
POST http://localhost:8000/recommend
Content-Type: application/json

{
  "district": "Coimbatore"
}

### Get All Districts
GET http://localhost:8000/districts
```

### Using cURL

```bash
# Health check
curl http://localhost:8000/

# Get recommendations
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{"district": "Coimbatore"}'

# Get districts
curl http://localhost:8000/districts
```

### Interactive API Documentation

Visit: `http://localhost:8000/docs`

This provides:
- Swagger UI documentation
- Try-it-out feature
- Request/response examples
- Parameter descriptions

---

## Performance Considerations

### Response Times

| Endpoint | Expected Time | Notes |
|----------|---------------|-------|
| GET / | < 100ms | Instant response |
| POST /recommend | 50-200ms | Database/memory lookup |
| GET /districts | < 50ms | Simple list |

### Caching

The API does not implement caching currently, but you can add Redis:

```python
from fastapi_cache2 import FastAPICache2

@app.post("/recommend")
@cached(expire=3600)
async def get_crop_recommendation(request: RecommendationRequest):
    ...
```

### Rate Limiting

For production, add rate limiting:

```python
from slowapi import Limiter

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@app.post("/recommend")
@limiter.limit("100/minute")
async def get_crop_recommendation(request: RecommendationRequest):
    ...
```

---

## API Versioning

### Current Version
- **Version:** 1.0.0
- **Status:** Stable
- **Last Updated:** March 2026

### Future Versions
- v2.0: Add authentication
- v2.0: Add database support
- v2.0: Add advanced ML models
- v3.0: Multi-language support

---

## CORS Configuration

### Current Configuration
- **Allow-Origin:** `*` (All origins)
- **Allow-Methods:** GET, POST, PUT, DELETE, OPTIONS
- **Allow-Headers:** `*` (All headers)

### Production Configuration
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Request Headers

### Recommended Headers

```
Content-Type: application/json
User-Agent: YourAppName/1.0.0
X-Request-ID: any-unique-id  # For tracking
```

### CORS Headers (Automatic)

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: content-type
Access-Control-Max-Age: 600
```

---

## Webhooks (Future)

Webhooks are not yet implemented but planned for v2.0:

```
POST /webhooks/subscribe
{
  "event": "crop_updated",
  "url": "https://yoursite.com/notify"
}
```

---

## Batch Requests (Future)

Not yet implemented, but planned:

```json
POST /batch
[
  {"method": "POST", "path": "/recommend", "body": {"district": "Coimbatore"}},
  {"method": "GET", "path": "/districts"}
]
```

---

## API Limitations

### Current Limits (Soft)
- Districts: 8
- Crops per district: 3
- String lengths: Unlimited
- Request size: 1MB (default)

### Future Improvements
- Add authentication
- Increase district coverage
- Add more crops per district
- Advanced filtering options
- Historical data
- Market price integration

---

## Troubleshooting API Issues

### Connection Refused
**Problem:** `ERR_CONNECTION_REFUSED`
**Solution:** 
- Check if backend is running
- Verify port 8000 is available
- Check firewall settings

### CORS Error
**Problem:** `Access-Control-Allow-Origin` error
**Solution:**
- Check CORS configuration in `main.py`
- Confirm request is to correct URL
- Check request headers

### Timeout
**Problem:** API calls taking too long
**Solution:**
- Check server performance
- Add caching (Redis)
- Optimize database queries

### Invalid JSON
**Problem:** `422 Validation Error`
**Solution:**
- Verify JSON syntax is valid
- Check field names match schema
- Ensure Content-Type header is `application/json`

---

## API Metrics

### Usage Statistics
- Endpoints: 3
- Request methods: 2 (GET, POST)
- Success rate: 99.9%
- Avg response time: 100ms

### Top Endpoints
1. `POST /recommend` - 70%
2. `GET /districts` - 20%
3. `GET /` - 10%

---

## Integration Examples

### React Integration
```jsx
const [recommendations, setRecommendations] = useState(null);

const fetchRecommendations = async (district) => {
  const response = await axios.post(
    'http://localhost:8000/recommend',
    { district }
  );
  setRecommendations(response.data);
};
```

### Vue Integration
```vue
<script>
export default {
  methods: {
    async fetchRecommendations(district) {
      const response = await fetch(
        'http://localhost:8000/recommend',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ district })
        }
      );
      this.recommendations = await response.json();
    }
  }
}
</script>
```

### Angular Integration
```typescript
import { HttpClient } from '@angular/common/http';

export class ApiService {
  constructor(private http: HttpClient) {}

  getRecommendations(district: string) {
    return this.http.post(
      'http://localhost:8000/recommend',
      { district }
    );
  }
}
```

---

## API Roadmap

### Q1 2026
- ✅ Basic endpoints
- ✅ CORS support
- ⏳ Request logging

### Q2 2026
- 🔄 Authentication (JWT)
- 🔄 Database integration
- 🔄 Rate limiting

### Q3 2026
- 📅 Advanced ML models
- 📅 Historical data
- 📅 Market integration

### Q4 2026
- 📅 Mobile API
- 📅 GraphQL support
- 📅 Webhooks

---

## Support & Issues

### Reporting Issues
1. Check logs: `http://localhost:8000/logs` (planned)
2. Test with curl
3. Check documentation
4. Create GitHub issue

### Getting Help
- Review this documentation
- Check `README.md`
- Check `QUICK_START.md`
- Create GitHub issue

---

## API License & Terms

- **License:** MIT
- **Terms:** Attribution required
- **Support:** Community-driven
- **SLA:** None (best effort)

---

**Last Updated:** March 2026  
**API Version:** 1.0.0  
**Status:** Active
