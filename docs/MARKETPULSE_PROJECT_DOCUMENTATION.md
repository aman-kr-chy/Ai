# MarketPulse – AI-Powered B2B Sales & Marketing Intelligence Platform

> **Project tagline:** Build. Analyze. Prioritize. Convert.

| Field | Details |
|---|---|
| Project category | Full-stack web development |
| Project type | B2B SaaS application |
| Primary technology | MERN (MongoDB, Express.js, React.js, Node.js) |
| Project level | Beginner to intermediate, with advanced extensions |
| Inspiration | Demandbase concepts: account-based marketing (ABM) and go-to-market (GTM) intelligence |

## 1. Project overview

MarketPulse is an educational B2B sales and marketing intelligence platform. It helps a business identify potential customer companies, understand their engagement, manage contacts and sales opportunities, and prioritize accounts that show stronger buying intent.

Traditional sales teams may contact many companies without knowing which ones are actively researching a product. That creates inefficient outreach, poorly targeted campaigns, and missed opportunities. MarketPulse brings account records, contacts, leads, website activity, intent scoring, campaigns, tasks, notifications, and performance analytics into one application.

The platform is inspired by the general ABM and GTM concepts used by Demandbase. It is an educational implementation of selected concepts, not a reproduction of Demandbase's commercial product.

### 1.1 Example business scenario

Assume a software company sells ERP software to jewellery manufacturers, wholesalers, and retailers. The company needs to maintain a list of target jewellery businesses, understand which businesses are researching its ERP product, assign sales representatives to promising accounts, and measure campaign results.

MarketPulse supports that workflow by:

- Maintaining company/account records and associated contacts.
- Managing leads, ownership, stages, notes, and follow-up activities.
- Recording engagement on a demonstration ERP website.
- Calculating a buying intent score from recorded activities.
- Highlighting high-intent accounts for sales follow-up.
- Creating targeted marketing campaigns.
- Providing dashboards for sales and marketing performance.

## 2. Problem statement

The example ERP provider faces the following challenges:

1. Potential customer information is scattered rather than centralized.
2. The sales team cannot easily identify which companies are interested.
3. Representatives have difficulty prioritizing leads.
4. Marketing teams cannot efficiently build audiences from company attributes and engagement.
5. Managers lack a unified view of pipeline, conversions, and campaign results.

**Project task:** Build a web-based platform that centralizes account and lead information, records demonstration-site engagement, calculates company interest levels, supports targeted campaigns, and reports business performance.

## 3. Project objectives

- Build a centralized company/account management system.
- Implement authentication and role-based authorization.
- Manage contacts, leads, assignments, notes, and follow-ups.
- Record visitor activity on a demonstration ERP website.
- Implement a backend buying-intent scoring engine.
- Create and manage marketing campaigns and target audiences.
- Display database-driven sales and marketing analytics.
- Support tasks, persistent notifications, and real-time notification delivery.
- Provide a responsive and accessible user interface.
- Add AI-powered account summaries and sales assistance as optional extensions.

## 4. Technology stack

### 4.1 Frontend

- React.js and JavaScript (ES6+)
- HTML5 and CSS3
- React Router for page navigation
- Axios or Fetch API for HTTP requests
- Recharts or Chart.js for charts
- Tailwind CSS or Bootstrap may be used for styling, as permitted by the project specification.

### 4.2 Backend

- Node.js
- Express.js
- REST API architecture
- Mongoose for MongoDB object modelling
- JWT-based authentication
- bcrypt for password hashing
- Socket.IO for real-time notifications
- Multer for file uploads where required

### 4.3 Database and development tools

- MongoDB Atlas or local MongoDB
- Git and GitHub for version control
- Postman for API testing
- Environment variables for secrets and environment-specific configuration

The primary application architecture must remain MERN.

## 5. User roles and permissions

The backend must enforce role permissions. Hiding a button in React is not a security boundary; every protected API must verify the authenticated user and their authorization.

| Capability | Admin | Sales Manager | Sales Representative | Marketing Manager |
|---|:---:|:---:|:---:|:---:|
| Manage users and assign roles | Yes | No | No | No |
| View all companies | Yes | Yes | Assigned accounts | Yes, for targeting |
| Create/update companies | Yes | Yes | Limited to assigned workflow | No |
| Assign leads and accounts | Yes | Yes | No | No |
| View team-wide sales analytics | Yes | Yes | No | No |
| Manage assigned leads and notes | Yes | Yes | Yes | No |
| Create and manage campaigns | Yes | No | No | Yes |
| View campaign analytics | Yes | Limited/read-only as configured | No | Yes |
| Manage own follow-up tasks | Yes | Yes | Yes | Yes |
| View system-wide analytics/settings | Yes | No | No | No |

### 5.1 Admin

- Create, update, deactivate, and manage user accounts.
- Assign roles.
- View and manage companies, leads, and campaigns.
- Access application-wide analytics.
- Manage system settings.

### 5.2 Sales Manager

- View company accounts and sales representatives.
- Assign companies and leads to representatives.
- Monitor lead progression and conversion.
- View team sales performance and analytics.

### 5.3 Sales Representative

- View assigned companies and their activity timelines.
- Manage assigned leads and update lead stages.
- Record notes and interactions.
- Create and complete follow-up tasks.

### 5.4 Marketing Manager

- Create, edit, archive, and monitor marketing campaigns.
- Define target audiences and select matching companies.
- View campaign performance and marketing analytics.

## 6. Functional requirements and application modules

### Module 1 – Authentication and user management

**Features**

- User registration and login.
- Logout and session/token handling.
- Password hashing with bcrypt; passwords must never be stored in plain text.
- JWT authentication.
- Protected React routes and protected backend APIs.
- Backend role-based authorization.
- User profile management and password changes.
- Admin user creation, updates, deactivation, and role assignment.

**Expected behaviour**

- Protected pages and APIs require authentication.
- Invalid credentials return a safe, meaningful error.
- Authentication and authorization are validated on the backend.
- API responses must not expose password hashes or other sensitive fields.
- The first administrator should be provisioned using a controlled setup/seed process; public registration must not allow a user to choose an administrator role.

### Module 2 – Company and account management

A company represents a potential business customer.

**Company fields**

| Field | Description |
|---|---|
| Company name | Business name |
| Website | Company website |
| Industry | Business industry |
| Location | City, state, or country |
| Employee count | Approximate employee strength |
| Annual revenue | Estimated annual revenue |
| Company size | Small, Medium, or Large |
| Status | Prospect, Customer, or Inactive |
| Intent score | Backend-calculated score from 0 to 100 |
| Created at | Record creation timestamp |

**Features**

- Create, list, view, update, delete, or archive companies.
- Search by company name.
- Filter by industry, location, size, and status.
- Sort by intent score or revenue.
- Implement server-side pagination.
- Display company activity and intent details.

All operations must use persisted backend data. A newly created company should appear in the listing after the successful API response or a data refresh.

### Module 3 – Contact and lead management

A company can have multiple contacts.

**Example contacts for ABC Jewellery**

- Rahul Sharma – CEO
- Amit Verma – Marketing Manager
- Priya Patel – IT Manager

**Contact fields**

| Field | Description |
|---|---|
| First name / last name | Contact's name |
| Email | Contact email |
| Phone | Contact number |
| Designation | Job title |
| Company ID | Associated company reference |
| Created at | Creation timestamp |

**Contact features**

- Create, edit, delete, search, and list contacts.
- View contacts associated with a company.
- Store contact designation and communication details.

**Lead features**

- Create a lead and associate it with a company and, where applicable, a contact.
- Assign leads to sales representatives.
- Update status and record notes/interactions.
- Schedule follow-ups and track conversion.
- Allow representatives to see their assigned leads and managers to see team leads.

**Lead stages**

\`New → Contacted → Qualified → Proposal → Negotiation → Converted\`

A lead may also move to \`Lost\`. Stage changes should be validated on the backend and recorded where an audit/history trail is implemented.

### Module 4 – Website activity and visitor tracking

Build a small demonstration website for a fictional jewellery ERP software provider. The website should include:

- Homepage
- Product page
- Pricing page
- About page
- Contact page
- Brochure download

A tracking client should send relevant activity events to the MarketPulse backend.

**Activities to record**

| Event | Points in initial scoring model |
|---|---:|
| Homepage visit | +5 |
| Product page visit | +10 |
| Pricing page visit | +20 |
| Brochure download | +15 |
| Contact form submission | +30 |
| Repeated website visit | +10 |

Each activity record should include:

- Company ID or associated visitor ID.
- Event type and visited page.
- Timestamp.
- Session identifier.
- Event metadata when required.
- A unique event identifier or idempotency key to prevent duplicate processing.

**Expected behaviour**

- Tracked page visits create activity records.
- Brochure downloads generate a backend event.
- Contact form submissions are recorded and may create a lead.
- Activities appear in the relevant company's timeline.

**Educational-project boundary:** Visitors can be associated with companies through a demonstration form or simulated company identity. Commercial-grade anonymous identification, IP-based company enrichment, and invasive tracking are not required.

### Module 5 – Buying intent scoring engine

The intent engine calculates how interested a company may be in the product based on its recorded engagement.

**Initial scoring rules**

| Activity | Score |
|---|---:|
| Homepage visit | +5 |
| Product page visit | +10 |
| Pricing page visit | +20 |
| Brochure download | +15 |
| Contact form submission | +30 |
| Repeated website visit | +10 |

The raw points are accumulated according to the documented event rules, then capped at 100:

\`intentScore = min(100, sum(validActivityPoints))\`

**Classification**

| Score | Classification |
|---|---|
| 0–39 | Low Intent |
| 40–69 | Medium Intent |
| 70–100 | High Intent |

**Example: ABC Jewellery**

| Recorded activity | Points |
|---|---:|
| Homepage visit | 5 |
| Product page visit | 10 |
| Pricing page visit | 20 |
| Brochure download | 15 |
| Contact form submission | 30 |
| **Total** | **80 – High Intent** |

**Required features**

- Calculate and update scores on the backend when valid events are recorded.
- Store the current score on the company record.
- Display score and classification in company lists and details.
- Show a score breakdown from recorded activities.
- Support sorting by intent score.
- Prevent accidental duplicate event processing through event IDs/idempotency checks.
- Keep scoring rules in a backend service rather than duplicating business logic in React.

**Implementation clarification:** Define exactly what qualifies as a repeated visit (for example, a later session for the same visitor/company) and whether the +10 is awarded once per qualifying repeat or for each qualifying event. Keep this rule consistent in code and tests. The score must never exceed 100.

### Module 6 – Marketing campaign management

Marketing managers can create campaigns and target companies using defined criteria.

**Example audience**

- Industry: Jewellery
- Location: India
- Minimum intent score: 60
- Company size: Medium or Large

**Campaign fields**

| Field | Description |
|---|---|
| Campaign name | Campaign title |
| Description | Objective and details |
| Target industry | Industry being targeted |
| Target location | Geographic audience |
| Minimum intent score | Minimum account score |
| Start/end date | Campaign schedule |
| Status | Draft, Active, or Completed |
| Created by | Marketing manager reference |

**Features**

- Create, edit, archive, and view campaigns.
- Define audience filters and select target companies.
- Display companies associated with each campaign.
- Track campaign status and performance.

**Campaign analytics**

- Total targeted companies.
- Total contacts targeted.
- Number of enquiries.
- Number of converted leads.
- Campaign conversion rate.

External email delivery and advertising integrations are optional. Engagement may be simulated or recorded through the demonstration website.

### Module 7 – Analytics dashboard

The dashboard must retrieve its data from backend APIs and reflect actual database records.

**Metrics**

- Total companies.
- Total contacts.
- Total leads.
- High-intent accounts.
- Active campaigns.
- Converted leads.
- Conversion rate.
- Revenue pipeline from open opportunities.

**Required charts**

- Leads by status.
- Companies by industry.
- Monthly lead generation.
- Campaign performance.
- High-intent companies.
- Sales representative performance.

Use MongoDB aggregation pipelines for appropriate analytical queries. Dashboard responses must respect the requesting user's role and data scope. Do not hardcode values that should come from the database.

A consistent conversion-rate definition should be used, for example:

\`conversionRate = (convertedLeads / totalEligibleLeads) × 100\`

The project should document how \`totalEligibleLeads\` is defined.

### Module 8 – Task management and notifications

**Task features**

- Create tasks and assign them to users.
- Associate tasks with companies or leads.
- Set due dates.
- Update task status and mark tasks completed.
- View pending, in-progress, completed, and overdue work.

**Task statuses**

- Pending
- In Progress
- Completed
- Overdue

Overdue may be calculated from the due date and completion state, rather than relying only on a manually selected value.

**Notification triggers**

- A company reaches high intent.
- A new lead is assigned.
- A follow-up task is approaching its due date.
- A lead changes status.
- A campaign reaches its target.

Use Socket.IO for real-time delivery and MongoDB to persist notifications so users can view notification history after reconnecting.

## 7. Application pages and navigation

| Page | Purpose |
|---|---|
| Login | Authenticate users |
| Register | Register permitted users |
| Dashboard | Business overview |
| Companies | Company listing and filters |
| Company Details | Company data and activity timeline |
| Contacts | Contact management |
| Leads | Lead management and pipeline |
| Campaigns | Campaign management |
| Campaign Details | Audience and campaign performance |
| Tasks | Follow-up management |
| Notifications | Notification history |
| User Management | Admin user management |
| Profile | User profile and password changes |

Navigation and page access must be adapted to the authenticated user's role.

## 8. Database design requirements

Plan the data model before implementing the complete backend.

**Required MongoDB collections**

| Collection | Responsibility |
|---|---|
| Users | Application users and roles |
| Companies | Target business accounts |
| Contacts | People associated with companies |
| Leads | Sales opportunities |
| Activities | Website activity records |
| Campaigns | Marketing campaigns |
| CampaignAccounts | Company-to-campaign associations, if a separate join collection is needed |
| Tasks | Follow-up tasks |
| Notifications | Persistent user notifications |

**Database design requirements**

- Define Mongoose schemas and validation rules.
- Use references for related records where appropriate.
- Select correct data types and enable timestamps.
- Add indexes for common filters, lookups, and sorting.
- Avoid unnecessary duplication.
- Validate ObjectIds and handle missing references.
- Document collection relationships in an ER diagram or schema diagram before full implementation.

A company may have multiple contacts, leads, and activities. A campaign may target multiple companies, and a company may belong to multiple campaigns.

## 9. Backend REST API requirements

The following is the initial endpoint catalogue. Additional endpoints may be added as the implementation requires.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | \`/api/auth/register\` | Register a permitted user |
| POST | \`/api/auth/login\` | Authenticate a user |
| GET | \`/api/users\` | List users (authorized roles only) |
| GET | \`/api/companies\` | List/search/filter companies |
| POST | \`/api/companies\` | Create a company |
| GET | \`/api/companies/:id\` | Get company details |
| PUT | \`/api/companies/:id\` | Update a company |
| DELETE | \`/api/companies/:id\` | Delete/archive a company |
| GET | \`/api/contacts\` | List contacts |
| POST | \`/api/contacts\` | Create a contact |
| GET | \`/api/leads\` | List authorized leads |
| POST | \`/api/leads\` | Create a lead |
| PUT | \`/api/leads/:id\` | Update a lead |
| GET | \`/api/activities\` | List authorized activities |
| POST | \`/api/activities\` | Record an activity |
| GET | \`/api/campaigns\` | List campaigns |
| POST | \`/api/campaigns\` | Create a campaign |
| GET | \`/api/tasks\` | List authorized tasks |
| POST | \`/api/tasks\` | Create a task |
| GET | \`/api/notifications\` | Get user notifications |
| GET | \`/api/analytics/dashboard\` | Get dashboard analytics |

**Backend architecture**

Suggested structure:

\`\`\`text
backend/
├── config/
├── models/
├── controllers/
├── routes/
├── middleware/
├── services/
├── utils/
├── app.js
└── server.js
\`\`\`

Keep route definitions, controllers, and business services separate. Implement centralized error handling, input validation, consistent HTTP status codes, authentication middleware, and role authorization middleware.

## 10. Frontend requirements

- Build the frontend with React.js and reusable components.
- Use React Router for navigation.
- Integrate backend endpoints using Axios or Fetch.
- Implement validated forms and meaningful validation messages.
- Display loading, empty, success, and failure states.
- Use responsive layouts for desktop, tablet, and mobile.
- Implement server-side table pagination.
- Debounce search input where appropriate.
- Protect authenticated pages and handle expired sessions.
- Reuse UI components across application modules.
- Use application state consistently and avoid unnecessary re-renders.

## 11. Non-functional requirements

### Performance

- Avoid unnecessary API requests.
- Use server-side pagination for large datasets.
- Index frequently queried MongoDB fields.
- Optimize aggregation pipelines and React rendering.
- Optimize uploaded assets and images.

### Security

- Hash passwords; never store plain-text passwords.
- Protect private APIs and enforce role-based access on the backend.
- Validate and sanitize untrusted input.
- Do not expose secrets or sensitive user fields in responses.
- Store database credentials, JWT secrets, and API keys in environment variables.
- Use HTTPS in deployed environments.
- Apply rate limiting to sensitive endpoints such as login.
- Use secure token storage and appropriate session expiry/revocation practices.

### Reliability and usability

- Handle invalid requests, missing records, and malformed ObjectIds.
- Prevent unauthorized data modification.
- Use consistent layouts and navigation.
- Provide clear feedback and loading indicators.
- Log server errors without leaking sensitive information to clients.

## 12. Optional advanced AI extensions

These features are not required for the first working version.

### 12.1 AI-powered account summary

Use an LLM to summarize a company's recorded activity.

Example:

> ABC Jewellery visited the pricing page four times, downloaded the ERP brochure, and submitted an enquiry. The company appears to have strong purchase intent.

The summary should be grounded in stored activity records and should not invent events.

### 12.2 AI sales assistant

Allow sales representatives to ask questions such as:

> Which companies should I contact today?

The assistant can rank authorized accounts using intent score, recent activity, lead status, and follow-up dates.

### 12.3 Natural-language search

Example:

> Show me jewellery companies in Mumbai with high buying intent.

Translate the request into validated search filters. Enforce role permissions independently of the generated query.

### 12.4 Advanced intent scoring

Potential factors include activity frequency, recency, company size, prior interactions, and lead-conversion history. Keep the scoring explainable and configurable.

### 12.5 AI campaign generator

Generate campaign descriptions and marketing content from a manager's stated objective and target audience. Require users to review content before publishing.

## 13. Development milestones

| Milestone | Work | Expected output |
|---|---|---|
| 1. Requirement analysis and UI planning | Understand the problem, map workflows, plan the UI and database | Requirements, wireframes, database design, ER diagram |
| 2. Frontend development | Set up React, navigation, layouts, dashboard and company pages | Working frontend shell and reusable components |
| 3. Backend development | Set up Express, MongoDB, schemas, REST APIs and CRUD | Working backend and API collection |
| 4. Authentication and authorization | Add registration, login, JWT, bcrypt, protected routes and RBAC | Secure authenticated application |
| 5. Core business functionality | Add contacts, leads, tracking, scoring and campaigns | Core business workflow |
| 6. Advanced functionality | Add analytics, tasks, persistent and real-time notifications | Operational dashboard and workflow tools |
| 7. Testing and deployment | Test APIs and frontend, fix defects, publish repository and deploy | Tested, deployed application and demonstration |

Build incrementally and test each module before moving to the next.

## 14. Testing requirements

Test at least the following:

- Registration with valid and invalid input.
- Login with correct and incorrect credentials.
- Missing, invalid, and expired authentication tokens.
- Unauthorized API access and role restrictions.
- Company creation, update, deletion/archive, search, filters, sort, and pagination.
- Contact and lead creation and updates.
- Lead assignment and stage changes.
- Activity recording and duplicate-event handling.
- Intent-score calculation, classification, and 100-point cap.
- Campaign creation, audience selection, and analytics.
- Dashboard metrics and charts against database records.
- Task creation, assignment, due dates, and completion.
- Notification generation, persistence, and real-time delivery.
- Frontend loading and failed-request states.

Use Postman to test backend APIs independently before integrating them with React. Add automated tests for important business rules, especially authorization and intent scoring.

## 15. Final project deliverables

| No. | Deliverable | Description |
|---:|---|---|
| 1 | GitHub repository | Complete source code |
| 2 | Project documentation | Features, workflows, and architecture |
| 3 | Database design | Collections, fields, and relationships |
| 4 | API documentation | Endpoints, parameters, and request/response examples |
| 5 | Postman collection | Backend API tests |
| 6 | Environment configuration | Safe \`.env.example\` without real secrets |
| 7 | Deployed application | Working application URL |
| 8 | Project presentation | Implementation and technical decisions |
| 9 | Demo video | End-to-end application walkthrough |

The repository should include frontend and backend source, README, setup instructions, environment examples, project screenshots, and API documentation. Never commit passwords, API keys, database credentials, or other secrets.

## 16. Evaluation criteria

| Evaluation area | Weight |
|---|---:|
| Frontend UI and React implementation | 15% |
| Backend architecture and API development | 20% |
| MongoDB database design | 15% |
| Authentication and authorization | 10% |
| Core business logic | 15% |
| Analytics and advanced functionality | 10% |
| Testing and error handling | 5% |
| Code quality and GitHub repository | 5% |
| Project demonstration and explanation | 5% |
| **Total** | **100%** |

Evaluation is based on implementation quality and understanding, not only visual appearance. Students should be able to explain database design, API architecture, business logic, security, and technical decisions.

## 17. Expected end-to-end outcome

A completed educational implementation should demonstrate this workflow:

1. An administrator provisions users and adds target companies.
2. Contacts are associated with companies.
3. Sales representatives manage assigned leads and interactions.
4. The demonstration ERP website records visitor activities.
5. The backend validates activities and recalculates intent scores.
6. High-intent companies are highlighted for sales prioritization.
7. Marketing managers create campaigns for matching target companies.
8. Representatives receive notifications and manage follow-up tasks.
9. Managers review database-driven performance analytics.

The objective is not simply to create a website. It is to build a complete full-stack business application demonstrating frontend development, backend development, database design, API integration, authentication, authorization, business logic, analytics, and software architecture.

## 18. Important implementation notes

- Understand the business problem before writing code.
- Design the database and application workflows before full backend development.
- Build module by module and use Git throughout development.
- Test APIs independently before integrating them with React.
- Never hardcode database-driven dashboard metrics.
- Keep business logic, especially intent scoring and authorization, on the backend.
- Enforce access control on every protected endpoint.
- Define and test duplicate event handling and repeated-visit scoring.
- Treat anonymous visitor identification and external campaign delivery as out of scope for the educational baseline.
- Be prepared to explain every major feature and technical decision.

---

**MarketPulse — Build. Analyze. Prioritize. Convert.**
