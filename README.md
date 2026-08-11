# Job Application Tracker (Vite + React)

A Kanban-style job application tracking pipeline built with pure React.

## Features
- **5-Stage Pipeline**: Applied → Phone Screen → Interview → Offer → Rejected.
- **Kanban Board Layout**: Visual columns displaying applications at each hiring stage.
- **Inline Status Transition**: Instantly move jobs between columns via status dropdown.
- **Search & Filter**: Search applications by company or position name.
- **LocalStorage Persistence**: Application state is saved locally.

## Project Structure
- `job-tracker_App.jsx`: Main React component managing pipeline state, kanban board columns, and forms.
- `job-tracker_App.css`: Slate dark theme styled for productivity and job tracking.

## How to Run in Vite React App
1. Place `job-tracker_App.jsx` and `job-tracker_App.css` into your Vite project's `src` folder.
2. Import `job-tracker_App.jsx` into `main.jsx` or `App.jsx`.
3. Run `npm run dev`.
