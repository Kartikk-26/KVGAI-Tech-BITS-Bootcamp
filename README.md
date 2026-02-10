<div align="center">

# Next-Gen AI Protocols Bootcamp

### KVGAI x BITS Pilani

<br>

> **The 3 protocols every AI developer will need in 2026 — and you'll learn all of them in one evening.**

<br>

<table>
<tr>
<td align="center">

![Date](https://img.shields.io/badge/13th_February_2026-333?style=for-the-badge&logo=googlecalendar&logoColor=white)

</td>
<td align="center">

![Venue](https://img.shields.io/badge/Room_6109,_NAB-BITS_Pilani-0078D4?style=for-the-badge&logo=googlemaps&logoColor=white)

</td>
<td align="center">

![Duration](https://img.shields.io/badge/2--3_Hours_Live-FF6D00?style=for-the-badge&logo=clockify&logoColor=white)

</td>
<td align="center">

![Protocols](https://img.shields.io/badge/3_Protocols_+_Live_Demos-00C853?style=for-the-badge&logo=rocket&logoColor=white)

</td>
</tr>
</table>

<br>

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<br>

<img src="https://img.shields.io/badge/MCP-Model_Context_Protocol-00C853?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgMThjLTQuNDEgMC04LTMuNTktOC04czMuNTktOCA4LTggOCAzLjU5IDggOC0zLjU5IDgtOCA4eiIvPjwvc3ZnPg==" alt="MCP" />
&nbsp;
<img src="https://img.shields.io/badge/A2A-Agent_to_Agent-FF6D00?style=flat-square" alt="A2A" />
&nbsp;
<img src="https://img.shields.io/badge/A2UI-Agent_to_UI-AA00FF?style=flat-square" alt="A2UI" />

<br><br>

*A hands-on bootcamp covering three cutting-edge AI protocols with fully functional, locally runnable projects.*
*Each protocol comes with live demos, documentation, code snippets, and step-by-step setup guides.*

<br>

---

</div>

<br>

## What You'll Learn

<table>
<tr>
<td align="center" width="33%">

### MCP
**Model Context Protocol**

<img src="https://img.shields.io/badge/-%F0%9F%94%8C%20Connect%20AI%20to%20Tools-00C853?style=for-the-badge" alt="MCP" />

Connects AI models to external tools, data sources, and services through a standardized protocol

</td>
<td align="center" width="33%">

### A2A
**Agent-to-Agent**

<img src="https://img.shields.io/badge/-%F0%9F%A4%9D%20Multi--Agent%20Comms-FF6D00?style=for-the-badge" alt="A2A" />

Enables multiple AI agents to communicate, collaborate, and delegate tasks to each other

</td>
<td align="center" width="33%">

### A2UI
**Agent-to-UI**

<img src="https://img.shields.io/badge/-%F0%9F%8E%A8%20Dynamic%20UI%20Gen-AA00FF?style=for-the-badge" alt="A2UI" />

AI dynamically generates user interfaces from JSON schemas based on natural language

</td>
</tr>
</table>

<br>

---

<br>

## Project Demos

<table>
<tr>
<td width="50%">

### 1. MCP - Algorithm Visualizer

<img src="https://img.shields.io/badge/PORT-3006-00C853?style=flat-square&logo=express" alt="Backend" />
<img src="https://img.shields.io/badge/PORT-5173-61DAFB?style=flat-square&logo=react" alt="Frontend" />
<img src="https://img.shields.io/badge/Algorithms-22+-blue?style=flat-square" alt="Algorithms" />

> AI-powered algorithm visualization using the **real Model Context Protocol**

- MCP Server exposes 3 tools: `list_algorithms`, `get_algorithm_info`, `visualize_algorithm`
- Backend acts as **MCP Client**, connects via **stdio transport**
- Groq LLM (Llama 3.1 8B) understands natural language & calls MCP tools
- Interactive **step-by-step visualization** for 22+ algorithms
- Play/Pause/Step controls with speed adjustment

**Categories:** Sorting | Searching | DP | Array | Tree | Graph

</td>
<td width="50%">

```
User: "Show me bubble sort"
         |
    [Groq LLM] -- understands intent
         |
    [MCP Client] -- callTool()
         |
    [MCP Server] -- visualize_algorithm
         |
    [AlgoCanvas] -- animated bars
```

**Tech Stack:**

![MCP SDK](https://img.shields.io/badge/@modelcontextprotocol/sdk-1.26-00C853?style=flat-square)
![Groq](https://img.shields.io/badge/Groq-Llama_3.1_8B-F55036?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)

</td>
</tr>
</table>

<br>

<table>
<tr>
<td width="50%">

### 2. A2A - Multi-Agent System

<img src="https://img.shields.io/badge/PORT-8000-FF6D00?style=flat-square&logo=express" alt="Backend" />
<img src="https://img.shields.io/badge/Agents-2-orange?style=flat-square" alt="Agents" />
<img src="https://img.shields.io/badge/Protocol-WebSocket-blue?style=flat-square" alt="WebSocket" />

> Two AI agents **(Atlas & Cipher)** communicating via Agent-to-Agent protocol

- **Atlas** (General Agent) - handles general queries, decides when to delegate
- **Cipher** (Specialist Agent) - encryption, decryption, hashing, encoding
- Real-time **WebSocket** communication between agents
- Visual workflow diagram showing the A2A protocol flow
- Automatic delegation based on query analysis

**Capabilities:** AES Encrypt | SHA-256 Hash | Base64 | Caesar Cipher

</td>
<td width="50%">

```
User: "Encrypt hello with AES"
         |
    [Atlas Agent] -- analyzes query
         |
    "Crypto task detected!"
         |
    [WebSocket] -- delegates
         |
    [Cipher Agent] -- processes
         |
    [Combined Response] -- back to user
```

**Tech Stack:**

![WebSocket](https://img.shields.io/badge/WebSocket-Real--time-FF6D00?style=flat-square)
![Groq](https://img.shields.io/badge/Groq-Llama_3.3_70B-F55036?style=flat-square)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square)

</td>
</tr>
</table>

<br>

<table>
<tr>
<td width="50%">

### 3. A2UI - Dynamic Booking Forms

<img src="https://img.shields.io/badge/PORT-3004-AA00FF?style=flat-square&logo=express" alt="Backend" />
<img src="https://img.shields.io/badge/PORT-5173-61DAFB?style=flat-square&logo=react" alt="Frontend" />
<img src="https://img.shields.io/badge/Stages-8-purple?style=flat-square" alt="Stages" />

> AI agent that **generates dynamic UI** from natural language

- User describes what to book in plain English
- AI generates a **JSON schema** defining form fields & validation
- Frontend **dynamically renders** the form from the schema
- 8-stage pipeline: `IDLE` -> `THINKING` -> `UI_GENERATED` -> `FILLING` -> `CONFIRMED`
- Supports: text, email, phone, date, time, number, select, textarea

**Examples:** Hotel Booking | Flight Booking | Restaurant | Doctor Appointment

</td>
<td width="50%">

```
User: "Book a hotel room"
         |
    [Groq LLM] -- generates schema
         |
    {
      "title": "Hotel Booking",
      "fields": [
        { "type": "text", "label": "Name" },
        { "type": "date", "label": "Check-in" },
        { "type": "select", "label": "Room" }
      ]
    }
         |
    [React Form] -- renders dynamically
```

**Tech Stack:**

![Groq](https://img.shields.io/badge/Groq-Llama_3.1_8B-F55036?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square)

</td>
</tr>
</table>

<br>

---

<br>

## Folder Structure

```
KVGAI_Tech_Bits_Bootcamp/
|
|--- MCP/                              # Model Context Protocol
|    |--- mcp-server/                  # MCP Server (3 tools, 22+ algorithms)
|    |--- backend/                     # Express + MCP Client + Groq LLM
|    |--- frontend/                    # React visualization app
|    |--- documentation.md             # Detailed docs with code snippets
|    |--- instructions.md              # Step-by-step setup guide
|    |--- README.md                    # Project overview
|
|--- A2A/                              # Agent-to-Agent Protocol
|    |--- backend/                     # Express + WebSocket + Dual Agents
|    |--- frontend/                    # Chat UI with delegation visualization
|    |--- documentation.md             # Detailed docs with code snippets
|    |--- instructions.md              # Step-by-step setup guide
|    |--- README.md                    # Project overview
|
|--- A2UI/                             # Agent-to-UI Protocol
|    |--- backend/                     # Express + Groq LLM
|    |--- frontend/                    # React dynamic form renderer
|    |--- documentation.md             # Detailed docs with code snippets
|    |--- instructions.md              # Step-by-step setup guide
|    |--- README.md                    # Project overview
|
|--- README.md                         # You are here
```

<br>

---

<br>

## What's Inside Each Folder

<table>
<tr>
<th align="center">Resource</th>
<th align="center">Description</th>
</tr>
<tr>
<td>

![PPT](https://img.shields.io/badge/PPT-Presentation-B7472A?style=flat-square&logo=microsoftpowerpoint&logoColor=white)

</td>
<td>Presentation slides for the bootcamp session</td>
</tr>
<tr>
<td>

![Docs](https://img.shields.io/badge/documentation.md-Docs-0078D4?style=flat-square&logo=readthedocs&logoColor=white)

</td>
<td>Complete project documentation with architecture diagrams, code snippets, and explanations</td>
</tr>
<tr>
<td>

![Instructions](https://img.shields.io/badge/instructions.md-Setup_Guide-00C853?style=flat-square&logo=bookstack&logoColor=white)

</td>
<td>Step-by-step guide to install, configure, and run the project locally with troubleshooting</td>
</tr>
<tr>
<td>

![README](https://img.shields.io/badge/README.md-Overview-333333?style=flat-square&logo=markdown&logoColor=white)

</td>
<td>Quick project overview with tech stack and setup commands</td>
</tr>
<tr>
<td>

![Code](https://img.shields.io/badge/Source_Code-Full_Stack-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

</td>
<td>Fully functional backend + frontend code ready to run</td>
</tr>
</table>

<br>

---

<br>

## Quick Start

### Prerequisites

![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-v9+-CB3837?style=flat-square&logo=npm&logoColor=white)
![Groq](https://img.shields.io/badge/Groq_API_Key-Free-F55036?style=flat-square)

> Get your free Groq API Key at [console.groq.com](https://console.groq.com/)

<br>

<table>
<tr>
<td>

**MCP (Algorithm Visualizer)**

```bash
cd MCP/backend && npm install && npm run dev
# Backend + MCP Server -> port 3006

cd MCP/frontend && npm install && npm run dev
# Frontend -> port 5173
```

</td>
<td>

**A2A (Multi-Agent System)**

```bash
cd A2A/backend && npm install && npm start
# Backend -> port 8000

# Open A2A/frontend/index.html in browser
```

</td>
<td>

**A2UI (Dynamic Forms)**

```bash
cd A2UI/backend && npm install && npm run dev
# Backend -> port 3004

cd A2UI/frontend && npm install && npm run dev
# Frontend -> port 5173
```

</td>
</tr>
</table>

> **Important:** Add your `GROQ_API_KEY` in each project's `backend/.env` file before running.

<br>

---

<br>

## Architecture Comparison

<table>
<tr>
<th align="center">Protocol</th>
<th align="center">Flow</th>
</tr>
<tr>
<td>

![MCP](https://img.shields.io/badge/MCP-00C853?style=for-the-badge)

</td>
<td>

```
User -> React Frontend -> Express Backend (MCP Client) -> MCP Server (stdio) -> Algorithm Tools -> Visualization
```

</td>
</tr>
<tr>
<td>

![A2A](https://img.shields.io/badge/A2A-FF6D00?style=for-the-badge)

</td>
<td>

```
User -> Chat UI -> Atlas Agent -> [WebSocket Delegation] -> Cipher Agent -> Combined Response
```

</td>
</tr>
<tr>
<td>

![A2UI](https://img.shields.io/badge/A2UI-AA00FF?style=for-the-badge)

</td>
<td>

```
User -> Chat UI -> Groq LLM -> JSON Schema -> Dynamic React Form -> Booking Confirmation
```

</td>
</tr>
</table>

<br>

---

<br>

## Key Concepts Covered

<table>
<tr>
<td align="center" width="25%">

**AI Protocols**

![Badge](https://img.shields.io/badge/-MCP_|_A2A_|_A2UI-333?style=flat-square)

How AI systems communicate with tools, agents, and UIs

</td>
<td align="center" width="25%">

**LLM Integration**

![Badge](https://img.shields.io/badge/-Groq_API-F55036?style=flat-square)

Using Llama models via Groq for fast inference

</td>
<td align="center" width="25%">

**Full-Stack Dev**

![Badge](https://img.shields.io/badge/-React_+_Express-61DAFB?style=flat-square)

Building modern web apps with React 19 & Express 5

</td>
<td align="center" width="25%">

**Real-time Comms**

![Badge](https://img.shields.io/badge/-WebSocket_|_stdio-blue?style=flat-square)

Agent-to-agent and client-server communication

</td>
</tr>
</table>

<br>

---

<div align="center">

<br>

**Organized by KVGAI for BITS Pilani Tech Bits Bootcamp**

![Made with](https://img.shields.io/badge/Made_with-Node.js_|_React_|_Groq_|_MCP-333?style=for-the-badge)

<br>

</div>
