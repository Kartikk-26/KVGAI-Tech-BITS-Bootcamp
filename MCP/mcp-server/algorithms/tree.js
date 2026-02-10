/**
 * Tree Algorithm Visualizations
 */

export function generateTreeVisualization(algorithm, inputData, options) {
  const defaultTree = {
    nodes: [
      { id: "1", value: 50, x: 400, y: 50 },
      { id: "2", value: 30, x: 200, y: 150 },
      { id: "3", value: 70, x: 600, y: 150 },
      { id: "4", value: 20, x: 100, y: 250 },
      { id: "5", value: 40, x: 300, y: 250 },
      { id: "6", value: 60, x: 500, y: 250 },
      { id: "7", value: 80, x: 700, y: 250 }
    ],
    edges: [
      { from: "1", to: "2" },
      { from: "1", to: "3" },
      { from: "2", to: "4" },
      { from: "2", to: "5" },
      { from: "3", to: "6" },
      { from: "3", to: "7" }
    ]
  };

  const tree = inputData || defaultTree;

  switch (algorithm) {
    case "inorder":
      return generateInorder(tree, options);
    case "preorder":
      return generatePreorder(tree, options);
    case "postorder":
      return generatePostorder(tree, options);
    case "level_order":
      return generateLevelOrder(tree, options);
    default:
      return generateInorder(tree, options);
  }
}

function generateInorder(tree, options) {
  const steps = [];
  let stepNum = 1;
  const visited = [];

  steps.push({
    stepNumber: stepNum++,
    description: "Inorder Traversal: Left -> Root -> Right",
    state: { nodes: tree.nodes, edges: tree.edges, visited: [] },
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { order: "Left -> Root -> Right" }
  });

  // Simulate inorder: 4, 2, 5, 1, 6, 3, 7
  const inorderSequence = ["4", "2", "5", "1", "6", "3", "7"];

  for (const nodeId of inorderSequence) {
    if (stepNum > options.maxSteps) break;

    const node = tree.nodes.find(n => n.id === nodeId);
    visited.push(nodeId);

    steps.push({
      stepNumber: stepNum++,
      description: `Visit node ${node.value}`,
      state: { nodes: tree.nodes, edges: tree.edges, visited: [...visited] },
      highlights: {
        primary: [nodeId],
        secondary: [],
        completed: visited.slice(0, -1)
      },
      variables: options.showVariables ? { currentNode: node.value, traversal: visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ") } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `Inorder complete: ${visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ")}`,
    state: { nodes: tree.nodes, edges: tree.edges, visited },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { result: visited.map(id => tree.nodes.find(n => n.id === id).value) }
  });

  return {
    type: "tree",
    algorithm: "inorder",
    title: "Inorder Traversal",
    description: "Left -> Root -> Right",
    complexity: { time: "O(n)", space: "O(h)" },
    data: tree,
    steps: steps
  };
}

function generatePreorder(tree, options) {
  const steps = [];
  let stepNum = 1;
  const visited = [];

  steps.push({
    stepNumber: stepNum++,
    description: "Preorder Traversal: Root -> Left -> Right",
    state: { nodes: tree.nodes, edges: tree.edges, visited: [] },
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { order: "Root -> Left -> Right" }
  });

  // Simulate preorder: 1, 2, 4, 5, 3, 6, 7
  const preorderSequence = ["1", "2", "4", "5", "3", "6", "7"];

  for (const nodeId of preorderSequence) {
    if (stepNum > options.maxSteps) break;

    const node = tree.nodes.find(n => n.id === nodeId);
    visited.push(nodeId);

    steps.push({
      stepNumber: stepNum++,
      description: `Visit node ${node.value}`,
      state: { nodes: tree.nodes, edges: tree.edges, visited: [...visited] },
      highlights: {
        primary: [nodeId],
        secondary: [],
        completed: visited.slice(0, -1)
      },
      variables: options.showVariables ? { currentNode: node.value, traversal: visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ") } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `Preorder complete: ${visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ")}`,
    state: { nodes: tree.nodes, edges: tree.edges, visited },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { result: visited.map(id => tree.nodes.find(n => n.id === id).value) }
  });

  return {
    type: "tree",
    algorithm: "preorder",
    title: "Preorder Traversal",
    description: "Root -> Left -> Right",
    complexity: { time: "O(n)", space: "O(h)" },
    data: tree,
    steps: steps
  };
}

function generatePostorder(tree, options) {
  const steps = [];
  let stepNum = 1;
  const visited = [];

  steps.push({
    stepNumber: stepNum++,
    description: "Postorder Traversal: Left -> Right -> Root",
    state: { nodes: tree.nodes, edges: tree.edges, visited: [] },
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { order: "Left -> Right -> Root" }
  });

  // Simulate postorder: 4, 5, 2, 6, 7, 3, 1
  const postorderSequence = ["4", "5", "2", "6", "7", "3", "1"];

  for (const nodeId of postorderSequence) {
    if (stepNum > options.maxSteps) break;

    const node = tree.nodes.find(n => n.id === nodeId);
    visited.push(nodeId);

    steps.push({
      stepNumber: stepNum++,
      description: `Visit node ${node.value}`,
      state: { nodes: tree.nodes, edges: tree.edges, visited: [...visited] },
      highlights: {
        primary: [nodeId],
        secondary: [],
        completed: visited.slice(0, -1)
      },
      variables: options.showVariables ? { currentNode: node.value, traversal: visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ") } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `Postorder complete: ${visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ")}`,
    state: { nodes: tree.nodes, edges: tree.edges, visited },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { result: visited.map(id => tree.nodes.find(n => n.id === id).value) }
  });

  return {
    type: "tree",
    algorithm: "postorder",
    title: "Postorder Traversal",
    description: "Left -> Right -> Root",
    complexity: { time: "O(n)", space: "O(h)" },
    data: tree,
    steps: steps
  };
}

function generateLevelOrder(tree, options) {
  const steps = [];
  let stepNum = 1;
  const visited = [];

  steps.push({
    stepNumber: stepNum++,
    description: "Level Order Traversal (BFS): Level by level",
    state: { nodes: tree.nodes, edges: tree.edges, visited: [] },
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { method: "BFS using queue" }
  });

  // Simulate level order: 1, 2, 3, 4, 5, 6, 7
  const levelOrderSequence = ["1", "2", "3", "4", "5", "6", "7"];
  const levels = [["1"], ["2", "3"], ["4", "5", "6", "7"]];

  for (let level = 0; level < levels.length && stepNum <= options.maxSteps; level++) {
    for (const nodeId of levels[level]) {
      if (stepNum > options.maxSteps) break;

      const node = tree.nodes.find(n => n.id === nodeId);
      visited.push(nodeId);

      steps.push({
        stepNumber: stepNum++,
        description: `Level ${level}: Visit node ${node.value}`,
        state: { nodes: tree.nodes, edges: tree.edges, visited: [...visited] },
        highlights: {
          primary: [nodeId],
          secondary: levels[level].filter(id => id !== nodeId && !visited.includes(id)),
          completed: visited.slice(0, -1)
        },
        variables: options.showVariables ? { level, currentNode: node.value } : {}
      });
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: `Level order complete: ${visited.map(id => tree.nodes.find(n => n.id === id).value).join(" -> ")}`,
    state: { nodes: tree.nodes, edges: tree.edges, visited },
    highlights: { primary: [], secondary: [], completed: visited },
    variables: { result: visited.map(id => tree.nodes.find(n => n.id === id).value) }
  });

  return {
    type: "tree",
    algorithm: "level_order",
    title: "Level Order Traversal",
    description: "BFS - Level by level",
    complexity: { time: "O(n)", space: "O(n)" },
    data: tree,
    steps: steps
  };
}
