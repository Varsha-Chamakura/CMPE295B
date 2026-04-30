# FitTrack — AI-Powered Fitness and Wellness Monitoring

SJSU CMPE 295B Capstone Project

FitTrack records virtual coaching sessions, transcribes them, extracts health goals and sentiment using AI, and presents insights on a personalized dashboard for both clients and coaches.

---

## Architecture

```
Recall.ai (meeting bot) → Ingestion Lambda → NLP Lambda (GPT-4o) → MongoDB Atlas
                                                                          ↕
                                        Firebase Auth ← React Frontend (Tailwind)
```

Everything runs **locally with mock data** until cloud services are connected.

---

## Running Locally

### Frontend

```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000
```

Demo accounts (no password required in mock mode):
| Email | Role |
|---|---|
| alex@fittrack.com | Coach |
| alice@email.com | Client |
| bob@email.com | Client |
| eve@email.com | Client |

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
python local_server.py
# Runs at http://localhost:5000
```

### API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/login` | Mock login |
| POST | `/api/webhook/recall` | Recall.ai webhook |
| POST | `/api/extract/{session_id}` | Run NLP extraction |
| GET | `/api/dashboard/{client_id}` | Client dashboard data |
| GET | `/api/goals/{client_id}` | Client goals |
| GET | `/api/sessions/{client_id}` | Session list |
| GET | `/api/session/{session_id}` | Session + extraction detail |
| GET | `/api/coach/{coach_id}/clients` | Coach client roster |
| GET | `/api/health` | Health check |

---

## Connecting Real Services

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
# Edit .env with your credentials
```

### MongoDB Atlas
1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Add your IP to the allowlist
3. Set `MONGODB_URI` in `.env`
4. Run `cd backend && python seed/seed_data.py` to populate

### OpenAI
1. Get an API key at [platform.openai.com](https://platform.openai.com)
2. Set `OPENAI_API_KEY` in `.env`
3. The NLP extraction lambda will automatically use GPT-4o

### Firebase
1. Create a project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Email/Password auth
3. Download a service account key (Project Settings → Service Accounts)
4. Set `FIREBASE_SERVICE_ACCOUNT` in `.env` (single-line JSON string)

---

## Project Structure

```
fittrack/
├── backend/
│   ├── lambdas/
│   │   ├── ingestion/handler.py      # Recall.ai webhook handler
│   │   ├── nlp_extraction/handler.py # GPT-4o NLP processing
│   │   └── reporting/handler.py      # Aggregation & reporting
│   ├── shared/
│   │   ├── db.py                     # MongoDB + mock DB
│   │   ├── auth.py                   # Firebase + mock auth
│   │   └── config.py                 # Environment config
│   ├── seed/seed_data.py             # Demo data
│   ├── prompts/extraction_prompts.py # GPT-4o prompt templates
│   ├── requirements.txt
│   └── local_server.py               # Flask REST wrapper
└── frontend/
    └── src/
        ├── components/               # Reusable UI components
        ├── pages/                    # Route-level pages
        ├── services/                 # API + mock data
        └── context/AuthContext.jsx   # Auth state
```

---

## Team

| Name | Role |
|---|---|
| (Team Member 1) | Frontend / UI |
| (Team Member 2) | Backend / Lambda |
| (Team Member 3) | NLP / AI integration |
| (Team Member 4) | Infrastructure / DevOps |
