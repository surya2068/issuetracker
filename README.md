# Issue Tracker — Full Stack DBMS Hackathon Project

## Architecture

```
React Frontend (5173)
        │
        ▼
FastAPI Gateway (8000)   ← single entry point for all API calls
    │           │
    ▼           ▼
Spring Boot   Node.js
(8080)        (3001)
    │               │
    ▼               ▼
PostgreSQL      MongoDB
(5432)          (27017)
```

## Project Structure

```
dbms_project/
├── src/                    ← React Frontend (Vite + Tailwind)
├── api-gateway/            ← FastAPI Gateway (Python)
├── spring-backend/         ← Spring Boot (Java 17, JWT, RBAC, PostgreSQL)
├── node-backend/           ← Node.js (Express, MongoDB, Comments, Logs)
└── database/               ← PostgreSQL SQL scripts (pgAdmin)
    ├── schema.sql
    └── seed.sql
```

---

## STEP 1 — PostgreSQL Setup (pgAdmin)

1. Open **pgAdmin** → connect to localhost
2. Right-click **Databases → Create → Database**
   - Name: `issue_tracker`
   - Owner: `postgres`
3. Open **Query Tool** on `issue_tracker`
4. Run `database/schema.sql` → Execute (F5)
5. Run `database/seed.sql` → Execute (F5)

---

## STEP 2 — Spring Boot (STS)

1. Open **Spring Tool Suite**
2. **File → Import → Maven → Existing Maven Projects**
3. Browse to `spring-backend/` → Finish
4. Wait for dependencies to download
5. **Right-click → Run As → Spring Boot App**
6. Runs on **http://localhost:8080**

Verify: `GET http://localhost:8080/actuator/health`

---

## STEP 3 — FastAPI Gateway

Open a terminal in `api-gateway/`:

```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Runs on **http://localhost:8000**
Swagger UI: **http://localhost:8000/docs**

---

## STEP 4 — Node.js Backend

Open a terminal in `node-backend/`:

```bash
npm install
npm run dev
```

Runs on **http://localhost:3001**
Requires MongoDB running on `localhost:27017`

> Install MongoDB Community: https://www.mongodb.com/try/download/community

---

## STEP 5 — React Frontend

Open a terminal in the root `dbms_project/` folder:

```bash
npm run dev
```

Runs on **http://localhost:5173**

---

## Demo Login Credentials

| Email | Password | Role |
|---|---|---|
| admin@demo.com | admin123 | Admin (full access) |
| dev@demo.com | dev123 | Developer |
| reporter@demo.com | reporter123 | Reporter |

---

## Rubric Coverage

| # | Rubric | Implementation |
|---|---|---|
| 1 | Frontend UI | React + Tailwind + Recharts + Framer Motion — Dashboard, Issues CRUD, Analytics, AI Search, Activity Logs, User Management, Settings |
| 2 | FastAPI Gateway | `api-gateway/main.py` — routes all requests, CORS, health checks, Swagger docs |
| 3 | Spring Boot Security | JWT (`JwtUtils`, `JwtAuthFilter`) + RBAC (`SecurityConfig`, `@PreAuthorize`) — 3 roles: ADMIN, DEVELOPER, REPORTER |
| 4 | Spring Boot CRUD | `IssueController`, `UserController`, `AnalyticsController` with full CRUD + service + repository layers |
| 5 | PostgreSQL Design | `database/schema.sql` — ENUMs, FK constraints, indexes, trigger for `updated_at`. `DataSeeder` seeds on first run |
| 6 | System Integration | Frontend → FastAPI (8000) → Spring Boot (8080) + Node.js (3001) → PostgreSQL + MongoDB |
| 7 | Git | All code in version control — commit after each component |

---

## Start Order

Start everything in this order:
1. PostgreSQL (pgAdmin shows it running)
2. MongoDB (run `mongod` or use MongoDB Compass)
3. Spring Boot (STS)
4. Node.js (`npm run dev` in `node-backend/`)
5. FastAPI (`uvicorn main:app --reload --port 8000` in `api-gateway/`)
6. React (`npm run dev` in root)
