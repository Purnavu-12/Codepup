export const lessons = {
  'Introduction to Arrays': {
    title: 'Introduction to Arrays',
    content: [
      {
        type: 'text',
        value: 'An array is a data structure that stores a collection of elements of the same type in contiguous memory locations. Each element is identified by an index or a key. Arrays are one of the most fundamental data structures and are used in almost every programming language.'
      },
      {
        type: 'image',
        value: 'https://www.w3schools.com/dsa/arr.gif',
        alt: 'Array representation'
      },
      {
        type: 'text',
        value: 'Here is an example of how to declare and initialize an array in JavaScript:'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `const fruits = ['Apple', 'Banana', 'Orange'];\nconsole.log(fruits);`
      }
    ]
  },
  'Two Pointer Technique': {
    title: 'Two Pointer Technique',
    content: [
      {
        type: 'text',
        value: 'The two-pointer technique is a common algorithm used to solve problems involving sorted arrays or linked lists. It involves using two pointers to iterate through the data structure, often from opposite ends, to find a pair of elements that satisfy a certain condition.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `function twoSum(arr, target) {\n  let left = 0;\n  let right = arr.length - 1;\n  while (left < right) {\n    const sum = arr[left] + arr[right];\n    if (sum === target) {\n      return [left, right];\n    } else if (sum < target) {\n      left++;\n    } else {\n      right--;\n    }\n  }\n  return [];\n}`
      }
    ]
  },
  'Sliding Window': {
    title: 'Sliding Window',
    content: [
      {
        type: 'text',
        value: 'The sliding window technique is used to solve problems that involve finding a subarray or substring that satisfies a certain condition. It involves using a window of a certain size that slides over the data structure, and the condition is checked for each window.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `function maxSubarraySum(arr, k) {\n  let maxSum = 0;\n  let windowSum = 0;\n  let windowStart = 0;\n  for (let windowEnd = 0; windowEnd < arr.length; windowEnd++) {\n    windowSum += arr[windowEnd];\n    if (windowEnd >= k - 1) {\n      maxSum = Math.max(maxSum, windowSum);\n      windowSum -= arr[windowStart];\n      windowStart++;\n    }\n  }\n  return maxSum;\n}`
      }
    ]
  },
  'Prefix Sum': {
    title: 'Prefix Sum',
    content: [
      {
        type: 'text',
        value: 'A prefix sum array is an array where each element is the sum of all the elements before it and itself in the original array. It is used to efficiently calculate the sum of a range of elements in an array.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `function prefixSum(arr) {\n  const prefix = [arr[0]];\n  for (let i = 1; i < arr.length; i++) {\n    prefix.push(prefix[i - 1] + arr[i]);\n  }\n  return prefix;\n}`
      }
    ]
  },
  'Hash Maps': {
    title: 'Hash Maps',
    content: [
      {
        type: 'text',
        value: 'A hash map is a data structure that stores key-value pairs. It uses a hash function to compute an index into an array of buckets or slots, from which the desired value can be found.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `const map = new Map();\nmap.set('name', 'John');\nmap.set('age', 30);\nconsole.log(map.get('name'));`
      }
    ]
  },
  'Singly Linked List': {
    title: 'Singly Linked List',
    content: [
      {
        type: 'text',
        value: 'A singly linked list is a linear data structure where each element is a separate object. Each element (we will call it a node) of a list is comprising of two items - the data and a reference to the next node.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Node {\n  constructor(data) {\n    this.data = data;\n    this.next = null;\n  }\n}\n\nclass LinkedList {\n  constructor() {\n    this.head = null;\n  }\n}`
      }
    ]
  },
  'Doubly Linked List': {
    title: 'Doubly Linked List',
    content: [
      {
        type: 'text',
        value: 'A doubly linked list is a linked data structure that consists of a set of sequentially linked records called nodes. Each node contains three fields: two link fields (references to the previous and to the next node in the sequence of nodes) and one data field.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Node {\n  constructor(data) {\n    this.data = data;\n    this.next = null;\n    this.prev = null;\n  }\n}\n\nclass DoublyLinkedList {\n  constructor() {\n    this.head = null;\n    this.tail = null;\n  }\n}`
      }
    ]
  },
  'Circular Linked List': {
    title: 'Circular Linked List',
    content: [
      {
        type: 'text',
        value: 'A circular linked list is a variation of a linked list in which the last node points to the first node, forming a circle. There is no null at the end.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Node {\n  constructor(data) {\n    this.data = data;\n    this.next = null;\n  }\n}\n\nclass CircularLinkedList {\n  constructor() {\n    this.head = null;\n  }\n}`
      }
    ]
  },
  'Fast & Slow Pointers': {
    title: 'Fast & Slow Pointers',
    content: [
      {
        type: 'text',
        value: 'The fast and slow pointer approach, also known as the tortoise and hare algorithm, is a pointer algorithm that uses two pointers which move through the sequence at different speeds. This approach is often used to detect cycles in a linked list.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `function hasCycle(head) {\n  let fast = head;\n  let slow = head;\n  while (fast && fast.next) {\n    fast = fast.next.next;\n    slow = slow.next;\n    if (fast === slow) {\n      return true;\n    }\n  }\n  return false;\n}`
      }
    ]
  },
  'Stack Implementation': {
    title: 'Stack Implementation',
    content: [
      {
        type: 'text',
        value: 'A stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. It has two main operations: push, which adds an element to the top of the stack, and pop, which removes the top element.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Stack {\n  constructor() {\n    this.items = [];\n  }\n\n  push(element) {\n    this.items.push(element);\n  }\n\n  pop() {\n    if (this.items.length === 0) {\n      return 'Underflow';\n    }\n    return this.items.pop();\n  }\n}`
      }
    ]
  },
  'Queue Implementation': {
    title: 'Queue Implementation',
    content: [
      {
        type: 'text',
        value: 'A queue is a linear data structure that follows the First-In-First-Out (FIFO) principle. It has two main operations: enqueue, which adds an element to the rear of the queue, and dequeue, which removes the front element.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Queue {\n  constructor() {\n    this.items = [];\n  }\n\n  enqueue(element) {\n    this.items.push(element);\n  }\n\n  dequeue() {\n    if (this.items.length === 0) {\n      return 'Underflow';\n    }\n    return this.items.shift();\n  }\n}`
      }
    ]
  },
  'Monotonic Stack': {
    title: 'Monotonic Stack',
    content: [
      {
        type: 'text',
        value: 'A monotonic stack is a stack whose elements are always in a sorted order (either increasing or decreasing). It is used to solve problems that involve finding the next greater or smaller element for each element in an array.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `function nextGreaterElement(arr) {\n  const stack = [];\n  const result = new Array(arr.length).fill(-1);\n  for (let i = 0; i < arr.length; i++) {\n    while (stack.length > 0 && arr[i] > arr[stack[stack.length - 1]]) {\n      result[stack.pop()] = arr[i];\n    }\n    stack.push(i);\n  }\n  return result;\n}`
      }
    ]
  },
  'Priority Queue': {
    title: 'Priority Queue',
    content: [
      {
        type: 'text',
        value: 'A priority queue is a special type of queue in which each element has a priority associated with it. Elements with higher priority are served before elements with lower priority.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class PriorityQueue {\n  constructor() {\n    this.items = [];\n  }\n\n  enqueue(element, priority) {\n    const queueElement = { element, priority };\n    let added = false;\n    for (let i = 0; i < this.items.length; i++) {\n      if (queueElement.priority < this.items[i].priority) {\n        this.items.splice(i, 0, queueElement);\n        added = true;\n        break;\n      }\n    }\n    if (!added) {\n      this.items.push(queueElement);\n    }\n  }\n\n  dequeue() {\n    if (this.items.length === 0) {\n      return 'Underflow';\n    }\n    return this.items.shift();\n  }\n}`
      }
    ]
  },
  'Binary Trees': {
    title: 'Binary Trees',
    content: [
      {
        type: 'text',
        value: 'A binary tree is a tree data structure in which each node has at most two children, which are referred to as the left child and the right child.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Node {\n  constructor(data) {\n    this.data = data;\n    this.left = null;\n    this.right = null;\n  }\n}\n\nclass BinaryTree {\n  constructor() {\n    this.root = null;\n  }\n}`
      }
    ]
  },
  'BST': {
    title: 'Binary Search Trees',
    content: [
      {
        type: 'text',
        value: 'A binary search tree (BST) is a special type of binary tree where the value of each node is greater than or equal to the values in all nodes in that node\'s left subtree and less than the values in all nodes in that node\'s right subtree.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `class Node {\n  constructor(data) {\n    this.data = data;\n    this.left = null;\n    this.right = null;\n  }\n}\n\nclass BST {\n  constructor() {\n    this.root = null;\n  }\n\n  insert(data) {\n    const newNode = new Node(data);\n    if (this.root === null) {\n      this.root = newNode;\n    } else {\n      this.insertNode(this.root, newNode);\n    }\n  }\n\n  insertNode(node, newNode) {\n    if (newNode.data < node.data) {\n      if (node.left === null) {\n        node.left = newNode;\n      } else {\n        this.insertNode(node.left, newNode);\n      }\n    } else {\n      if (node.right === null) {\n        node.right = newNode;\n      } else {\n        this.insertNode(node.right, newNode);\n      }\n    }\n  }\n}`
      }
    ]
  },
  'AVL Trees': {
    title: 'AVL Trees',
    content: [
      {
        type: 'text',
        value: 'An AVL tree is a self-balancing binary search tree. It was the first such data structure to be invented. In an AVL tree, the heights of the two child subtrees of any node differ by at most one; if at any time they differ by more than one, rebalancing is done to restore this property.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `// AVL tree implementation will be added here`
      }
    ]
  },
  'Graph Traversals': {
    title: 'Graph Traversals',
    content: [
      {
        type: 'text',
        value: 'Graph traversal is the process of visiting every vertex and edge exactly once in a well-defined order. There are two main graph traversal algorithms: Breadth-First Search (BFS) and Depth-First Search (DFS).'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `// BFS and DFS implementations will be added here`
      }
    ]
  },
  'Shortest Path Algorithms': {
    title: 'Shortest Path Algorithms',
    content: [
      {
        type: 'text',
        value: 'A shortest path algorithm is an algorithm that is used to find the shortest path between two vertices in a graph. Some popular shortest path algorithms are Dijkstra\'s algorithm and Bellman-Ford algorithm.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `// Dijkstra\'s algorithm implementation will be added here`
      }
    ]
  },
  '1D DP': {
    title: '1D Dynamic Programming',
    content: [
      {
        type: 'text',
        value: '1D dynamic programming is a technique used to solve problems by breaking them down into smaller overlapping subproblems. The solutions to the subproblems are stored in a 1D array to avoid recomputation.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `// 1D DP implementation will be added here`
      }
    ]
  },
  '2D DP': {
    title: '2D Dynamic Programming',
    content: [
      {
        type: 'text',
        value: '2D dynamic programming is a technique used to solve problems by breaking them down into smaller overlapping subproblems. The solutions to the subproblems are stored in a 2D array to avoid recomputation.'
      },
      {
        type: 'code',
        language: 'javascript',
        value: `// 2D DP implementation will be added here`
      }
    ]
  }
};