/**
 * Graph Algorithm Visualizations
 */

export function generateGraphVisualization(algorithm, inputData, options) {
  const defaultGraph = {
    nodes: [
      { id: "A", x: 100, y: 200 },
      { id: "B", x: 250, y: 100 },
      { id: "C", x: 250, y: 300 },
      { id: "D", x: 400, y: 100 },
      { id: "E", x: 400, y: 300 },
      { id: "F", x: 550, y: 200 }
    ],
    edges: [
      { from: "A", to: "B", weight: 4 },
      { from: "A", to: "C", weight: 2 },
      { from: "B", to: "D", weight: 5 },
      { from: "C", to: "B", weight: 1 },
      { from: "C", to: "E", weight: 3 },
      { from: "D", to: "F", weight: 2 },
      { from: "E", to: "D", weight: 1 },
      { from: "E", to: "F", weight: 4 }
    ]
  };

  const graph = inputData || defaultGraph;

  switch (algorithm) {
    case "bfs":
      return generateBFS(graph, options);
    case "dfs":
      return generateDFS(graph, options);
    case "dijkstra":
      return generateDijkstra(graph, options);
    default:
      return generateBFS(graph, options);
  }
}

function generateBFS(graph, options) {
  const steps = [];
  let stepNum = 1;
  const visited = [];
  const queue = ["A"];

  steps.push({
    stepNumber: stepNum++,
    description: "BFS: Start from node A, explore level by level",
    state: { nodes: graph.nodes, edges: graph.edges, visited: [], queue: ["A"] },
    highlights: { primary: ["A"], secondary: [], completed: [] },
    variables: { queue: "A", visited: "" }
  });

  // BFS simulation
  const adjList = buildAdjList(graph);

  while (queue.length > 0 && stepNum <= options.maxSteps) {
    const current = queue.shift();

    if (visited.includes(current)) continue;
    visited.push(current);

    const neighbors = adjList[current] || [];
    const unvisitedNeighbors = neighbors.filter(n => !visited.includes(n) && !queue.includes(n));
    queue.push(...unvisitedNeighbors);

    steps.push({
      stepNumber: stepNum++,
      description: `Visit ${current}, add unvisited neighbors to queue`,
      state: { nodes: graph.nodes, edges: graph.edges, visited: [...visited], queue: [...queue] },
      highlights: {
        primary: [current],
        secondary: unvisitedNeighbors,
        completed: visited.slice(0, -1)
      },
      variables: options.showVariables ? { current, queue: queue.join(",") || "empty", neighbors: neighbors.join(",") } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `BFS complete: ${visited.join(" -> ")}`,
    state: { nodes: graph.nodes, edges: graph.edges, visited, queue: [] },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { traversalOrder: visited }
  });

  return {
    type: "graph",
    algorithm: "bfs",
    title: "Breadth-First Search",
    description: "Explore graph level by level using a queue",
    complexity: { time: "O(V+E)", space: "O(V)" },
    data: graph,
    steps: steps
  };
}

function generateDFS(graph, options) {
  const steps = [];
  let stepNum = 1;
  const visited = [];
  const stack = ["A"];

  steps.push({
    stepNumber: stepNum++,
    description: "DFS: Start from node A, explore as deep as possible",
    state: { nodes: graph.nodes, edges: graph.edges, visited: [], stack: ["A"] },
    highlights: { primary: ["A"], secondary: [], completed: [] },
    variables: { stack: "A", visited: "" }
  });

  const adjList = buildAdjList(graph);

  while (stack.length > 0 && stepNum <= options.maxSteps) {
    const current = stack.pop();

    if (visited.includes(current)) continue;
    visited.push(current);

    const neighbors = adjList[current] || [];
    const unvisitedNeighbors = neighbors.filter(n => !visited.includes(n));
    stack.push(...unvisitedNeighbors.reverse());

    steps.push({
      stepNumber: stepNum++,
      description: `Visit ${current}, push unvisited neighbors to stack`,
      state: { nodes: graph.nodes, edges: graph.edges, visited: [...visited], stack: [...stack] },
      highlights: {
        primary: [current],
        secondary: unvisitedNeighbors,
        completed: visited.slice(0, -1)
      },
      variables: options.showVariables ? { current, stack: stack.join(",") || "empty", neighbors: neighbors.join(",") } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `DFS complete: ${visited.join(" -> ")}`,
    state: { nodes: graph.nodes, edges: graph.edges, visited, stack: [] },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { traversalOrder: visited }
  });

  return {
    type: "graph",
    algorithm: "dfs",
    title: "Depth-First Search",
    description: "Explore graph by going as deep as possible",
    complexity: { time: "O(V+E)", space: "O(V)" },
    data: graph,
    steps: steps
  };
}

function generateDijkstra(graph, options) {
  const steps = [];
  let stepNum = 1;
  const source = "A";

  // Initialize distances
  const dist = {};
  const visited = [];
  const prev = {};

  graph.nodes.forEach(n => {
    dist[n.id] = n.id === source ? 0 : Infinity;
    prev[n.id] = null;
  });

  steps.push({
    stepNumber: stepNum++,
    description: `Dijkstra: Find shortest paths from ${source}`,
    state: { nodes: graph.nodes, edges: graph.edges, visited: [], distances: { ...dist } },
    highlights: { primary: [source], secondary: [], completed: [] },
    variables: { source, distances: Object.entries(dist).map(([k, v]) => `${k}:${v === Infinity ? "INF" : v}`).join(", ") }
  });

  const adjList = buildWeightedAdjList(graph);

  while (visited.length < graph.nodes.length && stepNum <= options.maxSteps) {
    // Find minimum distance unvisited node
    let minNode = null;
    let minDist = Infinity;

    for (const node of graph.nodes) {
      if (!visited.includes(node.id) && dist[node.id] < minDist) {
        minDist = dist[node.id];
        minNode = node.id;
      }
    }

    if (minNode === null) break;

    visited.push(minNode);

    steps.push({
      stepNumber: stepNum++,
      description: `Select ${minNode} (distance = ${dist[minNode]})`,
      state: { nodes: graph.nodes, edges: graph.edges, visited: [...visited], distances: { ...dist } },
      highlights: {
        primary: [minNode],
        secondary: [],
        completed: visited.slice(0, -1)
      },
      variables: options.showVariables ? { selected: minNode, distance: dist[minNode] } : {}
    });

    // Update distances to neighbors
    const neighbors = adjList[minNode] || [];
    for (const { node: neighbor, weight } of neighbors) {
      if (!visited.includes(neighbor)) {
        const newDist = dist[minNode] + weight;
        if (newDist < dist[neighbor]) {
          dist[neighbor] = newDist;
          prev[neighbor] = minNode;

          if (stepNum <= options.maxSteps) {
            steps.push({
              stepNumber: stepNum++,
              description: `Update ${neighbor}: ${dist[minNode]} + ${weight} = ${newDist}`,
              state: { nodes: graph.nodes, edges: graph.edges, visited: [...visited], distances: { ...dist } },
              highlights: {
                primary: [neighbor],
                secondary: [minNode],
                completed: visited
              },
              variables: options.showVariables ? { from: minNode, to: neighbor, weight, newDistance: newDist } : {}
            });
          }
        }
      }
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: "Dijkstra complete! Shortest distances found.",
    state: { nodes: graph.nodes, edges: graph.edges, visited, distances: dist },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { finalDistances: Object.entries(dist).map(([k, v]) => `${k}:${v}`).join(", ") }
  });

  return {
    type: "graph",
    algorithm: "dijkstra",
    title: "Dijkstra's Shortest Path",
    description: `Find shortest paths from node ${source}`,
    complexity: { time: "O((V+E) log V)", space: "O(V)" },
    data: graph,
    steps: steps
  };
}

// Helper functions
function buildAdjList(graph) {
  const adj = {};
  graph.nodes.forEach(n => adj[n.id] = []);
  graph.edges.forEach(e => {
    adj[e.from].push(e.to);
  });
  return adj;
}

function buildWeightedAdjList(graph) {
  const adj = {};
  graph.nodes.forEach(n => adj[n.id] = []);
  graph.edges.forEach(e => {
    adj[e.from].push({ node: e.to, weight: e.weight || 1 });
  });
  return adj;
}
