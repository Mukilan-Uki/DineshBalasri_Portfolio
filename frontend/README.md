# Echoes of Earth — React Project

Converted from 4 standalone HTML files into a React + Tailwind CSS project.

## Folder Structure

```
echoes-of-earth/
├── public/
│   └── index.html              ← HTML shell (Google Fonts loaded here)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          ← Shared top navigation bar
│   │   ├── Footer.jsx          ← Shared footer
│   │   └── FilmCard.jsx        ← Reusable film card component
│   ├── pages/
│   │   ├── Films.jsx           ← index.html → "/" route
│   │   ├── Archive.jsx         ← page1.html → "/archive" route
│   │   ├── Journal.jsx         ← page2.html → "/journal" route (has side nav)
│   │   └── Impact.jsx          ← page3.html → "/impact" route
│   ├── styles/
│   │   └── index.css           ← Global styles (film-grain, cinematic-gradient, etc.)
│   ├── App.jsx                 ← Router + layout composition
│   └── index.js                ← React entry point
├── tailwind.config.js          ← Full custom theme (colors, fonts, spacing)
├── package.json
└── README.md
```

## Page → Route Mapping

| Original File | React Page     | Route      |
|---------------|----------------|------------|
| index.html    | Films.jsx      | `/`        |
| page1.html    | Archive.jsx    | `/archive` |
| page2.html    | Journal.jsx    | `/journal` |
| page3.html    | Impact.jsx     | `/impact`  |

## Setup & Run

```bash
# 1. Navigate into the project folder
cd echoes-of-earth

# 2. Install dependencies
npm install

# 3. Start dev server
npm start
```

The app will open at http://localhost:3000

## Notes

- All Tailwind custom tokens (colors, spacing, font sizes) are in `tailwind.config.js`
- Global CSS effects (film grain overlay, cinematic gradient, scrollbar hide) are in `src/styles/index.css`
- The Journal page (`/journal`) has its own sidebar navigation — the top Navbar is still rendered but the side nav is page-specific
- The Impact page (`/impact`) has its own footer with slightly different content from the shared Footer component
