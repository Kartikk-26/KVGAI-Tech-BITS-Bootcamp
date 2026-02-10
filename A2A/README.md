# A2A Protocol Demo - Multi-Agent Intelligence System

A real-time multi-agent voice demo showcasing the **Agent-to-Agent (A2A) Protocol** — where AI agents communicate, delegate tasks, and collaborate autonomously.

Built for **KVGAI Tech Bits Bootcamp | BITS Pilani**

---

## What It Does

Two AI agents work together to answer your questions via voice:

| Agent | Role | Handles |
|-------|------|---------|
| **Atlas** (General Agent) | Primary coordinator | All queries — responds directly or delegates |
| **Cipher** (Research Specialist) | Domain expert | AI, cybersecurity, cloud, blockchain, DevOps, etc. |

**Direct flow**: You ask a general question → Atlas responds alone

**Delegation flow**: You ask a specialist topic → Atlas delegates to Cipher → Cipher researches → Atlas synthesizes a final answer

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, FastAPI, WebSocket |
| LLM | Groq (Llama 3.3 70B) — free tier |
| Frontend | Vanilla HTML/CSS/JS |
| Voice I/O | Web Speech API (STT + TTS) |

---

## Quick Start

```bash
# 1. Navigate to backend
cd A2A/backend

# 2. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS/Linux

# 3. Install dependencies
pip install -r requirements.txt

# 4. Add your Groq API key to .env
# Edit backend/.env and set: GROQ_API_KEY=gsk_your_key_here
# Get a free key at https://console.groq.com

# 5. Run the server
python main.py

# 6. Open browser
# http://localhost:8000
```

---

## Project Structure

```
A2A/
├── backend/
│   ├── main.py                 # FastAPI server + WebSocket
│   ├── config.py               # Agent config + knowledge database
│   ├── .env                    # API keys
│   ├── requirements.txt
│   ├── agents/
│   │   ├── base_agent.py       # Abstract base class
│   │   ├── general_agent.py    # Atlas — general agent
│   │   ├── secret_agent.py     # Cipher — specialist agent
│   │   └── orchestrator.py     # Routes queries between agents
│   └── llm_providers/
│       └── groq_provider.py    # Groq LLM wrapper
├── frontend/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── app.js              # Main controller
│       ├── websocket.js        # WebSocket client
│       ├── speechToText.js     # Speech recognition
│       ├── textToSpeech.js     # Text-to-speech (different voices per agent)
│       └── waveVisualizer.js   # Canvas wave animation
├── documentation.md            # Detailed project documentation with code snippets
├── instructions.md             # Step-by-step setup guide
└── README.md                   # This file
```

---

## How It Works

```
User (voice) → Browser STT → WebSocket → Orchestrator
                                              │
                         ┌────────────────────┴────────────────────┐
                         │ Trigger matched?                        │
                    NO ──┤                                    YES ──┤
                         │                                         │
                    Atlas responds               Atlas → Cipher → Atlas
                    directly via LLM             (delegate → research → synthesize)
                         │                                         │
                         └────────────────────┬────────────────────┘
                                              │
                              WebSocket ← streamed events
                                              │
                                    Browser TTS (voice output)
```

### WebSocket Events

| Event | Description |
|-------|------------|
| `agent_thinking` | Agent started processing (shows dots) |
| `agent_response` | Agent has a response (shown + spoken) |
| `agent_consulting` | Atlas delegating to Cipher |
| `conversation_end` | All agents done, input unlocked |

---

## Test Queries

**Triggers Cipher (delegation)**:
- "What are the latest AI trends?"
- "Tell me about the A2A protocol"
- "What is cybersecurity?"
- "Explain cloud architecture"
- "What is blockchain?"
- "Tell me about quantum computing"

**Atlas only (direct)**:
- "What is your name?"
- "Tell me a joke"

Click the **A2A PROTOCOL** badge on the UI to view the full architecture diagram.

---

## Docs

- **[documentation.md](documentation.md)** — Full project explanation with code snippets and concepts
- **[instructions.md](instructions.md)** — Detailed setup guide with troubleshooting

---

## Requirements

- Python 3.10+
- Google Chrome or Microsoft Edge (for Web Speech API)
- Free Groq API key ([console.groq.com](https://console.groq.com))
