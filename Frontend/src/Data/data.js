const data=[
  {
    "id": 1,
    "question": "What is the time complexity of recursive Fibonacci without memoization?",
    "answer": "The time complexity is O(2^n) because it solves the same subproblems multiple times."
  },
  {
    "id": 2,
    "question": "What is the main disadvantage of recursive Fibonacci implementation?",
    "answer": "It is inefficient for large inputs due to repeated calculations and stack overflow risk."
  },
  {
    "id": 3,
    "question": "What is memoization in the context of recursion?",
    "answer": "Memoization is an optimization technique where previously computed results are stored to avoid redundant calculations."
  },
  {
    "id": 4,
    "question": "What is the average-case time complexity of Quick Sort?",
    "answer": "The average-case time complexity is O(n log n)."
  },
  {
    "id": 5,
    "question": "What is the worst-case time complexity of Quick Sort?",
    "answer": "The worst-case time complexity is O(n^2), which occurs when the pivot is always the smallest or largest element."
  }
]

export default data;
