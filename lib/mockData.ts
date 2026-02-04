export interface Instructor {
  id: string;
  name: string;
  bio: string;
  avatar: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: number; // in minutes
  completed: boolean;
  type: 'video' | 'reading' | 'quiz';
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  progress: number; // 0-100
  sections: Section[];
  instructorId: string;
  totalDuration: number; // in minutes
  level: string;
}

export const instructors: Instructor[] = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    bio: 'Frontend developer with 10+ years experience teaching React and modern JavaScript.',
    avatar: '👩‍🏫',
  },
  {
    id: 'michael-rodriguez',
    name: 'Michael Rodriguez',
    bio: 'TypeScript expert and open source contributor passionate about type safety.',
    avatar: '👨‍💻',
  },
  {
    id: 'aisha-patel',
    name: 'Aisha Patel',
    bio: 'Accessibility advocate and UX designer focused on inclusive web experiences.',
    avatar: '👩‍🎨',
  },
];

export const courses: Course[] = [
  {
    id: 'react-fundamentals',
    title: 'React Fundamentals',
    description: 'Master the core concepts of React including components, hooks, and state management.',
    thumbnail: '⚛️',
    progress: 65,
    instructorId: 'sarah-chen',
    totalDuration: 480,
    level: 'Beginner',
    sections: [
      {
        id: 'section-1',
        title: 'Getting Started with React',
        lessons: [
          { id: 'lesson-1-1', title: 'Introduction to React', duration: 15, completed: true, type: 'video' },
          { id: 'lesson-1-2', title: 'Setting up your environment', duration: 20, completed: true, type: 'reading' },
          { id: 'lesson-1-3', title: 'Your first component', duration: 25, completed: true, type: 'video' },
          { id: 'lesson-1-4', title: 'Quiz: React Basics', duration: 10, completed: true, type: 'quiz' },
        ],
      },
      {
        id: 'section-2',
        title: 'Components and Props',
        lessons: [
          { id: 'lesson-2-1', title: 'Understanding Components', duration: 30, completed: true, type: 'video' },
          { id: 'lesson-2-2', title: 'Props and Data Flow', duration: 35, completed: true, type: 'video' },
          { id: 'lesson-2-3', title: 'Component Composition', duration: 25, completed: false, type: 'video' },
          { id: 'lesson-2-4', title: 'Practice: Building Components', duration: 40, completed: false, type: 'reading' },
        ],
      },
      {
        id: 'section-3',
        title: 'State and Hooks',
        lessons: [
          { id: 'lesson-3-1', title: 'Introduction to State', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-3-2', title: 'useState Hook', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-3-3', title: 'useEffect Hook', duration: 40, completed: false, type: 'video' },
          { id: 'lesson-3-4', title: 'Custom Hooks', duration: 45, completed: false, type: 'video' },
          { id: 'lesson-3-5', title: 'Quiz: Hooks Mastery', duration: 15, completed: false, type: 'quiz' },
        ],
      },
    ],
  },
  {
    id: 'typescript-essentials',
    title: 'TypeScript Essentials',
    description: 'Learn TypeScript from scratch and write type-safe JavaScript applications.',
    thumbnail: '📘',
    progress: 30,
    instructorId: 'michael-rodriguez',
    totalDuration: 360,
    level: 'Intermediate',
    sections: [
      {
        id: 'section-1',
        title: 'TypeScript Basics',
        lessons: [
          { id: 'lesson-1-1', title: 'What is TypeScript?', duration: 15, completed: true, type: 'video' },
          { id: 'lesson-1-2', title: 'Basic Types', duration: 25, completed: true, type: 'video' },
          { id: 'lesson-1-3', title: 'Interfaces and Types', duration: 30, completed: true, type: 'video' },
          { id: 'lesson-1-4', title: 'Quiz: Type Fundamentals', duration: 10, completed: false, type: 'quiz' },
        ],
      },
      {
        id: 'section-2',
        title: 'Advanced Types',
        lessons: [
          { id: 'lesson-2-1', title: 'Generics', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-2-2', title: 'Union and Intersection Types', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-2-3', title: 'Type Guards', duration: 25, completed: false, type: 'video' },
        ],
      },
      {
        id: 'section-3',
        title: 'TypeScript in Practice',
        lessons: [
          { id: 'lesson-3-1', title: 'Configuring tsconfig', duration: 20, completed: false, type: 'reading' },
          { id: 'lesson-3-2', title: 'Working with Libraries', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-3-3', title: 'Building a TypeScript Project', duration: 60, completed: false, type: 'video' },
          { id: 'lesson-3-4', title: 'Final Assessment', duration: 20, completed: false, type: 'quiz' },
        ],
      },
    ],
  },
  {
    id: 'css-grid-flexbox',
    title: 'Modern CSS Layouts',
    description: 'Master CSS Grid and Flexbox for building beautiful responsive layouts.',
    thumbnail: '🎨',
    progress: 0,
    instructorId: 'sarah-chen',
    totalDuration: 240,
    level: 'Beginner',
    sections: [
      {
        id: 'section-1',
        title: 'Flexbox Fundamentals',
        lessons: [
          { id: 'lesson-1-1', title: 'Introduction to Flexbox', duration: 20, completed: false, type: 'video' },
          { id: 'lesson-1-2', title: 'Flex Container Properties', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-1-3', title: 'Flex Item Properties', duration: 25, completed: false, type: 'video' },
          { id: 'lesson-1-4', title: 'Building Layouts with Flexbox', duration: 35, completed: false, type: 'reading' },
        ],
      },
      {
        id: 'section-2',
        title: 'CSS Grid Mastery',
        lessons: [
          { id: 'lesson-2-1', title: 'Grid Basics', duration: 25, completed: false, type: 'video' },
          { id: 'lesson-2-2', title: 'Grid Template Areas', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-2-3', title: 'Responsive Grids', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-2-4', title: 'Quiz: Grid Concepts', duration: 10, completed: false, type: 'quiz' },
        ],
      },
      {
        id: 'section-3',
        title: 'Combining Grid and Flexbox',
        lessons: [
          { id: 'lesson-3-1', title: 'When to Use What', duration: 15, completed: false, type: 'reading' },
          { id: 'lesson-3-2', title: 'Complex Layouts', duration: 40, completed: false, type: 'video' },
          { id: 'lesson-3-3', title: 'Final Project', duration: 60, completed: false, type: 'reading' },
        ],
      },
    ],
  },
  {
    id: 'advanced-typescript',
    title: 'Advanced TypeScript Patterns',
    description: 'Deep dive into advanced TypeScript patterns and best practices for large applications.',
    thumbnail: '🔷',
    progress: 0,
    instructorId: 'michael-rodriguez',
    totalDuration: 420,
    level: 'Advanced',
    sections: [
      {
        id: 'section-1',
        title: 'Advanced Type System',
        lessons: [
          { id: 'lesson-1-1', title: 'Conditional Types', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-1-2', title: 'Mapped Types', duration: 40, completed: false, type: 'video' },
          { id: 'lesson-1-3', title: 'Template Literal Types', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-1-4', title: 'Type Inference Deep Dive', duration: 45, completed: false, type: 'video' },
        ],
      },
      {
        id: 'section-2',
        title: 'Design Patterns',
        lessons: [
          { id: 'lesson-2-1', title: 'Builder Pattern', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-2-2', title: 'Factory Pattern', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-2-3', title: 'Decorator Pattern', duration: 40, completed: false, type: 'video' },
        ],
      },
      {
        id: 'section-3',
        title: 'Real-World Applications',
        lessons: [
          { id: 'lesson-3-1', title: 'Building Type-Safe APIs', duration: 50, completed: false, type: 'video' },
          { id: 'lesson-3-2', title: 'Error Handling Strategies', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-3-3', title: 'Testing TypeScript', duration: 40, completed: false, type: 'video' },
          { id: 'lesson-3-4', title: 'Final Project', duration: 80, completed: false, type: 'reading' },
        ],
      },
    ],
  },
  {
    id: 'web-accessibility',
    title: 'Web Accessibility Essentials',
    description: 'Create inclusive web experiences that work for everyone.',
    thumbnail: '♿',
    progress: 100,
    instructorId: 'aisha-patel',
    totalDuration: 180,
    level: 'Beginner',
    sections: [
      {
        id: 'section-1',
        title: 'Accessibility Fundamentals',
        lessons: [
          { id: 'lesson-1-1', title: 'Why Accessibility Matters', duration: 15, completed: true, type: 'video' },
          { id: 'lesson-1-2', title: 'WCAG Guidelines', duration: 25, completed: true, type: 'reading' },
          { id: 'lesson-1-3', title: 'Assistive Technologies', duration: 20, completed: true, type: 'video' },
        ],
      },
      {
        id: 'section-2',
        title: 'Semantic HTML',
        lessons: [
          { id: 'lesson-2-1', title: 'Proper HTML Structure', duration: 25, completed: true, type: 'video' },
          { id: 'lesson-2-2', title: 'ARIA Attributes', duration: 30, completed: true, type: 'video' },
          { id: 'lesson-2-3', title: 'Forms and Labels', duration: 20, completed: true, type: 'video' },
        ],
      },
      {
        id: 'section-3',
        title: 'Testing and Implementation',
        lessons: [
          { id: 'lesson-3-1', title: 'Accessibility Testing Tools', duration: 20, completed: true, type: 'reading' },
          { id: 'lesson-3-2', title: 'Keyboard Navigation', duration: 15, completed: true, type: 'video' },
          { id: 'lesson-3-3', title: 'Color Contrast and Visual Design', duration: 20, completed: true, type: 'video' },
          { id: 'lesson-3-4', title: 'Final Quiz', duration: 10, completed: true, type: 'quiz' },
        ],
      },
    ],
  },
  {
    id: 'inclusive-design',
    title: 'Inclusive Design Principles',
    description: 'Learn to design digital products that work for people of all abilities and backgrounds.',
    thumbnail: '🌈',
    progress: 45,
    instructorId: 'aisha-patel',
    totalDuration: 300,
    level: 'Intermediate',
    sections: [
      {
        id: 'section-1',
        title: 'Foundation of Inclusive Design',
        lessons: [
          { id: 'lesson-1-1', title: 'What is Inclusive Design?', duration: 20, completed: true, type: 'video' },
          { id: 'lesson-1-2', title: 'Understanding Diverse Users', duration: 30, completed: true, type: 'video' },
          { id: 'lesson-1-3', title: 'Permanent, Temporary, and Situational Disabilities', duration: 25, completed: true, type: 'reading' },
        ],
      },
      {
        id: 'section-2',
        title: 'Designing for Accessibility',
        lessons: [
          { id: 'lesson-2-1', title: 'Visual Design Considerations', duration: 35, completed: true, type: 'video' },
          { id: 'lesson-2-2', title: 'Typography and Readability', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-2-3', title: 'Color Theory for Accessibility', duration: 35, completed: false, type: 'video' },
          { id: 'lesson-2-4', title: 'Interactive Elements', duration: 40, completed: false, type: 'video' },
        ],
      },
      {
        id: 'section-3',
        title: 'Practical Application',
        lessons: [
          { id: 'lesson-3-1', title: 'Accessible Forms', duration: 30, completed: false, type: 'video' },
          { id: 'lesson-3-2', title: 'Navigation Patterns', duration: 25, completed: false, type: 'video' },
          { id: 'lesson-3-3', title: 'Case Study: Redesigning for Inclusion', duration: 50, completed: false, type: 'reading' },
        ],
      },
    ],
  },
];

// Helper function to get instructor by ID
export function getInstructor(instructorId: string): Instructor | undefined {
  return instructors.find((i) => i.id === instructorId);
}

// Helper function to get courses by instructor
export function getCoursesByInstructor(instructorId: string): Course[] {
  return courses.filter((c) => c.instructorId === instructorId);
}
