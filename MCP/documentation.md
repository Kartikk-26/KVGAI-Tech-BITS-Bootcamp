# MCP (Model Context Protocol) - Algorithm Visualizer

## Complete Project Documentation for KVGAI Tech Bits Bootcamp

---

## What is MCP?

**Model Context Protocol (MCP)** is an open standard developed by Anthropic that allows AI models to securely connect to external tools, data sources, and services. Think of it as a **universal adapter** between AI and the outside world.

### Key Concepts

| Concept | Description |
|---------|-------------|
| **MCP Server** | Exposes tools/resources that AI can use |
| **MCP Client** | Connects to MCP servers and calls their tools |
| **Tools** | Functions the MCP server makes available (like API endpoints) |
| **Transport** | Communication layer (stdio, SSE, HTTP) |

### Why MCP Matters

Without MCP, every AI app needs custom integrations. With MCP:
- AI can discover and use tools dynamically
- Standardized protocol means any MCP client works with any MCP server
- Claude Desktop, IDEs, and custom apps can all connect to the same MCP servers

---

## Project Architecture

```
User (Browser)
     |
     v
[React Frontend]  <-- Port 5173 (Vite)
     |
     | HTTP (REST API)
     v
[Express Backend]  <-- Port 3006 (MCP Client + Groq LLM)
     |
     | stdio (Model Context Protocol)
     v
[MCP Server]  <-- Spawned as child process
     |
     v
[Algorithm Generators]  <-- 6 modules, 22+ algorithms
```

### Three-Layer Architecture

1. **MCP Server** (`mcp-server/`) - Exposes 3 tools for algorithm visualization
2. **Backend** (`backend/`) - Acts as MCP Client, uses Groq LLM for natural language understanding
3. **Frontend** (`frontend/`) - React chat UI with interactive algorithm visualization canvas

---

## Layer 1: MCP Server (`mcp-server/`)

The MCP Server is the core of this project. It uses the official `@modelcontextprotocol/sdk` to expose tools that any MCP-compatible client can call.

### Server Initialization

```javascript
// mcp-server/index.js
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "algo-visualizer",
  version: "1.0.0",
});
```

**Key Points:**
- `McpServer` - Creates an MCP-compliant server instance
- `StdioServerTransport` - Uses stdin/stdout for communication (the backend spawns this as a child process)
- `z` (Zod) - Schema validation for tool parameters

### Tools Exposed

#### Tool 1: `list_algorithms`
Lists all available algorithm categories and their algorithms.

```javascript
server.tool(
  "list_algorithms",
  "List all available algorithm categories and their algorithms.",
  {},  // No parameters needed
  async () => {
    const result = Object.entries(ALGORITHM_CATEGORIES).map(([key, category]) => ({
      category: key,
      name: category.name,
      description: category.description,
      algorithms: category.algorithms
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
    };
  }
);
```

#### Tool 2: `get_algorithm_info`
Returns detailed info about a specific algorithm (time/space complexity, use cases).

```javascript
server.tool(
  "get_algorithm_info",
  "Get detailed information about a specific algorithm...",
  {
    algorithm: z.string().describe("The algorithm name (e.g., 'bubble_sort')")
  },
  async ({ algorithm }) => {
    const info = getAlgorithmInfo(algorithm);
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }]
    };
  }
);
```

#### Tool 3: `visualize_algorithm`
Generates step-by-step visualization data for any supported algorithm.

```javascript
server.tool(
  "visualize_algorithm",
  "Generate a step-by-step visualization for an algorithm.",
  {
    algorithm: z.string().describe("The algorithm to visualize"),
    input_data: z.string().optional().describe("Custom input data as JSON string"),
    options: z.object({
      max_steps: z.number().optional(),
      show_variables: z.boolean().optional()
    }).optional()
  },
  async ({ algorithm, input_data, options }) => {
    const visualization = generateVisualization(algorithm, parsedInput, options);
    return {
      content: [{ type: "text", text: JSON.stringify(visualization, null, 2) }]
    };
  }
);
```

### Algorithm Categories (22+ Algorithms)

| Category | Algorithms |
|----------|-----------|
| **Sorting** | bubble_sort, selection_sort, insertion_sort, merge_sort, quick_sort, heap_sort |
| **Searching** | linear_search, binary_search, jump_search, interpolation_search |
| **Dynamic Programming** | fibonacci, knapsack, lcs, lis, coin_change, edit_distance, matrix_chain |
| **Array Techniques** | two_pointers, sliding_window, kadane, prefix_sum, dutch_flag |
| **Tree** | inorder, preorder, postorder, level_order, bst_insert, bst_search |
| **Graph** | bfs, dfs, dijkstra, bellman_ford, kruskal, prim |

### Algorithm Generator Modules

Each category has its own generator file in `mcp-server/algorithms/`:

```
mcp-server/algorithms/
  sorting.js      -> generateSortingVisualization()
  searching.js    -> generateSearchingVisualization()
  dp.js           -> generateDPVisualization()
  array.js        -> generateArrayVisualization()
  tree.js         -> generateTreeVisualization()
  graph.js        -> generateGraphVisualization()
```

Each generator returns a visualization object with:
- `title` - Algorithm name
- `description` - What it does
- `type` - Visualization type (array, dp, tree, graph, matrix)
- `algorithm` - Algorithm identifier
- `complexity` - Time and space complexity
- `data` - Initial data state
- `steps[]` - Array of step objects with `state`, `highlights`, `description`, `variables`

### Starting the MCP Server

The server uses stdio transport, meaning it communicates through stdin/stdout:

```javascript
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Algorithm Visualizer MCP Server running on stdio");
}
```

**Note:** `console.error` is used for logging because `console.log` would interfere with the stdio protocol.

---

## Layer 2: Backend (`backend/`)

The backend serves two roles:
1. **MCP Client** - Connects to the MCP server and calls its tools
2. **REST API** - Exposes HTTP endpoints for the frontend

### MCP Client Connection

```javascript
// backend/src/index.js
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function initializeMCPClient() {
  const mcpServerPath = path.resolve(__dirname, "../../mcp-server/index.js");

  // Create transport that spawns the MCP server as a child process
  mcpTransport = new StdioClientTransport({
    command: "node",
    args: [mcpServerPath],
  });

  // Create MCP client
  mcpClient = new Client({
    name: "algo-visualizer-client",
    version: "1.0.0",
  }, {
    capabilities: {}
  });

  // Connect to MCP server
  await mcpClient.connect(mcpTransport);

  // Discover available tools
  const tools = await mcpClient.listTools();
  console.log("Available MCP Tools:", tools.tools.map(t => t.name));
}
```

**This is the real MCP in action:**
- `StdioClientTransport` spawns the MCP server as a child process
- Communication happens via stdin/stdout (stdio transport)
- `mcpClient.listTools()` discovers what tools the server exposes
- `mcpClient.callTool()` invokes a specific tool

### Calling MCP Tools

```javascript
async function callMCPTool(toolName, args) {
  const result = await mcpClient.callTool({
    name: toolName,
    arguments: args
  });

  // Parse the text content from the result
  const textContent = result.content.find(c => c.type === "text");
  if (textContent) {
    return JSON.parse(textContent.text);
  }
  return result;
}
```

### Groq LLM Integration

The backend uses Groq (Llama 3.1 8B) to understand natural language and decide which MCP tool to call:

```javascript
import Groq from "groq-sdk";

async function processWithGroq(message) {
  const client = getGroqClient();

  const completion = await client.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: message }
    ],
    temperature: 0.1,
    max_tokens: 500,
  });

  return JSON.parse(completion.choices[0]?.message?.content);
}
```

The system prompt instructs the LLM to respond with JSON specifying which tool to call:

```json
{
  "thinking": "User wants to see bubble sort visualization",
  "action": "visualize_algorithm",
  "tool_args": { "algorithm": "bubble_sort" },
  "response": "Here's the bubble sort visualization!"
}
```

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check (MCP status, Groq status) |
| `/api/tools` | GET | List available MCP tools |
| `/api/algorithms` | GET | List all algorithms (calls `list_algorithms` MCP tool) |
| `/api/chat` | POST | Main endpoint - LLM processes message, calls MCP tools |
| `/api/visualize` | POST | Direct visualization (bypasses LLM, for testing) |

### The Chat Flow (POST /api/chat)

```
User Message: "Show me bubble sort"
         |
         v
Step 1: Groq LLM analyzes intent
         -> { action: "visualize_algorithm", tool_args: { algorithm: "bubble_sort" } }
         |
         v
Step 2: Backend calls MCP tool
         -> mcpClient.callTool("visualize_algorithm", { algorithm: "bubble_sort" })
         |
         v
Step 3: MCP Server generates visualization
         -> Returns step-by-step data with states, highlights, descriptions
         |
         v
Step 4: Backend returns combined response to frontend
         -> { response, thinking, action, visualization }
```

---

## Layer 3: Frontend (`frontend/`)

### Tech Stack
- **React 19** with hooks
- **Vite 7** for bundling
- **Tailwind CSS 4** for styling

### Component Structure

```
frontend/src/
  App.jsx                          -> Root component (split layout)
  App.css                          -> Animations
  hooks/
    useVisualizer.js               -> API calls, state management
  components/
    MCPStatus.jsx                  -> MCP connection indicator
    Chat/
      ChatContainer.jsx            -> Chat messages + example buttons
      ChatInput.jsx                -> Message input form
    Canvas/
      AlgoCanvas.jsx               -> Algorithm visualization canvas
        ArrayVisualizer             -> Bar chart for sorting/searching
        DPVisualizer                -> Table cells for DP
        MatrixVisualizer            -> Grid for matrix problems
        GraphVisualizer             -> SVG nodes/edges for graphs/trees
```

### useVisualizer Hook

The custom hook manages all state and API communication:

```javascript
// hooks/useVisualizer.js
const API_URL = 'http://localhost:3006';

export default function useVisualizer() {
  const [messages, setMessages] = useState([]);
  const [visualization, setVisualization] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const [mcpStatus, setMcpStatus] = useState({ connected: false, tools: [] });

  // Check MCP connection on mount
  useEffect(() => { checkMCPStatus(); }, []);

  const sendMessage = async (content) => {
    setProcessingStage('Analyzing request with Groq LLM...');
    // ... calls POST /api/chat
    setProcessingStage('Calling MCP tools...');
    // ... receives response
    setProcessingStage('Rendering visualization...');
    // ... sets visualization state
  };
}
```

### Processing Stages (shown to user)

1. "Analyzing request with Groq LLM..."
2. "Calling MCP tools..."
3. "Processing visualization data..."
4. "Rendering visualization..."

### AlgoCanvas - Visualization Controls

The canvas provides interactive controls:
- **Play/Pause** - Auto-advance through algorithm steps
- **Step Forward/Back** - Manual step navigation
- **Reset** - Jump to step 1
- **Speed Control** - 0.5x, 1x, 2x, 4x speeds
- **Scrubber** - Drag to any step
- **Legend** - Yellow (active), Purple (reference), Green (complete)

### Four Visualizer Types

1. **ArrayVisualizer** - Bar charts with color-coded highlights (sorting, searching, array techniques)
2. **DPVisualizer** - Grid of cells showing DP table values (fibonacci, knapsack, LCS)
3. **MatrixVisualizer** - 2D grid for matrix-based algorithms
4. **GraphVisualizer** - SVG with nodes and edges for graph/tree algorithms

---

## Data Flow Summary

```
1. User types "Show me bubble sort" in chat
2. Frontend sends POST /api/chat { message: "Show me bubble sort" }
3. Backend sends message to Groq LLM with system prompt
4. Groq returns: { action: "visualize_algorithm", tool_args: { algorithm: "bubble_sort" } }
5. Backend calls mcpClient.callTool("visualize_algorithm", { algorithm: "bubble_sort" })
6. MCP Server runs generateSortingVisualization("bubble_sort")
7. Returns step-by-step visualization with states, highlights, descriptions
8. Backend sends full response to frontend
9. Frontend renders chat message + triggers AlgoCanvas with visualization data
10. User can play/pause/step through the algorithm animation
```

---

## File Structure

```
MCP/
  backend/
    src/
      index.js          -> Express server + MCP Client + Groq LLM
    package.json        -> Dependencies
    .env                -> GROQ_API_KEY, PORT, MCP_SERVER_PATH
  mcp-server/
    index.js            -> MCP Server with 3 tools
    algorithms/
      sorting.js        -> Bubble, Selection, Insertion, Merge, Quick, Heap
      searching.js      -> Linear, Binary, Jump, Interpolation
      dp.js             -> Fibonacci, Knapsack, LCS, LIS, Coin Change
      array.js          -> Two Pointers, Sliding Window, Kadane
      tree.js           -> Inorder, Preorder, Postorder, Level Order
      graph.js          -> BFS, DFS, Dijkstra, Bellman-Ford
    package.json        -> Dependencies
  frontend/
    src/
      App.jsx           -> Root component
      App.css           -> Animations
      hooks/
        useVisualizer.js -> API hook
      components/
        MCPStatus.jsx   -> Connection status
        Chat/
          ChatContainer.jsx -> Messages
          ChatInput.jsx     -> Input
        Canvas/
          AlgoCanvas.jsx    -> Visualization canvas + sub-visualizers
    package.json        -> Dependencies
```

---

## Key Dependencies

### MCP Server
| Package | Purpose |
|---------|---------|
| `@modelcontextprotocol/sdk` | Official MCP SDK for creating servers |
| `zod` | Schema validation for tool parameters |

### Backend
| Package | Purpose |
|---------|---------|
| `@modelcontextprotocol/sdk` | MCP Client SDK |
| `express` | HTTP server framework |
| `groq-sdk` | Groq LLM API client |
| `cors` | Cross-origin resource sharing |
| `dotenv` | Environment variables |
| `zod` | Schema validation |

### Frontend
| Package | Purpose |
|---------|---------|
| `react` | UI framework |
| `react-dom` | DOM rendering |
| `vite` | Build tool and dev server |
| `tailwindcss` | Utility-first CSS framework |

---

## MCP vs Regular API - Why This Matters

| Feature | Regular REST API | MCP |
|---------|-----------------|-----|
| Tool Discovery | Manual docs reading | `listTools()` auto-discovers |
| Schema Validation | Custom validation | Built-in with Zod schemas |
| AI Integration | Custom prompt engineering | Standardized tool descriptions |
| Reusability | App-specific | Any MCP client can connect |
| Transport | HTTP only | stdio, SSE, HTTP, WebSocket |

This project demonstrates that the **same MCP server** could be used by:
- Our custom Express backend (this project)
- Claude Desktop
- VS Code with MCP extension
- Any other MCP-compatible client

---

## Example Queries to Try

| Query | What Happens |
|-------|-------------|
| "Show me bubble sort" | Visualizes bubble sort with bar chart |
| "How does binary search work?" | Visualizes binary search on sorted array |
| "Fibonacci using DP" | Shows DP table filling step by step |
| "BFS graph traversal" | Visualizes BFS on a graph with nodes/edges |
| "Two pointers technique" | Shows two pointer approach on array |
| "Kadane's algorithm" | Visualizes max subarray finding |
| "What algorithms do you support?" | Lists all 22+ algorithms |
| "Dijkstra shortest path" | Shows shortest path calculation on weighted graph |
