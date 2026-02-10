# MCP Algorithm Visualizer - Setup Instructions

## Step-by-Step Guide to Run This Project Locally

---

## Prerequisites

Before starting, make sure you have these installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for cloning)
- **A code editor** (VS Code recommended)

Verify installation:
```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

---

## Project Structure Overview

```
MCP/
  mcp-server/     <- MCP Server (exposes tools via stdio)
  backend/        <- Express Server (MCP Client + Groq LLM)
  frontend/       <- React App (Chat UI + Visualization)
```

You need to install dependencies and start servers in a specific order.

---

## Step 1: Get the Groq API Key (Free)

1. Go to [console.groq.com](https://console.groq.com/)
2. Sign up / Log in (free tier available)
3. Navigate to **API Keys** section
4. Click **Create API Key**
5. Copy the key (starts with `gsk_...`)

---

## Step 2: Configure Environment Variables

1. Navigate to the `backend/` folder
2. Open (or create) the `.env` file:

```
GROQ_API_KEY=gsk_YOUR_API_KEY_HERE
PORT=3006
MCP_SERVER_PATH=../mcp-server/index.js
```

3. Replace `gsk_YOUR_API_KEY_HERE` with your actual Groq API key

---

## Step 3: Install Dependencies

Open a terminal and install dependencies for all three parts:

### MCP Server
```bash
cd MCP/mcp-server
npm install
```

### Backend
```bash
cd MCP/backend
npm install
```

### Frontend
```bash
cd MCP/frontend
npm install
```

---

## Step 4: Start the Backend Server

The backend automatically spawns the MCP Server as a child process, so you only need to start the backend.

```bash
cd MCP/backend
npm run dev
```

You should see:
```
Starting MCP Server at: .../mcp-server/index.js
Connected to MCP Server!
Available MCP Tools: [ 'list_algorithms', 'get_algorithm_info', 'visualize_algorithm' ]

Backend server running on http://localhost:3006
Connected to MCP Server
Using Groq LLM for natural language processing

Available endpoints:
  GET  /health       - Health check
  GET  /api/tools    - List MCP tools
  GET  /api/algorithms - List available algorithms
  POST /api/chat     - Chat with LLM + MCP
  POST /api/visualize - Direct visualization
```

**Keep this terminal running.**

---

## Step 5: Start the Frontend

Open a **new terminal** and run:

```bash
cd MCP/frontend
npm run dev
```

You should see:
```
VITE v7.x.x ready in xxx ms
  -> Local: http://localhost:5173/
```

**Keep this terminal running too.**

---

## Step 6: Open the App

1. Open your browser and go to: **http://localhost:5173**
2. You should see:
   - Green dot next to "MCP Server: Connected"
   - Three tool badges: `list_algorithms`, `get_algorithm_info`, `visualize_algorithm`
   - Chat interface with example queries

---

## Step 7: Test the App

### Test 1: List Algorithms
Type: **"What algorithms do you support?"**
Expected: Bot responds with a list of all algorithm categories

### Test 2: Sorting Visualization
Type: **"Show me bubble sort"**
Expected:
- Chat shows response with thinking process
- Right panel opens with bar chart visualization
- Play/Pause controls appear at the bottom
- Click Play to see the sorting animation step by step

### Test 3: Graph Visualization
Type: **"BFS graph traversal"**
Expected:
- SVG graph with nodes and edges appears
- Nodes light up as BFS explores them

### Test 4: Dynamic Programming
Type: **"Fibonacci using DP"**
Expected:
- DP table cells appear
- Cells fill up step by step showing memoization

### Test 5: Array Technique
Type: **"Two pointers technique"**
Expected:
- Array with two highlighted pointer positions
- Pointers move through the array step by step

---

## Step 8: Verify MCP Connection

To confirm MCP is working, visit these URLs in your browser:

### Health Check
```
http://localhost:3006/health
```
Expected response:
```json
{
  "status": "ok",
  "mcpConnected": true,
  "groqConfigured": true
}
```

### List MCP Tools
```
http://localhost:3006/api/tools
```
Expected: Array of 3 tool objects with names, descriptions, and input schemas

### List Algorithms
```
http://localhost:3006/api/algorithms
```
Expected: Array of 6 categories with their algorithms

---

## Visualization Controls Guide

When a visualization appears in the right panel:

| Control | Action |
|---------|--------|
| Play Button (green) | Auto-advance through steps |
| Pause Button (yellow) | Stop auto-advance |
| Left Arrow | Go to previous step |
| Right Arrow | Go to next step |
| Reset Button | Jump back to step 1 |
| Scrubber Bar | Drag to jump to any step |
| Speed Dropdown | Choose 0.5x, 1x, 2x, or 4x speed |

### Color Legend
- **Yellow** - Currently active/being compared
- **Purple** - Reference/secondary element
- **Green** - Sorted/completed

---

## Common Issues & Troubleshooting

### Issue: "MCP Server: Disconnected" (red dot)
**Cause:** Backend is not running or failed to start
**Fix:**
1. Check if the backend terminal shows errors
2. Make sure the `MCP_SERVER_PATH` in `.env` points to the correct path
3. Restart the backend: `npm run dev`

### Issue: "Failed to parse LLM response as JSON"
**Cause:** Groq API returned unexpected format
**Fix:**
1. Check your `GROQ_API_KEY` in `.env`
2. Visit https://console.groq.com/ to verify your key is active
3. Try a simpler query like "bubble sort"

### Issue: Frontend shows blank page
**Cause:** Frontend can't connect to backend
**Fix:**
1. Make sure backend is running on port 3006
2. Check browser console for CORS errors
3. The frontend expects the backend at `http://localhost:3006`

### Issue: "Cannot find module" errors
**Cause:** Dependencies not installed
**Fix:** Run `npm install` in the affected folder (mcp-server/, backend/, or frontend/)

### Issue: Port already in use
**Cause:** Another process is using port 3006 or 5173
**Fix:**
```bash
# Find what's using the port (Windows)
netstat -ano | findstr :3006

# Kill the process
taskkill /PID <PID> /F
```

### Issue: MCP Server not spawning
**Cause:** Path resolution issue
**Fix:** Check that `mcp-server/index.js` exists relative to `backend/src/index.js`. The backend resolves it as `../../mcp-server/index.js` from `backend/src/`.

---

## Direct API Testing (Without Frontend)

You can test the backend API directly using curl or Postman:

### Chat Endpoint
```bash
curl -X POST http://localhost:3006/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Show me bubble sort"}'
```

### Direct Visualization (bypasses LLM)
```bash
curl -X POST http://localhost:3006/api/visualize \
  -H "Content-Type: application/json" \
  -d '{"algorithm": "bubble_sort"}'
```

### Custom Input Data
```bash
curl -X POST http://localhost:3006/api/visualize \
  -H "Content-Type: application/json" \
  -d '{"algorithm": "bubble_sort", "input_data": [9, 3, 7, 1, 5]}'
```

---

## Understanding the MCP Flow

When you type a message, here's what happens step by step:

```
Step 1: Frontend sends POST /api/chat with your message
Step 2: Backend sends your message to Groq LLM (Llama 3.1 8B)
Step 3: LLM understands intent and returns JSON:
        { action: "visualize_algorithm", tool_args: { algorithm: "bubble_sort" } }
Step 4: Backend calls mcpClient.callTool("visualize_algorithm", {...})
Step 5: MCP Server (child process) runs the algorithm generator
Step 6: Returns visualization data with steps, highlights, descriptions
Step 7: Backend sends everything back to frontend
Step 8: Frontend renders chat message + opens visualization canvas
Step 9: You can play/pause/step through the animation
```

---

## Stopping the Servers

To stop the servers, press `Ctrl+C` in each terminal window.

The backend handles graceful shutdown - it will close the MCP connection:

```javascript
process.on("SIGINT", async () => {
  console.log("\nShutting down...");
  if (mcpClient) {
    await mcpClient.close();
  }
  process.exit(0);
});
```

---

## Next Steps for Learning

1. **Read `mcp-server/index.js`** - Understand how MCP tools are defined
2. **Read `backend/src/index.js`** - See how MCP Client connects and calls tools
3. **Try adding a new algorithm** - Add to a generator file and update the categories
4. **Connect to Claude Desktop** - The same MCP server can be used with Claude Desktop by adding it to `claude_desktop_config.json`
