# Growcodez Development Guidelines

This document details the development guidelines for the Growcodez workspace.

## Tech Stack
- React (v19)
- TypeScript
- Vite
- Tailwind CSS (v3)
- Framer Motion

## Coding Principles
- **TypeScript**: Strict type safety. Define interfaces for all custom data structures and properties.
- **Components**: Write clean, modular, and small functional components. Reuse the shared `Button`, `Card`, and `Section` components where possible.
- **Animations**: Structural entry and exits should be implemented using Framer Motion (with duration 0.3s–0.5s). Pure hover states can leverage Tailwind CSS transitions.
- **Responsive Design**: Ensure mobile-first flex/grid wrapping layouts. Verify usability across mobile, tablet, and desktop breakpoints.
