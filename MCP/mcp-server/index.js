#!/usr/bin/env node

/**
 * Algorithm Visualizer MCP Server
 *
 * This is a real MCP (Model Context Protocol) server that exposes tools
 * for generating algorithm visualizations. Claude or any MCP client can
 * connect to this server and use these tools.
 *
 * Tools exposed:
 * - visualize_algorithm: Generate step-by-step visualization for any algorithm
 * - list_algorithms: List available algorithm categories and examples
 * - get_algorithm_info: Get detailed information about a specific algorithm
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Algorithm visualization generators
import { generateSortingVisualization } from "./algorithms/sorting.js";
import { generateSearchingVisualization } from "./algorithms/searching.js";
import { generateDPVisualization } from "./algorithms/dp.js";
import { generateArrayVisualization } from "./algorithms/array.js";
import { generateTreeVisualization } from "./algorithms/tree.js";
import { generateGraphVisualization } from "./algorithms/graph.js";

// Create the MCP server
const server = new McpServer({
  name: "algo-visualizer",
  version: "1.0.0",
});

// Algorithm categories and their examples
const ALGORITHM_CATEGORIES = {
  sorting: {
    name: "Sorting Algorithms",
    algorithms: ["bubble_sort", "selection_sort", "insertion_sort", "merge_sort", "quick_sort", "heap_sort"],
    description: "Algorithms that arrange elements in a specific order"
  },
  searching: {
    name: "Searching Algorithms",
    algorithms: ["linear_search", "binary_search", "jump_search", "interpolation_search"],
    description: "Algorithms that find elements in data structures"
  },
  dp: {
    name: "Dynamic Programming",
    algorithms: ["fibonacci", "knapsack", "lcs", "lis", "coin_change", "edit_distance", "matrix_chain"],
    description: "Algorithms that solve problems by breaking them into subproblems"
  },
  array: {
    name: "Array Techniques",
    algorithms: ["two_pointers", "sliding_window", "kadane", "prefix_sum", "dutch_flag"],
    description: "Common array manipulation techniques"
  },
  tree: {
    name: "Tree Algorithms",
    algorithms: ["inorder", "preorder", "postorder", "level_order", "bst_insert", "bst_search"],
    description: "Algorithms for tree traversal and operations"
  },
  graph: {
    name: "Graph Algorithms",
    algorithms: ["bfs", "dfs", "dijkstra", "bellman_ford", "kruskal", "prim"],
    description: "Algorithms for graph traversal and shortest paths"
  }
};

// Tool: List all available algorithms
server.tool(
  "list_algorithms",
  "List all available algorithm categories and their algorithms. Use this to see what visualizations are available.",
  {},
  async () => {
    const result = Object.entries(ALGORITHM_CATEGORIES).map(([key, category]) => ({
      category: key,
      name: category.name,
      description: category.description,
      algorithms: category.algorithms
    }));

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

// Tool: Get detailed info about a specific algorithm
server.tool(
  "get_algorithm_info",
  "Get detailed information about a specific algorithm including its time/space complexity, use cases, and how it works.",
  {
    algorithm: z.string().describe("The algorithm name (e.g., 'bubble_sort', 'fibonacci', 'binary_search')")
  },
  async ({ algorithm }) => {
    const info = getAlgorithmInfo(algorithm);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(info, null, 2)
        }
      ]
    };
  }
);

// Tool: Generate visualization for an algorithm
server.tool(
  "visualize_algorithm",
  "Generate a step-by-step visualization for an algorithm. Returns JSON data that can be rendered as an interactive animation.",
  {
    algorithm: z.string().describe("The algorithm to visualize (e.g., 'bubble_sort', 'fibonacci', 'binary_search')"),
    input_data: z.string().optional().describe("Optional custom input data as JSON string (e.g., '[5,3,8,1,9]' for sorting)"),
    options: z.object({
      max_steps: z.number().optional().describe("Maximum number of steps to generate (default: 15)"),
      show_variables: z.boolean().optional().describe("Whether to show variable values at each step")
    }).optional().describe("Optional visualization options")
  },
  async ({ algorithm, input_data, options }) => {
    try {
      const parsedInput = input_data ? JSON.parse(input_data) : null;
      const visualization = generateVisualization(algorithm, parsedInput, options);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(visualization, null, 2)
          }
        ]
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              error: true,
              message: error.message,
              suggestion: "Try using list_algorithms to see available algorithms"
            })
          }
        ],
        isError: true
      };
    }
  }
);

// Helper function to get algorithm info
function getAlgorithmInfo(algorithm) {
  const algorithmInfoMap = {
    // Sorting
    bubble_sort: {
      name: "Bubble Sort",
      category: "sorting",
      timeComplexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)" },
      spaceComplexity: "O(1)",
      stable: true,
      description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
      useCases: ["Educational purposes", "Small datasets", "Nearly sorted data"]
    },
    selection_sort: {
      name: "Selection Sort",
      category: "sorting",
      timeComplexity: { best: "O(n^2)", average: "O(n^2)", worst: "O(n^2)" },
      spaceComplexity: "O(1)",
      stable: false,
      description: "Divides input into sorted and unsorted regions, repeatedly selects the minimum from unsorted region.",
      useCases: ["Small datasets", "When memory writes are costly"]
    },
    insertion_sort: {
      name: "Insertion Sort",
      category: "sorting",
      timeComplexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)" },
      spaceComplexity: "O(1)",
      stable: true,
      description: "Builds sorted array one item at a time by inserting each element into its correct position.",
      useCases: ["Small datasets", "Nearly sorted data", "Online sorting"]
    },
    merge_sort: {
      name: "Merge Sort",
      category: "sorting",
      timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
      spaceComplexity: "O(n)",
      stable: true,
      description: "Divide and conquer algorithm that divides array into halves, sorts them, and merges back.",
      useCases: ["Large datasets", "Linked lists", "External sorting"]
    },
    quick_sort: {
      name: "Quick Sort",
      category: "sorting",
      timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n^2)" },
      spaceComplexity: "O(log n)",
      stable: false,
      description: "Divide and conquer algorithm that picks a pivot and partitions array around it.",
      useCases: ["General purpose sorting", "In-memory sorting", "Arrays"]
    },
    // Searching
    binary_search: {
      name: "Binary Search",
      category: "searching",
      timeComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
      spaceComplexity: "O(1)",
      description: "Search algorithm that finds the position of a target value within a sorted array by repeatedly dividing the search interval in half.",
      useCases: ["Sorted arrays", "Dictionary lookups", "Finding boundaries"]
    },
    linear_search: {
      name: "Linear Search",
      category: "searching",
      timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" },
      spaceComplexity: "O(1)",
      description: "Sequentially checks each element until a match is found or the list ends.",
      useCases: ["Unsorted data", "Small datasets", "Single search operations"]
    },
    // DP
    fibonacci: {
      name: "Fibonacci (DP)",
      category: "dp",
      timeComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)" },
      spaceComplexity: "O(n) or O(1) optimized",
      description: "Computes Fibonacci numbers using dynamic programming by storing previously computed values.",
      useCases: ["Learning DP", "Sequence generation", "Mathematical computations"]
    },
    knapsack: {
      name: "0/1 Knapsack",
      category: "dp",
      timeComplexity: { best: "O(nW)", average: "O(nW)", worst: "O(nW)" },
      spaceComplexity: "O(nW)",
      description: "Given weights and values of items, find the maximum value that can be put in a knapsack of capacity W.",
      useCases: ["Resource allocation", "Budget optimization", "Cargo loading"]
    },
    lcs: {
      name: "Longest Common Subsequence",
      category: "dp",
      timeComplexity: { best: "O(mn)", average: "O(mn)", worst: "O(mn)" },
      spaceComplexity: "O(mn)",
      description: "Find the longest subsequence common to two sequences.",
      useCases: ["Diff tools", "DNA sequence comparison", "Version control"]
    },
    // Array techniques
    two_pointers: {
      name: "Two Pointers",
      category: "array",
      timeComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)" },
      spaceComplexity: "O(1)",
      description: "Uses two pointers to iterate through array, often from opposite ends.",
      useCases: ["Pair finding", "Sorted array problems", "Palindrome checking"]
    },
    sliding_window: {
      name: "Sliding Window",
      category: "array",
      timeComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)" },
      spaceComplexity: "O(1)",
      description: "Maintains a window that slides over data to track a subset of elements.",
      useCases: ["Subarray problems", "String problems", "Maximum/minimum in window"]
    },
    kadane: {
      name: "Kadane's Algorithm",
      category: "array",
      timeComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)" },
      spaceComplexity: "O(1)",
      description: "Finds the maximum sum contiguous subarray.",
      useCases: ["Maximum subarray sum", "Stock trading problems", "DP optimization"]
    },
    // Graph
    bfs: {
      name: "Breadth-First Search",
      category: "graph",
      timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
      spaceComplexity: "O(V)",
      description: "Explores nodes level by level using a queue.",
      useCases: ["Shortest path (unweighted)", "Level-order traversal", "Finding connected components"]
    },
    dfs: {
      name: "Depth-First Search",
      category: "graph",
      timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
      spaceComplexity: "O(V)",
      description: "Explores as far as possible along each branch before backtracking.",
      useCases: ["Cycle detection", "Topological sorting", "Pathfinding in mazes"]
    },
    dijkstra: {
      name: "Dijkstra's Algorithm",
      category: "graph",
      timeComplexity: { best: "O((V+E) log V)", average: "O((V+E) log V)", worst: "O((V+E) log V)" },
      spaceComplexity: "O(V)",
      description: "Finds shortest paths from source to all vertices in weighted graph with non-negative weights.",
      useCases: ["GPS navigation", "Network routing", "Game pathfinding"]
    }
  };

  return algorithmInfoMap[algorithm] || {
    error: true,
    message: `Algorithm '${algorithm}' not found`,
    availableAlgorithms: Object.keys(algorithmInfoMap)
  };
}

// Main visualization generator - routes to specific algorithm generators
function generateVisualization(algorithm, inputData, options = {}) {
  const maxSteps = options?.max_steps || 15;
  const showVariables = options?.show_variables !== false;

  // Determine category and route to appropriate generator
  const sortingAlgos = ["bubble_sort", "selection_sort", "insertion_sort", "merge_sort", "quick_sort", "heap_sort"];
  const searchingAlgos = ["linear_search", "binary_search", "jump_search", "interpolation_search"];
  const dpAlgos = ["fibonacci", "knapsack", "lcs", "lis", "coin_change", "edit_distance", "matrix_chain"];
  const arrayAlgos = ["two_pointers", "sliding_window", "kadane", "prefix_sum", "dutch_flag"];
  const treeAlgos = ["inorder", "preorder", "postorder", "level_order", "bst_insert", "bst_search"];
  const graphAlgos = ["bfs", "dfs", "dijkstra", "bellman_ford", "kruskal", "prim"];

  if (sortingAlgos.includes(algorithm)) {
    return generateSortingVisualization(algorithm, inputData, { maxSteps, showVariables });
  } else if (searchingAlgos.includes(algorithm)) {
    return generateSearchingVisualization(algorithm, inputData, { maxSteps, showVariables });
  } else if (dpAlgos.includes(algorithm)) {
    return generateDPVisualization(algorithm, inputData, { maxSteps, showVariables });
  } else if (arrayAlgos.includes(algorithm)) {
    return generateArrayVisualization(algorithm, inputData, { maxSteps, showVariables });
  } else if (treeAlgos.includes(algorithm)) {
    return generateTreeVisualization(algorithm, inputData, { maxSteps, showVariables });
  } else if (graphAlgos.includes(algorithm)) {
    return generateGraphVisualization(algorithm, inputData, { maxSteps, showVariables });
  } else {
    throw new Error(`Unknown algorithm: ${algorithm}. Use list_algorithms to see available algorithms.`);
  }
}

// Start the server with stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Algorithm Visualizer MCP Server running on stdio");
}

main().catch(console.error);
