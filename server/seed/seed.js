import 'dotenv/config';
import mongoose from 'mongoose';
import Test from '../models/Test.js';
import Placement from '../models/Placement.js';
import { connectDB } from '../config/db.js';

const q = (prompt, options, answer, explanation) => ({ prompt, options, answer, explanation });
const tests = [
  { title: 'Data Structures & Algorithms', company: 'Google', category: 'DSA', difficulty: 'Advanced', duration: 20, questions: [
    q('What is the average time complexity of searching in a balanced binary search tree?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'A balanced BST has logarithmic height, so search visits O(log n) nodes.'),
    q('Which data structure is best suited to implement an LRU cache?', ['Stack + queue', 'Hash map + doubly linked list', 'Binary heap', 'Trie + array'], 1, 'The map gives O(1) lookup and a doubly linked list supports O(1) recency updates.'),
    q('BFS finds shortest paths in an unweighted graph using which structure?', ['Stack', 'Queue', 'Heap', 'Set'], 1, 'A queue explores vertices in increasing distance from the source.'),
    q('What is the worst case time complexity of quicksort?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 2, 'Highly unbalanced partitions can create a recursion depth of n.'),
    q('Which traversal of a BST returns values in sorted order?', ['Preorder', 'Inorder', 'Postorder', 'Level order'], 1, 'Inorder traversal visits left subtree, root, then right subtree.'),
  ] },
  { title: 'Quantitative Aptitude', company: 'Amazon', category: 'Aptitude', difficulty: 'Intermediate', duration: 15, questions: [
    q('A product costs ₹800 after a 20% discount. What was its marked price?', ['₹960', '₹1,000', '₹1,020', '₹1,200'], 1, '₹800 is 80% of the marked price, so 800 ÷ 0.8 = ₹1,000.'),
    q('A train travels 180 km in 2.5 hours. What is its average speed?', ['60 km/h', '68 km/h', '72 km/h', '75 km/h'], 2, 'Average speed = distance ÷ time = 180 ÷ 2.5 = 72 km/h.'),
    q('If 5 workers finish a task in 12 days, how many days will 10 workers take at the same rate?', ['4', '5', '6', '8'], 2, 'The total work is 5 × 12 = 60 worker-days; 60 ÷ 10 = 6 days.'),
    q('What is 15% of 240?', ['24', '30', '36', '40'], 2, '0.15 × 240 = 36.'),
  ] },
  { title: 'Core Computer Science', company: 'Microsoft', category: 'Core CS', difficulty: 'Intermediate', duration: 18, questions: [
    q('Which ACID property ensures committed data survives a system crash?', ['Atomicity', 'Consistency', 'Isolation', 'Durability'], 3, 'Durability guarantees committed changes persist after failures.'),
    q('Which layer of the OSI model is responsible for routing?', ['Data Link', 'Network', 'Transport', 'Session'], 1, 'The Network layer routes packets between networks.'),
    q('What does a semaphore primarily control?', ['Memory allocation', 'Access to shared resources', 'CPU scheduling', 'Disk fragmentation'], 1, 'Semaphores coordinate concurrent access to shared resources.'),
    q('Which SQL clause filters groups after aggregation?', ['WHERE', 'ORDER BY', 'HAVING', 'LIMIT'], 2, 'HAVING applies conditions to aggregated groups.'),
  ] },
  { title: 'Problem Solving', company: 'Adobe', category: 'DSA', difficulty: 'Intermediate', duration: 18, questions: [
    q('Which algorithm detects a cycle in a directed graph in O(V + E)?', ['Kruskal', 'DFS with recursion stack', 'Binary search', 'Dijkstra'], 1, 'DFS plus a recursion-stack marker detects back edges in linear time.'),
    q('A min-heap provides which time complexity for extracting its minimum?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Removing the root and restoring heap order takes O(log n).'),
    q('Which sorting algorithm is stable by default?', ['Heap sort', 'Quick sort', 'Merge sort', 'Selection sort'], 2, 'A standard merge sort preserves the order of equal elements.'),
  ] },
];
const placements = [
  { company: 'Google', year: 2025, role: 'Software Engineer', packageLpa: 32, minCgpa: 8, rounds: ['Online assessment', 'Technical interview 1', 'Technical interview 2', 'Googleyness & leadership'], questions: ['Merge overlapping intervals', 'Design a URL shortener', 'Explain consistency models'] },
  { company: 'Amazon', year: 2025, role: 'SDE I', packageLpa: 28, minCgpa: 7.5, rounds: ['Online assessment', 'Technical interview 1', 'Technical interview 2', 'Bar raiser'], questions: ['Find the longest substring without repeating characters', 'Design an online bookstore', 'Tell me about a time you showed ownership'] },
  { company: 'Microsoft', year: 2025, role: 'Software Engineer', packageLpa: 24, minCgpa: 7, rounds: ['Online assessment', 'Technical interview 1', 'Technical interview 2', 'Hiring manager'], questions: ['Reverse a linked list in groups of k', 'Explain virtual memory', 'Design a notification service'] },
  { company: 'Adobe', year: 2024, role: 'Member of Technical Staff', packageLpa: 26, minCgpa: 7.5, rounds: ['Online assessment', 'Technical interview 1', 'Technical interview 2', 'HR discussion'], questions: ['Find the median of two sorted arrays', 'Implement an LRU cache', 'How would you debug a memory leak?'] },
  { company: 'Flipkart', year: 2024, role: 'SDE', packageLpa: 22, minCgpa: 7, rounds: ['Coding challenge', 'Technical interview 1', 'Technical interview 2', 'Culture fit'], questions: ['Merge k sorted lists', 'Design a shopping cart', 'Explain database indexing'] },
  { company: 'Atlassian', year: 2024, role: 'Graduate Software Engineer', packageLpa: 21, minCgpa: 7, rounds: ['Online assessment', 'Pair programming', 'System design', 'Values interview'], questions: ['Build a rate limiter', 'Find the shortest path in a grid', 'How do you handle disagreement on a team?'] },
];

try {
  await connectDB();
  await Promise.all([Test.deleteMany({}), Placement.deleteMany({})]);
  await Test.insertMany(tests);
  await Placement.insertMany(placements);
  console.log(`Seeded ${tests.length} tests and ${placements.length} placement records.`);
} finally { await mongoose.disconnect(); }
