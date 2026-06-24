# 📚 Book Store Management System

## 📖 Description
The **Book Store Management System** is a robust RESTful backend application engineered using **Node.js, Express.js, MongoDB, and Mongoose**. Designed with future scalability in mind, this project strictly adheres to the industry-standard **MVC (Model-View-Controller)** architecture to separate concerns and maintain clean code execution.

The application delivers comprehensive CRUD functionalities for book cataloging, enabling seamless operations to add, fetch, search, modify, and remove books. Additionally, it features secure user onboarding and authentication flows, backed by custom structural validation and centralized error-handling middlewares to guarantee absolute data integrity and zero server crashes.

Developed as a definitive milestone to master advanced backend operations, this ecosystem demonstrates real-world practices in API design, robust schema validation, relational-like data flows in NoSQL, and scalable folder organization.

---

## 🚀 Key Features

### 👤 Account & User Management
* **User Onboarding (Signup):** Fast registration with structural validation mappings.
* **User Authentication (Signin):** Match-verification against persistent database records.
* **Duplicate Identity Prevention:** Strict conflict-checks blocking duplicate `emailAddress` registrations.
* **Payload Validation Middleware:** Real-time checking to ensure complex data structural logic (e.g., minimum 8-character password limits).

### 📚 Book Catalog Management
* **Dynamic Book Cataloging:** Instantly add new book entries with type-casted attributes.
* **Comprehensive Directory Fetching:** Pull entire catalog records with automated response-length counting.
* **Case-Insensitive Regex Search:** Find specific books instantaneously via Title queries (`$regex` matching).
* **ID-Based Modifications:** Target precise MongoDB ObjectIDs to execute safe object updates.
* **Record Excision:** Safely remove target files from the collection matching exact definitions.

### 🛡️ Middleware & Validation Architecture
* **Handmade Request Checkers:** Custom interceptors separating checking workflows from pure controller logic.
* **Price Range Guard rails:** Data validation rules asserting book costs stay strictly above zero.
* **Global Error Interceptor:** Monolithic catch-all error middleware formatting and parsing server safety nets gracefully.

### 🗄️ Database Engineering
* **MongoDB Atlas Integration:** Reliable cloud cluster sync using specialized URI wrappers.
* **Strict Mongoose Schemas:** Fully typed database models (`UserAccount` & `StoreBook`) mapping structure limits.
* **Optimized Queries:** Lightweight, asynchronous data fetching via Mongoose ODM wrappers.

---

## 🏗️ Architectural Layout

The project layout strictly implements **MVC Pattern** architectures for optimum scannability:
* **Models:** Define rigid schema logic and communicate mutations with the cluster.
* **Controllers:** Isolate critical application core operations and construct response packets.
* **Routes:** Open precise REST HTTP endpoints mapping URLs to direct controllers.
* **Middleware:** Filter payload traffic, validate payloads, and capture anomalies before route hitting.
* **Configuration:** Safely wrap database initializers and environment abstractions.

```text
book-store-management-system/
│
├── configs/          # Database & Environment abstractions
├── controllers/      # Route logic handlers
├── middleware/       # Custom data checkers & global error captures
├── models/           # Mongoose schemas & cluster definitions
├── routes/           # REST API endpoints mapping
├── node_modules/     # Core project dependencies
│
├── .env              # Local environment variables (Secured)
├── .gitignore        # Version control exclude mappings
├── index.js          # Root server runner initialization
└── package.json      # Node dependency registry manifest
