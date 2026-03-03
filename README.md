<<<<<<< HEAD
# Coaching Manager App

A professional Expo React Native application for coaching institutes to track student payments, history, and dashboard statistics.

## Tech Stack
- **Framework**: Expo (React Native)
- **Navigation**: Expo Router (File-based routing)
- **State Management**: Zustand
- **Styling**: twrnc (Tailwind CSS for React Native)
- **Language**: TypeScript
- **PWA**: Configured for web deployments with Progressive Web App support

## Folder Structure
- `app/`: Expo Router routes and layouts
- `src/components/`: Reusable high-level components (StatCard, StudentCard)
- `src/ui/`: Atomic UI components (Button, Input, Box, Typography)
- `src/Screen/`: Main screen implementations
- `src/store/`: Zustand state store
- `src/utils/`: Utilities (Tailwind instance)
- `src/types/`: TypeScript definitions

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npx expo start
   ```

3. To run as a PWA in your browser:
   Press `w` in the terminal to start the web version.

## Key Features
- **Dashboard**: Monthly and yearly statistics on revenue and students.
- **Payment Tracking**: Three-tab view for Paid, Upcoming, and Due payments.
- **WhatsApp Reminders**: One-click reminder button for students with overdue fees.
- **Student Management**: Easy form to add new students with course and fee details.
- **Authentication**: Simple login flow with automatic redirection.

## PWA Configuration
The app is configured in `app.json` with PWA settings. When deployed to a web host (like Vercel, Netlify, or Firebase), it can be "installed" on a phone from the browser.
=======
# ERP-BASE
A payment manager 
>>>>>>> ea183212bb9c0658bf2bf59da07303ab5731f97a
