/**
 * Searching Algorithm Visualizations
 */

export function generateSearchingVisualization(algorithm, inputData, options) {
  const defaultData = { array: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target: 23 };
  const data = inputData || defaultData;

  switch (algorithm) {
    case "binary_search":
      return generateBinarySearch(data, options);
    case "linear_search":
      return generateLinearSearch(data, options);
    default:
      return generateBinarySearch(data, options);
  }
}

function generateBinarySearch(data, options) {
  const arr = Array.isArray(data) ? data : data.array;
  const target = data.target || arr[Math.floor(arr.length / 2)];
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: `Search for ${target} in sorted array using binary search`,
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { target, low: 0, high: arr.length - 1 }
  });

  let low = 0;
  let high = arr.length - 1;
  let found = false;
  let foundIndex = -1;

  while (low <= high && stepNum <= options.maxSteps) {
    const mid = Math.floor((low + high) / 2);

    steps.push({
      stepNumber: stepNum++,
      description: `Check middle element: arr[${mid}] = ${arr[mid]}`,
      state: [...arr],
      highlights: {
        primary: [mid],
        secondary: Array.from({ length: high - low + 1 }, (_, k) => low + k).filter(i => i !== mid),
        completed: []
      },
      variables: options.showVariables ? { low, mid, high, target, "arr[mid]": arr[mid] } : {}
    });

    if (arr[mid] === target) {
      found = true;
      foundIndex = mid;
      steps.push({
        stepNumber: stepNum++,
        description: `Found ${target} at index ${mid}!`,
        state: [...arr],
        highlights: {
          primary: [],
          secondary: [],
          completed: [mid]
        },
        variables: options.showVariables ? { found: true, index: mid } : {}
      });
      break;
    } else if (arr[mid] < target) {
      steps.push({
        stepNumber: stepNum++,
        description: `${arr[mid]} < ${target}: Search right half`,
        state: [...arr],
        highlights: {
          primary: [],
          secondary: Array.from({ length: high - mid }, (_, k) => mid + 1 + k),
          completed: []
        },
        variables: options.showVariables ? { low: mid + 1, high, reason: "target is larger" } : {}
      });
      low = mid + 1;
    } else {
      steps.push({
        stepNumber: stepNum++,
        description: `${arr[mid]} > ${target}: Search left half`,
        state: [...arr],
        highlights: {
          primary: [],
          secondary: Array.from({ length: mid - low }, (_, k) => low + k),
          completed: []
        },
        variables: options.showVariables ? { low, high: mid - 1, reason: "target is smaller" } : {}
      });
      high = mid - 1;
    }
  }

  if (!found) {
    steps.push({
      stepNumber: stepNum,
      description: `${target} not found in array`,
      state: [...arr],
      highlights: { primary: [], secondary: [], completed: [] },
      variables: { found: false, result: -1 }
    });
  }

  return {
    type: "array",
    algorithm: "binary_search",
    title: "Binary Search",
    description: `Find ${target} by repeatedly dividing search interval in half`,
    complexity: { time: "O(log n)", space: "O(1)" },
    data: arr,
    steps: steps
  };
}

function generateLinearSearch(data, options) {
  const arr = Array.isArray(data) ? data : data.array;
  const target = data.target || arr[Math.floor(arr.length / 2)];
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: `Search for ${target} using linear search`,
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { target }
  });

  let found = false;

  for (let i = 0; i < arr.length && stepNum <= options.maxSteps; i++) {
    steps.push({
      stepNumber: stepNum++,
      description: `Check arr[${i}] = ${arr[i]}`,
      state: [...arr],
      highlights: {
        primary: [i],
        secondary: [],
        completed: Array.from({ length: i }, (_, k) => k)
      },
      variables: options.showVariables ? { i, "arr[i]": arr[i], target } : {}
    });

    if (arr[i] === target) {
      found = true;
      steps.push({
        stepNumber: stepNum,
        description: `Found ${target} at index ${i}!`,
        state: [...arr],
        highlights: {
          primary: [],
          secondary: [],
          completed: [i]
        },
        variables: { found: true, index: i }
      });
      break;
    }
  }

  if (!found) {
    steps.push({
      stepNumber: stepNum,
      description: `${target} not found after checking all elements`,
      state: [...arr],
      highlights: {
        primary: [],
        secondary: [],
        completed: Array.from({ length: arr.length }, (_, i) => i)
      },
      variables: { found: false, result: -1 }
    });
  }

  return {
    type: "array",
    algorithm: "linear_search",
    title: "Linear Search",
    description: `Search for ${target} by checking each element`,
    complexity: { time: "O(n)", space: "O(1)" },
    data: arr,
    steps: steps
  };
}
