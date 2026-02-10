# MCP Algorithm Visualizer

An interactive algorithm visualization app built with the **Model Context Protocol (MCP)** - the open standard for connecting AI models to external tools.

## What This Project Demonstrates

- **Real MCP Server** exposing 3 tools for algorithm visualization
- **MCP Client** (Express backend) connecting via stdio transport
- **Groq LLM** (Llama 3.1 8B) for natural language understanding
- **React frontend** with interactive step-by-step algorithm animations

## Architecture

```
Browser -> React Frontend (5173) -> Express Backend (3006) -> MCP Server (stdio)
                                    + Groq LLM                + Algorithm Generators
```

## Supported Algorithms (22+)

| Category | Algorithms |
|----------|-----------|
| Sorting | Bubble, Selection, Insertion, Merge, Quick, Heap |
| Searching | Linear, Binary, Jump, Interpolation |
| Dynamic Programming | Fibonacci, Knapsack, LCS, LIS, Coin Change |
| Array Techniques | Two Pointers, Sliding Window, Kadane |
| Tree | Inorder, Preorder, Postorder, Level Order |
| Graph | BFS, DFS, Dijkstra, Bellman-Ford |

## Quick Start

```bash
# 1. Install dependencies
cd mcp-server && npm install
cd ../backend && npm install
cd ../frontend && npm install

# 2. Configure API key
# Edit backend/.env -> set GROQ_API_KEY=gsk_YOUR_KEY

# 3. Start backend (auto-spawns MCP server)
cd backend && npm run dev

# 4. Start frontend (new terminal)
cd frontend && npm run dev

# 5. Open http://localhost:5173
```

## MCP Tools

| Tool | Description |
|------|-------------|
| `list_algorithms` | Lists all algorithm categories |
| `get_algorithm_info` | Returns complexity and details for an algorithm |
| `visualize_algorithm` | Generates step-by-step visualization data |

## Tech Stack

- **MCP Server:** @modelcontextprotocol/sdk, Zod
- **Backend:** Express 5, Groq SDK, MCP Client SDK
- **Frontend:** React 19, Vite 7, Tailwind CSS 4

## Documentation

- [documentation.md](./documentation.md) - Complete project documentation with code snippets
- [instructions.md](./instructions.md) - Step-by-step setup and testing guide
