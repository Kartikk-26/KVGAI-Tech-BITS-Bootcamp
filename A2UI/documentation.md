# A2UI Protocol Demo - Complete Documentation

### KVGAI Tech Bits Bootcamp | BITS Pilani

---

## Table of Contents

1. [What is the A2UI Protocol?](#1-what-is-the-a2ui-protocol)
2. [Project Overview](#2-project-overview)
3. [Architecture](#3-architecture)
4. [Project Structure](#4-project-structure)
5. [Backend Deep Dive](#5-backend-deep-dive)
6. [Frontend Deep Dive](#6-frontend-deep-dive)
7. [The A2UI Data Flow](#7-the-a2ui-data-flow)
8. [Key Concepts Explained](#8-key-concepts-explained)
9. [How to Extend This Project](#9-how-to-extend-this-project)

---

## 1. What is the A2UI Protocol?

**Agent-to-UI (A2UI)** is a protocol where an AI agent generates **structured JSON schemas** that a frontend dynamically renders as interactive UI components — without any hardcoded forms.

Think of it like this:
- Traditional apps: Developer writes HTML forms manually for every booking type
- A2UI apps: **AI generates the form definition**, frontend renders it automatically

### The Core Idea

```
User: "Book a flight to Mumbai"
    ↓
AI Agent generates JSON:
{
  "ui": {
    "bookingType": "flight",
    "title": "Flight Booking",
    "fields": [
      { "id": "from", "type": "text", "label": "From City" },
      { "id": "to", "type": "text", "label": "To City", "default": "Mumbai" },
      { "id": "date", "type": "date", "label": "Travel Date" },
      { "id": "passengers", "type": "number", "label": "Passengers" }
    ]
  }
}
    ↓
Frontend renders this JSON as a real interactive form
```

### Why A2UI Matters

| Traditional Approach | A2UI Approach |
|---------------------|--------------|
| One hardcoded form per booking type | One renderer handles ALL booking types |
| Adding new booking = writing new UI code | Adding new booking = AI figures it out |
| Limited to predefined forms | Unlimited — AI generates any form |
| Developer bottleneck | AI-driven UI generation |

---

## 2. Project Overview

This project is a **universal booking agent** that can generate forms for ANY booking type — flights, trains, hotels, restaurants, movies, doctors, cabs, and more.

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend | **Node.js + Express** | REST API server |
| LLM | **Groq (Llama 3.1 8B)** | Free-tier LLM for JSON generation |
| Frontend | **React 19 + Vite** | Dynamic UI rendering |
| Styling | **Tailwind CSS 4** | Utility-first CSS framework |
| Communication | **REST API (fetch)** | HTTP requests between frontend & backend |

### The 8-Stage Pipeline

The app progresses through these stages for every booking:

```
IDLE → RECEIVING → PROCESSING → JSON_READY → RENDERING → FORM_READY → SUBMITTING → CONFIRMED
```

| Stage | What Happens | Right Panel Shows |
|-------|-------------|-------------------|
| IDLE | Waiting for user input | Placeholder with suggestions |
| RECEIVING | User sent a message | Processing pipeline (step 1) |
| PROCESSING | Calling Groq API | Processing pipeline (step 2) |
| JSON_READY | Got JSON from AI | JSON viewer with syntax highlighting |
| RENDERING | Converting JSON to React | Processing pipeline (step 4) |
| FORM_READY | Form is ready | Dynamic form |
| SUBMITTING | Submitting booking | Form with loading spinner |
| CONFIRMED | Booking confirmed | Confirmation screen |

---

## 3. Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React + Vite)                  │
│                                                                  │
│  ┌──────────────────┐        ┌──────────────────────────────┐   │
│  │   Left Panel      │        │   Right Panel                 │   │
│  │                   │        │                               │   │
│  │  ChatContainer    │        │  Stage-based rendering:       │   │
│  │  ├─ MessageBubble │        │  ├─ ProcessingSteps           │   │
│  │  ├─ ChatInput     │        │  ├─ JSONViewer                │   │
│  │  └─ Loading dots  │        │  ├─ UIRenderer (Form)         │   │
│  │                   │        │  └─ ConfirmationScreen        │   │
│  └──────────────────┘        └──────────────────────────────┘   │
│           │                              │                       │
│           └──────── SplitLayout ─────────┘                       │
│                        │                                         │
│              useBookingAgent (Custom Hook)                        │
│              State: messages, uiSchema, stage, etc.              │
└─────────────────────────┬───────────────────────────────────────┘
                          │  HTTP (fetch)
                          │  POST /api/agent/process
                          │  POST /api/agent/confirm
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND (Node.js + Express)                 │
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────────┐   │
│  │  Routes       │    │  LLM Service  │    │  System Prompt    │   │
│  │  /api/agent/  │───▶│  Groq API     │───▶│  bookingPrompt   │   │
│  │  process      │    │  + JSON parse │    │  + examples       │   │
│  │  confirm      │    └──────────────┘    └──────────────────┘   │
│  └──────────────┘                                                │
└─────────────────────────┬───────────────────────────────────────┘
                          │  API Call
                          ▼
                ┌──────────────────┐
                │   Groq Cloud      │
                │   Llama 3.1 8B    │
                └──────────────────┘
```

---

## 4. Project Structure

```
A2UI/
├── backend/
│   ├── src/
│   │   ├── index.js                    # Express server entry point
│   │   ├── routes/
│   │   │   └── agent.js                # /api/agent/process & /api/agent/confirm
│   │   ├── services/
│   │   │   └── llmService.js           # Groq API + JSON parsing + confirmation
│   │   └── prompts/
│   │       └── bookingPrompt.js        # System prompt (118 lines of instructions)
│   ├── .env                            # GROQ_API_KEY + PORT
│   ├── .env.example                    # Template for .env
│   └── package.json                    # Express, groq-sdk, cors, dotenv
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx                    # React entry point
│   │   ├── App.jsx                     # Root component + stage routing
│   │   ├── index.css                   # Tailwind imports
│   │   ├── hooks/
│   │   │   └── useBookingAgent.js      # Custom hook (state + API calls)
│   │   └── components/
│   │       ├── Chat/
│   │       │   ├── ChatContainer.jsx   # Chat panel with messages
│   │       │   ├── ChatInput.jsx       # Text input field
│   │       │   └── MessageBubble.jsx   # Individual message
│   │       ├── DynamicUI/
│   │       │   ├── UIRenderer.jsx      # Dynamic form renderer
│   │       │   ├── FormField.jsx       # Individual field component
│   │       │   ├── ConfirmationScreen.jsx  # Booking confirmation
│   │       │   ├── ProcessingSteps.jsx # Pipeline visualization
│   │       │   └── JSONViewer.jsx      # Raw JSON display
│   │       └── Layout/
│   │           └── SplitLayout.jsx     # 50/50 split layout
│   ├── index.html                      # HTML entry point
│   ├── package.json                    # React 19, Vite 7, Tailwind 4
│   ├── vite.config.js                  # Vite configuration
│   └── postcss.config.js              # PostCSS for Tailwind
│
├── documentation.md                    # This file
├── instructions.md                     # Setup guide
└── README.md                           # Project overview
```

---

## 5. Backend Deep Dive

### 5.1 Express Server (`src/index.js`)

Minimal Express server with CORS and JSON parsing:

```javascript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import agentRoutes from './routes/agent.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());           // Allow cross-origin requests from frontend
app.use(express.json());   // Parse JSON request bodies

app.use('/api/agent', agentRoutes);  // Mount agent routes

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

### 5.2 API Routes (`src/routes/agent.js`)

Two endpoints handle the entire booking flow:

```javascript
// POST /api/agent/process
// Input: { message: "Book a flight", history: [...] }
// Output: AI-generated JSON schema with form fields
router.post('/process', async (req, res) => {
  const { message, history = [] } = req.body;
  const result = await processBookingRequest(message, history);

  if (result.success) {
    res.json(result.data);
  } else {
    res.status(500).json({ error: result.error });
  }
});

// POST /api/agent/confirm
// Input: { bookingType: "flight", data: { from: "Delhi", to: "Mumbai" }, title, icon }
// Output: { bookingId: "BK...", summary: { ... } }
router.post('/confirm', (req, res) => {
  const { bookingType, data, title, icon } = req.body;
  const confirmation = generateConfirmation(bookingType, data, title, icon);
  res.json(confirmation);
});
```

### 5.3 LLM Service (`src/services/llmService.js`)

This is the **core logic** — it calls Groq and parses the JSON response:

```javascript
import Groq from 'groq-sdk';
import { BOOKING_SYSTEM_PROMPT } from '../prompts/bookingPrompt.js';

export async function processBookingRequest(userMessage, history = []) {
  const messages = [
    { role: 'system', content: BOOKING_SYSTEM_PROMPT },  // 118-line prompt
    ...history,                                           // Conversation context
    { role: 'user', content: userMessage }                // Current message
  ];

  const completion = await getGroqClient().chat.completions.create({
    model: 'llama-3.1-8b-instant',  // Fast, free model
    messages,
    temperature: 0.7,
    max_tokens: 1024,
  });

  const responseText = completion.choices[0]?.message?.content || '';

  // Parse JSON - with fallback regex extraction
  try {
    return { success: true, data: JSON.parse(responseText) };
  } catch {
    // LLM sometimes wraps JSON in markdown — extract it
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return { success: true, data: JSON.parse(jsonMatch[0]) };
    }
    return { success: false, error: 'Failed to parse agent response' };
  }
}
```

**Key design decision**: The JSON parsing has a fallback. LLMs sometimes output JSON wrapped in markdown code blocks. The regex `\{[\s\S]*\}` extracts the JSON object even if there's surrounding text.

### 5.4 Confirmation Generator

```javascript
export function generateConfirmation(bookingType, formData, title, icon) {
  const bookingId = 'BK' + Date.now().toString(36).toUpperCase();

  // Dynamically build summary from whatever fields were submitted
  const details = Object.entries(formData)
    .filter(([key, value]) => value !== undefined && value !== '')
    .map(([key, value]) => ({
      label: formatLabel(key),    // camelCase → Title Case
      value: String(value)
    }));

  return {
    success: true,
    bookingId,
    summary: { title, icon, bookingType, details }
  };
}
```

This is **fully dynamic** — it doesn't know what fields exist in advance. It converts whatever form data it receives into a summary.

### 5.5 System Prompt (`src/prompts/bookingPrompt.js`)

The system prompt is the **secret sauce** of A2UI. It instructs the LLM on exactly how to format its response:

```javascript
export const BOOKING_SYSTEM_PROMPT = `You are a universal booking assistant
powered by the A2UI (Agent to UI) protocol.

## Response Format
You MUST respond ONLY with valid JSON:
{
  "reply": "Your friendly message",
  "thinking": "What booking type you detected and why",
  "ui": {
    "action": "render_form",
    "bookingType": "detected_type",
    "title": "Form Title",
    "icon": "emoji",
    "fields": [...],
    "submitLabel": "Button Text"
  }
}

## Field Types You Can Use
- text, date, time, datetime, number, select, textarea, email, phone

## Rules
1. ONLY output valid JSON - no markdown, no code blocks
2. Detect the booking type intelligently
3. Generate appropriate fields for that booking type
4. Pre-fill any information from the user's message using "default"
5. You are NOT limited to predefined types — generate fields for ANY service
`;
```

The prompt includes 3 detailed examples (train, movie, cab) to help the LLM understand the expected output format.

---

## 6. Frontend Deep Dive

### 6.1 Custom Hook - `useBookingAgent.js`

This hook manages the **entire application state**. It's the single source of truth:

```javascript
export const STAGES = {
  IDLE: 'idle',
  RECEIVING: 'receiving',
  PROCESSING: 'processing',
  JSON_READY: 'json_ready',
  RENDERING: 'rendering',
  FORM_READY: 'form_ready',
  SUBMITTING: 'submitting',
  CONFIRMED: 'confirmed'
};

export function useBookingAgent() {
  const [messages, setMessages] = useState([]);     // Chat messages
  const [uiSchema, setUiSchema] = useState(null);   // Current form schema
  const [rawResponse, setRawResponse] = useState(null); // Raw JSON from AI
  const [confirmation, setConfirmation] = useState(null); // Booking confirmation
  const [stage, setStage] = useState(STAGES.IDLE);   // Current pipeline stage
  const [processingStep, setProcessingStep] = useState(0); // Step 1-4
  const [agentThinking, setAgentThinking] = useState(null); // AI reasoning

  const sendMessage = useCallback(async (content) => {
    setStage(STAGES.RECEIVING);    // Stage 1
    setProcessingStep(1);

    setStage(STAGES.PROCESSING);   // Stage 2
    setProcessingStep(2);

    const response = await fetch(`${API_BASE}/agent/process`, {
      method: 'POST',
      body: JSON.stringify({ message: content, history: messages })
    });

    const data = await response.json();
    setRawResponse(data);
    setProcessingStep(3);           // Stage 3
    setStage(STAGES.JSON_READY);
  }, [messages]);

  const proceedToForm = useCallback(() => {
    setProcessingStep(4);           // Stage 4
    setStage(STAGES.RENDERING);

    setTimeout(() => {
      setUiSchema(rawResponse.ui);  // Extract UI schema
      setStage(STAGES.FORM_READY);
    }, 800);
  }, [rawResponse]);

  // ... submitBooking, resetBooking, startNewSession

  return { messages, uiSchema, stage, sendMessage, proceedToForm, ... };
}
```

### 6.2 Root Component - `App.jsx`

The root component uses the hook and routes the right panel based on the current stage:

```javascript
function App() {
  const { messages, stage, sendMessage, proceedToForm, submitBooking, ... } = useBookingAgent();

  const renderRightPanel = () => {
    switch (stage) {
      case STAGES.IDLE:
        return <UIRenderer uiSchema={null} />;              // Placeholder
      case STAGES.PROCESSING:
        return <ProcessingSteps currentStep={processingStep} />;  // Pipeline
      case STAGES.JSON_READY:
        return <JSONViewer json={rawResponse} onContinue={proceedToForm} />;
      case STAGES.FORM_READY:
        return <UIRenderer uiSchema={uiSchema} onSubmit={submitBooking} />;
      case STAGES.CONFIRMED:
        return <UIRenderer confirmation={confirmation} />;   // Confirmation
    }
  };

  return (
    <SplitLayout
      showUI={stage !== STAGES.IDLE}
      leftPanel={<ChatContainer messages={messages} onSendMessage={sendMessage} />}
      rightPanel={renderRightPanel()}
    />
  );
}
```

### 6.3 Split Layout (`SplitLayout.jsx`)

Simple 50/50 layout with smooth CSS transitions:

```javascript
export default function SplitLayout({ showUI, leftPanel, rightPanel }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left: Chat — takes full width when no form, 50% when form exists */}
      <div className={`transition-all duration-500 ${showUI ? 'w-1/2' : 'w-full'}`}>
        {leftPanel}
      </div>

      {/* Right: Dynamic UI — slides in from right */}
      <div className={`transition-all duration-500 ${showUI ? 'w-1/2 opacity-100' : 'w-0 opacity-0'}`}>
        {rightPanel}
      </div>
    </div>
  );
}
```

### 6.4 Dynamic Form Renderer (`UIRenderer.jsx`)

This is the **heart of A2UI** — a single component that renders ANY form from a JSON schema:

```javascript
export default function UIRenderer({ uiSchema, onSubmit, confirmation }) {
  const [formData, setFormData] = useState({});

  // Initialize form with default values from AI-generated schema
  useEffect(() => {
    if (uiSchema?.fields) {
      const defaults = {};
      uiSchema.fields.forEach((field) => {
        if (field.default !== undefined) {
          defaults[field.id] = field.default;
        }
      });
      setFormData(defaults);
    }
  }, [uiSchema]);

  // If no schema, show placeholder
  if (!uiSchema) return <Placeholder />;

  // If confirmed, show confirmation
  if (confirmation) return <ConfirmationScreen confirmation={confirmation} />;

  // Render form dynamically from schema
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(uiSchema.bookingType, formData); }}>
      <Header icon={uiSchema.icon} title={uiSchema.title} />

      {uiSchema.fields.map((field) => (
        <FormField
          key={field.id}
          field={field}
          value={formData[field.id]}
          onChange={(id, value) => setFormData(prev => ({ ...prev, [id]: value }))}
        />
      ))}

      <button type="submit">{uiSchema.submitLabel || 'Submit'}</button>
    </form>
  );
}
```

### 6.5 Form Field Component (`FormField.jsx`)

Renders individual fields based on their `type`:

```javascript
export default function FormField({ field, value, onChange }) {
  const { id, type, label, placeholder, required, options, min, max } = field;

  const renderInput = () => {
    switch (type) {
      case 'text':     return <input type="text" ... />;
      case 'email':    return <input type="email" ... />;
      case 'phone':    return <input type="tel" ... />;
      case 'date':     return <input type="date" ... />;
      case 'time':     return <input type="time" ... />;
      case 'datetime': return <input type="datetime-local" ... />;
      case 'number':   return <input type="number" min={min} max={max} ... />;
      case 'textarea': return <textarea rows={3} ... />;
      case 'select':   return (
        <select ...>
          <option value="">Select {label}</option>
          {options?.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      );
      default: return <input type="text" ... />;
    }
  };

  return (
    <div>
      <label>{label} {required && <span className="text-red-500">*</span>}</label>
      {renderInput()}
    </div>
  );
}
```

**Why this works**: The AI generates a JSON array of fields, each with a `type`. The `FormField` component maps each type to the correct HTML input. If the AI generates a new field type it doesn't know, it falls back to a text input.

### 6.6 Processing Pipeline (`ProcessingSteps.jsx`)

Visual feedback showing 4 processing stages:

```javascript
const steps = [
  { id: 1, label: 'Receiving Request', icon: '📨' },
  { id: 2, label: 'Agent Processing', icon: '🤖' },
  { id: 3, label: 'Generating JSON Schema', icon: '📋' },
  { id: 4, label: 'Rendering UI', icon: '🎨' },
];

// Each step shows: completed (green ✓), active (blue pulse), or pending (gray)
```

### 6.7 JSON Viewer (`JSONViewer.jsx`)

Shows the raw AI response with syntax highlighting before rendering the form:

```javascript
// Syntax highlighting using string replacement
const highlightJSON = (jsonString) => {
  return jsonString
    .replace(/"([^"]+)":/g, '<span class="text-purple-400">"$1"</span>:')  // Keys
    .replace(/: "([^"]+)"/g, ': <span class="text-green-400">"$1"</span>') // Strings
    .replace(/: (\d+)/g, ': <span class="text-yellow-400">$1</span>')      // Numbers
    .replace(/: (true|false)/g, ': <span class="text-blue-400">$1</span>'); // Booleans
};
```

---

## 7. The A2UI Data Flow

### Complete Request Lifecycle

```
1. User types: "Book a flight to Mumbai"
   │
   ├── Frontend adds to messages array
   ├── Sets stage → RECEIVING
   └── Calls POST /api/agent/process
              │
              ▼
2. Backend receives { message: "Book a flight to Mumbai", history: [] }
   │
   ├── Builds messages array: [system_prompt, ...history, user_message]
   ├── Calls Groq API (Llama 3.1 8B)
   └── Parses JSON response
              │
              ▼
3. Groq returns JSON:
   {
     "reply": "I'll help you book a flight!",
     "thinking": "Detected flight booking. Fields: from, to, date, class, passengers",
     "ui": {
       "action": "render_form",
       "bookingType": "flight",
       "title": "Flight Booking",
       "icon": "✈️",
       "fields": [
         { "id": "fromCity", "type": "text", "label": "From", "required": true },
         { "id": "toCity", "type": "text", "label": "To", "default": "Mumbai", "required": true },
         { "id": "travelDate", "type": "date", "label": "Date", "required": true },
         { "id": "passengers", "type": "number", "label": "Passengers", "min": 1, "default": 1 }
       ],
       "submitLabel": "Book Flight"
     }
   }
              │
              ▼
4. Frontend receives JSON:
   ├── Stage → JSON_READY (shows JSONViewer)
   ├── User clicks "Render UI Form"
   ├── Stage → RENDERING → FORM_READY
   └── UIRenderer creates form from uiSchema.fields
              │
              ▼
5. User fills form and clicks "Book Flight"
   │
   ├── Calls POST /api/agent/confirm
   ├── Backend generates booking ID (BK + timestamp)
   └── Returns confirmation with all form details
              │
              ▼
6. ConfirmationScreen displays:
   ├── ✈️ Flight Booking Confirmed
   ├── Booking ID: BKMA1B2C3
   ├── From: Delhi, To: Mumbai, Date: 2026-03-15, Passengers: 2
   └── "Make Another Booking" button
```

### JSON Schema Format (A2UI Protocol)

```json
{
  "reply": "string — Agent's conversational response",
  "thinking": "string — Agent's reasoning (shown in pipeline)",
  "ui": {
    "action": "render_form",
    "bookingType": "string — e.g., flight, train, hotel, movie",
    "title": "string — Form header",
    "icon": "string — Emoji icon",
    "fields": [
      {
        "id": "string — Unique camelCase identifier",
        "type": "text|date|time|datetime|number|select|textarea|email|phone",
        "label": "string — Display label",
        "placeholder": "string — Optional hint text",
        "required": "boolean",
        "options": [{ "value": "string", "label": "string" }],
        "min": "number — For number type",
        "max": "number — For number type",
        "default": "any — Pre-filled value"
      }
    ],
    "submitLabel": "string — Submit button text"
  }
}
```

---

## 8. Key Concepts Explained

### 8.1 Why React Custom Hooks?

```javascript
// Without hook — state scattered across components
function App() {
  const [messages, setMessages] = useState([]);
  const [stage, setStage] = useState('idle');
  const [schema, setSchema] = useState(null);
  // ... 8 more state variables
  // ... 5 functions to manage state
  // ... all mixed with UI rendering logic
}

// With hook — clean separation
function App() {
  const { messages, stage, sendMessage, submitBooking } = useBookingAgent();
  // UI rendering only — all state logic is inside the hook
}
```

Custom hooks **extract stateful logic** into reusable functions, keeping components clean.

### 8.2 Dynamic Form Rendering vs Hardcoded Forms

```javascript
// HARDCODED (traditional) — one component per form type
<FlightBookingForm />
<TrainBookingForm />
<HotelBookingForm />
<MovieBookingForm />
// Need a new form? Write a new component.

// DYNAMIC (A2UI) — one renderer for ALL form types
<UIRenderer uiSchema={aiGeneratedSchema} />
// Need a new form? Just ask the AI.
```

### 8.3 Stage-Based State Machine

The app uses a **finite state machine** pattern:

```
IDLE ──send message──> RECEIVING ──> PROCESSING ──> JSON_READY
                                                        │
                                         click "Render" │
                                                        ▼
CONFIRMED <──confirm── SUBMITTING <──submit── FORM_READY
    │
    └──"New Booking"──> IDLE
```

Each stage **determines what the right panel shows**. This is cleaner than using multiple boolean flags (`isLoading`, `showForm`, `showConfirmation`).

### 8.4 JSON Parsing Fallback

LLMs don't always output perfect JSON. The backend has a fallback:

```javascript
// First try: direct parse
JSON.parse(responseText);

// Fallback: extract JSON from markdown code blocks
const jsonMatch = responseText.match(/\{[\s\S]*\}/);
JSON.parse(jsonMatch[0]);
```

### 8.5 REST API vs WebSocket

A2UI uses **REST** (not WebSocket) because:
- Each booking is a **single request-response** cycle
- No need for real-time streaming
- Simpler to implement and debug
- Stateless — each request is independent

Compare with A2A which uses WebSocket because agents stream multiple events.

---

## 9. How to Extend This Project

### Add a New Field Type

In `FormField.jsx`, add a new case to the switch:

```javascript
case 'color':
  return (
    <input
      type="color"
      id={id}
      value={value || '#000000'}
      onChange={(e) => onChange(id, e.target.value)}
      className={baseInputClass}
    />
  );
```

Then update the system prompt in `bookingPrompt.js` to include `"color"` in the field types list.

### Add a Chat History Feature

In `useBookingAgent.js`, persist messages to localStorage:

```javascript
useEffect(() => {
  localStorage.setItem('booking_history', JSON.stringify(messages));
}, [messages]);

// On init
const [messages, setMessages] = useState(
  () => JSON.parse(localStorage.getItem('booking_history') || '[]')
);
```

### Switch LLM Provider

In `llmService.js`, swap Groq with any OpenAI-compatible API:

```javascript
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const completion = await client.chat.completions.create({
  model: 'gpt-4',
  messages,
  temperature: 0.7,
});
```

### Add Form Validation

Enhance `FormField.jsx` with validation states:

```javascript
const [error, setError] = useState('');

const validate = (value) => {
  if (required && !value) return 'This field is required';
  if (type === 'email' && !/\S+@\S+\.\S+/.test(value)) return 'Invalid email';
  if (type === 'phone' && !/^\+?\d{10,}$/.test(value)) return 'Invalid phone';
  return '';
};
```

---

**Built for KVGAI Tech Bits Bootcamp | BITS Pilani**
