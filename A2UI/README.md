# A2UI Protocol Demo - Universal Booking Agent

An AI-powered booking system where the agent generates **dynamic UI forms from JSON schemas** — no hardcoded forms needed. Ask for any booking type and the AI creates the perfect form on the fly.

Built for **KVGAI Tech Bits Bootcamp | BITS Pilani**

---

## What It Does

Type a booking request in natural language. The AI agent:
1. Detects what type of booking you need
2. Generates a JSON schema describing the form fields
3. The frontend renders it as an interactive form
4. You fill it out, submit, and get a confirmation

**One renderer handles ALL booking types** — flights, trains, hotels, movies, cabs, doctors, restaurants, concerts, and more.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js + Express |
| LLM | Groq (Llama 3.1 8B) — free tier |
| Frontend | React 19 + Vite 7 |
| Styling | Tailwind CSS 4 |

---

## Quick Start

You need **two terminals** running:

### Terminal 1 — Backend
```bash
cd A2UI/backend
npm install
# Edit .env and add your Groq API key (https://console.groq.com)
npm run dev
# Server running on http://localhost:3004
```

### Terminal 2 — Frontend
```bash
cd A2UI/frontend
npm install
npm run dev
# App running on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## Project Structure

```
A2UI/
├── backend/
│   ├── src/
│   │   ├── index.js              # Express server
│   │   ├── routes/agent.js       # /api/agent/process & /confirm
│   │   ├── services/llmService.js # Groq API + JSON parsing
│   │   └── prompts/bookingPrompt.js # System prompt for AI
│   ├── .env                      # API key + port
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Root component + stage routing
│   │   ├── hooks/useBookingAgent.js # State management hook
│   │   └── components/
│   │       ├── Chat/              # Left panel — chat interface
│   │       ├── DynamicUI/         # Right panel — form renderer
│   │       └── Layout/            # Split layout
│   └── package.json
├── documentation.md              # Detailed project docs with code snippets
├── instructions.md               # Step-by-step setup guide
└── README.md                     # This file
```

---

## How It Works

```
User: "Book a flight to Mumbai"
         │
         ▼
   ┌─────────────┐     POST /api/agent/process     ┌─────────────┐
   │   React App  │ ──────────────────────────────▶ │   Express    │
   │  (Chat UI)   │                                 │   Server     │
   └──────┬──────┘                                 └──────┬──────┘
          │                                               │
          │                                          Groq API call
          │                                               │
          │         JSON Schema Response                  ▼
          │  ◀──────────────────────────────  ┌──────────────────┐
          │  {                                │  Llama 3.1 8B    │
          │    "ui": {                        └──────────────────┘
          │      "bookingType": "flight",
          │      "fields": [
          │        { "id": "from", "type": "text" },
          │        { "id": "to", "type": "text", "default": "Mumbai" },
          │        { "id": "date", "type": "date" }
          │      ]
          │    }
          │  }
          ▼
   ┌─────────────┐
   │ UIRenderer   │ ──▶ Dynamic form with from, to, date fields
   │ (FormField)  │     Submit → Confirmation screen
   └─────────────┘
```

---

## Test Queries

| Say This | Form Generated |
|----------|---------------|
| "Book a flight to Mumbai" | Flight: from, to, date, class, passengers |
| "Book a train ticket" | Train: stations, date, class, passengers |
| "Reserve a hotel in Goa" | Hotel: check-in/out, rooms, guests |
| "Book a movie ticket" | Movie: name, theater, date, time, seats |
| "Book a cab" | Cab: pickup, drop, date, time, type |
| "Schedule a doctor appointment" | Doctor: name, speciality, date, symptoms |
| "Reserve a restaurant table" | Restaurant: date, time, guests, cuisine |

---

## The A2UI Pipeline

```
IDLE → RECEIVING → PROCESSING → JSON_READY → RENDERING → FORM_READY → SUBMITTING → CONFIRMED
                                     │
                              Shows JSON viewer
                              with syntax highlighting
```

The right panel changes at each stage — processing animation, JSON viewer, dynamic form, then confirmation screen.

---

## A2UI JSON Schema Format

The AI agent outputs this JSON structure, and the frontend renders it as a form:

```json
{
  "reply": "I'll help you book a flight!",
  "thinking": "Detected flight booking. Fields: from, to, date, passengers",
  "ui": {
    "action": "render_form",
    "bookingType": "flight",
    "title": "Flight Booking",
    "icon": "✈️",
    "fields": [
      { "id": "from", "type": "text", "label": "From City", "required": true },
      { "id": "to", "type": "text", "label": "To City", "default": "Mumbai" },
      { "id": "date", "type": "date", "label": "Travel Date", "required": true },
      { "id": "passengers", "type": "number", "label": "Passengers", "min": 1, "default": 1 }
    ],
    "submitLabel": "Book Flight"
  }
}
```

---

## Docs

- **[documentation.md](documentation.md)** — Full project explanation with architecture, code snippets, and concepts
- **[instructions.md](instructions.md)** — Detailed setup guide with troubleshooting

---

## Requirements

- Node.js 18+
- Free Groq API key ([console.groq.com](https://console.groq.com))
- Any modern browser
