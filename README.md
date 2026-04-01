# README – Project by Liuvys Perez

## Overview

SpringBloom Feedback System is a reactive, multi-step 
survey application built with React. It simulates a real-world 
customer feedback flow for a modern flower shop experience.

The application is designed to demonstrate core frontend 
engineering principles including state management, 
unidirectional data flow, component-based architecture, 
and reactive UI updates.

User input drives the entire interface, with each interaction 
immediately reflected through React’s rendering system.

---

## Features

- Multi-step survey flow with step-by-step navigation
- Dynamic question rendering from centralized data source
- Interactive 1–5 star rating system with hover feedback
- Controlled text input for open-ended responses
- Step-level validation preventing incomplete progression
- Final submission screen with restart capability
- Progress tracking with visual feedback
- Responsive design across all screen sizes

---

## Technical Notes

- Built with React (Vite)
- Functional components with Hooks (`useState`)
- Class component included for lifecycle demonstration (`ProgressBar`)
- Controlled form inputs throughout the application
- Derived state used for UI calculations (progress, validation)
- Conditional rendering for step-based navigation and submission states

---

## How to Use

1. Landing Page
    - View the SpringBloom branding and introduction
    - Begin the feedback process within the survey card
2. Survey Flow
    - Answer each question step-by-step
    - Use “Next” and “Back” to navigate
    - Progress bar updates based on completion
3. Rating Question
    - Select a star rating from 1 to 5
4. Feedback Input
    - Enter written suggestions in the text area
5. Submission
    - Click “Send” on the final step
    - View confirmation message
    - Option to restart and submit another response

---

## How to Run

1. Install dependencies: npm install
2. Start development server: npm run dev
3. Open in browser: http://localhost:5173