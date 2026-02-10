/**
 * Backend Server with Groq LLM + MCP Client
 *
 * This server:
 * 1. Spawns the MCP server as a child process
 * 2. Connects to it as an MCP client
 * 3. Uses Groq LLM to understand user requests
 * 4. Calls MCP tools based on LLM decisions
 * 5. Returns visualization data to frontend
 */

import "dotenv/config";
import express from "express";
import cors from "cors";
import { spawn } from "child_process";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import Groq from "groq-sdk";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Groq client (lazy initialization)
let groq = null;
function getGroqClient() {
  if (!groq) {
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groq;
}

// MCP Client instance
let mcpClient = null;
let mcpTransport = null;

// Initialize MCP Client and connect to MCP Server
async function initializeMCPClient() {
  const mcpServerPath = path.resolve(__dirname, "../../mcp-server/index.js");

  console.log("Starting MCP Server at:", mcpServerPath);

  // Create transport that spawns the MCP server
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
  console.log("Connected to MCP Server!");

  // List available tools
  const tools = await mcpClient.listTools();
  console.log("Available MCP Tools:", tools.tools.map(t => t.name));

  return tools.tools;
}

// Call an MCP tool
async function callMCPTool(toolName, args) {
  if (!mcpClient) {
    throw new Error("MCP Client not initialized");
  }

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

// System prompt for Groq LLM
const SYSTEM_PROMPT = `You are an algorithm visualization assistant. You have access to MCP (Model Context Protocol) tools to generate algorithm visualizations.

Available MCP Tools:
1. list_algorithms - List all available algorithm categories
2. get_algorithm_info - Get detailed info about a specific algorithm (tool_args MUST include "algorithm" key)
3. visualize_algorithm - Generate step-by-step visualization for an algorithm (tool_args MUST include "algorithm" key)

CRITICAL RULES:
- When a user mentions ANY algorithm by name, ALWAYS use "visualize_algorithm" to show the visualization.
- ONLY use "get_algorithm_info" if the user explicitly asks for complexity or info WITHOUT wanting a visualization.
- ONLY use "list_algorithms" if the user asks what algorithms are available.
- ONLY use "respond" for greetings or non-algorithm questions.
- tool_args MUST ALWAYS contain the "algorithm" key when action is "visualize_algorithm" or "get_algorithm_info". NEVER leave tool_args empty for these actions.

IMPORTANT: You must respond with a JSON object in this exact format:
{
  "thinking": "Your reasoning about what the user wants",
  "action": "tool_name or respond",
  "tool_args": { "algorithm": "algorithm_name_in_snake_case" },
  "response": "Your message to the user"
}

Examples:
- User: "Show me bubble sort" -> action: "visualize_algorithm", tool_args: {"algorithm": "bubble_sort"}
- User: "How does fibonacci work?" -> action: "visualize_algorithm", tool_args: {"algorithm": "fibonacci"}
- User: "Kadane's algorithm" -> action: "visualize_algorithm", tool_args: {"algorithm": "kadane"}
- User: "BFS graph traversal" -> action: "visualize_algorithm", tool_args: {"algorithm": "bfs"}
- User: "DFS" -> action: "visualize_algorithm", tool_args: {"algorithm": "dfs"}
- User: "What algorithms do you support?" -> action: "list_algorithms", tool_args: {}
- User: "Hello" -> action: "respond", tool_args: null, response: "Hello! I can visualize algorithms for you..."

Algorithm name mappings (user input -> tool_args.algorithm value):
- bubble sort -> bubble_sort
- selection sort -> selection_sort
- insertion sort -> insertion_sort
- merge sort -> merge_sort
- quick sort -> quick_sort
- binary search -> binary_search
- linear search -> linear_search
- fibonacci -> fibonacci
- knapsack -> knapsack
- lcs, longest common subsequence -> lcs
- lis, longest increasing subsequence -> lis
- coin change -> coin_change
- two pointers, two pointer -> two_pointers
- sliding window -> sliding_window
- kadane, kadane's algorithm, max subarray -> kadane
- bfs, breadth first search, bfs graph traversal -> bfs
- dfs, depth first search, dfs graph traversal -> dfs
- dijkstra, shortest path -> dijkstra
- inorder, in order -> inorder
- preorder, pre order -> preorder
- postorder, post order -> postorder
- level order -> level_order

ALWAYS respond with valid JSON only. No markdown, no code blocks.`;

// Process user message with Groq LLM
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

  const responseText = completion.choices[0]?.message?.content || "";

  try {
    // Try to parse JSON response
    const parsed = JSON.parse(responseText);
    return parsed;
  } catch (e) {
    // If parsing fails, try to extract JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse LLM response as JSON");
  }
}

// API Routes

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    mcpConnected: !!mcpClient,
    groqConfigured: !!process.env.GROQ_API_KEY
  });
});

// List available MCP tools
app.get("/api/tools", async (req, res) => {
  try {
    const tools = await mcpClient.listTools();
    res.json(tools.tools);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// List available algorithms (calls MCP tool directly)
app.get("/api/algorithms", async (req, res) => {
  try {
    const result = await callMCPTool("list_algorithms", {});
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Main chat endpoint - processes user message with LLM + MCP
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    console.log("User message:", message);

    // Step 1: Process with Groq LLM to understand intent
    const llmResponse = await processWithGroq(message);
    console.log("LLM Response:", llmResponse);

    // Step 2: Execute MCP tool if needed
    let visualization = null;
    let algorithmInfo = null;
    let algorithmList = null;

    if (llmResponse.action === "visualize_algorithm" && llmResponse.tool_args) {
      console.log("Calling MCP tool: visualize_algorithm with", llmResponse.tool_args);
      visualization = await callMCPTool("visualize_algorithm", llmResponse.tool_args);
    } else if (llmResponse.action === "get_algorithm_info" && llmResponse.tool_args) {
      console.log("Calling MCP tool: get_algorithm_info with", llmResponse.tool_args);
      algorithmInfo = await callMCPTool("get_algorithm_info", llmResponse.tool_args);
    } else if (llmResponse.action === "list_algorithms") {
      console.log("Calling MCP tool: list_algorithms");
      algorithmList = await callMCPTool("list_algorithms", {});
    }

    // Step 3: Return response
    res.json({
      thinking: llmResponse.thinking,
      response: llmResponse.response || "Here's the visualization!",
      action: llmResponse.action,
      visualization,
      algorithmInfo,
      algorithmList
    });

  } catch (error) {
    console.error("Error processing chat:", error);
    res.status(500).json({
      error: error.message,
      response: "Sorry, something went wrong. Please try again."
    });
  }
});

// Direct visualization endpoint (bypasses LLM for testing)
app.post("/api/visualize", async (req, res) => {
  try {
    const { algorithm, input_data, options } = req.body;

    const result = await callMCPTool("visualize_algorithm", {
      algorithm,
      input_data: input_data ? JSON.stringify(input_data) : undefined,
      options
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 3006;

async function start() {
  try {
    // Initialize MCP Client first
    await initializeMCPClient();

    app.listen(PORT, () => {
      console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
      console.log(`📡 Connected to MCP Server`);
      console.log(`🤖 Using Groq LLM for natural language processing\n`);
      console.log("Available endpoints:");
      console.log("  GET  /health       - Health check");
      console.log("  GET  /api/tools    - List MCP tools");
      console.log("  GET  /api/algorithms - List available algorithms");
      console.log("  POST /api/chat     - Chat with LLM + MCP");
      console.log("  POST /api/visualize - Direct visualization\n");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on("SIGINT", async () => {
  console.log("\nShutting down...");
  if (mcpClient) {
    await mcpClient.close();
  }
  process.exit(0);
});

start();
