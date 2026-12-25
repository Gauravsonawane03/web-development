# Web Development Journey

A hands-on journey through modern web development, focused on building practical applications and developing strong software-engineering fundamentals.

## Goal

Develop the skills to design, build, test and maintain reliable web applications.

## Technology Roadmap

**Frontend:** HTML · CSS · JavaScript · TypeScript · React

**Backend:** Node.js · Express.js · REST APIs · PostgreSQL

**Supporting Skills:** Git & GitHub · Testing · Debugging · Authentication · Security · Deployment · System Design

## Learning Progress

### HTML
- [x] Fundamentals and document structure
- [x] Semantic HTML
- [x] Links, images, lists and tables
- [x] Forms and attributes
- [x] Accessibility basics

### CSS
- [x] Fundamentals, selectors and specificity
- [x] Cascade and inheritance
- [x] Box model, display and positioning
- [x] Flexbox and CSS Grid
- [x] Responsive design and relative units
- [x] CSS architecture

### JavaScript
- [x] Fundamentals
- [x] DOM manipulation
- [x] Events and forms
- [x] Input handling and validation
- [x] DOM state and JavaScript logic
- [x] localStorage
- [ ] Asynchronous JavaScript — in progress
- [ ] APIs
- [ ] Modern JavaScript

### TypeScript
- [ ] Fundamentals
- [ ] Types and interfaces
- [ ] Generics
- [ ] Type-safe application development

### React
- [x] Components
- [x] Props and state
- [x] Hooks
- [x] Routing
- [x] API integration
- [x] Application architecture

### Backend
- [ ] Node.js
- [ ] Express.js
- [ ] REST APIs
- [ ] PostgreSQL
- [ ] Authentication and authorization
- [ ] Security
- [ ] Testing
- [ ] Deployment

## Recent Progress

### December 25, 2026 — Asynchronous JavaScript and Async/Await

- Reviewed Promise execution order and the distinction between synchronous execution, microtasks and timer callbacks.
- Learned that async functions always return Promises.
- Practised handling fulfilled and rejected Promises using `.then()` and `.catch()`.
- Implemented error handling using `try/catch` with `async/await`.
- Compared Promise chaining with async/await.
- Introduced the Promise-based Node.js file-system API using `node:fs/promises`.
- Converted callback-based file reading into an async/await implementation.
- Tested successful file reading and missing-file error handling.

**Outcome:** Implemented and tested Promise-based file reading using async/await and try/catch. Gained introductory practical experience with asynchronous error handling and Promise-based APIs.

### December 24, 2026 — Node.js and Asynchronous JavaScript

- Reconstructed the two-file command-line file reader with minor guidance.
- Practised CommonJS module imports and exports.
- Verified successful file reading, missing-file handling and missing-argument handling.
- Explored synchronous and asynchronous callbacks.
- Practised event-loop execution order with `setTimeout()`.
- Learned the difference between microtasks and timer callbacks.
- Explored Promise states: pending, fulfilled and rejected.
- Practised Promise creation, `.then()`, `.catch()` and Promise chaining.
- Tested both successful and rejected Promise execution.
- Created `async-practice.js` to preserve practical examples.

**Outcome:** Reconstructed and tested the file-reader application, and gained introductory practical experience with callbacks, event-loop scheduling and Promises.

### December 23, 2026 — Node.js Modules

- Learned the fundamentals of CommonJS modules.
- Practised `require()` and `module.exports`.
- Created a reusable file-reading module using `fs.readFile()`.
- Separated file-reading logic from command-line argument handling.
- Connected custom modules using `require()`.
- Tested successful file reading and error handling.
- Reviewed asynchronous execution and non-blocking I/O.

**Outcome:** Built and tested a two-file Node.js application with separated responsibilities and reusable functionality.

## Projects

### DataDock — CSV Data Quality & Import Management Application

**Frontend: Completed**

- Built using React, JavaScript, CSS and Vite.
- Implemented dashboard, upload, import history and import details interfaces.
- Added CSV upload, preview and client-side validation.
- Implemented shared mock data and responsive layouts.
- Tested frontend workflows.

**Backend: Planned**

- Node.js and Express
- REST APIs
- PostgreSQL persistence
- Authentication and authorization
- Server-side CSV processing
- Testing, security and deployment

## Engineering Principles

- Understand concepts before applying them.
- Write clean and maintainable code.
- Debug systematically.
- Test important functionality.
- Use Git consistently.
- Build incrementally.
- Prioritize strong fundamentals.
- Measure progress through practical implementation and independent problem-solving.