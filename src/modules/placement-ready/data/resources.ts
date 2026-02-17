export interface ResourceSection {
  heading: string
  content: string
}

export interface Resource {
  id: string
  title: string
  category: string
  description: string
  sections: ResourceSection[]
}

export const PLACEMENT_RESOURCES: Resource[] = [
  {
    id: '1',
    title: 'DSA Fundamentals',
    category: 'Technical',
    description: 'Core data structures and algorithms every developer should know for technical interviews.',
    sections: [
      {
        heading: 'Arrays & Strings',
        content: 'Master array manipulation, two-pointer technique, sliding window, and string pattern matching. Practice problems: Two Sum, Maximum Subarray, Longest Substring Without Repeating Characters.',
      },
      {
        heading: 'Linked Lists',
        content: 'Singly and doubly linked lists, reversal, cycle detection, merge operations. Key patterns: dummy nodes, fast/slow pointers.',
      },
      {
        heading: 'Stacks & Queues',
        content: 'LIFO and FIFO operations, monotonic stacks, queue using stacks. Applications: valid parentheses, next greater element, level-order traversal.',
      },
      {
        heading: 'Trees & Graphs',
        content: 'Binary trees, BST, BFS/DFS, graph representation (adjacency list/matrix). Traversals: inorder, preorder, postorder. Common problems: path sum, lowest common ancestor, topological sort.',
      },
      {
        heading: 'Sorting & Searching',
        content: 'Binary search, merge sort, quick sort. Time complexity analysis. Practice: search in rotated array, find kth largest, merge intervals.',
      },
    ],
  },
  {
    id: '2',
    title: 'System Design Basics',
    category: 'Technical',
    description: 'High-level design concepts for building scalable systems.',
    sections: [
      {
        heading: 'Load Balancing',
        content: 'Distribute traffic across servers using round-robin, least connections, or consistent hashing. Understand when to use each strategy.',
      },
      {
        heading: 'Caching',
        content: 'Cache-aside, write-through, write-behind. Redis/Memcached. Cache invalidation strategies and TTL. When to cache and what to cache.',
      },
      {
        heading: 'Databases',
        content: 'SQL vs NoSQL. Scaling reads (replicas) and writes (sharding). CAP theorem. Indexing and query optimization.',
      },
      {
        heading: 'Message Queues',
        content: 'Async processing with Kafka, RabbitMQ, or SQS. Decoupling services, event-driven architecture. Ordering and exactly-once delivery.',
      },
      {
        heading: 'API Design',
        content: 'REST vs gRPC. Idempotency, versioning, rate limiting. Design for clarity and consistency.',
      },
    ],
  },
  {
    id: '3',
    title: 'Behavioral Interview Guide',
    category: 'Soft Skills',
    description: 'How to answer behavioral questions using the STAR method.',
    sections: [
      {
        heading: 'STAR Method',
        content: 'Situation: Set the context. Task: Your responsibility. Action: What you did (steps, ownership). Result: Outcome and what you learned. Keep answers under 2 minutes.',
      },
      {
        heading: 'Common Questions',
        content: 'Tell me about yourself. Biggest challenge. Conflict with a teammate. Failure and learning. Why this company? Prepare 5–7 stories that can be adapted to different questions.',
      },
      {
        heading: 'Leadership & Ownership',
        content: 'Examples of leading a project, mentoring, or driving consensus. Show initiative and accountability without sounding arrogant.',
      },
      {
        heading: 'Handling Difficult Situations',
        content: 'Deadline pressure, unclear requirements, disagreeing with a manager. Focus on communication, prioritization, and outcome.',
      },
      {
        heading: 'Questions to Ask',
        content: 'Ask about team culture, day-to-day work, growth, and challenges. Shows interest and helps you evaluate the role.',
      },
    ],
  },
  {
    id: '4',
    title: 'Resume Best Practices',
    category: 'Career',
    description: 'How to write a resume that gets shortlisted.',
    sections: [
      {
        heading: 'Structure',
        content: 'One page for under 5 years experience. Clear sections: Education, Experience, Projects, Skills. Use bullet points, not paragraphs. Reverse chronological order.',
      },
      {
        heading: 'Impact-Oriented Bullets',
        content: 'Start with strong action verbs. Use numbers: "Reduced latency by 40%", "Led team of 4". Focus on impact and outcome, not just duties.',
      },
      {
        heading: 'Skills Section',
        content: 'List technologies relevant to the job. Group by category (Languages, Frameworks, Tools). Avoid "soft skills" here; show them in experience.',
      },
      {
        heading: 'Projects',
        content: 'Include 2–3 relevant projects with tech stack and link to GitHub/demo. Describe problem, your role, and result. Side projects count.',
      },
      {
        heading: 'ATS & Formatting',
        content: 'Use simple formatting so ATS can parse. Avoid tables and graphics in the body. Save as PDF. Tailor keywords to the job description.',
      },
    ],
  },
]
