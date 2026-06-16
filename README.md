# NextDeadline Client

## About

NextDeadline is a full-stack web application that helps university students and instructors manage semesters, courses, assignments, and deadlines in one place. This repository contains the **front-end** built with React.

## Description

NextDeadline provides role-based dashboards for students and instructors. Students can organize academic terms, enroll in courses, track assignment progress on a Kanban board, view deadlines on a calendar, and manage personal tasks. Instructors can create courses, publish assignments and materials, and monitor student activity. The dashboard also displays a daily motivational quote fetched from an external API.

## User Requirements

### Student
- Register and log in with a student account
- Create, view, and delete semesters
- Enroll in courses within a semester
- View dashboard stats, upcoming deadlines, and course progress
- Track assignment status (To Do, In Progress, Completed)
- View deadlines on a calendar and manage tasks within courses
- View a daily motivational quote on the dashboard

### Instructor
- Register and log in with an instructor account
- Create, view, and delete courses
- Add, edit, and delete assignments and course materials
- View instructor dashboard with course and student statistics
- View a daily motivational quote on the dashboard

## Technologies

- React 19
- Vite 8
- React Router 7
- Bootstrap 5 & React Bootstrap
- Lucide React

## Getting Started

```bash
cd NextDeadline-client
npm install
npm run dev
```

The app runs on `http://localhost:5173`. Make sure the [NextDeadline API](../NextDeadline-api) is running on port 3000 before using the application.
