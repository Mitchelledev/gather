# Gather

Gather is a local events board. Browse events, search and filter them, save the ones you like, RSVP to attend, and publish your own event. No account needed.

**Live demo:** https://gather-events-board.netlify.app

## Features

- Browse upcoming events
- Search events by title
- Filter by category: Music, Tech, Food, Art, Community, Sports
- Sort by Soonest or Newest
- Event detail page with date, time, location, organizer, and description
- RSVP with your name, limited by capacity. Full events can't be joined.
- Cancel your RSVP
- Save events to a Saved page
- Calendar view by month
- Create an event with form validation 

## Tech stack

- React
- Vite
- React Router
- Tailwind CSS
- Context API for shared state
- localStorage for saving data in the browser

## Run locally

```bash
npm install
npm run dev
```

Then open the local address Vite prints in the terminal.

## Project structure

```
src/
  components/   Shared pieces: header, event card
  context/      EventsContext: events, saved list, and all rules
  data/         Mock events used to seed the app
  pages/        Browse, event detail, saved, create, calendar
  utils/        Date helpers and form validation
```

## Known limitations

- Data is stored in each browser's localStorage. Events and RSVPs created on one device don't appear on another.
- There are no accounts. RSVPs are identified by the name typed, so anyone who knows a name on the guest list can cancel it.
- Ended events are hidden from Browse.
- This is a demo, not production software.

## Roadmap

- A backend and database, so events and RSVPs are shared between visitors
- Real accounts, so each RSVP and event belongs to a verified user
- Server-side validation
- Pagination for long event lists
- A phone navigation menu

## Author

Built by Mitchelledev as a frontend practice project.