# A2A Protocol Demo - Complete Documentation

### KVGAI Tech Bits Bootcamp | BITS Pilani

---

## Table of Contents

1. [What is the A2A Protocol?](#1-what-is-the-a2a-protocol)
2. [Project Overview](#2-project-overview)
3. [Architecture](#3-architecture)
4. [Project Structure](#4-project-structure)
5. [Backend Deep Dive](#5-backend-deep-dive)
6. [Frontend Deep Dive](#6-frontend-deep-dive)
7. [Communication Flow](#7-communication-flow)
8. [Key Concepts Explained](#8-key-concepts-explained)
9. [How to Extend This Project](#9-how-to-extend-this-project)

---

## 1. What is the A2A Protocol?

**Agent-to-Agent (A2A)** is a protocol that enables AI agents to communicate, delegate tasks, and collaborate with each other **without human intervention**.

Think of it like a company:
- A **General Agent** (receptionist) receives all queries from users
- When a query requires specialist knowledge, the General Agent **delegates** it to a **Specialist Agent**
- The Specialist Agent does the research and sends findings back
- The General Agent **synthesizes** the response and delivers it to the user

### Key Components of A2A

| Component | Description |
|-----------|------------|
| **Agent Cards** | JSON metadata describing an agent's capabilities and endpoints |
| **Task Lifecycle** | Agents can create, update, and complete tasks |
| **Event Streaming** | Real-time updates via WebSocket/SSE |
| **Delegation** | One agent can hand off tasks to another agent |

### Why A2A Matters

- **Modularity**: Each agent is a self-contained service with specific expertise
- **Scalability**: Add new specialist agents without modifying existing ones
- **Separation of Concerns**: General agent handles routing, specialists handle domain knowledge
- **Real-world Pattern**: Mirrors how teams work in organizations

---

## 2. Project Overview

This project is a **real-time multi-agent voice demo** that demonstrates the A2A protocol in action.

### The Two Agents

| Agent | Name | Role | Color |
|-------|------|------|-------|
| General Agent | **Atlas** | Primary coordinator, handles general queries, delegates specialist topics | Blue `#3B82F6` |
| Specialist Agent | **Cipher** | Research specialist, deep domain knowledge on tech topics | Purple `#8B5CF6` |

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend | **Python + FastAPI** | REST API + WebSocket server |
| LLM | **Groq (Llama 3.3 70B)** | Free-tier LLM for agent responses |
| Frontend | **Vanilla HTML/CSS/JS** | Voice UI with Web Speech API |
| Communication | **WebSocket** | Real-time bidirectional messaging |
| Speech Input | **Web Speech API (STT)** | Browser-native speech recognition |
| Speech Output | **Web Speech API (TTS)** | Browser-native text-to-speech |

---

## 3. Architecture

```
+------------------+        WebSocket        +------------------+
|                  | <--------------------->  |                  |
|    FRONTEND      |    JSON messages         |    BACKEND       |
|                  |                          |                  |
|  - Voice UI      |                          |  - FastAPI       |
|  - Chat Panel    |    Events:               |  - Orchestrator  |
|  - Wave Canvas   |    agent_thinking        |  - Atlas Agent   |
|  - STT/TTS       |    agent_response        |  - Cipher Agent  |
|                  |    agent_consulting       |  - Groq LLM      |
|                  |    conversation_end       |                  |
+------------------+                          +------------------+
                                                      |
                                                      | API Call
                                                      v
                                              +------------------+
                                              |   Groq Cloud     |
                                              |   Llama 3.3 70B  |
                                              +------------------+
```

### Flow Diagram

```
User speaks "What are the latest AI trends?"
    |
    v
[Browser STT] --> converts speech to text
    |
    v
[WebSocket Client] --> sends { type: "user_query", text: "..." }
    |
    v
[FastAPI WebSocket Handler] --> receives message
    |
    v
[Orchestrator.process_query()] --> checks triggers
    |
    +--> Trigger found? YES --> Delegation Flow
    |                           |
    |                           +--> Atlas: "Let me consult Cipher..."
    |                           +--> Cipher: processes with knowledge DB + LLM
    |                           +--> Atlas: synthesizes final response
    |
    +--> Trigger found? NO --> Direct Flow
                                |
                                +--> Atlas: responds directly via LLM
    |
    v
[WebSocket] --> streams events back to frontend
    |
    v
[Browser TTS] --> speaks responses aloud (different voices per agent)
```

---

## 4. Project Structure

```
A2A/
├── backend/
│   ├── main.py                    # FastAPI server + WebSocket endpoint
│   ├── config.py                  # Configuration, agent names, knowledge DB
│   ├── requirements.txt           # Python dependencies
│   ├── .env                       # Environment variables (API keys)
│   │
│   ├── agents/
│   │   ├── __init__.py            # Package exports
│   │   ├── base_agent.py          # Abstract base class for all agents
│   │   ├── general_agent.py       # Atlas - General Agent
│   │   ├── secret_agent.py        # Cipher - Specialist Agent
│   │   └── orchestrator.py        # Routes queries between agents
│   │
│   └── llm_providers/
│       ├── __init__.py            # Package exports
│       └── groq_provider.py       # Groq API wrapper
│
├── frontend/
│   ├── index.html                 # Main HTML page
│   ├── css/
│   │   └── styles.css             # Complete styling (dark theme)
│   └── js/
│       ├── app.js                 # Main app controller
│       ├── websocket.js           # WebSocket client
│       ├── speechToText.js        # Speech recognition (STT)
│       ├── textToSpeech.js        # Text-to-speech (TTS)
│       └── waveVisualizer.js      # Canvas wave animation
│
├── documentation.md               # This file
└── instructions.md                # Setup instructions
```

---

## 5. Backend Deep Dive

### 5.1 Configuration (`config.py`)

This file is the **brain** of the routing system. It contains the trigger keywords that decide whether Atlas handles a query directly or delegates to Cipher.

```python
# Agent Names
AGENT_GENERAL_NAME = "Atlas"
AGENT_SECRET_NAME = "Cipher"

# LLM Configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_MODEL = "llama-3.3-70b-versatile"

# Knowledge Database - each entry has triggers and a response
SECRETS_DATABASE = {
    "ai_trends": {
        "triggers": ["ai trend", "artificial intelligence", "future of ai", ...],
        "response": "Key AI trends: 1) Agentic AI systems... 2) Multi-modal models..."
    },
    "a2a_protocol": {
        "triggers": ["a2a", "agent to agent", "a2a protocol", ...],
        "response": "The Agent-to-Agent (A2A) protocol enables AI agents to..."
    },
    # ... more topics: cybersecurity, cloud, blockchain, etc.
}
```

**How triggers work**: When a user says "Tell me about AI trends", the orchestrator converts the message to lowercase and checks if ANY trigger keyword is present. If `"ai trend"` is found inside the message, the query is routed to Cipher.

### 5.2 Base Agent (`base_agent.py`)

This is an **abstract base class** that all agents must inherit from. It enforces a contract:

```python
from abc import ABC, abstractmethod

class BaseAgent(ABC):
    def __init__(self, name: str, description: str):
        self.name = name
        self.description = description
        self.conversation_history = []

    @abstractmethod
    async def process_message(self, message: str) -> str:
        """Every agent MUST implement this"""
        pass

    @abstractmethod
    def can_handle(self, message: str) -> bool:
        """Every agent MUST declare what it can handle"""
        pass

    def add_to_history(self, role: str, content: str):
        """Track conversation for context"""
        self.conversation_history.append({
            "role": role, "content": content
        })

    def clear_history(self):
        self.conversation_history = []
```

**Why this pattern?** Using an abstract base class ensures every new agent you create has the same interface. The orchestrator can work with ANY agent without knowing its implementation details.

### 5.3 General Agent - Atlas (`general_agent.py`)

Atlas is the **primary coordinator**. It:
1. Receives all user queries first
2. Checks if triggers match any specialist topic
3. Either responds directly or delegates to Cipher
4. Synthesizes Cipher's research into a final response

```python
class GeneralAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            name=config.AGENT_GENERAL_NAME,
            description="General purpose AI assistant and primary coordinator"
        )
        self.llm = GroqProvider()
        self.secret_triggers = self._build_trigger_list()
        self.system_prompt = """You are Atlas, a professional AI assistant..."""

    def needs_secret_agent(self, message: str) -> bool:
        """Check if message requires specialist research"""
        message_lower = message.lower()
        return any(trigger in message_lower for trigger in self.secret_triggers)

    async def generate_handoff_message(self) -> str:
        """Generate a delegation message"""
        handoff_messages = [
            "Let me consult with Cipher, our research specialist...",
            "I'm bringing in Cipher for an in-depth analysis...",
            # ... more variations for natural conversation
        ]
        return random.choice(handoff_messages)

    async def generate_final_response(self, secret_info: str, original_query: str) -> str:
        """Synthesize Cipher's research into a final response"""
        prompt = f"""Your specialist colleague Cipher provided research on: {original_query}
        The research findings are: {secret_info}
        Provide a professional summary that synthesizes the key takeaways."""

        messages = [{"role": "user", "content": prompt}]
        return await self.llm.generate(messages, self.system_prompt)
```

### 5.4 Specialist Agent - Cipher (`secret_agent.py`)

Cipher is the **research specialist**. It:
1. Receives delegated queries from Atlas
2. Searches the knowledge database for matching triggers
3. Uses the LLM to rephrase raw data into a professional briefing

```python
class SecretAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            name=config.AGENT_SECRET_NAME,
            description="Research specialist with deep domain knowledge"
        )
        self.llm = GroqProvider()
        self.secrets = config.SECRETS_DATABASE

    async def process_message(self, message: str) -> str:
        """Process a request for specialist information"""
        secret_response = self._find_secret(message)

        if secret_response:
            # Use LLM to transform raw data into a professional briefing
            llm_prompt = f"""You are Cipher, the research specialist.
            The research data is: {secret_response}
            Deliver a clear, professional intelligence briefing (3-4 sentences)."""

            messages = [{"role": "user", "content": llm_prompt}]
            return await self.llm.generate(messages, self.system_prompt)
        else:
            return "I don't have specialized research on that topic."

    def _find_secret(self, message: str) -> str | None:
        """Find matching research data based on triggers"""
        message_lower = message.lower()
        for secret_key, secret_data in self.secrets.items():
            for trigger in secret_data["triggers"]:
                if trigger in message_lower:
                    return secret_data["response"]
        return None
```

### 5.5 Orchestrator (`orchestrator.py`)

The orchestrator is the **heart of the A2A protocol**. It manages the conversation flow using Python's `async generator` pattern:

```python
class AgentOrchestrator:
    def __init__(self):
        self.general_agent = GeneralAgent()
        self.secret_agent = SecretAgent()

    async def process_query(self, user_message: str) -> AsyncGenerator[Dict, None]:
        """Process query and YIELD events for each step"""

        if self.general_agent.needs_secret_agent(user_message):
            # === DELEGATION FLOW ===

            yield {"type": "agent_thinking", "agent": "general"}
            # Atlas generates handoff message
            handoff = await self.general_agent.generate_handoff_message()
            yield {"type": "agent_response", "agent": "general", "text": handoff}

            yield {"type": "agent_consulting", "from_agent": "general", "to_agent": "secret"}

            yield {"type": "agent_thinking", "agent": "secret"}
            # Cipher processes the query
            secret_response = await self.secret_agent.process_message(user_message)
            yield {"type": "agent_response", "agent": "secret", "text": secret_response}

            yield {"type": "agent_thinking", "agent": "general"}
            # Atlas synthesizes final response
            final = await self.general_agent.generate_final_response(
                secret_response, user_message
            )
            yield {"type": "agent_response", "agent": "general", "text": final}
        else:
            # === DIRECT FLOW ===
            yield {"type": "agent_thinking", "agent": "general"}
            response = await self.general_agent.process_message(user_message)
            yield {"type": "agent_response", "agent": "general", "text": response}

        yield {"type": "conversation_end"}
```

**Key concept - `async generator` with `yield`**: Instead of returning one response, the orchestrator **yields multiple events** as they happen. This allows the frontend to show thinking indicators, delegation messages, and responses in real-time.

### 5.6 FastAPI Server (`main.py`)

The server handles two things: serving the frontend and managing WebSocket connections.

```python
app = FastAPI(title="A2A Voice Demo")

class ConnectionManager:
    """Manages WebSocket connections"""
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    async def send_message(self, websocket: WebSocket, message: dict):
        await websocket.send_text(json.dumps(message))

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)

            if message.get("type") == "user_query":
                # Stream events from orchestrator to client
                async for event in orchestrator.process_query(message["text"]):
                    await manager.send_message(websocket, event)
                    await asyncio.sleep(0.1)  # Natural delay

            elif message.get("type") == "reset":
                orchestrator.reset_conversation()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
```

**Why WebSocket instead of REST?** REST is request-response: you send a request, wait, get one response. WebSocket is **bidirectional and persistent**: the server can push multiple events to the client in real-time as the agents process the query.

### 5.7 Groq LLM Provider (`groq_provider.py`)

A clean wrapper around the Groq API:

```python
class GroqProvider:
    def __init__(self):
        self.client = Groq(api_key=config.GROQ_API_KEY)
        self.model = config.GROQ_MODEL  # "llama-3.3-70b-versatile"

    async def generate(self, messages: List[Dict], system_prompt: str) -> str:
        full_messages = [
            {"role": "system", "content": system_prompt}  # Agent personality
        ] + messages  # User/assistant messages

        response = self.client.chat.completions.create(
            model=self.model,
            messages=full_messages,
            temperature=0.7,   # Controls creativity (0=deterministic, 1=creative)
            max_tokens=300     # Limits response length
        )
        return response.choices[0].message.content
```

**Why Groq?** Groq provides **free-tier access** to powerful open-source models like Llama 3.3 70B with extremely fast inference speeds (tokens/sec), making it ideal for demos.

---

## 6. Frontend Deep Dive

### 6.1 WebSocket Client (`websocket.js`)

Custom event-driven WebSocket client with auto-reconnection:

```javascript
class WebSocketClient {
    constructor(url) {
        this.url = url;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.listeners = {};  // Event-driven architecture
    }

    connect() {
        return new Promise((resolve, reject) => {
            this.ws = new WebSocket(this.url);

            this.ws.onmessage = (event) => {
                const message = JSON.parse(event.data);
                this.emit('message', message);     // Generic handler
                this.emit(message.type, message);  // Type-specific handler
            };

            this.ws.onclose = () => {
                this.attemptReconnect();  // Auto-reconnect on disconnect
            };
        });
    }

    // Send user query to backend
    sendUserQuery(text) {
        this.send('user_query', { text });
    }

    // Event emitter pattern
    on(event, callback) {
        if (!this.listeners[event]) this.listeners[event] = [];
        this.listeners[event].push(callback);
    }
}
```

### 6.2 Speech-to-Text (`speechToText.js`)

Uses the browser's native Web Speech API for speech recognition:

```javascript
class SpeechToTextHandler {
    constructor() {
        const SpeechRecognition = window.SpeechRecognition
                               || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();

        // IMPORTANT: Single utterance mode (not continuous)
        this.recognition.continuous = false;
        this.recognition.interimResults = true;  // Show live text
        this.recognition.lang = 'en-US';

        // Suspension flag - prevents input during agent responses
        this.isSuspended = false;
    }

    // When recognition gets a result
    this.recognition.onresult = (event) => {
        if (this.isSuspended) return;  // Ignore if agents are talking

        for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
                this.emit('result', transcript.trim());  // Send final text
            } else {
                this.emit('interim', transcript);  // Show live preview
            }
        }
    };
}
```

**Why suspension?** Without it, the browser's microphone would pick up the TTS audio output and create an infinite loop (agent speaks → mic picks it up → sends as new query → agent speaks again).

### 6.3 Text-to-Speech (`textToSpeech.js`)

Speaks agent responses with **different voices** for Atlas and Cipher:

```javascript
class TextToSpeechHandler {
    constructor() {
        this.synth = window.speechSynthesis;
        this.queue = [];  // Queue for sequential playback

        this.voiceConfigs = {
            general: {  // Atlas
                pitch: 1.15,   // Higher pitch
                rate: 1.0,     // Normal speed
            },
            secret: {   // Cipher
                pitch: 0.85,   // Lower pitch
                rate: 0.88,    // Slightly slower
            }
        };
    }

    speak(text, agentType = 'general') {
        // Add to queue - ensures Atlas and Cipher speak sequentially
        this.queue.push({ text, agentType });
        if (!this.isSpeaking) this.processQueue();
    }
}
```

### 6.4 Main App Controller (`app.js`)

Ties everything together with a state machine approach:

```javascript
class A2AVoiceApp {
    constructor() {
        this.isProcessing = false;    // Lock: true from input to conversation end
        this.isWaitingForInput = false; // True only when listening
    }

    // Handle events from backend
    handleServerMessage(message) {
        switch (message.type) {
            case 'agent_thinking':
                this.showThinking(message.agent);    // Show "..." dots
                break;
            case 'agent_response':
                this.removeThinking();
                this.addMessage(message.agent, message.text);  // Add to chat
                this.tts.speak(message.text, message.agent);   // Speak aloud
                break;
            case 'agent_consulting':
                this.addConsultingMessage();  // "Atlas delegating to Cipher..."
                break;
            case 'conversation_end':
                this.waitForTTSComplete();   // Unlock after TTS finishes
                break;
        }
    }
}
```

---

## 7. Communication Flow

### Event Types (Backend to Frontend)

| Event | When | Data |
|-------|------|------|
| `agent_thinking` | Agent starts processing | `{ agent: "general" or "secret" }` |
| `agent_response` | Agent has a response | `{ agent: "...", text: "..." }` |
| `agent_consulting` | Atlas delegates to Cipher | `{ from_agent: "general", to_agent: "secret" }` |
| `conversation_end` | All agents done | `{}` |
| `system` | System messages | `{ text: "..." }` |

### Message Types (Frontend to Backend)

| Message | When | Data |
|---------|------|------|
| `user_query` | User finishes speaking | `{ text: "user's question" }` |
| `reset` | User clicks Reset | `{}` |

### Delegation Flow Timeline

```
Time  Event                        UI Update
─────────────────────────────────────────────────────────
 0ms  user_query sent              User message in chat
 100  agent_thinking (general)     Atlas thinking dots ...
 500  agent_response (general)     Atlas: "Let me consult Cipher..."
 600  agent_consulting             "Atlas delegating to Cipher..."
 700  agent_thinking (secret)      Cipher thinking dots ...
1500  agent_response (secret)      Cipher: detailed research response
1600  agent_thinking (general)     Atlas thinking dots ...
2500  agent_response (general)     Atlas: final synthesized response
2600  conversation_end             Unlock input for next question
```

---

## 8. Key Concepts Explained

### 8.1 Async Generators (Python)

```python
async def process_query(self, user_message) -> AsyncGenerator:
    yield {"type": "agent_thinking"}    # Sent immediately
    response = await self.llm.generate(...)  # Waits for LLM
    yield {"type": "agent_response", "text": response}  # Sent after LLM responds
```

An `async generator` is a function that can **pause execution and return intermediate values**. Each `yield` sends a value to the caller, then the function resumes from that point. Combined with `async/await`, it can pause for I/O (like LLM API calls) without blocking.

### 8.2 Event-Driven Architecture

Both the frontend and backend use an **event emitter pattern**:

```javascript
// Register a handler
client.on('agent_response', (msg) => { /* handle it */ });

// Emit an event
client.emit('agent_response', { text: "Hello" });
```

This decouples **producers** (things that generate events) from **consumers** (things that react to events). You can add new handlers without modifying the event source.

### 8.3 WebSocket vs REST

| Feature | REST | WebSocket |
|---------|------|-----------|
| Connection | New connection per request | Persistent connection |
| Direction | Client-to-server only | Bidirectional |
| Server push | Not possible | Yes |
| Real-time | Polling required | Native |
| Use case | CRUD operations | Live streaming, chat |

### 8.4 Trigger-Based Routing

```python
# Simple but effective pattern
def needs_secret_agent(self, message: str) -> bool:
    message_lower = message.lower()
    return any(trigger in message_lower for trigger in self.secret_triggers)
```

This checks if any keyword from the trigger list appears in the user's message. In production A2A systems, this would be replaced with:
- **LLM-based intent classification**
- **Semantic similarity matching**
- **Agent capability matching via Agent Cards**

---

## 9. How to Extend This Project

### Add a New Specialist Agent

1. Create `backend/agents/new_agent.py`:
```python
from .base_agent import BaseAgent
from llm_providers import GroqProvider

class NewAgent(BaseAgent):
    def __init__(self):
        super().__init__(name="NewAgent", description="Your description")
        self.llm = GroqProvider()

    async def process_message(self, message: str) -> str:
        # Your logic here
        pass

    def can_handle(self, message: str) -> bool:
        # Your routing logic
        pass
```

2. Add triggers in `config.py`:
```python
"new_topic": {
    "triggers": ["keyword1", "keyword2"],
    "response": "Your knowledge base data..."
}
```

3. Register in `orchestrator.py` and update the frontend with the new agent's name/color.

### Add a New Knowledge Topic

Just add a new entry to `SECRETS_DATABASE` in `config.py`:

```python
"machine_learning": {
    "triggers": ["machine learning", "ml", "neural network", "deep learning"],
    "response": "Your research data about ML..."
}
```

No other code changes needed - the trigger system picks it up automatically.

### Switch LLM Provider

Create a new provider in `backend/llm_providers/`:

```python
class OpenAIProvider:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

    async def generate(self, messages, system_prompt) -> str:
        response = self.client.chat.completions.create(
            model="gpt-4",
            messages=[{"role": "system", "content": system_prompt}] + messages
        )
        return response.choices[0].message.content
```

Then swap `GroqProvider()` with `OpenAIProvider()` in the agent files.

---

**Built for KVGAI Tech Bits Bootcamp | BITS Pilani**
