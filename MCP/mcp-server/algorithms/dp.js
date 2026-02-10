/**
 * Dynamic Programming Algorithm Visualizations
 */

export function generateDPVisualization(algorithm, inputData, options) {
  switch (algorithm) {
    case "fibonacci":
      return generateFibonacci(inputData?.n || 8, options);
    case "knapsack":
      return generateKnapsack(inputData, options);
    case "lcs":
      return generateLCS(inputData, options);
    case "lis":
      return generateLIS(inputData, options);
    case "coin_change":
      return generateCoinChange(inputData, options);
    default:
      return generateFibonacci(8, options);
  }
}

function generateFibonacci(n, options) {
  const steps = [];
  const dp = [0, 1];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: `Calculate Fibonacci(${n}) using DP`,
    state: [...dp],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { n, "dp[0]": 0, "dp[1]": 1 }
  });

  steps.push({
    stepNumber: stepNum++,
    description: "Base cases: F(0) = 0, F(1) = 1",
    state: [...dp],
    highlights: { primary: [0, 1], secondary: [], completed: [] },
    variables: options.showVariables ? { "dp[0]": 0, "dp[1]": 1 } : {}
  });

  for (let i = 2; i <= n && stepNum <= options.maxSteps; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];

    steps.push({
      stepNumber: stepNum++,
      description: `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`,
      state: [...dp],
      highlights: {
        primary: [i],
        secondary: [i - 1, i - 2],
        completed: Array.from({ length: i }, (_, k) => k)
      },
      variables: options.showVariables ? { i, [`dp[${i}]`]: dp[i], formula: `${dp[i - 1]} + ${dp[i - 2]}` } : {}
    });
  }

  steps.push({
    stepNumber: stepNum,
    description: `Fibonacci(${n}) = ${dp[n]}`,
    state: [...dp],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: n + 1 }, (_, i) => i)
    },
    variables: { result: dp[n] }
  });

  return {
    type: "dp",
    algorithm: "fibonacci",
    title: "Fibonacci - Dynamic Programming",
    description: "Calculate Fibonacci using bottom-up DP",
    complexity: { time: "O(n)", space: "O(n)" },
    data: { n },
    steps: steps
  };
}

function generateKnapsack(inputData, options) {
  const weights = inputData?.weights || [2, 3, 4, 5];
  const values = inputData?.values || [3, 4, 5, 6];
  const capacity = inputData?.capacity || 5;
  const n = weights.length;
  const steps = [];
  let stepNum = 1;

  // Initialize DP table
  const dp = Array(n + 1).fill(null).map(() => Array(capacity + 1).fill(0));

  steps.push({
    stepNumber: stepNum++,
    description: `0/1 Knapsack: ${n} items, capacity ${capacity}`,
    state: dp.map(row => [...row]),
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { weights: weights.join(","), values: values.join(","), capacity }
  });

  for (let i = 1; i <= n && stepNum <= options.maxSteps; i++) {
    for (let w = 1; w <= capacity && stepNum <= options.maxSteps; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          values[i - 1] + dp[i - 1][w - weights[i - 1]]
        );

        if (dp[i][w] > dp[i - 1][w]) {
          steps.push({
            stepNumber: stepNum++,
            description: `Item ${i} (w=${weights[i - 1]}, v=${values[i - 1]}) fits in capacity ${w}. Take it: ${dp[i][w]}`,
            state: dp.map(row => [...row]),
            highlights: {
              primary: [[i, w]],
              secondary: [[i - 1, w], [i - 1, w - weights[i - 1]]],
              completed: []
            },
            variables: options.showVariables ? { item: i, weight: weights[i - 1], value: values[i - 1], [`dp[${i}][${w}]`]: dp[i][w] } : {}
          });
        }
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: `Maximum value: ${dp[n][capacity]}`,
    state: dp.map(row => [...row]),
    highlights: {
      primary: [[n, capacity]],
      secondary: [],
      completed: [[n, capacity]]
    },
    variables: { maxValue: dp[n][capacity] }
  });

  return {
    type: "matrix",
    algorithm: "knapsack",
    title: "0/1 Knapsack Problem",
    description: `Maximize value with capacity ${capacity}`,
    complexity: { time: "O(nW)", space: "O(nW)" },
    data: dp,
    steps: steps
  };
}

function generateLCS(inputData, options) {
  const str1 = inputData?.str1 || "AGGTAB";
  const str2 = inputData?.str2 || "GXTXAYB";
  const m = str1.length;
  const n = str2.length;
  const steps = [];
  let stepNum = 1;

  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

  steps.push({
    stepNumber: stepNum++,
    description: `Find LCS of "${str1}" and "${str2}"`,
    state: dp.map(row => [...row]),
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { str1, str2 }
  });

  for (let i = 1; i <= m && stepNum <= options.maxSteps; i++) {
    for (let j = 1; j <= n && stepNum <= options.maxSteps; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;

        steps.push({
          stepNumber: stepNum++,
          description: `Match! '${str1[i - 1]}' = '${str2[j - 1]}'. LCS length at [${i}][${j}] = ${dp[i][j]}`,
          state: dp.map(row => [...row]),
          highlights: {
            primary: [[i, j]],
            secondary: [[i - 1, j - 1]],
            completed: []
          },
          variables: options.showVariables ? { char: str1[i - 1], [`dp[${i}][${j}]`]: dp[i][j] } : {}
        });
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: `LCS length: ${dp[m][n]}`,
    state: dp.map(row => [...row]),
    highlights: {
      primary: [[m, n]],
      secondary: [],
      completed: [[m, n]]
    },
    variables: { lcsLength: dp[m][n] }
  });

  return {
    type: "matrix",
    algorithm: "lcs",
    title: "Longest Common Subsequence",
    description: `Find LCS of "${str1}" and "${str2}"`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    data: dp,
    steps: steps
  };
}

function generateLIS(inputData, options) {
  const arr = inputData?.array || [10, 22, 9, 33, 21, 50, 41, 60];
  const n = arr.length;
  const steps = [];
  let stepNum = 1;

  const dp = Array(n).fill(1);

  steps.push({
    stepNumber: stepNum++,
    description: "Find Longest Increasing Subsequence",
    state: [...dp],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { array: arr.join(",") }
  });

  for (let i = 1; i < n && stepNum <= options.maxSteps; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[i] > arr[j] && dp[i] < dp[j] + 1) {
        dp[i] = dp[j] + 1;

        steps.push({
          stepNumber: stepNum++,
          description: `arr[${i}]=${arr[i]} > arr[${j}]=${arr[j]}: dp[${i}] = dp[${j}] + 1 = ${dp[i]}`,
          state: [...dp],
          highlights: {
            primary: [i],
            secondary: [j],
            completed: []
          },
          variables: options.showVariables ? { i, j, "arr[i]": arr[i], "arr[j]": arr[j], [`dp[${i}]`]: dp[i] } : {}
        });
      }
    }
  }

  const lisLength = Math.max(...dp);

  steps.push({
    stepNumber: stepNum,
    description: `LIS length: ${lisLength}`,
    state: [...dp],
    highlights: {
      primary: [],
      secondary: [],
      completed: dp.map((v, i) => v === lisLength ? i : -1).filter(i => i >= 0)
    },
    variables: { lisLength }
  });

  return {
    type: "dp",
    algorithm: "lis",
    title: "Longest Increasing Subsequence",
    description: "Find length of longest increasing subsequence",
    complexity: { time: "O(n^2)", space: "O(n)" },
    data: arr,
    steps: steps
  };
}

function generateCoinChange(inputData, options) {
  const coins = inputData?.coins || [1, 2, 5];
  const amount = inputData?.amount || 11;
  const steps = [];
  let stepNum = 1;

  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  steps.push({
    stepNumber: stepNum++,
    description: `Minimum coins for amount ${amount} using coins [${coins.join(", ")}]`,
    state: dp.map(v => v === Infinity ? "INF" : v),
    highlights: { primary: [0], secondary: [], completed: [] },
    variables: { coins: coins.join(","), amount, "dp[0]": 0 }
  });

  for (let i = 1; i <= amount && stepNum <= options.maxSteps; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;

        steps.push({
          stepNumber: stepNum++,
          description: `Amount ${i}: Use coin ${coin}, dp[${i}] = dp[${i - coin}] + 1 = ${dp[i]}`,
          state: dp.map(v => v === Infinity ? "INF" : v),
          highlights: {
            primary: [i],
            secondary: [i - coin],
            completed: []
          },
          variables: options.showVariables ? { amount: i, coin, [`dp[${i}]`]: dp[i] } : {}
        });
      }
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: `Minimum coins needed: ${dp[amount] === Infinity ? "Not possible" : dp[amount]}`,
    state: dp.map(v => v === Infinity ? "INF" : v),
    highlights: {
      primary: [],
      secondary: [],
      completed: [amount]
    },
    variables: { result: dp[amount] === Infinity ? -1 : dp[amount] }
  });

  return {
    type: "dp",
    algorithm: "coin_change",
    title: "Coin Change Problem",
    description: `Minimum coins for amount ${amount}`,
    complexity: { time: "O(amount * coins)", space: "O(amount)" },
    data: { coins, amount },
    steps: steps
  };
}
