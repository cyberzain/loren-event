# Loren Event

A responsive event discovery and event-booking frontend built with React, Vite and plain CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` — page composition and UI state
- `src/components/` — navigation, event cards and booking modal
- `src/data/events.js` — demo event data
- `src/styles.css` — responsive styling and editable theme variables

## Backend handoff

The booking form is currently a frontend demo. It does not save bookings or process payments. The backend developer can create an endpoint such as:

`POST /api/bookings`

Suggested request body:

```json
{
  "eventId": 1,
  "name": "Guest name",
  "email": "guest@example.com",
  "tickets": 2
}
```

Then replace the demo submit handler in `src/components/BookingModal.jsx` with a `fetch()` call to the backend API.

## Customization

Change the CSS variables at the top of `src/styles.css` (`--bg`, `--panel`, `--accent-a`, `--accent-b`, `--accent-c`) to change the visual theme globally.

Event images and details are demo content in `src/data/events.js`. Replace them with your own event information before publishing.
