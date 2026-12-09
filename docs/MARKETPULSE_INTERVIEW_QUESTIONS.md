# MarketPulse – 150 Interview Questions and Answers (Basic to Advanced)

**Project:** MarketPulse – B2B Sales and Marketing Intelligence Platform  
**Tagline:** Build. Analyze. Prioritize. Convert.  
**Stack:** MongoDB, Express.js, React.js, Node.js (MERN)

This guide is designed for project viva, technical interviews, placement preparation, and project demonstrations. Answers use simple English and practical MarketPulse examples.

> **Interview accuracy note:** These questions cover the intended architecture and MVP design. When describing the project, claim only the features that are actually implemented, tested, and available in the repository. Optional AI capabilities and future enhancements are identified separately.

## Project overview

MarketPulse helps a B2B sales team organize company accounts, contacts, leads, website activities, buying-intent scores, marketing campaigns, tasks, notifications, and analytics.

Example: a software company selling jewellery ERP software can use MarketPulse to identify jewellery businesses that show interest in the product, prioritize those accounts, assign leads to sales representatives, and build targeted campaigns.

---

# Section 1 – Project Basics (1–12)

### Q1. What is MarketPulse?
**Answer:** MarketPulse is a B2B Sales and Marketing Intelligence Platform. It helps businesses manage companies, contacts, leads, website activities, buying intent, marketing campaigns, and sales analytics in one application.

### Q2. What does B2B mean?
**Answer:** B2B stands for Business-to-Business. It means one business sells its products or services to another business. For example, a software company selling ERP software to a jewellery manufacturer.

### Q3. What problem does your project solve?
**Answer:** Sales teams often contact many companies without knowing which companies are interested in their products. MarketPulse helps identify interested companies, prioritize leads, and improve sales decisions using website activity and intent scores.

### Q4. Why did you choose this project?
**Answer:** I chose this project because it combines full-stack development, database management, authentication, business logic, analytics, and possible AI extensions. It also addresses a real-world business problem.

### Q5. Who will use MarketPulse?
**Answer:** It has four main user roles: Admin, Sales Manager, Sales Representative, and Marketing Manager.

### Q6. What is the main objective of MarketPulse?
**Answer:** The main objective is to identify potential business customers, understand their interest, prioritize high-intent companies, and improve sales and marketing performance.

### Q7. Give a real-world example of your project.
**Answer:** Suppose a company sells jewellery ERP software. MarketPulse records which jewellery companies visit its product and pricing pages, download brochures, or request demos. It calculates their buying-intent scores and helps sales teams prioritize them.

### Q8. What is a lead?
**Answer:** A lead is a potential sales opportunity or a prospective customer who may purchase a company's product or service.

### Q9. What is a company/account in MarketPulse?
**Answer:** A company account represents a potential business customer. It stores information such as company name, website, industry, location, employee count, company size, and buying-intent score.

### Q10. What is buying intent?
**Answer:** Buying intent means how interested a potential customer may be in purchasing a product or service. MarketPulse estimates it using activities such as pricing-page visits, brochure downloads, and demo requests.

### Q11. What makes MarketPulse different from a simple CRM?
**Answer:** A traditional CRM mainly manages customer information and sales activities. MarketPulse also includes website engagement tracking and a buying-intent scoring mechanism to help prioritize potential customers.

### Q12. What is the expected output of your project?
**Answer:** A dashboard that displays company accounts, leads, intent scores, campaigns, tasks, notifications, and analytics to support better sales decisions.

---

# Section 2 – MERN Stack and Technologies (13–25)

### Q13. What is MERN?
**Answer:** MERN is a full-stack JavaScript technology stack consisting of MongoDB, Express.js, React.js, and Node.js.

### Q14. Why did you choose the MERN stack?
**Answer:** MERN allows me to use JavaScript across the frontend and backend. React provides reusable UI components, Express handles APIs, Node.js handles server-side operations, and MongoDB stores application data.

### Q15. What is React.js?
**Answer:** React is a JavaScript library used to build user interfaces. It allows developers to create reusable components and manage dynamic application data.

### Q16. What is a component in React?
**Answer:** A component is a reusable part of a user interface. For example, a DashboardCard component can display a KPI such as the total number of companies.

### Q17. What is the use of useState?
**Answer:** useState is a React Hook used to store and update component data. For example, it can store a search term, selected tab, or currently loaded company list.

### Q18. What is the use of useEffect?
**Answer:** useEffect handles side effects such as fetching API data, connecting to services, and managing subscriptions.

### Q19. What is Node.js?
**Answer:** Node.js is a JavaScript runtime environment that allows JavaScript to execute outside the browser, especially on the server side.

### Q20. What is Express.js?
**Answer:** Express.js is a Node.js framework used to create REST APIs, handle HTTP requests, define routes, and manage middleware.

### Q21. What is MongoDB?
**Answer:** MongoDB is a NoSQL document database that stores data in flexible JSON-like documents represented internally as BSON.

### Q22. What is Mongoose?
**Answer:** Mongoose is an ODM (Object Data Modeling) library used to interact with MongoDB through schemas, models, validation, and queries.

### Q23. What is the difference between MongoDB and Mongoose?
**Answer:** MongoDB is the database that stores documents. Mongoose is a Node.js library that provides schemas, models, validation, and a convenient way to work with MongoDB.

### Q24. What is Axios?
**Answer:** Axios is a JavaScript HTTP client used by React applications to send requests to backend APIs and receive responses.

### Q25. Why use Socket.IO?
**Answer:** Socket.IO allows real-time, bidirectional communication between the frontend and backend. MarketPulse can use it to deliver new notifications without requiring the user to refresh the page.

---

# Section 3 – Architecture and Backend (26–38)

### Q26. What architecture does MarketPulse follow?
**Answer:** MarketPulse follows a three-tier application architecture using a Modular Monolith backend. The layers are the presentation layer (React), application/business layer (Node.js and Express), and data layer (MongoDB).

### Q27. What is a Modular Monolith?
**Answer:** A Modular Monolith is an application that runs as one backend application but separates its code into independent business modules. For example, authentication, companies, leads, campaigns, and analytics have separate responsibilities.

### Q28. Why did you choose a Modular Monolith instead of microservices?
**Answer:** This is an individual full-stack project. A Modular Monolith is easier to develop, test, debug, and deploy. Microservices would introduce extra complexity at the current scale.

### Q29. Explain the complete request flow.
**Answer:** The user interacts with React. Axios sends an HTTP request to an Express route. Middleware checks authentication, permissions, and input. The controller handles the request, the service runs business logic, and a Mongoose model communicates with MongoDB. The backend returns JSON and React updates the screen.

### Q30. What is a REST API?
**Answer:** A REST API is a way for frontend and backend applications to communicate using HTTP methods and resource-based URLs.

### Q31. What are HTTP methods?
**Answer:** GET retrieves data, POST creates data, PUT generally replaces a resource, PATCH partially updates a resource, and DELETE removes or archives a resource.

### Q32. What is middleware in Express?
**Answer:** Middleware is a function that executes during the request-response cycle. It can authenticate users, validate data, log requests, or handle errors. For example, express.json() parses incoming JSON request bodies.

### Q33. What is the difference between middleware and controller?
**Answer:** Middleware performs common operations before or after a route handler, such as authentication and validation. A controller handles the actual request and creates the HTTP response.

### Q34. What is the difference between controller and service?
**Answer:** A controller handles the HTTP request and response. A service contains business logic. For example, the lead controller receives a request while the lead service applies rules for creating and assigning the lead.

### Q35. What is the purpose of a model?
**Answer:** A Mongoose model represents a MongoDB collection and provides methods to create, read, update, and delete documents.

### Q36. Why do you separate routes, controllers, services, and models?
**Answer:** Separation makes the application easier to maintain, test, debug, and extend. Each file has a specific responsibility.

### Q37. What is an API endpoint?
**Answer:** An API endpoint is a specific URL through which the frontend communicates with a backend resource. For example, GET /api/companies retrieves company records.

### Q38. What is the purpose of a .env file?
**Answer:** It stores configuration values and secrets such as database URLs, JWT secrets, and application ports outside the source code.

---

# Section 4 – Database and Data Relationships (39–51)

### Q39. How many main collections does MarketPulse use?
**Answer:** Nine main collections: Users, Companies, Contacts, Leads, Activities, Campaigns, CampaignAccounts, Tasks, and Notifications.

### Q40. Why did you choose MongoDB?
**Answer:** MongoDB provides flexible document storage, supports nested data, integrates well with Node.js, and works effectively with Mongoose.

### Q41. What is a collection?
**Answer:** A collection is a group of MongoDB documents, similar to a table in a relational database.

### Q42. What is a document?
**Answer:** A document is an individual record stored inside a MongoDB collection. For example, a company document can contain its name, industry, city, and intent score.

### Q43. What is ObjectId?
**Answer:** ObjectId is MongoDB's standard unique identifier for documents. It is commonly used to connect related documents.

### Q44. How are Companies and Contacts related?
**Answer:** One company can have multiple contacts. Each contact stores a companyId reference. This is a one-to-many relationship.

### Q45. How are Companies and Leads related?
**Answer:** One company can have multiple leads. Each lead references the company using companyId.

### Q46. How are Users and Leads related?
**Answer:** One sales representative can manage multiple leads. Each lead stores the assigned user's ID in assignedTo.

### Q47. Why do you use CampaignAccounts?
**Answer:** One campaign can target multiple companies, and one company can belong to multiple campaigns. CampaignAccounts stores this many-to-many relationship.

### Q48. What is population in Mongoose?
**Answer:** Population replaces a referenced ObjectId with information from the related document. For example, populating companyId on a lead can return the company name and other selected fields.

### Q49. What is indexing in MongoDB?
**Answer:** Indexing improves query performance by allowing MongoDB to find records more efficiently. Indexes are useful for frequently searched or filtered fields such as company name, intent score, lead status, and assigned user.

### Q50. What is the difference between embedding and referencing?
**Answer:** Embedding stores related data inside the same document. Referencing stores another document's ObjectId. MarketPulse uses references for relationships such as Company–Contact and Company–Lead.

### Q51. What is pagination?
**Answer:** Pagination divides large datasets into smaller pages instead of returning all records at once. It reduces response size and helps the application handle larger collections.

---

# Section 5 – Authentication and Security (52–64)

### Q52. What is authentication?
**Answer:** Authentication verifies the identity of a user. For example, checking whether the email and password are correct during login.

### Q53. What is authorization?
**Answer:** Authorization checks what an authenticated user is allowed to do. For example, only an admin should be able to create users or assign roles.

### Q54. What is JWT?
**Answer:** JWT stands for JSON Web Token. It is a signed token used to represent authentication-related claims between the client and server.

### Q55. How does JWT authentication work?
**Answer:** The user submits email and password. The backend verifies the credentials and creates a signed JWT. The client sends the token with protected requests, and the backend verifies it before allowing access. A secure HTTP-only cookie is one way to transport the session token.

### Q56. What is bcrypt?
**Answer:** bcrypt is a password-hashing library. It converts passwords into secure hashes so the original password is not stored directly in the database.

### Q57. Why should we not store plain-text passwords?
**Answer:** If the database is compromised, attackers could directly read all user passwords. Password hashing reduces this risk.

### Q58. What is RBAC?
**Answer:** RBAC stands for Role-Based Access Control. It assigns permissions according to the user's role.

### Q59. Explain the roles in MarketPulse.
**Answer:** Admin manages users and the overall system. Sales Manager manages the sales team and lead assignments. Sales Representative manages assigned leads and follow-ups. Marketing Manager manages marketing campaigns and target audiences.

### Q60. How do you protect backend routes?
**Answer:** I use authentication middleware to verify the user's session and role-based middleware to check permissions before allowing access to protected endpoints.

### Q61. What is password hashing?
**Answer:** Password hashing converts a password into a one-way hash. The application compares the entered password with the stored hash during login.

### Q62. What is CORS?
**Answer:** CORS stands for Cross-Origin Resource Sharing. It controls which external origins are allowed to access the backend.

### Q63. What is Helmet?
**Answer:** Helmet is an Express middleware that adds various HTTP security headers to help protect web applications.

### Q64. What is rate limiting?
**Answer:** Rate limiting restricts how many requests a client can make within a specified time. It helps reduce abuse and brute-force attacks.

---

# Section 6 – Company, Contact, and Lead Management (65–75)

### Q65. What information do you store for a company?
**Answer:** Company name, website, industry, city, state, country, employee count, annual revenue, company size, status, intent score, and creation information.

### Q66. What is CRUD?
**Answer:** CRUD stands for Create, Read, Update, and Delete. These are the basic operations used to manage application data.

### Q67. Explain Company CRUD APIs.
**Answer:** POST /api/companies creates a company. GET /api/companies lists companies. GET /api/companies/:id retrieves one company. PATCH /api/companies/:id updates it. DELETE /api/companies/:id can archive it according to the application's deletion policy.

### Q68. What is the lead pipeline?
**Answer:** The lead pipeline shows the different stages a potential customer moves through during the sales process: New → Contacted → Qualified → Proposal → Negotiation → Converted. A lead may also become Lost.

### Q69. What is lead assignment?
**Answer:** Lead assignment means assigning a sales lead to a particular sales representative for follow-up and management.

### Q70. Why is lead status important?
**Answer:** Lead status helps sales managers understand how many leads are new, contacted, qualified, converted, or lost.

### Q71. What is lead conversion?
**Answer:** Lead conversion means successfully turning a potential sales opportunity into a customer or completed business transaction.

### Q72. How do you restrict sales representatives to their own leads?
**Answer:** I filter leads using the authenticated user's ID. The backend derives that ID from the verified session, then queries only leads assigned to that user.

### Q73. What happens when a lead is converted?
**Answer:** Its status changes to converted. The system can also record the conversion timestamp for reporting.

### Q74. What is soft deletion?
**Answer:** Soft deletion means marking a record as archived or inactive instead of physically removing it from the database.

### Q75. Why is soft deletion useful in MarketPulse?
**Answer:** It helps preserve historical business information, such as related leads, contacts, activities, and campaign records.

---

# Section 7 – Website Activity and Buying-Intent Scoring (76–87)

### Q76. What is website activity tracking?
**Answer:** Website activity tracking records actions performed by visitors on a business website, such as visiting product pages, viewing pricing, downloading brochures, and requesting demos.

### Q77. Why do you track website activities?
**Answer:** Website activities help us understand the level of interest shown by potential customers and identify companies that may be ready to purchase.

### Q78. What events do you track?
**Answer:** The proposed rules assign 5 points for a homepage visit, 10 for a product-page visit, 20 for a pricing-page visit, 15 for a brochure download, 30 for a contact-form submission, 10 for a repeat visit, and 35 for a demo request.

### Q79. What is intent scoring?
**Answer:** Intent scoring is a mechanism that assigns points to company activities to estimate how interested a potential customer is in purchasing a product.

### Q80. How do you calculate intent scores?
**Answer:** The backend adds the points assigned to each valid activity. For example, homepage visit (5) + product page (10) + pricing page (20) + brochure download (15) + contact form (30) = 80 points.

### Q81. What are the intent levels?
**Answer:** Low is 0–39, Medium is 40–69, and High is 70–100.

### Q82. Why do you cap the score at 100?
**Answer:** To maintain a consistent score range and make companies easier to compare.

### Q83. Why should the backend calculate intent scores?
**Answer:** If the frontend calculates scores, a user could modify the request and submit fake points. The backend should decide the valid points for each event.

### Q84. How do you prevent duplicate activity events?
**Answer:** Each event has a unique eventId. A unique database index prevents the same event from being stored and scored multiple times.

### Q85. What happens when a company reaches an intent score of 80?
**Answer:** Its intent level becomes High. Sales teams can prioritize this account for follow-up.

### Q86. How can a company be identified from an anonymous visitor?
**Answer:** A website needs a legitimate identity or attribution mechanism, such as a logged-in visitor, submitted business form, or authorized tracking integration. Anonymous visitors cannot reliably be assigned to a particular company just from a page visit.

### Q87. Can intent scoring use AI?
**Answer:** Yes. A future advanced version could use machine learning to predict purchase likelihood from historical activity and conversion data. The initial scoring mechanism is rule-based.

---

# Section 8 – Marketing Campaigns (88–95)

### Q88. What is a marketing campaign?
**Answer:** A marketing campaign is a planned set of marketing activities designed to reach a specific target audience and generate business opportunities.

### Q89. How do you create a campaign in MarketPulse?
**Answer:** Enter campaign details, select a marketing channel, define audience filters, preview matching companies, and save the campaign with the selected companies.

### Q90. What audience filters do you use?
**Answer:** Industry, city, company size, and minimum buying-intent score.

### Q91. Give an example of campaign targeting.
**Answer:** A marketing manager wants to target jewellery companies in Mumbai, with medium company size and an intent score of at least 70. MarketPulse finds companies matching these filters.

### Q92. What is CampaignAccounts?
**Answer:** CampaignAccounts is an intermediate collection that stores which companies are selected for which campaigns.

### Q93. Why do you use CampaignAccounts instead of putting all company IDs inside Campaign?
**Answer:** It provides a separate record for each campaign-company relationship and makes it easier to track account-level campaign status.

### Q94. How can you measure campaign performance?
**Answer:** You can track targeted accounts, contacted accounts, responses, conversions, and campaign spending. Response and conversion metrics require actual campaign outcome data.

### Q95. Can AI generate marketing campaigns?
**Answer:** Yes. An AI assistant could suggest campaign names, descriptions, channels, and target audiences based on business requirements. The backend should validate suggested filters before saving anything.

---

# Section 9 – Analytics, Tasks, and Notifications (96–104)

### Q96. What is an analytics dashboard?
**Answer:** An analytics dashboard displays important business information in a visual format using numbers, tables, and charts.

### Q97. Which KPIs are used in MarketPulse?
**Answer:** Total companies, total leads, high-intent companies, total campaigns, converted leads, and conversion rate.

### Q98. What is conversion rate?
**Answer:** Conversion rate is the percentage of leads successfully converted.

Formula:

Conversion Rate = (Converted Leads / Total Leads) × 100

For example, 20 converted leads out of 100 total leads gives a 20% conversion rate.

### Q99. How do you generate analytics from MongoDB?
**Answer:** I use MongoDB aggregation pipelines to group, filter, count, and summarize records. For example, a $group stage can count the number of leads in each status.

### Q100. What is a task management module?
**Answer:** It helps users create, assign, and track follow-up tasks related to leads and companies. Example: Contact Rahul Sharma tomorrow to discuss jewellery ERP pricing.

### Q101. What is a notification?
**Answer:** A notification informs users about important events such as new lead assignments, task assignments, and system updates.

### Q102. What is the difference between HTTP and WebSocket?
**Answer:** HTTP generally uses a request-response model. WebSocket maintains a connection that supports communication in both directions. HTTP is suitable for REST APIs; WebSocket is suitable for live updates.

### Q103. How does Socket.IO work in your project?
**Answer:** The backend saves a notification in MongoDB and sends a real-time event to the relevant user's connected socket room. The frontend receives the event and updates the notification indicator.

### Q104. What happens when a user is offline?
**Answer:** The notification remains stored in MongoDB. When the user reconnects, the frontend fetches notification history from the backend.

---

# Section 10 – Advanced Technical and Scenario Questions (105–110)

### Q105. How do you handle errors in MarketPulse?
**Answer:** I use centralized Express error-handling middleware. Controllers forward errors to it, and the middleware returns a consistent error response with an appropriate HTTP status code.

### Q106. What happens if two activity requests arrive at the same time?
**Answer:** Duplicate event IDs are protected by a unique MongoDB index. Score updates should also be performed atomically so concurrent events do not overwrite each other's results. If multiple writes must succeed or fail together, a MongoDB transaction may be appropriate.

### Q107. How would you improve performance if your database grows?
**Answer:** Add indexes to frequently queried fields, use pagination, optimize aggregation pipelines, avoid unnecessary population, cache frequently requested data where appropriate, and monitor slow queries.

### Q108. What happens if an API receives invalid data?
**Answer:** The backend should validate the incoming request and reject invalid data with HTTP 400 or another suitable error response. Mongoose schema validation provides additional protection when saving documents.

### Q109. How would you test MarketPulse?
**Answer:** Use unit tests for business logic, API tests using Postman, authentication and authorization tests, CRUD tests, duplicate-event tests, intent-score boundary tests, and frontend integration tests.

### Q110. How would you deploy MarketPulse?
**Answer:** The frontend can be deployed on Vercel, the backend on Render or another Node.js hosting provider, and the database on MongoDB Atlas. Configure environment variables separately on each hosting platform and use HTTPS and secure production settings.

---

# Section 11 – AI and System Design Extensions (111–120)

### Q111. What is Generative AI?
**Answer:** Generative AI is a type of AI that creates new content such as text, images, audio, and code based on learned patterns.

### Q112. How can you integrate an LLM into MarketPulse?
**Answer:** I can integrate an LLM through a backend AI service to generate company summaries, explain customer activity, suggest sales strategies, and help marketing managers create campaigns.

### Q113. What is prompt engineering?
**Answer:** Prompt engineering is the process of writing clear instructions and providing relevant context to an AI model to generate useful responses.

### Q114. What is RAG?
**Answer:** RAG stands for Retrieval-Augmented Generation. It retrieves relevant information from an external knowledge source and provides that information to an LLM before generating an answer.

### Q115. How can RAG be used in MarketPulse?
**Answer:** RAG could retrieve a company's CRM details, historical activities, sales notes, and campaign information. An LLM could then generate a summary based on the retrieved information.

### Q116. What is an AI Sales Assistant?
**Answer:** It is an AI-powered feature that helps sales representatives understand company activities, prioritize prospects, and prepare follow-up suggestions.

### Q117. What is the difference between rule-based scoring and AI-based scoring?
**Answer:** Rule-based scoring uses predefined points and is easy to understand. AI-based scoring learns patterns from historical data, can detect more complex relationships, and requires suitable training data.

### Q118. Can AI directly access your MongoDB database?
**Answer:** It should not have unrestricted direct access. The backend should retrieve authorized data and validate AI-generated filters or structured outputs before executing database queries.

### Q119. What is an AI agent?
**Answer:** An AI agent is a system that can understand a goal, make decisions, use tools, and perform multiple steps to complete a task.

### Q120. What AI feature would you add first?
**Answer:** I would add an AI Account Summary feature. It would summarize a company's profile, website activities, lead information, and buying-intent signals to help sales representatives understand potential customers quickly.

---

# Section 12 – Coding and API Questions (121–140)

### Q121. What is the difference between find() and findById()?
**Answer:** find() retrieves documents matching a query and can return multiple documents. findById() retrieves a single document by its MongoDB ID.

### Q122. What is the difference between findOne() and findById()?
**Answer:** findOne() searches using a query condition. findById() searches using a document's ID.

### Q123. What is findByIdAndUpdate()?
**Answer:** It finds a document using its ID and updates it. Options such as new: true return the updated document, and runValidators: true runs schema validation on the update.

### Q124. What is async/await?
**Answer:** It is JavaScript syntax used to work with asynchronous operations in a readable way. For example, await Company.find() waits for the database query to complete inside an async function.

### Q125. What is a Promise?
**Answer:** A Promise represents an asynchronous operation that may be pending, fulfilled, or rejected.

### Q126. What does try/catch do?
**Answer:** try/catch handles errors that occur during execution. It is commonly used around asynchronous database operations to handle failures.

### Q127. What is HTTP status code 200?
**Answer:** It means the request was successful.

### Q128. What is HTTP status code 201?
**Answer:** It means a new resource was successfully created.

### Q129. What is HTTP status code 400?
**Answer:** It means the client sent an invalid or incorrect request.

### Q130. What is HTTP status code 401?
**Answer:** It means authentication is required or the provided authentication is invalid.

### Q131. What is HTTP status code 403?
**Answer:** It means the user is authenticated but does not have permission to perform the requested operation.

### Q132. What is HTTP status code 404?
**Answer:** It means the requested resource or endpoint was not found.

### Q133. What is HTTP status code 500?
**Answer:** It means an unexpected internal server error occurred.

### Q134. What is populate() used for?
**Answer:** It fetches related document information using a reference field instead of returning only the ObjectId.

### Q135. What is $group in MongoDB aggregation?
**Answer:** $group groups documents according to a specified field and can calculate totals, averages, counts, and other statistics.

### Q136. What is $match?
**Answer:** $match filters documents in an aggregation pipeline.

### Q137. What is $sort?
**Answer:** $sort arranges documents in ascending or descending order.

### Q138. What is $lookup?
**Answer:** $lookup performs a join-like operation between MongoDB collections.

### Q139. What is the difference between $match and find()?
**Answer:** find() retrieves documents using a query. $match is an aggregation stage that filters documents within an aggregation pipeline.

### Q140. What is the purpose of express.json()?
**Answer:** It parses incoming JSON request bodies and makes the parsed data available through req.body.

---

# Section 13 – Difficult Interview Scenarios (141–150)

### Q141. A sales representative tries to access another representative's lead. What happens?
**Answer:** The backend compares the lead's assigned user ID with the authenticated user's ID. If they do not match, it returns HTTP 403.

### Q142. A user changes their role in the frontend. Can they become an admin?
**Answer:** No. The backend reads the role from the authenticated user record and verifies authorization independently of the frontend.

### Q143. A visitor opens a pricing page 20 times. Will the company score increase by 400 points?
**Answer:** Not necessarily. The project needs a defined event policy. Duplicate event IDs are rejected, the score is capped at 100, and repeat-visit rules should prevent artificial or excessive event generation.

### Q144. What happens when MongoDB is unavailable?
**Answer:** Database operations fail, and the API should return an appropriate error. The health endpoint should report that the database is not ready.

### Q145. What happens if a company is archived but it has leads?
**Answer:** The recommended approach is to archive the company rather than physically deleting it. This preserves historical leads and activities.

### Q146. What happens if the frontend sends an intent score of 1000?
**Answer:** The backend should ignore client-provided intent scores and calculate the score using its own event-point rules.

### Q147. What if an admin creates a user with an already registered email?
**Answer:** MongoDB's unique email index prevents duplicate email records. The backend should return a suitable conflict response.

### Q148. What if a lead is assigned to an inactive user?
**Answer:** The backend should validate the assignee's existence and active status before assigning the lead.

### Q149. How do you avoid hardcoded dashboard data?
**Answer:** I fetch actual database records through analytics APIs and calculate dashboard metrics using MongoDB aggregation pipelines.

### Q150. How would you make this project production-ready?
**Answer:** I would add comprehensive automated tests, stronger session management, refresh-token rotation, CSRF protection for cookie-based authentication, monitoring, database backups, audit logs, secure deployment, and proper visitor tracking consent and attribution controls.

---

# Quick Revision – 20 Most Important Questions

Prioritize these questions for a project interview:

1. What is MarketPulse?
2. What real-world problem does it solve?
3. Why did you choose MERN?
4. Explain the complete architecture.
5. What is a Modular Monolith?
6. Explain the frontend-to-backend request flow.
7. How many MongoDB collections do you use?
8. Explain the relationships between collections.
9. What is JWT and how does authentication work?
10. What is RBAC?
11. How do you restrict users to their assigned leads?
12. Explain CRUD operations.
13. What is buying-intent scoring?
14. How do you calculate an intent score?
15. Why is scoring calculated on the backend?
16. How do you prevent duplicate activities?
17. Explain campaign audience selection.
18. How do you calculate conversion rate?
19. How do Socket.IO notifications work?
20. What would you improve in the next version?

---

# 60-Second Project Introduction

"My project name is MarketPulse. It is a B2B Sales and Marketing Intelligence Platform developed using the MERN stack.

The main purpose of this project is to help businesses identify potential customers and improve their sales process.

It has four user roles: Admin, Sales Manager, Sales Representative, and Marketing Manager.

The platform manages company accounts, contacts, leads, website activities, buying-intent scores, marketing campaigns, tasks, notifications, and analytics.

One of its important concepts is buying-intent scoring. We assign points to activities such as pricing-page visits, brochure downloads, and demo requests. Based on the score, we classify companies into Low, Medium, and High intent.

React is used for the frontend, Node.js and Express.js for the backend, and MongoDB for storing data. JWT can be used for authentication and Socket.IO for real-time notifications.

The main goal is to help sales teams prioritize potential customers and make better business decisions."

---

# Preparation Advice

Do not memorize all 150 answers word for word. Understand the architecture, authentication, database relationships, lead workflow, and intent-scoring logic. Interviewers often ask follow-up questions based on those areas.

When describing the project, clearly separate what is implemented and tested from what is planned, especially optional LLM/RAG features and production hardening.
