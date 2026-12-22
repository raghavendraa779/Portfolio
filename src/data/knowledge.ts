import type { KnowledgeArea } from '../types/portfolio';

export const INLINE_INTERESTS: string[] = [
  'Programming',
  'Data Structures & Algorithms',
  'Computer Science Fundamentals',
  'Operating Systems',
  'Computer Networks',
  'Web Development',
];

export const KNOWLEDGE_AREAS: KnowledgeArea[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    summary:
      'Writing clear, maintainable code and understanding how language abstractions map to computation.',
    topics: ['Problem Decomposition', 'Type Systems', 'Debugging', 'Code Structure'],
  },
  {
    id: 'cs-fundamentals',
    index: '02',
    title: 'Computer Science Fundamentals',
    summary:
      'Core concepts that underpin software systems, from data representation to how instructions execute.',
    topics: ['Number Representation', 'Memory & Architecture', 'Discrete Foundations', 'Complexity Basics'],
  },
  {
    id: 'dsa',
    index: '03',
    title: 'Data Structures & Algorithms',
    summary:
      'Choosing appropriate representations and analyzing time and space trade-offs for solving problems.',
    topics: ['Arrays & Linked Lists', 'Trees & Graphs', 'Searching & Sorting', 'Asymptotic Analysis'],
  },
  {
    id: 'operating-systems',
    index: '04',
    title: 'Operating Systems',
    summary:
      'How operating systems manage hardware resources, isolate execution, and coordinate concurrent work.',
    topics: ['Processes & Threads', 'Scheduling', 'Virtual Memory', 'File Systems'],
  },
  {
    id: 'computer-networks',
    index: '05',
    title: 'Computer Networks',
    summary:
      'How machines exchange data reliably across layered protocols from local links to the web.',
    topics: ['TCP/IP Model', 'HTTP & DNS', 'Routing Basics', 'Sockets & Transport'],
  },
  {
    id: 'web-development',
    index: '06',
    title: 'Web Development',
    summary:
      'Building accessible, responsive, and well-structured interfaces using modern browser standards.',
    topics: ['HTML & Accessibility', 'CSS & Layout Systems', 'TypeScript & React', 'Client Performance'],
  },
];
