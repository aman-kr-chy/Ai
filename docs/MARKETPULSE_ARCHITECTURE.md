# MarketPulse – Complete System Architecture

> **Project tagline:** Build. Analyze. Prioritize. Convert.  
> **Architecture style:** Modular Monolith (MERN)  
> **Status:** Proposed implementation blueprint. This document describes the architecture to build; it does not claim that the application code is already implemented in this repository.

## 1. Project and repository context

MarketPulse is an educational B2B sales and marketing intelligence platform. It is documented in this repository as a planned MERN application. The repository currently contains AI learning notes and project documentation; the frontend and backend structure below is the recommended structure to create when implementation begins.

- Main project specification: [MARKETPULSE_PROJECT_DOCUMENTATION.md](./MARKETPULSE_PROJECT_DOCUMENTATION.md)
- Repository: https://github.com/aman-kr-chy/Ai

The platform contains these business modules:

1. Authentication and user management
2. Company and account management
3. Contact management
4. Lead management
5. Website activity tracking
6. Buying-intent scoring
7. Marketing campaign management
8. Analytics dashboard
9. Tasks and notifications

AI features are optional extensions. The core application should work without an LLM.

## 2. Architecture decisions

### 2.1 Use a modular monolith first

Build one React frontend and one Node.js/Express backend, with clearly separated business modules inside the backend.

Why this fits the project:

- Easier to develop and debug than multiple microservices.
- One deployment unit for the API.
- Shared authentication, validation, logging, and database connection.
- Business modules remain separated, so they can be maintained independently.
- Appropriate for an individual or small student project.

Do not introduce microservices, Kafka, Kubernetes, or a complex event-broker architecture for the first version. Add infrastructure only when a real requirement justifies it.

### 2.2 High-level system architecture

```mermaid
flowchart TB
    USER["Admin / Sales Manager / Sales Rep / Marketing Manager"]
    WEB["React Web Application"]
    API_CLIENT["Axios API Client"]
    API["Node.js + Express REST API"]
    AUTH["JWT Authentication"]
    RBAC["Role Authorization"]
    ROUTER["Feature Routes"]
    CTRL["Controllers"]
    SERVICES["Business Services"]
    DB[("MongoDB")]
    SOCKET["Socket.IO"]
    LLM["Optional LLM Provider"]

    USER --> WEB
    WEB --> API_CLIENT
    API_CLIENT --> API
    API --> AUTH --> RBAC --> ROUTER --> CTRL --> SERVICES
    SERVICES <--> DB
    SERVICES --> SOCKET
    SOCKET --> WEB
    SERVICES -. Optional AI request .-> LLM
```

### 2.3 System layers

| Layer | Responsibility |
|---|---|
| Presentation | React pages, forms, tables, charts, navigation |
| API client | Sends HTTP requests and handles API responses |
| API and security | Express routes, JWT authentication, RBAC, validation |
| Application/business | Controllers and services for business workflows |
| Data access | Mongoose models, queries, indexes, aggregation |
| Real-time | Socket.IO events for connected users |
| AI extension | Optional LLM integration through a backend service |

The browser must never connect directly to MongoDB or hold database credentials. All protected operations go through the backend.

## 3. User roles and access control

The backend is the source of truth for permissions. React may hide unavailable menu items, but every protected API must independently enforce authorization.

| Capability | Admin | Sales Manager | Sales Representative | Marketing Manager |
|---|---|---|---|---|
| Manage users and roles | Full | No | No | No |
| View all company accounts | Yes | Yes | Assigned accounts | Yes, for audience selection |
| Create/update companies | Yes | Yes | Limited, if permitted | No |
| Assign leads and accounts | Yes | Yes | No | No |
| Manage assigned leads | Yes | Team leads | Own assigned leads | No |
| Manage campaigns | Yes | No | No | Yes |
| View team sales analytics | Yes | Yes | Own performance only | No |
| View campaign analytics | Yes | As configured | No | Yes |
| Manage own tasks | Yes | Yes | Yes | Yes |
| View system settings | Yes | No | No | No |

Recommended roles: admin, sales_manager, sales_rep, marketing_manager.

Important authorization rules:

- Derive the user ID and role from a verified token/session, not from request-body fields.
- Scope sales representative queries to their assigned records.
- Validate ownership before update/delete operations.
- Never trust a role or company ID sent by the browser without backend verification.
- Provision the first administrator through a controlled seed/setup process.

## 4. Frontend architecture

Recommended React structure:

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── tables/
│   │   └── forms/
│   ├── pages/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── companies/
│   │   ├── contacts/
│   │   ├── leads/
│   │   ├── activities/
│   │   ├── campaigns/
│   │   ├── tasks/
│   │   ├── notifications/
│   │   └── users/
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── companyService.js
│   │   ├── leadService.js
│   │   └── analyticsService.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useSocket.js
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   └── ProtectedRoute.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

### Frontend responsibilities

- Pages represent complete routes/screens.
- Components are reusable UI pieces such as tables, modals, cards, and forms.
- Services contain Axios calls; do not put database logic in React.
- AuthContext stores the current authenticated user and session state.
- ProtectedRoute improves navigation UX; it is not a replacement for backend authorization.
- useSocket manages the authenticated Socket.IO connection.
- Forms should show validation, loading, success, empty, and error states.
- Use server-side pagination, filtering, and sorting for larger tables.

### Main screens

| Screen | Main functionality |
|---|---|
| Login | Sign in |
| Dashboard | KPIs, charts, account priorities |
| Companies | Search, filter, sort, paginate company accounts |
| Company details | Company profile, contacts, leads, activity timeline, intent score |
| Contacts | Contact directory and company association |
| Leads | Lead list, ownership, notes, pipeline stages |
| Activities | Tracked website events |
| Campaigns | Create campaigns and target audiences |
| Tasks | Assigned follow-ups and due dates |
| Notifications | Persistent notification history |
| User management | Admin-only user and role management |
| Profile | Current user's details and password settings |

## 5. Backend architecture

Use a feature-oriented modular structure. Each feature groups its route, controller, service, and validation logic. Shared models, middleware, configuration, and utilities stay in common folders.

```text
backend/
├── src/
│   ├── config/
│   │   ├── db.js
│   │   └── socket.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Company.js
│   │   ├── Contact.js
│   │   ├── Lead.js
│   │   ├── Activity.js
│   │   ├── Campaign.js
│   │   ├── CampaignAccount.js
│   │   ├── Task.js
│   │   └── Notification.js
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.validation.js
│   │   ├── users/
│   │   ├── companies/
│   │   ├── contacts/
│   │   ├── leads/
│   │   ├── activities/
│   │   ├── campaigns/
│   │   ├── tasks/
│   │   ├── notifications/
│   │   └── analytics/
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   ├── validationMiddleware.js
│   │   └── errorMiddleware.js
│   ├── services/
│   │   ├── intentScoringService.js
│   │   ├── notificationService.js
│   │   └── aiService.js
│   ├── utils/
│   │   ├── asyncHandler.js
│   │   ├── apiResponse.js
│   │   └── generateToken.js
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
└── package.json
```

Inside each business feature, use the same request-handling pattern:

| File | Responsibility |
|---|---|
| Route | Maps an HTTP method and URL to middleware/controller |
| Controller | Reads validated request data and creates the HTTP response |
| Service | Runs business rules and coordinates data operations |
| Validation | Defines accepted request fields and constraints |
| Model | Defines the MongoDB document shape and indexes |

For example, creating a company follows:

```mermaid
sequenceDiagram
    participant UI as React Companies Page
    participant API as Express API
    participant MW as Auth and RBAC Middleware
    participant C as Company Controller
    participant S as Company Service
    participant DB as MongoDB

    UI->>API: POST /api/companies
    API->>MW: Verify token and role
    MW-->>API: Authorized request
    API->>C: Validated request
    C->>S: createCompany(data, user)
    S->>DB: Insert company document
    DB-->>S: Saved company
    S-->>C: Company result
    C-->>UI: 201 Created + JSON
```

Do not put complex business rules directly in route files or React components.

## 6. Database architecture

Use MongoDB with Mongoose. The project specification defines nine collections.

| Collection | Purpose | Important references |
|---|---|---|
| Users | Login identities, roles, active status | Referenced by leads, tasks, campaigns, notifications |
| Companies | Target business accounts and current intent score | Company is referenced by contacts, leads, activities, tasks |
| Contacts | People at a company | companyId |
| Leads | Sales opportunities and pipeline state | companyId, contactId, assignedTo, createdBy |
| Activities | Website engagement event history | companyId, visitor/session identity |
| Campaigns | Marketing campaign definition and audience filters | createdBy |
| CampaignAccounts | Join records between campaigns and companies | campaignId, companyId |
| Tasks | Follow-up work | assignedTo, createdBy, companyId, leadId |
| Notifications | Persistent user notifications | recipientId, actorId, related entity |

### Relationship diagram

```mermaid
erDiagram
    USERS ||--o{ LEADS : assigned_to
    USERS ||--o{ TASKS : assigned_to
    USERS ||--o{ CAMPAIGNS : created_by
    USERS ||--o{ NOTIFICATIONS : receives

    COMPANIES ||--o{ CONTACTS : has
    COMPANIES ||--o{ LEADS : has
    COMPANIES ||--o{ ACTIVITIES : records
    COMPANIES ||--o{ TASKS : relates_to
    COMPANIES ||--o{ CAMPAIGN_ACCOUNTS : targeted_by

    CONTACTS ||--o{ LEADS : associated_with
    LEADS ||--o{ TASKS : followed_up_by

    CAMPAIGNS ||--o{ CAMPAIGN_ACCOUNTS : includes
```

### Suggested key fields

These are implementation recommendations; finalize exact validation and optional fields in the Mongoose schemas.

- **User:** name, email (unique), passwordHash, role, isActive, timestamps.
- **Company:** name, website, industry, location, employeeCount, annualRevenue, companySize, status, intentScore, intentLevel, timestamps.
- **Contact:** firstName, lastName, email, phone, designation, companyId, timestamps.
- **Lead:** title, companyId, contactId, assignedTo, createdBy, status, value, notes, timestamps.
- **Activity:** eventId (unique idempotency key), companyId, visitorId, sessionId, eventType, page, occurredAt, points, processedAt, metadata.
- **Campaign:** name, description, status, audienceFilters, startDate, endDate, createdBy, timestamps.
- **CampaignAccount:** campaignId, companyId, membershipStatus, addedAt; create a unique compound index on campaignId + companyId.
- **Task:** title, description, assignedTo, createdBy, companyId, leadId, dueAt, status, completedAt, timestamps.
- **Notification:** recipientId, actorId, type, message, relatedEntityType, relatedEntityId, readAt, timestamps.

Use ObjectId references where records are related. Add indexes for common filters and lookups, such as company name, industry, status, intentScore, lead status, assignedTo, activity companyId + occurredAt, and notification recipientId + createdAt.

### Data modelling rules

- A company can have many contacts, leads, and activities.
- Campaigns and companies form a many-to-many relationship through CampaignAccounts.
- A lead may reference a company and an optional contact.
- A task can relate to a company, a lead, or both.
- Store the current company intent score for quick display, but preserve activity records as the audit/source history.
- Avoid embedding unbounded activity histories inside a company document.
- Use timestamps and unique indexes where they protect data integrity.

## 7. API architecture

Use a versionable REST API with a consistent JSON response format. All private endpoints require authentication and role/record-scope checks.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register an allowed user |
| POST | /api/auth/login | Authenticate |
| GET | /api/auth/me | Get current user |
| POST | /api/auth/logout | Logout or revoke session, depending on token strategy |
| GET, POST | /api/users | List/create users (admin policy) |
| GET, PUT, DELETE | /api/users/:id | Read/update/deactivate user |
| GET, POST | /api/companies | List/create companies |
| GET, PUT, DELETE | /api/companies/:id | Read/update/archive company |
| GET, POST | /api/contacts | List/create contacts |
| GET, PUT, DELETE | /api/contacts/:id | Read/update/delete contact |
| GET, POST | /api/leads | List/create leads |
| GET, PUT | /api/leads/:id | Read/update lead |
| PATCH | /api/leads/:id/status | Change lead stage |
| GET, POST | /api/activities | List/record activity |
| GET, POST | /api/campaigns | List/create campaigns |
| GET, PUT, DELETE | /api/campaigns/:id | Read/update/archive campaign |
| POST | /api/campaigns/:id/audience/preview | Preview matching companies |
| POST | /api/campaigns/:id/accounts | Add selected company accounts |
| GET, POST | /api/tasks | List/create tasks |
| GET, PATCH, DELETE | /api/tasks/:id | Read/update/delete task |
| GET | /api/notifications | Get current user's notifications |
| PATCH | /api/notifications/:id/read | Mark notification as read |
| GET | /api/analytics/overview | Dashboard KPIs |
| GET | /api/analytics/leads | Lead analytics |
| GET | /api/analytics/campaigns | Campaign analytics |

Use query parameters for pagination, search, filtering, and sorting. Example: /api/companies?page=1&limit=20&industry=Jewellery&sortBy=intentScore&order=desc.

Return appropriate HTTP status codes: 200 for successful reads/updates, 201 for creation, 400 for invalid input, 401 for unauthenticated requests, 403 for forbidden actions, 404 for missing records, and 500 for unexpected server errors. Do not return stack traces or secrets to clients.

## 8. Critical business workflows

### 8.1 Authentication and authorization

```mermaid
flowchart TD
    A["User submits login form"] --> B["POST /api/auth/login"]
    B --> C["Validate credentials"]
    C --> D{"Password matches hash?"}
    D -- No --> E["Return 401"]
    D -- Yes --> F["Issue session/token"]
    F --> G["React loads current user"]
    G --> H["Protected API request"]
    H --> I["Verify token and role"]
    I --> J["Check record-level access"]
    J --> K["Run authorized operation"]
```

Hash passwords with bcrypt. Use a deliberate token strategy: short-lived access tokens and a secure refresh/session strategy where needed. For browser apps, prefer secure, HttpOnly, SameSite cookies where practical; protect cookie-authenticated state-changing requests against CSRF. Do not store secrets in source control.

### 8.2 Website tracking and intent scoring

```mermaid
flowchart TD
    A["Visitor uses demo ERP website"] --> B["Tracking client creates unique eventId"]
    B --> C["POST /api/activities"]
    C --> D["Validate event and identity"]
    D --> E["Insert Activity with unique eventId"]
    E --> F{"New event inserted?"}
    F -- No, duplicate --> G["Do not add points again"]
    F -- Yes --> H["Intent Scoring Service"]
    H --> I["Calculate allowed points"]
    I --> J["Update company score, capped at 100"]
    J --> K["Set Low / Medium / High intent"]
    K --> L["Persist changes and trigger relevant notification"]
```

Initial scoring rules from the project specification:

| Activity | Points |
|---|---:|
| Homepage visit | +5 |
| Product page visit | +10 |
| Pricing page visit | +20 |
| Brochure download | +15 |
| Contact form submission | +30 |
| Qualifying repeated visit | +10 |

Score formula: intentScore = min(100, sum(validActivityPoints)).

Classification: 0–39 Low, 40–69 Medium, 70–100 High.

Implementation safeguards:

- Define precisely what counts as a repeated visit and when its points are awarded.
- Give each event a unique eventId and enforce a unique database index.
- Only award points after a new activity is accepted.
- Keep event insertion and score update consistent. Use a MongoDB transaction when the deployment supports transactions, or implement a retry-safe processing design.
- Do not let the browser submit arbitrary points or directly set intentScore.
- Keep an auditable activity history and a testable scoring service.

For the educational version, company identity may be selected through a demo form or seeded visitor mapping. Do not claim that the system identifies anonymous companies automatically.

### 8.3 Campaign audience selection

1. Marketing manager defines industry, location, company size, and minimum intent score.
2. Backend validates the filters and checks the manager's permissions.
3. Campaign service queries eligible companies.
4. UI displays an audience preview and count.
5. Manager confirms the audience.
6. Backend stores campaign-company relationships in CampaignAccounts.
7. Analytics service calculates campaign results from recorded data.

Do not let an LLM or browser-generated filter bypass backend validation or access-control rules.

### 8.4 Analytics

The React dashboard requests aggregated metrics from the backend. The analytics service uses MongoDB aggregation pipelines to calculate counts and trends from real records.

Suggested dashboard cards:

- Total companies
- Total contacts
- Total leads
- High-intent companies
- Active campaigns
- Converted leads
- Conversion rate
- Open pipeline value

Suggested charts:

- Leads by stage
- Companies by industry
- Leads generated by month
- Campaign performance
- Top high-intent accounts
- Sales representative performance

Document the conversion-rate denominator. For example, define whether it means converted leads divided by all created leads or by eligible closed leads; use one definition consistently.

### 8.5 Tasks and notifications

```mermaid
sequenceDiagram
    participant M as Sales Manager
    participant API as Express API
    participant DB as MongoDB
    participant NS as Notification Service
    participant IO as Socket.IO
    participant R as Sales Representative

    M->>API: Assign task to representative
    API->>DB: Save task
    API->>NS: Create persistent notification
    NS->>DB: Save notification
    NS->>IO: Emit to authorized recipient room
    IO-->>R: New task notification
    R->>API: Fetch notification history
    API-->>R: Saved notifications
```

Persist notifications in MongoDB before emitting them. Authenticate Socket.IO connections and join users only to rooms derived from verified identity. On reconnect, fetch unread/history records through the REST API.

## 9. Optional AI extension

AI is not required for the first release. Add it only after core company, lead, activity, scoring, and analytics workflows work correctly.

Recommended backend flow:

```mermaid
flowchart LR
    UI["React AI Assistant"] --> API["Authenticated AI API"]
    API --> PERM["Permission and input checks"]
    PERM --> SVC["AI Service"]
    SVC --> LLM["LLM Provider"]
    LLM --> JSON["Structured response"]
    JSON --> VALID["Validate schema and allowed filters"]
    VALID --> QUERY["Authorized application service"]
    QUERY --> DB[("MongoDB")]
    DB --> RESULT["Grounded result"]
    RESULT --> UI
```

Possible extensions:

- Account activity summary grounded in stored events.
- Sales assistant that prioritizes accounts the current user is allowed to see.
- Natural-language search converted to validated filters.
- Campaign copy generator that requires human review.
- Explainable intent recommendations.

Security rules for AI:

- Keep provider API keys on the backend.
- Treat model output as untrusted input.
- Validate structured output against an allowlisted schema.
- Apply normal RBAC and record-level permissions after AI interpretation.
- Never execute arbitrary generated MongoDB queries or code.
- Make it clear when content is AI-generated and allow user review.

## 10. Deployment architecture

```mermaid
flowchart TB
    BROWSER["User Browser"]
    FRONT["Vercel: React Frontend"]
    BACK["Render or another Node host: Express API + Socket.IO"]
    DB[("MongoDB Atlas")]
    LLM["Optional LLM API"]

    BROWSER --> FRONT
    FRONT -->|"HTTPS REST"| BACK
    BROWSER <-->|"Authenticated WebSocket"| BACK
    BACK <--> DB
    BACK -. Optional .-> LLM
```

Deployment responsibilities:

- Frontend host serves the React build.
- Backend host runs Express and Socket.IO.
- MongoDB Atlas stores application records.
- Optional LLM provider is called only by the backend.

Production checklist:

- Set frontend and backend environment variables separately.
- Configure the exact frontend origin in CORS.
- Use HTTPS and secure cookies where applicable.
- Restrict database network access.
- Store secrets in hosting-provider environment settings.
- Add health-check and structured server logs.
- Configure Socket.IO for the selected hosting platform; verify WebSocket support and connection behaviour.
- Back up important database data.

## 11. Environment variables

Create a local .env file for development and commit only .env.example with placeholder values.

Example backend variables:

- PORT=5000
- NODE_ENV=development
- MONGODB_URI=your_mongodb_connection_string
- JWT_SECRET=replace_with_a_long_random_secret
- CLIENT_URL=http://localhost:5173
- LLM_API_KEY= (optional; leave blank until AI is added)

Never commit real credentials, tokens, or database connection strings.

## 12. Testing architecture

Test business rules and permission boundaries, not only whether pages render.

| Area | Important tests |
|---|---|
| Authentication | Valid/invalid login, expired token, inactive user |
| Authorization | Role restrictions and record ownership |
| Companies | CRUD, search, filters, pagination |
| Contacts and leads | Relationships, assignment, stage validation |
| Activities | Event validation, unique eventId, duplicate request |
| Intent scoring | Correct points, repeat rule, classification, 100 cap |
| Campaigns | Audience filters and duplicate company association |
| Analytics | Aggregation results match seeded database data |
| Tasks | Assignment, due date, completion |
| Notifications | Persistence, user scoping, real-time delivery |
| AI extension | Invalid model output, permission enforcement, provider failure |

Use Postman for API exploration and automated backend tests for security-sensitive and scoring logic.

## 13. Recommended implementation sequence

| Phase | Deliverable |
|---|---|
| 1. Design | Use cases, wireframes, ER diagram, API plan |
| 2. Project setup | React app, Express app, MongoDB connection, environment examples |
| 3. Authentication | User model, login, password hashing, protected APIs, RBAC |
| 4. Company and contact management | Schemas, CRUD APIs, tables, filters |
| 5. Lead management | Lead pipeline, assignment, notes |
| 6. Activity tracking | Demo website events, Activity model, event validation |
| 7. Intent scoring | Idempotent scoring service, score breakdown, tests |
| 8. Campaigns | Audience preview, campaign-company associations |
| 9. Analytics | Aggregation endpoints and dashboard charts |
| 10. Tasks and notifications | Task workflows, persistent notifications, Socket.IO |
| 11. Hardening | Security review, integration tests, error handling |
| 12. Deployment | Hosted frontend, API, database, demo and documentation |
| 13. Optional AI | AI account summary and natural-language search |

Build one vertical workflow at a time: model → service → controller → route → API test → React screen.

## 14. Repository documentation map

Keep the learning repository and the MarketPulse project documentation clearly organized.

Recommended documentation files:

- README.md – repository overview and links to learning/project documents.
- docs/MARKETPULSE_PROJECT_DOCUMENTATION.md – requirements, features, and evaluation scope.
- docs/MARKETPULSE_ARCHITECTURE.md – this system, backend, frontend, database, API, and deployment blueprint.
- Future: docs/MARKETPULSE_API.md – endpoint examples and response formats.
- Future: docs/MARKETPULSE_DATABASE.md – finalized Mongoose fields, indexes, and sample documents.

The proposed frontend/ and backend/ folders should be added when implementation starts. Until then, treat the directory structure in this document as a plan, not as existing source code.

---

**MarketPulse — Build. Analyze. Prioritize. Convert.**
