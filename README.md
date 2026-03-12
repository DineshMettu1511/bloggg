# Blog Manager UI

A full-stack blog application with Like and Comment features.

## Project Structure

- `frontend/`: A modern React + Vite application with a polished UI.
- `backend/`: A Node.js + Express server using a JSON file for data persistence.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete blog posts.
- **Search**: Real-time search by title or content.
- **Engagement**: Like posts with heart animations and add/delete comments.
- **UI/UX**: Responsive design, Inter font, gradient buttons, and toast notifications.
- **Persistence**: Likes are saved locally in the browser, while posts and comments are stored on the server.

## Getting Started

### Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on [http://localhost:3000](http://localhost:3000).

### Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Since it's a static HTML file (in its current state), you can open `index.html` directly in your browser.
   *Note: If you have a build process, use `npm install` and `npm run dev`.*

## Technologies Used

- **Frontend**: HTML5, Vanilla CSS (with modern features), JavaScript.
- **Backend**: Node.js, Express, CORS.
- **Storage**: JSON file-based storage for the backend.
