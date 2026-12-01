# Meridian CRM

A complete MERN customer relationship management app with account registration, JWT authentication, private customer records, search, status filters, table and card views, contact editing and deletion, and CSV export.

## What’s included

- **Frontend:** React 18, Vite, React Router, Axios, Tailwind CSS 4, and a responsive custom UI.
- **Backend:** Node.js, Express, MongoDB/Mongoose, bcrypt password hashing, and signed JWTs.
- **Safety and validation:** owner-scoped customer records, request validation, useful HTTP error responses, Helmet, rate-limited authentication routes, and JSON payload limits.

## Requirements

- Node.js 20 or newer and npm
- MongoDB locally, or a MongoDB Atlas connection string

## Get started

1. Copy `.env.example` to `server/.env` and set `MONGODB_URI` and a long, random `JWT_SECRET`. For example, in PowerShell:

   ```powershell
   Copy-Item .env.example server/.env
   ```

   The defaults connect to local MongoDB at `mongodb://127.0.0.1:27017/meridian_crm`.

2. Install dependencies from the project root:

   ```powershell
   npm install
   npm install --prefix server
   npm install --prefix client
   ```

3. Start MongoDB, then launch the app:

   ```powershell
   npm run dev
   ```

   The React app is at [http://localhost:5173](http://localhost:5173), and the API is at [http://localhost:5000](http://localhost:5000). `npm run build` creates the production frontend bundle. Deploy the frontend and API separately, and set `VITE_API_URL`, `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, and `NODE_ENV=production` for the deployment.

## API overview

All request and response bodies use JSON. Customer routes require `Authorization: Bearer <token>`.

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Check API status |
| POST | `/api/auth/register` | Create an account and receive a token |
| POST | `/api/auth/login` | Sign in and receive a token |
| GET | `/api/auth/me` | Return the signed-in user |
| GET | `/api/customers?search=&status=` | List, search, or filter owned contacts |
| POST | `/api/customers` | Add a contact |
| GET | `/api/customers/:id` | Fetch one owned contact |
| PUT | `/api/customers/:id` | Update an owned contact |
| DELETE | `/api/customers/:id` | Remove an owned contact |

Registration example:

```json
{ "name": "Alex Morgan", "email": "alex@example.com", "password": "a-long-password" }
```

Customer example:

```json
{ "name": "Jordan Lee", "email": "jordan@example.com", "company": "Northstar Studio", "phone": "+1 555 010 2000", "status": "Lead", "notes": "Met at the spring design meetup." }
```

## Postman walkthrough

1. Call `POST http://localhost:5000/api/auth/register` with the registration JSON above. Copy `token` from the response.
2. Create a collection variable named `token`, then add `Authorization: Bearer {{token}}` to the collection headers.
3. Call `POST /api/customers` with the customer JSON; then try `GET /api/customers`, `GET /api/customers?search=Jordan`, and `GET /api/customers?status=Lead`.
4. Copy a returned customer `_id` into `PUT /api/customers/:id` to update its details; use `DELETE /api/customers/:id` to remove it.
5. Also check `POST /api/auth/login` with the account credentials and `GET /api/auth/me` with the token.

For each request, replace the host with `http://localhost:5000`; send the JSON content type for POST and PUT requests.

## Folder map

```text
client/src/components/   Shared UI and customer modal
client/src/context/      Authentication context
client/src/pages/        Login, registration, and CRM dashboard
client/src/lib/          API client and helpers
server/config/           MongoDB connection
server/controllers/      Authentication and customer handlers
server/middleware/       Authentication, validation, and errors
server/models/            Mongoose User and Customer models
server/routes/            Modular REST routes
server/utils/             JWT and async handler helpers
```

## Notes for submission

- This repository is ready for Git version control. Initialize it with `git init`, make a few meaningful commits, and push it to your GitHub account.
- Record a short walkthrough that demonstrates registration, login, adding a contact, searching/filtering, editing, and deleting. Video recording and GitHub publishing need access to your own accounts/devices, so the project includes a suggested demonstration flow rather than a recording or published repository.
- The Google sign-in buttons are visual placeholders and show a notice; Google OAuth is not configured. Password reset and custom contact lists are also outside this assignment’s core scope.
