# VERNACRAFT

VERNACRAFT is a mother-tongue learning platform prototype for primary-school classrooms in Jharkhand. It helps teachers present curriculum concepts with accessible explanations, familiar examples, visual lessons, quizzes, and bilingual worksheets.

## Problem

Children who learn at home in Santhali, Mundari, Ho, Kurukh, or another local language may encounter lessons primarily presented in Hindi or English. A literal translation alone does not always make a concept understandable, and intermittent internet access can make online-only learning tools difficult to use.

## Proposed solution

VERNACRAFT combines a teacher workspace and student learning experience with locally grounded sample lessons and optional server-side Gemini and Bhashini integrations. Its offline-friendly content and local fallback features keep the main application available when external services or API credentials are unavailable.

## Key features

- Teacher and student dashboards with role-based navigation.
- Sample curriculum, lessons, quizzes, progress, and classroom analytics.
- Lesson creation with a local fallback pedagogy response and procedural animation.
- Interactive, pre-authored sample walkthrough at `/demo`.
- Bilingual worksheets, translation tools, and student tutor pages.
- Browser speech features and a Progressive Web App shell.
- Optional Gemini and Bhashini integrations; API keys remain on the server.

The walkthrough and local fallbacks are sample/procedural content, not live AI output. The app displays a demo-mode notice when required provider keys are not configured.

## Technology stack

- Frontend: React 19, TypeScript, Vite, Tailwind CSS, and a PWA service worker.
- Backend: Node.js, Express, and WebSockets.
- Optional providers: Google Gemini (`@google/genai`) and Bhashini ULCA.
- Storage: in-memory demo store and browser offline storage; no database is required to start.
- Containerization: Docker Compose.

## System architecture

```text
Browser / PWA
  React UI, sample curriculum, offline browser storage
           │ same-origin HTTP / WebSocket
           ▼
Express application (single Node.js container)
  REST API, in-memory demo data, local fallback engines
       │ optional server-to-server requests
       ├── Gemini API (GEMINI_API_KEY)
       └── Bhashini ULCA (BHASHINI_API_KEY)
```

In development, Express serves the Vite middleware. In production, the same Express server serves the built frontend and API, so the browser uses one origin and no separate frontend service is required.

## Project structure

```text
.
├── public/                 # PWA icons and static assets
├── server/
│   ├── index.ts            # Express/WebSocket entry point and API routes
│   ├── aiService.ts        # Gemini integration and local fallback engines
│   ├── bhashiniService.ts  # Bhashini integration and local fallback
│   ├── config.ts           # Server-side API-key placeholder validation
│   └── demoStore.ts        # In-memory lessons, quizzes, and demo data
├── src/
│   ├── components/         # Shared interface components
│   ├── data/               # Sample curriculum and lesson content
│   ├── pages/              # Teacher, student, and demo screens
│   ├── services/           # API client, offline storage, and audio
│   └── App.tsx             # Application navigation and demo-mode notice
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── package.json
├── test_suite.py           # HTTP API smoke/functional test runner
└── vite.config.ts
```

## Run with Docker

Prerequisite: Docker Engine/Desktop with the Docker Compose plugin.

```sh
docker compose up --build
```

Open [http://localhost:5000](http://localhost:5000). The compose service builds the frontend and backend into one production container, maps host port `5000` to container port `5000`, and checks `/api/health`. No database or `.env` file is needed. Stop with `Ctrl+C`; use `docker compose down` to remove the stopped container.

To publish on a different host port, set `PORT` in a root `.env` file (for example `PORT=8080`); the app still listens on port 5000 inside the container.

## Run locally

Prerequisite: Node.js 22 or newer and npm.

```sh
npm install
npm run dev
```

Open [http://localhost:5000](http://localhost:5000). For a production build:

```sh
npm run build
npm start
```

Prerequisite for the HTTP test suite: Python 3. Run it against a running server with:

```sh
python3 test_suite.py
# Windows:
py -3 test_suite.py
```

The test runner uses port 5000 by default; set `PORT` if the server is using another local port.

## Environment variables

Copy `.env.example` to `.env` only if you want to configure local settings. It is not required for startup. Provider keys are read by the backend only and must never be added to frontend code or committed.

| Variable | Purpose | Default / behavior |
|---|---|---|
| `PORT` | Local server port; Docker host port mapping | `5000` |
| `NODE_ENV` | Runtime mode | Development with `npm run dev`; production in Docker |
| `GEMINI_API_KEY` | Optional Gemini server-side integration | Unset/placeholder uses local fallback content |
| `BHASHINI_API_KEY` | Optional Bhashini server-side translation | Unset/placeholder uses local fallback content |
| `BHASHINI_USER_ID` | Optional Bhashini request identifier | `vernacraft-user` |

Placeholder values such as `your_gemini_api_key` are treated as missing. `/api/ai/status` reports which credentials are absent without returning their values.

## Demo mode

The app starts without any provider keys. It shows a **Demo mode** notice naming missing keys, keeps navigation and dashboards available, and provides sample educational content and local procedural fallbacks. These responses are not represented as live AI output. `/demo` is a pre-authored interactive walkthrough, not a live model session. Browser-native speech features depend on browser support and are separate from Gemini inference.

## API integrations

Gemini and Bhashini credentials are consumed only by backend services. The client calls same-origin `/api/...` endpoints; there are no `VITE_` provider keys. `/api/ai/status` reports configured/missing provider status, `/api/health` is the container health endpoint, and `/api/bhashini/status` reports Bhashini configuration.

Provider credentials enable external requests but do not guarantee provider availability. If an upstream service is unavailable, the application may use its local fallback; check the response/provider status and do not treat fallback content as a live model result. Real-time Gemini voice and other provider-dependent features require valid credentials and network access.

## Screenshots and demo

No screenshots or externally hosted demo video are included in this repository yet. The interactive walkthrough is available at [http://localhost:5000/demo](http://localhost:5000/demo) after starting the app; it uses pre-authored sample content.

## Original implementation

The repository includes the VERNACRAFT frontend, API, local educational data, and fallback implementations. Source history and line counts can demonstrate the implementation present in this checkout, but do not independently establish who authored each line or when it was written.
