# NASA Dashboard Take-Home Challenge

This repository contains a **full-stack** implementation of the NASA Dashboard challenge.  
The project is intentionally split into a **Frontend (FE)** and a **Backend (BE)**, with clear responsibilities, tooling, and trade-offs documented below.

This README provides **clear explanations of implementation choices and trade-offs**, as requested in the challenge instructions.

---

## Project Overview

The goal of this project is to display a list of Near-Earth Objects (NEOs) from NASA’s public API for a selected date, and allow users to sort the results by relevant metrics.

**Stack Summary**

- **Frontend (FE)**: React + TypeScript + Vite + Tailwind CSS
- **Backend (BE)**: Fastify + Node.js
- **API**: NASA Near-Earth Object (NEO) Feed
- **Bonus Features**: Caching, OpenAPI 3 schema, ESLint, Prettier, developer experience improvements

---

## Running the Application

The frontend and backend can be run **together** from the repository root.

```bash
npm run dev


# Frontend (FE)

## Purpose

The frontend is responsible for:
- User interaction (date selection and sorting)
- Displaying NASA Near-Earth Object (NEO) data in a readable and accessible table
- Remaining isolated from NASA-specific response complexity

---

## FE Requirements (per challenge)

- **Framework**: React with TypeScript  
- **No React frameworks** (e.g. Next.js)
- Display a list of NASA objects
- Allow sorting by:
  - Size
  - Closeness to Earth
  - Relative velocity

All frontend requirements are implemented.

---

## FE Tooling & Setup

### React + TypeScript
Chosen to improve maintainability, readability, and type safety while keeping the component architecture simple and explicit.

### Vite
Used for:
- Fast local development with Hot Module Replacement
- Native ES module workflow
- Zero-config TypeScript support
- Optimized production builds

### Tailwind CSS
Chosen over a component library to:
- Avoid unnecessary abstraction
- Keep styling colocated with components
- Enable rapid iteration with minimal setup

### ESLint & Prettier
Included to:
- Enforce consistent code style
- Catch common issues early
- Reduce noise during code review

---

## FE Architecture & Decisions

- UI is broken into small, focused components:
  - `DatePicker`
  - `SortControls`
  - `NeoTable`
- Data fetching is encapsulated in a custom hook
- Sorting is handled client-side for responsiveness
- Formatting helpers are used to keep JSX clean and readable

**Trade-off**  
Client-side sorting was chosen because the dataset per date is small. Server-side sorting would be more appropriate for large or paginated datasets.

---

## FE Data Display

For each Near-Earth Object, the UI displays:
- **Name**
- **Estimated size (meters)**
- **Miss distance from Earth (km)**
- **Relative velocity (km/h)**

---

# Backend (BE)

## Purpose

The backend is responsible for:
- Communicating with NASA’s API
- Normalizing NASA’s deeply nested response
- Providing a clean, predictable API contract for the frontend
- Improving performance via caching

---

## BE Requirements (per challenge)

- **Framework**: Fastify
- Consume NASA APIs
- Process and shape data for the frontend
- Provide a valid **OpenAPI 3** schema

All backend requirements are implemented.
