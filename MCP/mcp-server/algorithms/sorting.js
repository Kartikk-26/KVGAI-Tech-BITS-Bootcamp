/**
 * Sorting Algorithm Visualizations
 * Generates step-by-step visualization data for sorting algorithms
 */

export function generateSortingVisualization(algorithm, inputData, options) {
  const data = inputData || [64, 34, 25, 12, 22, 11, 90];

  switch (algorithm) {
    case "bubble_sort":
      return generateBubbleSort(data, options);
    case "selection_sort":
      return generateSelectionSort(data, options);
    case "insertion_sort":
      return generateInsertionSort(data, options);
    case "merge_sort":
      return generateMergeSort(data, options);
    case "quick_sort":
      return generateQuickSort(data, options);
    default:
      return generateBubbleSort(data, options);
  }
}

function generateBubbleSort(data, options) {
  const arr = [...data];
  const steps = [];
  const n = arr.length;

  steps.push({
    stepNumber: 1,
    description: "Initial array - starting bubble sort",
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: { comparisons: 0, swaps: 0 }
  });

  let comparisons = 0;
  let swaps = 0;
  let stepNum = 2;

  for (let i = 0; i < n - 1 && stepNum <= options.maxSteps; i++) {
    for (let j = 0; j < n - i - 1 && stepNum <= options.maxSteps; j++) {
      comparisons++;

      if (arr[j] > arr[j + 1]) {
        // Swap needed
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;

        steps.push({
          stepNumber: stepNum++,
          description: `Compare ${arr[j + 1]} > ${arr[j]}: Swap needed`,
          state: [...arr],
          highlights: {
            primary: [j, j + 1],
            secondary: [],
            completed: Array.from({ length: i }, (_, k) => n - 1 - k)
          },
          variables: options.showVariables ? { i, j, comparisons, swaps } : {}
        });
      } else {
        steps.push({
          stepNumber: stepNum++,
          description: `Compare ${arr[j]} <= ${arr[j + 1]}: No swap needed`,
          state: [...arr],
          highlights: {
            primary: [j, j + 1],
            secondary: [],
            completed: Array.from({ length: i }, (_, k) => n - 1 - k)
          },
          variables: options.showVariables ? { i, j, comparisons, swaps } : {}
        });
      }
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: "Array sorted! Bubble sort complete.",
    state: [...arr],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: n }, (_, i) => i)
    },
    variables: options.showVariables ? { comparisons, swaps, result: "Sorted" } : {}
  });

  return {
    type: "array",
    algorithm: "bubble_sort",
    title: "Bubble Sort",
    description: "Compare adjacent elements and swap if out of order",
    complexity: { time: "O(n^2)", space: "O(1)" },
    data: data,
    steps: steps
  };
}

function generateSelectionSort(data, options) {
  const arr = [...data];
  const steps = [];
  const n = arr.length;

  steps.push({
    stepNumber: 1,
    description: "Initial array - starting selection sort",
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: {}
  });

  let stepNum = 2;

  for (let i = 0; i < n - 1 && stepNum <= options.maxSteps; i++) {
    let minIdx = i;

    steps.push({
      stepNumber: stepNum++,
      description: `Finding minimum in unsorted portion starting at index ${i}`,
      state: [...arr],
      highlights: {
        primary: [i],
        secondary: Array.from({ length: n - i - 1 }, (_, k) => i + k + 1),
        completed: Array.from({ length: i }, (_, k) => k)
      },
      variables: options.showVariables ? { i, minIdx, minValue: arr[minIdx] } : {}
    });

    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i && stepNum <= options.maxSteps) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];

      steps.push({
        stepNumber: stepNum++,
        description: `Swap ${arr[minIdx]} with ${arr[i]} (minimum found at index ${minIdx})`,
        state: [...arr],
        highlights: {
          primary: [i, minIdx],
          secondary: [],
          completed: Array.from({ length: i + 1 }, (_, k) => k)
        },
        variables: options.showVariables ? { i, minIdx, swapped: true } : {}
      });
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: "Array sorted! Selection sort complete.",
    state: [...arr],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: n }, (_, i) => i)
    },
    variables: {}
  });

  return {
    type: "array",
    algorithm: "selection_sort",
    title: "Selection Sort",
    description: "Find minimum element and place at beginning",
    complexity: { time: "O(n^2)", space: "O(1)" },
    data: data,
    steps: steps
  };
}

function generateInsertionSort(data, options) {
  const arr = [...data];
  const steps = [];
  const n = arr.length;

  steps.push({
    stepNumber: 1,
    description: "Initial array - first element is considered sorted",
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [0] },
    variables: {}
  });

  let stepNum = 2;

  for (let i = 1; i < n && stepNum <= options.maxSteps; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      stepNumber: stepNum++,
      description: `Insert ${key} into sorted portion`,
      state: [...arr],
      highlights: {
        primary: [i],
        secondary: Array.from({ length: i }, (_, k) => k),
        completed: []
      },
      variables: options.showVariables ? { key, i, j } : {}
    });

    while (j >= 0 && arr[j] > key && stepNum <= options.maxSteps) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;

    if (stepNum <= options.maxSteps) {
      steps.push({
        stepNumber: stepNum++,
        description: `Placed ${key} at position ${j + 1}`,
        state: [...arr],
        highlights: {
          primary: [j + 1],
          secondary: [],
          completed: Array.from({ length: i + 1 }, (_, k) => k)
        },
        variables: options.showVariables ? { key, insertedAt: j + 1 } : {}
      });
    }
  }

  steps.push({
    stepNumber: stepNum,
    description: "Array sorted! Insertion sort complete.",
    state: [...arr],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: n }, (_, i) => i)
    },
    variables: {}
  });

  return {
    type: "array",
    algorithm: "insertion_sort",
    title: "Insertion Sort",
    description: "Build sorted array by inserting elements one by one",
    complexity: { time: "O(n^2)", space: "O(1)" },
    data: data,
    steps: steps
  };
}

function generateMergeSort(data, options) {
  const arr = [...data];
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: "Initial array - starting merge sort (divide and conquer)",
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: {}
  });

  // Simplified merge sort visualization showing key merging steps
  function mergeSortHelper(arr, left, right) {
    if (left >= right || stepNum > options.maxSteps) return;

    const mid = Math.floor((left + right) / 2);

    steps.push({
      stepNumber: stepNum++,
      description: `Divide: Split array from index ${left} to ${right} at mid=${mid}`,
      state: [...arr],
      highlights: {
        primary: [mid],
        secondary: Array.from({ length: right - left + 1 }, (_, k) => left + k),
        completed: []
      },
      variables: options.showVariables ? { left, mid, right } : {}
    });

    mergeSortHelper(arr, left, mid);
    mergeSortHelper(arr, mid + 1, right);

    if (stepNum <= options.maxSteps) {
      merge(arr, left, mid, right);
    }
  }

  function merge(arr, left, mid, right) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      j++;
      k++;
    }

    steps.push({
      stepNumber: stepNum++,
      description: `Merge: Combined subarrays [${left}-${mid}] and [${mid + 1}-${right}]`,
      state: [...arr],
      highlights: {
        primary: Array.from({ length: right - left + 1 }, (_, k) => left + k),
        secondary: [],
        completed: []
      },
      variables: options.showVariables ? { merged: arr.slice(left, right + 1) } : {}
    });
  }

  mergeSortHelper(arr, 0, arr.length - 1);

  steps.push({
    stepNumber: stepNum,
    description: "Array sorted! Merge sort complete.",
    state: [...arr],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: arr.length }, (_, i) => i)
    },
    variables: {}
  });

  return {
    type: "array",
    algorithm: "merge_sort",
    title: "Merge Sort",
    description: "Divide array into halves, sort, and merge back",
    complexity: { time: "O(n log n)", space: "O(n)" },
    data: data,
    steps: steps
  };
}

function generateQuickSort(data, options) {
  const arr = [...data];
  const steps = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    description: "Initial array - starting quick sort",
    state: [...arr],
    highlights: { primary: [], secondary: [], completed: [] },
    variables: {}
  });

  function quickSortHelper(arr, low, high) {
    if (low >= high || stepNum > options.maxSteps) return;

    const pivot = arr[high];

    steps.push({
      stepNumber: stepNum++,
      description: `Choose pivot: ${pivot} at index ${high}`,
      state: [...arr],
      highlights: {
        primary: [high],
        secondary: Array.from({ length: high - low }, (_, k) => low + k),
        completed: []
      },
      variables: options.showVariables ? { pivot, low, high } : {}
    });

    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    const pivotIndex = i + 1;

    if (stepNum <= options.maxSteps) {
      steps.push({
        stepNumber: stepNum++,
        description: `Partition complete: Pivot ${pivot} at correct position ${pivotIndex}`,
        state: [...arr],
        highlights: {
          primary: [pivotIndex],
          secondary: [],
          completed: [pivotIndex]
        },
        variables: options.showVariables ? { pivotIndex, pivot } : {}
      });
    }

    quickSortHelper(arr, low, pivotIndex - 1);
    quickSortHelper(arr, pivotIndex + 1, high);
  }

  quickSortHelper(arr, 0, arr.length - 1);

  steps.push({
    stepNumber: stepNum,
    description: "Array sorted! Quick sort complete.",
    state: [...arr],
    highlights: {
      primary: [],
      secondary: [],
      completed: Array.from({ length: arr.length }, (_, i) => i)
    },
    variables: {}
  });

  return {
    type: "array",
    algorithm: "quick_sort",
    title: "Quick Sort",
    description: "Pick a pivot, partition around it, and recurse",
    complexity: { time: "O(n log n)", space: "O(log n)" },
    data: data,
    steps: steps
  };
}
