# Krishi Mitra – Farmer's Friend Dashboard (MCA Project Report)

## 1. Project Introduction & Problem Statement
Indian farmers often face fragmented information across crop planning, weather updates, market prices, and government welfare schemes. **Krishi Mitra – Farmer's Friend Dashboard** is a full-stack MERN web application built to centralize farmer records, crop lifecycle tracking, bilingual (Hindi/English) AI agricultural guidance, live weather forecasts, mandi rates, and direct farm-to-market trading.

## 2. Objectives & Scope
- Digitize farmer profiles and crop cultivation records (acres, sowing & harvest dates, status).
- Provide an AI Farming Assistant powered by Google Gemini API with cautious advisory disclaimers.
- Integrate OpenWeather API for current weather + 5-day forecast with graceful fallback.
- Provide a direct Farmer Marketplace, Equipment Rental, Crop Calendar, and verified Government Schemes directory.
- Support Hindi and English language switching and role-based authentication (JWT + BCrypt).

## 3. Software & Hardware Requirements
- **Frontend:** React 18, Vite 5, React Router 6, Axios, Lucide Icons, HTML5, CSS3.
- **Backend:** Node.js, Express.js, Mongoose ODM, JSON Web Tokens (JWT), Bcryptjs.
- **Database:** MongoDB Atlas (Cloud NoSQL).
- **External APIs:** Google Gemini API (`gemini-2.5-flash`), OpenWeather REST API.
- **Hardware:** Dual-core CPU, 4 GB RAM+, Internet connection.

## 4. System Architecture & Diagrams

### 4.1 System Architecture
```text
[React + Vite Frontend] <--HTTP/JSON (JWT)--> [Express.js REST API]
                                                      |
            +-----------------------------------------+-----------------------------------------+
            |                                         |                                         |
            v                                         v                                         v
     [MongoDB Atlas]                        [Google Gemini API]                        [OpenWeather API]
 (Users, Farmers, Crops,                  (Bilingual AI Assistant)                  (Current + 5-Day Forecast)
  ChatHistory, Products,
  Orders, Equipment, Forum)
```

### 4.2 DFD Level 0 (Context Diagram)
```text
[Farmer / Buyer] ---> (Krishi Mitra System) ---> [Dashboards, Crop Records, AI Guidance, Weather]
```

### 4.3 DFD Level 1
- **1.0 Auth Process:** Validates credentials against `users` collection and issues JWT.
- **2.0 Farmer & Crop Management:** CRUD operations on `farmers` and `crops` collections.
- **3.0 AI Assistant Process:** Sends prompt + language preference to Gemini API, stores Q&A in `chat_history`.
- **4.0 Weather & Mandi Process:** Fetches weather from OpenWeather API and mandi rates from `mandiprices`.

### 4.4 ER Diagram (Collections & Relationships)
- `User (1) ----< (N) Farmer`
- `User (1) ----< (N) Crop`
- `Farmer (1) ----< (N) Crop`
- `User (1) ----< (N) ChatHistory`
- `User (1) ----< (N) Product`
- `User (1) ----< (N) Order`

## 5. Key REST API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register Farmer or Buyer |
| POST | `/api/auth/login` | Authenticate & return JWT |
| GET/POST | `/api/farmers` | List or add farmer records |
| PUT/DELETE | `/api/farmers/:id` | Update or delete farmer record |
| GET/POST | `/api/crops` | List or add crop records |
| PUT/DELETE | `/api/crops/:id` | Update or delete crop record |
| GET | `/api/dashboard/stats` | Analytics (farmers, crops, acres) |
| POST | `/api/ai/chat` | Ask Gemini AI (Hindi/English) |
| GET | `/api/ai/history` | Fetch saved AI chat history |
| GET | `/api/weather?city=Indore` | Current weather + 5-day forecast |

## 6. Testing Summary
- **Backend & Database:** Verified MongoDB Atlas connection, seeding (`backend/seed.js`), and REST API responses.
- **Frontend Build:** Verified production bundle compilation via `vite build`.
- **Fallback Testing:** Verified AI Assistant and Weather Dashboard return safe fallback responses when API keys are omitted.

## 7. Future Scope & Conclusion
Future enhancements include soil sensor IoT integration, voice-based Hindi queries, and automated crop disease image detection. Krishi Mitra successfully demonstrates a scalable, secure, and user-friendly digital agriculture platform.

