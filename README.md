# Aptivo Dashboard

A responsive dashboard application built with React, TypeScript, and Vite.

## Description

This project is a modern dashboard UI featuring a collapsible sidebar, a mobile-friendly bottom navigation, and several distinct sections for managing educational content. It uses `lucide-react` for icons and `recharts` for data visualization.

## Features

- **Responsive Design**: Adapts to different screen sizes, with a mobile-friendly bottom navigation bar.
- **Collapsible Sidebar**: A persistent sidebar on larger screens that can be expanded or collapsed.
- **Component-Based Architecture**: The application is divided into several reusable components, including:
  - `Dashboard`: The main landing page with an overview of the application.
  - `Courses`: A section for managing courses.
  - `MockTests`: A section for mock tests and exams.
  - `AITutor`: An AI-powered tutor.
  - `ProgressPage`: A page to track user progress with charts and stats.
  - `Admin`: An admin section with CMS, user management, and settings.
- **Modern Tech Stack**: Built with Vite, React, and TypeScript for a fast and efficient development experience.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/aptivo-dashboard.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd aptivo-dashboard
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```
4. **Set up environment variables:**
   Create a new file named `.env.local` in the root of the project and add the following:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

### Running the Application

To start the development server, run:
```bash
npm run dev
```
or
```bash
yarn dev
```
The application will be available at `http://localhost:5173`.

## Technologies Used

- **Vite**: A next-generation frontend tooling that provides a faster and leaner development experience.
- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Lucide React**: A lightweight and customizable icon library.
- **Recharts**: A composable charting library built on React components.
- **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run preview`: Serves the production build locally for preview.
