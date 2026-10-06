# San Diego Top Spots

A React app listing the top 30 places to see in San Diego, each with a link
to its location on Google Maps.

**Live demo:** https://react-top-spots-five.vercel.app/

## Features

- Fetches the list of spots from a remote JSON API with Axios when the page
  loads
- Shows each spot as a card with its name and description
- "View Location" opens the spot's coordinates in Google Maps in a new tab

## How it works

- `App.jsx` - fetches the data in a `useEffect` and keeps it in state
- `TopSpots.jsx` - renders the list of spots
- `TopSpot.jsx` - one card; builds the Google Maps link from the spot's
  latitude and longitude

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build into `dist/`
- `npm test` - Vitest + React Testing Library (opens the Vitest UI)
- `npm run lint` - ESLint

## Built with

React, Vite, Axios, Vitest, React Testing Library. Deployed on Vercel.

An earlier jQuery version is at
[13Flames/San-Diego-Top-Spots](https://github.com/13Flames/San-Diego-Top-Spots).
