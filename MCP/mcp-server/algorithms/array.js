/**
 * Array Technique Visualizations
 */

export function generateArrayVisualization(algorithm, inputData, options) {
  switch (algorithm) {
    case "two_pointers":
      return generateTwoPointers(inputData, options);
    case "sliding_window":
      return generateSlidingWindow(inputData, options);
    case "kadane":
      return generateKadane(inputData, options);
    default:
      return generateTwoPointers(inputData, options);
  }
}

function generateTwoPointers(inputData, options) {
  const arr = inputData?.array || [1, 3, 5, 7, 9, 11];
  const target = inputData?.target || 12;
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: `Find two numbers that sum to ${target}`,
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { target }
  });

  let left = 0, right = arr.length - 1;

  while (left < right && stepNum <= options.maxSteps) {
    const sum = arr[left] + arr[right];

    steps.push({
      stepNumber: stepNum++,
      description: `left=${left}, right=${right}: ${arr[left]} + ${arr[right]} = ${sum}`,
      state: [...arr],
      highlights: { primary: [left, right], secondary: [], completed: [] },
      variables: options.showVariables ? { left, right, sum, target } : {}
    });

    if (sum === target) {
      steps.push({
        stepNumber: stepNum,
        description: `Found! arr[${left}] + arr[${right}] = ${target}`,
        state: [...arr],
        highlights: { primary: [], secondary: [], completed: [left, right] },
        variables: { result: [left, right] }
      });
      break;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return {
    type: "array",
    algorithm: "two_pointers",
    title: "Two Pointers Technique",
    description: `Find pair summing to ${target}`,
    complexity: { time: "O(n)", space: "O(1)" },
    data: arr,
    steps: steps
  };
}

function generateSlidingWindow(inputData, options) {
  const arr = inputData?.array || [2, 1, 5, 1, 3, 2];
  const k = inputData?.k || 3;
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: `Find maximum sum of ${k} consecutive elements`,
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { k }
  });

  let windowSum = 0;
  let maxSum = 0;

  // First window
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }
  maxSum = windowSum;

  steps.push({
    stepNumber: stepNum++,
    description: `Initial window [0-${k - 1}]: sum = ${windowSum}`,
    state: [...arr],
    highlights: { primary: Array.from({ length: k }, (_, i) => i), secondary: [], completed: [] },
    variables: options.showVariables ? { windowSum, maxSum } : {}
  });

  // Slide window
  for (let i = k; i < arr.length && stepNum <= options.maxSteps; i++) {
    windowSum = windowSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, windowSum);

    steps.push({
      stepNumber: stepNum++,
      description: `Slide: remove arr[${i - k}]=${arr[i - k]}, add arr[${i}]=${arr[i]}. Sum = ${windowSum}`,
      state: [...arr],
      highlights: {
        primary: Array.from({ length: k }, (_, j) => i - k + 1 + j),
        secondary: [i - k],
        completed: []
      },
      variables: options.showVariables ? { windowSum, maxSum, removed: arr[i - k], added: arr[i] } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `Maximum sum of ${k} elements: ${maxSum}`,
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { maxSum }
  });

  return {
    type: "array",
    algorithm: "sliding_window",
    title: "Sliding Window",
    description: `Maximum sum of ${k} consecutive elements`,
    complexity: { time: "O(n)", space: "O(1)" },
    data: arr,
    steps: steps
  };
}

function generateKadane(inputData, options) {
  const arr = inputData?.array || [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: "Find maximum sum contiguous subarray",
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: {}
  });

  let maxSoFar = arr[0];
  let maxEndingHere = arr[0];
  let start = 0, end = 0, tempStart = 0;

  for (let i = 1; i < arr.length && stepNum <= options.maxSteps; i++) {
    if (arr[i] > maxEndingHere + arr[i]) {
      maxEndingHere = arr[i];
      tempStart = i;
    } else {
      maxEndingHere = maxEndingHere + arr[i];
    }

    if (maxEndingHere > maxSoFar) {
      maxSoFar = maxEndingHere;
      start = tempStart;
      end = i;
    }

    steps.push({
      stepNumber: stepNum++,
      description: `i=${i}: maxEndingHere=${maxEndingHere}, maxSoFar=${maxSoFar}`,
      state: [...arr],
      highlights: {
        primary: [i],
        secondary: Array.from({ length: end - start + 1 }, (_, k) => start + k),
        completed: []
      },
      variables: options.showVariables ? { i, maxEndingHere, maxSoFar, subarray: `[${start}-${end}]` } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `Maximum subarray sum: ${maxSoFar} (indices ${start} to ${end})`,
    state: [...arr],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: end - start + 1 }, (_, k) => start + k)
    },
    variables: { maxSum: maxSoFar, start, end }
  });

  return {
    type: "array",
    algorithm: "kadane",
    title: "Kadane's Algorithm",
    description: "Maximum sum contiguous subarray",
    complexity: { time: "O(n)", space: "O(1)" },
    data: arr,
    steps: steps
  };
}
