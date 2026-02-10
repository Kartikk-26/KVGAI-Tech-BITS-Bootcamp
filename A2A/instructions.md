# A2A Protocol Demo - Setup Instructions

### KVGAI Tech Bits Bootcamp | BITS Pilani

---

## Prerequisites

Before you begin, make sure you have the following installed:

| Tool | Version | Check Command | Download |
|------|---------|---------------|----------|
| **Python** | 3.10 or higher | `python --version` | [python.org](https://www.python.org/downloads/) |
| **pip** | Latest | `pip --version` | Comes with Python |
| **Git** | Any | `git --version` | [git-scm.com](https://git-scm.com/) |
| **Browser** | Chrome/Edge (recommended) | - | Web Speech API works best on Chromium browsers |

---

## Step 1: Get Your Groq API Key (Free)

This project uses **Groq** as the LLM provider. Groq offers a **free tier** with generous rate limits.

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up / Log in with Google or GitHub
3. Navigate to **API Keys** in the left sidebar
4. Click **Create API Key**
5. Copy the key (starts with `gsk_...`) - you'll need it in Step 4

---

## Step 2: Clone or Copy the Project

If you have the project folder, navigate into it:

```bash
cd path/to/KVGAI_Tech_Bits_Bootcamp/A2A
```

Verify the folder structure looks like this:

```
A2A/
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── requirements.txt
│   ├── .env
│   ├── agents/
│   │   ├── __init__.py
│   │   ├── base_agent.py
│   │   ├── general_agent.py
│   │   ├── secret_agent.py
│   │   └── orchestrator.py
│   └── llm_providers/
│       ├── __init__.py
│       └── groq_provider.py
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── app.js
│       ├── websocket.js
│       ├── speechToText.js
│       ├── textToSpeech.js
│       └── waveVisualizer.js
├── documentation.md
└── instructions.md
```

---

## Step 3: Create a Virtual Environment

Open a terminal in the `A2A` folder and run:

### Windows (Command Prompt)
```cmd
cd backend
python -m venv venv
venv\Scripts\activate
```

### Windows (PowerShell)
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### macOS / Linux
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` at the beginning of your terminal prompt. This means the virtual environment is active.

---

## Step 4: Set Up the Environment Variables

Create or edit the `.env` file inside the `backend/` folder:

### Windows (Command Prompt)
```cmd
echo GROQ_API_KEY=your_api_key_here > .env
echo HOST=0.0.0.0 >> .env
echo PORT=8000 >> .env
```

### macOS / Linux
```bash
echo "GROQ_API_KEY=your_api_key_here" > .env
echo "HOST=0.0.0.0" >> .env
echo "PORT=8000" >> .env
```

### Or manually create `backend/.env`:
```env
GROQ_API_KEY=gsk_your_actual_api_key_here
HOST=0.0.0.0
PORT=8000
```

**Replace `gsk_your_actual_api_key_here` with your actual Groq API key from Step 1.**

---

## Step 5: Install Dependencies

Make sure your virtual environment is active (you should see `(venv)` in terminal), then run:

```bash
pip install -r requirements.txt
```

This installs:
| Package | Purpose |
|---------|---------|
| `fastapi` | Web framework for the API server |
| `uvicorn` | ASGI server to run FastAPI |
| `websockets` | WebSocket protocol support |
| `python-dotenv` | Load `.env` file variables |
| `groq` | Groq Python SDK for LLM calls |
| `httpx` | HTTP client library |
| `pydantic` | Data validation |

---

## Step 6: Start the Server

From the `backend/` directory (with venv active):

```bash
python main.py
```

You should see:
```
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

Alternatively, you can use uvicorn directly:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The `--reload` flag auto-restarts the server when you change code (useful during development).

---

## Step 7: Open in Browser

Open your browser and go to:

```
http://localhost:8000
```

You should see the A2A Protocol Demo interface with:
- Header with "A2A PROTOCOL" badge
- Two agent cards (Atlas and Cipher)
- Wave visualizer
- Chat panel with topic suggestions
- Sidebar with Ask, Stop, and Reset buttons

---

## Step 8: Test the Demo

### How to Use

1. **Click the "Ask" button** on the right sidebar
2. **Allow microphone access** when the browser asks
3. **Speak your question** clearly
4. Watch the agents respond in the chat and hear them speak

### Test Queries That Trigger Cipher (Delegation Flow)

These queries will show the full A2A handoff between Atlas and Cipher:

| Say This | Triggers Topic |
|----------|---------------|
| "What are the latest AI trends?" | AI Trends |
| "Tell me about the A2A protocol" | A2A Protocol |
| "What is cybersecurity?" | Cybersecurity |
| "Explain cloud architecture" | Cloud Architecture |
| "What is blockchain?" | Blockchain |
| "Tell me about startup funding" | Startup Funding |
| "What is quantum computing?" | Quantum Computing |
| "Explain DevOps practices" | DevOps |
| "What is the MCP protocol?" | MCP Protocol |
| "Tell me about microservices" | Microservices |

**Expected flow**: You speak → Atlas responds (delegation message) → "Atlas delegating to Cipher..." → Cipher responds (research) → Atlas responds (final summary)

### Test Queries for Direct Response (Atlas Only)

These queries don't match any triggers, so Atlas responds directly without Cipher:

| Say This | What Happens |
|----------|-------------|
| "What is your name?" | Atlas responds directly |
| "Tell me a joke" | Atlas responds directly |
| "How are you?" | Atlas responds directly |

**Expected flow**: You speak → Atlas responds (single response, no delegation)

### View the Architecture Diagram

Click the **"A2A PROTOCOL"** badge at the top of the page to see the full architecture diagram showing how all components connect.

---

## Troubleshooting

### "Speech recognition not supported"
- **Solution**: Use **Google Chrome** or **Microsoft Edge**. Firefox and Safari have limited Web Speech API support.

### Server won't start - "ModuleNotFoundError"
- **Solution**: Make sure your virtual environment is activated:
  ```bash
  # Windows
  venv\Scripts\activate
  # macOS/Linux
  source venv/bin/activate
  ```
  Then run `pip install -r requirements.txt` again.

### "Groq API error" in terminal
- **Solution**: Check your `.env` file has the correct API key. Make sure:
  - No spaces around the `=` sign
  - The key starts with `gsk_`
  - You haven't exceeded the free tier rate limit (wait a minute and try again)

### Microphone not working
- **Solution**:
  1. Check browser permissions: click the lock icon in the address bar → allow microphone
  2. Make sure no other app is using the microphone
  3. Try a different microphone if available

### Only Atlas responds, Cipher never appears
- **Solution**: Make sure you use trigger words in your question. Say "AI trends" not just "trends". The trigger matching is keyword-based - it looks for specific phrases in your message.

### No sound / agents don't speak
- **Solution**:
  1. Check your system volume is not muted
  2. Try clicking anywhere on the page first (browsers block auto-play audio until user interacts)
  3. Check if `window.speechSynthesis` is available: open browser console (F12) and type `window.speechSynthesis.getVoices()`

### WebSocket keeps disconnecting
- **Solution**: Make sure the backend server is running. Check the terminal for errors. The frontend auto-reconnects up to 5 times.

### Port 8000 already in use
- **Solution**: Either stop the other process or change the port:
  ```bash
  # Option 1: Kill the process on port 8000
  # Windows
  netstat -ano | findstr :8000
  taskkill /PID <PID_NUMBER> /F

  # macOS/Linux
  lsof -i :8000
  kill -9 <PID>

  # Option 2: Change port in .env
  PORT=8001
  ```
  Then open `http://localhost:8001` instead.

---

## Quick Reference Commands

```bash
# Navigate to project
cd path/to/KVGAI_Tech_Bits_Bootcamp/A2A/backend

# Activate virtual environment (Windows)
venv\Scripts\activate

# Activate virtual environment (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python main.py

# Start with auto-reload (development)
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Stop the server
Ctrl + C

# Deactivate virtual environment
deactivate
```

---

**Built for KVGAI Tech Bits Bootcamp | BITS Pilani**
