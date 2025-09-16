# PetLink Development Guidelines

This document provides guidelines for contributing to the PetLink project, ensuring code consistency, quality, and maintainability.

## 1. Code Style

- **Framework**: Built with Next.js (App Router) and TypeScript.
- **Styling**: Use Tailwind CSS for all styling. Adhere to the theme defined in `src/app/globals.css`.
- **Components**: Utilize `shadcn/ui` components as the base for all UI elements. Create new reusable components when necessary.
- **Formatting**: Code should be formatted using Prettier (or an equivalent) to maintain consistency.
- **Naming Conventions**:
  - Components: `PascalCase` (e.g., `AppointmentCard.tsx`).
  - Types/Interfaces: `PascalCase` (e.g., `type Appointment = { ... }`).
  - Variables/Functions: `camelCase` (e.g., `const upcomingAppointments = ...`).
  - CSS Classes: Use semantic and utility-first classes from Tailwind.

## 2. Architecture

- **Server Components by Default**: Leverage React Server Components (RSCs) for performance. Only use Client Components (`"use client"`) when interactivity is required (e.g., hooks, event listeners).
- **Data Fetching**: Fetch data in Server Components where possible. For client-side data mutations, use Server Actions.
- **State Management**: For simple client-side state, use `useState` and `useReducer`. For complex global state, consider Zustand or React Context.
- **Error Handling**: Use `error.js` files for segment-level error boundaries in Next.js. For forms and server actions, provide clear user feedback using toast notifications for errors.
- **Directory Structure**:
  - `src/app`: Contains all routes and pages.
  - `src/components`: Shared, reusable components.
    - `src/components/ui`: Unmodified `shadcn/ui` components.
  - `src/lib`: Utility functions, type definitions, and mock data.
  - `src/ai`: GenAI related flows and configurations. Do not modify.

## 3. Git Workflow

- **Branching**: Create a new feature branch for each distinct task (e.g., `feat/client-dashboard`, `fix/booking-form-validation`).
- **Commits**: Write clear, concise, and descriptive commit messages.
  - Use conventional commit prefixes (e.g., `feat:`, `fix:`, `docs:`, `style:`, `refactor:`).
  - Example: `feat: Add appointment summarization to booking flow`.
- **Pull Requests**: Open a pull request for review when a feature is complete. Ensure all checks pass before merging.

## 4. Accessibility (a11y)

- Use semantic HTML5 elements (`<main>`, `<nav>`, `<section>`, etc.).
- Ensure all interactive elements are keyboard-navigable.
- Provide `alt` text for all images.
- Use ARIA attributes where necessary to enhance screen reader compatibility.
- Test color contrast to ensure readability.
