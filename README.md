# Server Monitoring Dashboard (Frontend)

A high-fidelity, front-end-only dashboard for visualizing server fleet health, resource consumption, and operational alerts. The interface is designed for SRE and platform teams who require an at-a-glance view of compute infrastructure behaviour.

## Tech stack

- [React 18](https://reactjs.org/) with TypeScript
- [Vite](https://vitejs.dev/) for development and builds
- [lucide-react](https://lucide.dev/) for iconography
- Hand-crafted CSS with CSS variables for theming and responsive design

## Features

- **Global overview header** with environment context, live/rolling timeframe controls, and search & filter utilities.
- **Metric cards** highlighting CPU, memory, disk IO, and network throughput with sparkline visualisations and trend indicators.
- **24h resource overview** area chart showing normalised CPU, memory, and network activity across the fleet.
- **Realtime alert timeline** featuring severity-aware styling, acknowledgment status, and source metadata.
- **Server health table** with per-host utilisation bars, incident counters, and status badges.
- **Recent deployments** list emphasising rollout status and owners.
- Fully responsive layout that gracefully collapses the sidebar and reorganises content on smaller screens.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:5173> in your browser to explore the dashboard. The dataset is static and served from the front end, making the project suitable for prototyping or design reviews without a backing API.

## Project structure

```
src/
  components/     Reusable UI elements such as cards, tables, charts, and navigation
  data/           Mocked dataset powering the dashboard visualisations
  layouts/        Layout primitives (sidebar + header shell)
  pages/          Page-level composition of components and layout
  styles/         Global and page-specific styling
  utils/          Shared helpers (reserved for future expansion)
```

## Customisation

To wire the UI to real APIs, replace the mocked data exports in `src/data/mockData.ts` with fetch logic or a data layer of your choice (React Query, SWR, etc.). The components are designed to accept typed props, making the integration straightforward.
