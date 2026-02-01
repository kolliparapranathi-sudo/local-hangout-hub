# Local Hangout Hub — MVP

This is a frontend + lightweight backend-ready MVP for discovering hangout places across Indian cities.

Features
- Multi-step exploration: confirm city → choose categories → view results
- Place cards with images, ratings, and direct Google Maps links
- Mock AI recommendations (mood-based suggestions)
- Simple Node/Express API at `/api/places`
 - Place cards with images, ratings, and direct Google Maps links
 - Simple Node/Express API at `/api/places`

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run the server:

```bash
npm start
```

3. Open http://localhost:3000 in your browser. Enter a city (e.g., Mumbai) and explore.

Notes
- `data.json` contains sample places across multiple cities. For production, swap with a real backend (database + live places API).
