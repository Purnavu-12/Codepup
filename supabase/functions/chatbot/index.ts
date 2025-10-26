import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const knowledgeBase: Record<string, string> = {
  "dsa": "Data Structures & Algorithms (DSA) is fundamental to programming. It includes arrays, linked lists, stacks, queues, trees, graphs, and dynamic programming. Mastering DSA helps you solve problems efficiently and ace coding interviews!",
  "array": "Arrays are contiguous memory locations storing elements of the same type. Key techniques include two pointers, sliding window, and prefix sums. Time complexity for access is O(1), insertion/deletion is O(n).",
  "linked list": "Linked Lists are linear data structures where elements are stored in nodes. Each node contains data and a reference to the next node. Useful for dynamic memory allocation and efficient insertions/deletions.",
  "tree": "Trees are hierarchical data structures with a root node and children. Binary trees, BSTs, and AVL trees are common types. Tree traversals include inorder, preorder, and postorder.",
  "graph": "Graphs consist of vertices and edges. They can be directed or undirected. Common algorithms include BFS, DFS, Dijkstra's, and Kruskal's for shortest paths and minimum spanning trees.",
  "dynamic programming": "Dynamic Programming (DP) optimizes recursive solutions by storing results of subproblems. It's used for optimization problems like Fibonacci, knapsack, and longest common subsequence.",
  "c++": "C++ is a powerful programming language with object-oriented features. It includes STL (Standard Template Library) with containers like vectors, maps, and algorithms. Great for competitive programming!",
  "java": "Java is an object-oriented language known for its platform independence. It features strong typing, garbage collection, and a rich collections framework including ArrayList, HashMap, and more.",
  "python": "Python is a high-level, interpreted language known for readability. It's great for data science, web development, and automation. Key libraries include NumPy, Pandas, and Django.",
  "database": "Databases store and organize data. SQL databases (MySQL, PostgreSQL) use structured queries, while NoSQL (MongoDB, Redis) offer flexible schemas. Learn about normalization, indexing, and transactions.",
  "system design": "System Design involves architecting scalable applications. Key concepts include load balancing, caching, database sharding, microservices, and CAP theorem. Practice with real-world examples like designing Twitter or Netflix.",
  "time complexity": "Time complexity measures algorithm efficiency using Big O notation. Common complexities: O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n) linearithmic, O(n²) quadratic.",
  "interview": "Tech interviews typically include coding problems, system design, and behavioral questions. Practice on platforms like LeetCode and HackerRank. Focus on problem-solving approach, communication, and optimization.",
  "stack": "Stacks follow LIFO (Last In First Out) principle. Operations: push, pop, peek. Used in expression evaluation, backtracking, and function call management. Time complexity: O(1) for all operations.",
  "queue": "Queues follow FIFO (First In First Out) principle. Operations: enqueue, dequeue. Used in BFS, scheduling, and buffering. Variants include priority queues and circular queues.",
  "recursion": "Recursion is when a function calls itself. Essential for tree/graph traversals and divide-and-conquer algorithms. Always define base cases to prevent infinite loops.",
  "sorting": "Common sorting algorithms: Quick Sort O(n log n) average, Merge Sort O(n log n) worst case, Bubble Sort O(n²). Each has different space complexity and stability properties.",
  "binary search": "Binary Search divides search space in half each iteration. Works on sorted arrays with O(log n) time complexity. Template: check mid, adjust left or right pointers.",
};

function findBestMatch(question: string): string {
  const lowerQuestion = question.toLowerCase();
  
  for (const [key, value] of Object.entries(knowledgeBase)) {
    if (lowerQuestion.includes(key)) {
      return value;
    }
  }
  
  if (lowerQuestion.includes("hello") || lowerQuestion.includes("hi")) {
    return "Woof woof! 🐕 Hello there! I'm CodePup, your friendly learning assistant! I can help you with DSA, C++, Java, Python, databases, system design, and more. What would you like to learn about?";
  }
  
  if (lowerQuestion.includes("thank")) {
    return "You're very welcome! 🐕 Keep learning and coding! If you have more questions, I'm always here to help. Woof!";
  }
  
  if (lowerQuestion.includes("how are you") || lowerQuestion.includes("how r u")) {
    return "Woof! I'm doing great, thanks for asking! 🐕 I'm excited to help you learn programming! What topic interests you today?";
  }
  
  if (lowerQuestion.includes("help")) {
    return "I can help you with:\n\n🔹 Data Structures & Algorithms (Arrays, Trees, Graphs, DP)\n🔹 Programming Languages (C++, Java, Python)\n🔹 Database Management (SQL, NoSQL)\n🔹 System Design\n🔹 Interview Preparation\n\nJust ask me about any topic!";
  }
  
  return "Woof! 🐕 That's an interesting question! While I specialize in DSA, programming languages, databases, and system design, I might not have specific info on that. Try asking about arrays, trees, graphs, C++, Java, Python, databases, or system design! I'm here to help you ace your coding journey!";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { question } = await req.json();
    
    if (!question || typeof question !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Invalid question' }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const answer = findBestMatch(question);

    return new Response(
      JSON.stringify({ answer }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Internal server error', answer: "Woof! Something went wrong. Please try again! 🐕" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});