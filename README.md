# Student Management System - Step by Step Guide

This project is a simple Student Management System built using Next.js. Below are the main steps and features used in this project to help you understand and follow along.

## 1. Project Setup

- Initialize the Next.js project using `create-next-app`.
- Basic folder structure is set under `pages/` for routing, and `component/` for reusable components like Navbar.

## 2. Navbar & Basic Navigation

- A `Navbar` component is implemented in `component/Navbar.jsx` for navigation between Home and Student pages.
- All pages use this Navbar for a consistent layout.

## 3. Home Page (`pages/index.js`)

- The Home page displays the overview:
  - Total number of students
  - Number of active students
  - Total classes
- Data is fetched from backend API endpoints using `fetch`.

## 4. Student Listing (`pages/student/index.jsx`)

- Lists all students in the system.
- Each row shows student details and actions (Edit, Delete).
- Data is fetched from `/api/students`.
- Delete operation uses a confirmation modal.
- If no data or error, shows the appropriate message.

## 5. Add Student (`pages/student/add.jsx`)

- Form to add a new student.
- User enters name, phone, selects class and section.
- Validates data (e.g., phone input only allows numbers, spaces, dashes, "+").
- On submit, sends POST request to `/api/students`.
- Shows loading, error, or success messages.

## 6. Edit Student (`pages/student/edit/[id].jsx`)

- Form pre-filled with existing student data by ID.
- User can update name, phone, class, section, and status (Active/Inactive).
- Dynamically updates section options based on selected class.
- On submit, sends PUT request to update the student.

## 7. Backend API

- All student, class, and section information is managed via REST API routes under `pages/api/`.
- The frontend uses these endpoints for CRUD operations.

## 8. Additional Features

- Shows error/success messages as feedback to the user.
- Simple responsive design using Tailwind CSS.

---

This guide covers the steps and page-by-page functionality so contributors or students can clearly understand how to navigate and modify the project. For more details, open each file and review the React components and API logic.


## 9. Database Structure

The database is named `students`. Each table uses an `stu_id` primary key. The main tables include:

- `students` (stu_id, name, phone, class_id, section_id, status)
- `classes` (class_id, name)
- `sections` (sec_id, class_id, name)

This structure allows easy management and lookup of students, their classes, and sections.