# Election Monitoring System

A front-end React application built with Vite for monitoring election activities, supporting role-based dashboards, issue reporting, transparency analytics, and civic engagement features.

## Project Overview

The app includes:

- Home page with election status overview
- Login page with role selection for Admin, Citizen, Election Observer, and Data Analyst
- Role-based dashboards for each user type
- Report Issue page for sharing election concerns
- Discussion Forum page for civic conversations
- Reports & Analytics page for data-driven insights
- Mock data and reusable React components

## Folder structure

```
src/
  components/
  data/
  layouts/
  pages/
  styles/
  App.jsx
  main.jsx
```

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. View the production build locally:

```bash
npm run preview
```

## Sample login credentials

- Admin: `admin` / `admin123`
- Citizen: `citizen1` / `citizen123`
- Election Observer: `observer1` / `observer123`
- Data Analyst: `analyst1` / `analyst123`

## Notes

- This project uses React Router v6 for navigation.
- No backend is required; all election and user data is mocked in `src/data/electionData.js` and `src/data/users.js`.
- The interface uses simple modern styling with reusable components to keep the UI clean and consistent.
