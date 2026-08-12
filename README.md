# Gen AI Inventory Assistant

![Gen AI Inventory Assistant](https://img.shields.io/badge/Google-Gemini_Integration-blue.svg) ![React](https://img.shields.io/badge/Frontend-React.js-61DAFB.svg) ![Node](https://img.shields.io/badge/Backend-Node.js-339933.svg) ![Security](https://img.shields.io/badge/Security-Secured-brightgreen.svg)

## 1. Project Overview
The **Gen AI Inventory Assistant** is a modern, AI-augmented inventory management system built to provide intelligent business analytics and deep supply chain visibility. It seamlessly bridges a premium React interface, a robust Node.js/MongoDB backend, and the powerful **Google Gemini LLM**.

## 2. Problem Statement
Traditional inventory management systems present users with static tables and raw data, requiring managers to manually cross-reference stock levels, supplier statuses, and pending orders to make critical decisions. This manual analysis is prone to human error and delays. The Gen AI Inventory Assistant solves this by injecting an **Expert AI Business Analyst** directly into the workflow, instantly analyzing multi-dimensional data to provide actionable decision support.

## 3. Core Features
- **Intelligent Business Analytics**: Ask complex questions (e.g., "Which products should we reorder first?") and receive reasoned, data-driven recommendations.
- **Premium Landing Page**: A beautifully designed, highly-detailed landing page featuring Metrics, Benefits, and FAQs, acting as a marketing front-door for new users.
- **Full CRUD Interactivity**: Manage Products, Inventory, Suppliers, and Orders with dynamic glassmorphism UI Modals.
- **Live Dashboard**: Real-time aggregation of Total Products, Low Stock alerts, and Pending/Delayed orders.
- **Role-Based Access Control (RBAC)**: Enforced view and mutation restrictions tailored to Admins, Managers, and Staff.
- **Automated AI Fallbacks**: Strict prompt engineering ensures the AI never hallucinates data and fails gracefully.
- **Dynamic Environment Loading**: Change environment variables (like `AI_MODE` or `GEMINI_API_KEY`) on the fly. The server intelligently intercepts changes and updates internal states instantly without requiring a full restart.

## 4. UI/UX Design & Aesthetics
The application leverages a state-of-the-art **Modern Tech Dark Theme**:
- **Glassmorphism**: Heavy use of background blurs and semi-transparent containers.
- **Color Palette**: Deep Slate / Navy Base (`#0f172a`, `#1e293b`) paired with vibrant "Synthwave" accents, blending Electric Blue (`#3b82f6`) and Neon Purple (`#a855f7`).
- **Micro-Animations**: Smooth hover effects and interactive feedback buttons.

## 5. Security & Infrastructure
The system implements strong backend security protocols:
- **Password Encryption**: All passwords are automatically salted and hashed using `bcrypt` (10 rounds) before hitting the database.
- **Protected Environment Secrets**: JWT keys and API keys are strictly loaded from `.env` and never hardcoded in the source logic.
- **Strict CORS Policy**: The Express server is locked down to exclusively accept traffic originating from the authorized frontend origin (`http://localhost:5173`).
- **Stateless Sessions**: Authentication is handled purely via JSON Web Tokens (JWT), defending against classic CSRF vulnerabilities.

## 6. Architecture & Technology Stack
The architecture is designed for enterprise scalability:
- **Frontend**: React.js, Vite, Vanilla CSS (Premium Glassmorphism Aesthetic), Lucide Icons
- **Backend / API Gateway**: Node.js, Express.js (Handling JWT validation and CRUD operations).
- **Database**: Cloud MongoDB via Mongoose. Features document-based structure mapping complex supply chain links.
- **AI Router / SDK**: Node server aggregates live DB context, templates the prompt, and proxies it securely via the **Google GenAI Client** (`@google/genai`).

## 7. Database Design
The schema utilizes 5 primary MongoDB collections:
1. `users`: Stores RBAC profiles and encrypted credentials (Admin, Manager, Staff).
2. `products`: Core product catalog (`id`, `name`, `sku`, `price`).
3. `inventory`: Tracks stock levels (`product_id`, `quantity`, `minimum_stock`, `location`).
4. `suppliers`: Vendor details (`name`, `contact_email`, `phone`).
5. `orders`: Supply chain flow (`product_id`, `supplier_id`, `quantity`, `status`).

## 8. API Documentation
All endpoints are prefixed with `/api` and require a valid `Authorization: Bearer <token>` header (except `/auth`).
- `POST /auth`: Verifies `bcrypt` hashes and returns a JWT token alongside the user profile.
- `GET /products`, `/inventory`, `/suppliers`, `/orders`: Fetches table data.
- `POST /<table_name>`: Creates a new record (Admin only).
- `PUT /<table_name>/:id`: Updates a record (Admin only).
- `DELETE /<table_name>/:id`: Deletes a record (Admin only).
- `POST /chat`: Aggregates DB context and queries the Google Gemini API.

## 9. AI Workflow & Gemini Integration
1. **Trigger**: User inputs a business question via the AI Assistant chat UI.
2. **Aggregation**: The backend concurrently runs Mongoose `.populate()` queries across `inventory`, `products`, `orders`, and `suppliers`.
3. **Templating**: The live data is formatted into a strict contextual prompt alongside safety rules (No hallucinations, forced reasoning).
4. **Execution**: The prompt is securely routed to the **Gemini 2.5 Flash** model via the official `@google/genai` SDK.
5. **Response**: The AI analyzes the injected business data, deduces supply chain risks, and returns an actionable response with explicit reasoning.

## 10. AI Mode (Online vs Offline)
You can toggle between online and offline behavior simply by editing the `.env` file:
- `AI_MODE=online` (Default): Uses real tokens and calls the Google Gemini API.
- `AI_MODE=offline`: Skips the network request and returns a deterministic mock payload for rapid local testing without incurring API costs.
*(Changes to this flag apply instantly upon file save).*

## 11. User Roles
- **Admin**: Full access. Can view all tabs and perform Add/Edit/Delete actions across all data tables.
- **Manager**: Read-only access. Can view all tabs but cannot mutate data.
- **Staff**: Restricted read-only access. Cannot view the Suppliers tab or mutate data.

## 12. Installation
1. **Clone the repository**
2. **Configure Environment Variables**:
   Create a `.env` file in the `server/` directory:
   ```env
   # Toggle online/offline AI usage
   AI_MODE=online
   # Your Google Gemini API Key
   GEMINI_API_KEY=your_gemini_api_key_here
   # Random strong string for JWT signatures
   JWT_SECRET=super_secret_key_123
   ```
3. **Install Dependencies**:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
4. **Run the Application**:
   - In terminal 1 (Server): `cd server && npm run dev`
   - In terminal 2 (Client): `cd client && npm run dev`
   
*(Note: If no `MONGODB_URI` is provided in `.env`, the server automatically initializes an in-memory database and seeds it with default data for instant, zero-config testing).*

## 13. Future Improvements
- Migrate to a fully managed cloud database.
- Add rich data visualization charts (Chart.js / D3) to the Dashboard.
- Support real-time WebSocket events for multi-user inventory updates.
