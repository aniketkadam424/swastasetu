# SwasthSetu Project Overview

## What this project is

SwasthSetu is an Ayurvedic health platform that connects patients and doctors while using AI to
support diet planning, recipe generation, meal scanning, and conversational assistance. It is 
designed as a full-stack application with:

- a React + Vite frontend,
- an Express + Node.js backend,
- a MongoDB database,
- a Python AI service using FastAPI and OpenAI/OpenRouter,
- and optional WhatsApp reminders.

## What it does

The project offers three main user experiences:

1. Patient experience
   - Register and login as a patient.
   - View personalized diet plans and progress tracking.
   - Generate Ayurvedic recipes based on meal names and patient dosha.
   - Scan barcodes or food images to analyze food and log meals.
   - Chat with an AI Ayurvedic assistant for nutrition guidance and meal logging.
2. Doctor experience
   - Register and login as a doctor.
   - Manage patients, consultation requests, and profiles.
   - Generate diet plans for patients using AI.
   - Generate Ayurvedic recipes for patients.
   - Use a doctor-specific chat and messaging system.
3. Admin experience
   - Manage doctors and monitor platform activity.

## Architecture

The project is split into three folders:

- `frontend/`: React application with routing, UI components, patient/doctor pages, and API calls.
- `backend/`: Express API server with authentication, MongoDB models, route handling, and AI forwarding logic.
- `server/`: Python FastAPI AI service that connects to OpenAI/OpenRouter for chat, recipes,diet generation, and scan analysis.

### Frontend details

- Built with React, TypeScript, Vite, Tailwind CSS, and Radix UI components.
- Uses `react-router-dom` for route protection and role-based navigation.
- Stores authentication tokens and user data in local storage.
- Uses a context provider (`useAppState`) to manage app state like user, diet history, doctors, requests, and progress.
- Implements pages for:
  - user dashboard, tracking, recipes, scan, profile
  - doctor dashboard, patient management, diet generator, recipe generator, messages
  - authentication routes (login/register)
- Calls backend APIs under `/api/*`, e.g. `/api/recipes/generate`, `/api/chat`, `/api/scan/barcode`.

### Backend details

- Node.js + Express server with TypeScript.
- Uses MongoDB via Mongoose and supports:
  - patients, doctors, messages, diet history, dietary habits, consultation requests, water logs, recipes, scan forwarding
- Connects to MongoDB using `MONGODB_URI` from `backend/.env`; falls back to local MongoDB if the cloud Atlas URI fails.
- Protects routes with JWT authentication via `requireAuth` middleware.
- For AI-driven endpoints, forwards requests to the Python AI service using `AI_SERVER_URL` (default: `http://localhost:3000`).
- Includes a WhatsApp client module to send message reminders via `whatsapp-web.js`.

### Python AI service details

- `server/main.py` is a FastAPI app that exposes AI endpoints.
- Uses `OPEN_ROUTER_KEY` from `server/.env` and the OpenRouter/OpenAI API.
- AI endpoints include:
  - `POST /chat`: handles conversational AI for the Setu assistant with tool-calling support.
  - `POST /recipes/generate`: generates recipes in strict JSON format.
  - `POST /diet/generate`: creates a 7-day Ayurvedic diet plan as JSON.
  - `POST /scan/barcode`: analyzes barcode data and returns nutritional and Ayurvedic information.
  - `POST /scan/image`: analyzes uploaded food images.
- The service uses prompt engineering and JSON extraction logic to ensure AI output is parseable.
- The chat endpoint also supports function tools like `log_meal` and `fetch_diet_history` to integrate AI with backend meal logging.

## Workflow

1. User logs in or registers.
2. The frontend fetches the authenticated user from `/api/auth/me` and stores state in the app context.
3. Patient or doctor navigates to their dashboard.
4. For AI features:
   - Frontend sends a request to backend routes such as `/api/recipes/generate`, `/api/chat`, or `/api/scan/barcode`.
   - Backend forwards the request to the local Python AI service at `http://localhost:3000`.
   - The AI service uses OpenAI/OpenRouter models and returns structured JSON data.
   - Backend returns that AI response to the frontend.
5. The frontend renders the recipe, chat reply, scan analysis, or diet plan.
6. For chat tool actions, the AI can call backend tools to log meals or fetch diet history and then summarize results.

## Techniques used

- Full-stack separation between UI, application logic, and AI logic.
- React SPA with role-based routing and state management.
- Express API proxying requests to a dedicated AI service.
- MongoDB persistence with Mongoose models.
- JWT authentication for secure API access.
- Prompt engineering to produce structured JSON responses from the AI.
- OpenAI function-calling style tool integration for meal logging and history retrieval.
- Fallback patterns:
  - local MongoDB fallback if cloud DB fails,
  - AI error fallback for scans when credits are insufficient.

## How to run

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `cd frontend && npm run dev -- --host`
3. Start the AI service: `cd server && python3 main.py`
4. Open the frontend in your browser at `http://localhost:5173`.

## Summary

SwasthSetu is a health and wellness platform built to provide Ayurvedic guidance, recipe 
generation, diet planning, meal scanning, and chat support through a mix of React, Node.js, 
Python, MongoDB, and AI services. It combines medical user flows with AI-forward features and 
doctor-patient collaboration.
