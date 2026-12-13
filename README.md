# Blog API

A secure REST API for a blogging platform built with Node.js, Express and MongoDB.

[Live Demo](https://week-8-blog-api-pkq5.onrender.com/api/posts)

[Portfolio](https://veronica-chiemeka-portfolio.netlify.app/)

## Features
- JWT Authentication (Signup / Login)
- CRUD for Blog Posts
- Search Posts
- Pagination
- Protected Routes with requireAuth middleware
- Validation & Error Handling

## Tech Stack
Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Render

## How To Run Locally
npm install
npm run dev

## API Endpoints
POST /api/users/sign-up
POST /api/users/login
GET /api/posts
GET /api/posts/:id
POST /api/posts (protected - needs token)
PUT /api/posts/:id (protected)
DELETE /api/posts/:id (protected)

<img width="739" height="434" alt="Get-api-posts" src="https://github.com/user-attachments/assets/88365ec4-9898-405b-8915-e29c7adef3d0" />

## Author
Veronica Chiemeka - Backend Developer
