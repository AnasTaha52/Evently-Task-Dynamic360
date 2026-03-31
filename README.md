# Evently: Discover Events Near You

**Live Demo:** [evently-task-dynamic360.vercel.app](https://evently-task-dynamic360.vercel.app)

A responsive, single-page event discovery website built with pure HTML5, CSS3, and Vanilla JavaScript. No frameworks. No dependencies. Just open and go.

---

## Technologies & Tools

| Layer | Choice | Why |
|---|---|---|
| Markup | HTML5 | Semantic structure (`<nav>`, `<section>`, `<footer>`) |
| Styling | CSS3 (custom) | CSS variables, Grid, Flexbox, keyframe animations |
| Scripting | Vanilla JavaScript (ES6+) | DOM rendering, filtering, IntersectionObserver |
| Fonts | Google Fonts | Cormorant Garamond (headings) + Outfit (body) |
| Icons | Inline SVG | Zero external icon library needed |

No build tools, no bundlers, no npm. A single `.html` file is all you need.

---

## How to Run

### Option 1: Just open it (simplest)
```
double-click index.html
```
That's it. The file is fully self-contained and runs directly in any modern browser.

### Option 2: Local dev server (recommended to avoid CORS quirks)

If you have Python installed:
```bash
python -m http.server 8080
# then visit http://localhost:8080
```

Or with Node.js / npx:
```bash
npx serve .
# then visit the printed localhost URL
```

### Browsers Supported
Chrome, Firefox, Safari, Edge. Any modern browser with ES6 and IntersectionObserver support.

---

## Project Structure

```
evently/
├── index.html      # Markup and page structure
├── style.css       # All styling and responsive layout
├── script.js       # Event data, rendering, search and filter logic
└── README.md
```

---

## Features

### Core Requirements
- **Responsive navigation bar** with logo and links to Home, Events, and Contact
- **Hero section** with heading *"Discover Events Near You"*, subtext, and CTAs
- **Featured Events section** displaying 5 sample event cards, each with:
  - Event name, date & time, location, short description
  - A **Register** button with visual confirmation feedback

### Extra Features Added

#### Live Search
Typing in the search bar instantly filters events by name, location, or description. No page reload, no button press.

#### Category Filter Chips
One-click chips (All / Music / Tech / Food / Art / Sports) narrow results by event type. Chips combine with the search bar, so both filters work simultaneously.

#### Dynamic Rendering from Dummy JSON
Event cards are not hard-coded in HTML. They are defined as a JavaScript array (simulating a JSON API response) and injected into the DOM at runtime, making it trivial to swap in a real API later.

#### Empty State
When a search or filter returns no results, a friendly empty-state message is shown in place of the grid.

#### Mobile Hamburger Menu
On small screens the nav links collapse into an animated hamburger menu that slides open on tap.

---

## Deployment

The project is deployed on Vercel. Since it is a static site with no build step, it was deployed by pushing the repo to GitHub and importing it directly into Vercel. Any push to the main branch automatically triggers a redeployment.

Live URL: [https://evently-task-dynamic360.vercel.app](https://evently-task-dynamic360.vercel.app)

---

## Potential Next Steps

- Swap the dummy JSON array for a real REST API (`fetch()` call ready to drop in)
- Add a modal or detail page per event
- Integrate a map view (Leaflet.js or Google Maps)
- Add localStorage persistence for registered events
- Dark/light mode toggle
