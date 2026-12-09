# MarketPulse Implementation Status

This document tracks the actual repository implementation against the architecture and project requirements.

## Current milestone: Foundation scaffold

The `feature/marketpulse-foundation` branch introduces the initial runnable workspace.

### Implemented in this milestone

- Root npm workspace for frontend and backend.
- React + Vite frontend shell.
- Responsive MarketPulse dashboard landing screen.
- Axios API client with configurable backend URL.
- Express 5 API application.
- Environment validation with Zod.
- MongoDB connection and graceful shutdown helpers.
- Helmet security headers, CORS configuration, JSON body limit, cookie parsing, and API rate limiting.
- Centralized not-found and error middleware.
- `GET /api/health` endpoint reporting API and MongoDB readiness.
- Root and package-level scripts to run the two applications together.
- Environment examples and Git ignore rules.

### Not implemented yet

The following features remain future work and must not be treated as completed:

- User registration/login, JWT session implementation, and RBAC.
- The nine Mongoose business models and their relationships.
- Company, contact, and lead CRUD APIs.
- Visitor identity and website activity ingestion.
- Idempotent intent scoring and repeated-visit rules.
- Campaign audience selection and CampaignAccounts operations.
- MongoDB analytics aggregation endpoints.
- Task management and persisted notifications.
- Socket.IO authentication and real-time notification delivery.
- LLM integration.
- Automated integration tests and production deployment.

## Local setup

Requirements:

- Node.js 20.19+.
- npm.
- A running MongoDB instance or a MongoDB Atlas connection string.

1. Clone the repository and switch to the implementation branch (or use the branch after it is merged):

   ```bash
   git clone https://github.com/aman-kr-chy/Ai.git
   cd Ai
   ```

2. Install workspace dependencies from the repository root:

   ```bash
   npm install
   ```

3. Create local environment files:

   - Copy `backend/.env.example` to `backend/.env`.
   - Copy `frontend/.env.example` to `frontend/.env`.

4. Set `MONGODB_URI` in `backend/.env` to your local or Atlas database connection string. Do not commit this file.

5. Start both applications from the repository root:

   ```bash
   npm run dev
   ```

6. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

7. Check backend readiness at `http://localhost:5000/api/health`.

The health endpoint returns HTTP 200 only when the API is running and Mongoose is connected. It returns HTTP 503 when the database is not ready.

## Useful commands

| Command | Purpose |
|---|---|
| `npm install` | Install all workspace dependencies |
| `npm run dev` | Run frontend and backend together |
| `npm run dev:frontend` | Run only Vite |
| `npm run dev:backend` | Run only Express |
| `npm run build` | Build the React frontend |
| `npm run start:backend` | Start backend without nodemon |

## Next implementation milestones

1. Authentication, user model, and role-based access control.
2. Company and contact models with validated CRUD APIs.
3. Lead management and assignment.
4. Activity ingestion and idempotent intent scoring.
5. Campaign management and audience selection.
6. Analytics, tasks, and persistent notifications.
7. Socket.IO real-time delivery.
8. Optional AI features, testing, and deployment.

For the complete system design, see [MARKETPULSE_ARCHITECTURE.md](./MARKETPULSE_ARCHITECTURE.md). For business requirements, see [MARKETPULSE_PROJECT_DOCUMENTATION.md](./MARKETPULSE_PROJECT_DOCUMENTATION.md).
