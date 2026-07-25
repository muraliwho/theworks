# Team Feedback Tracker

A responsive web app for capturing and managing feedback for team leaders during performance reviews.

## Features

- **Quick feedback capture** — Add detailed feedback with specific examples
- **Sentiment tagging** — Mark feedback as positive, constructive, or neutral
- **Auto-timestamped** — Each entry is automatically dated and timed
- **Persistent storage** — All data saved to SQLite database
- **Responsive design** — Works on desktop, tablet, and mobile
- **Dark/light theme** — Toggle between themes for your preference
- **Quick navigation** — Click through team members to see feedback instantly
- **Color-coded** — Visual indicators (green/amber/gray) for feedback sentiment

## Quick Start

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Open http://localhost:3000 in your browser.

## Development

```bash
# Watch mode (auto-restarts on file changes)
npm run dev
```

## How to Use

1. **Add team members** — Enter a name and click "Add Person"
2. **Select a person** — Click their name in the list or use the dropdown
3. **Enter feedback** — Write detailed feedback with examples
4. **Choose sentiment** — Mark as positive, constructive, or neutral
5. **Review** — Click through team members to see feedback history during performance reviews

All feedback is timestamped and persisted to the database.

## Architecture

- **Frontend:** Vanilla HTML/CSS/JavaScript, responsive and accessible
- **Backend:** Node.js + Express
- **Database:** SQLite (auto-created on first run)
- **API:** RESTful endpoints for all CRUD operations
