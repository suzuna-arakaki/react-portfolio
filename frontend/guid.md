# Portfolio Website Development Guide (Single Page)

This document serves as the development guideline for building a clean, modern, single-page full-stack developer portfolio using React, TypeScript, and Tailwind CSS. It defines the project architecture, design system, and implementation steps.

---

## 1. Design Philosophy & Vision

- **Intelligent yet Playful/Feminine**: The core design should project a highly professional, intelligent engineering look. Subtly balance this with playful or feminine elements, such as smooth micro-interactions, rounded component corners, and refined accent colors. Using TailwindCSS.
- **Dark Mode First**: To align with modern developer aesthetics, dark mode will be implemented as a first-class citizen, ensuring an optimal, sleek browsing experience by default.

---

## 2. Proposed Directory Structure

To scale the current minimal boilerplate efficiently, we will organize the `src/` directory into modular components and sections:

```text
src/
├── assets/             # Images, icons, logos, and static graphics
├── components/         # Reusable, global UI primitives
│   ├── Button.tsx      # Standard buttons with playful hover effects
│   ├── Card.tsx        # Flexible container for project cards
│   └── ThemeToggle.tsx # Dark/Light mode switch
├── sections/           # Components representing distinct page sections
│   ├── Hero.tsx        # High-impact landing view (Intro & catchy tagline)
│   ├── About.tsx       # Bio, core values, and structured skill badges
│   ├── Projects.tsx    # Grid showcase of featured projects
│   └── Contact.tsx     # Clean footer with a contact form or social links
├── store/              # Global state management (e.g., Zustand for UI/Theme)
│   └── useStore.ts
├── App.tsx             # Root layout combining all sections into a single page
├── App.css             # Component-specific styles
├── index.css           # Global Tailwind directives and base styles
└── main.tsx            # Application entry point
```
