# Learning Platform

Built a simple learning platform where users can browse courses from different instructors.

## What's here

Two main pages:
- **Learning overview** (`/learning`) - shows all courses, filter by instructor
- **Course detail** (`/learning/[courseId]`) - shows the full course structure with sections and lessons

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Design notes

Made it clean and spacious since the target audience is 40+ women. Used large text, lots of spacing, neutral colors. 

I focused on making instructors prominent since this is an instructor-led platform. You can filter courses by instructor, and each course shows the instructor info clearly.

Progress bars show how far along you are in each course. The "Start here" badge shows you what to do next.

## Data structure

- 3 instructors (each has 2 courses)
- Each course has sections with multiple lessons
- Lessons have type (video/reading/quiz), duration, and completion status

Everything is static mock data in `lib/mockData.ts`.

## What I didn't build

Didn't do the actual lesson content pages - just the browsing and structure views. Would need video player, reading content, quiz UI for that.

With more time I'd add dedicated instructor profile pages and maybe search functionality.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
