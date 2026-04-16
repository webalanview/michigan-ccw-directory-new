# Florida CPL Training Center Directory - Design Spec

## Overview
A static directory website showcasing Florida Concealed Carry Weapon (CPL) training centers. Built with Astro SSG for fast performance and Tailwind CSS for styling. All training center data is stored locally in JSON files.

## Stack
- **Framework:** Astro (SSG)
- **Styling:** Tailwind CSS
- **Maps:** Leaflet.js + OpenStreetMap (no API key required)
- **Search:** Fuse.js (client-side fuzzy search)
- **Data:** Local JSON files

## Data Schema

### Training Center (`src/data/centers.json`)
```json
{
  "id": "string",
  "slug": "string",
  "name": "string",
  "description": "string",
  "address": {
    "street": "string",
    "city": "string",
    "county": "string",
    "state": "FL",
    "zip": "string",
    "lat": "number",
    "lng": "number"
  },
  "phone": "string",
  "email": "string",
  "website": "string",
  "image": "string",
  "classes": [
    {
      "name": "string",
      "description": "string",
      "price": "number",
      "duration": "string",
      "schedule": "string",
      "type": "string"
    }
  ],
  "featured": "boolean"
}
```

## Pages

### Homepage (`/`)
- Hero section with site title, tagline, search bar
- Stats bar (total centers, counties covered, total classes)
- Featured centers grid (cards with image, name, city, starting price)
- Interactive map showing all centers
- County directory (alphabetical list of counties with center counts)

### Center Detail (`/centers/[slug]`)
- Full center info: name, description, photo
- Address with embedded map marker
- Contact info (phone, email, website) with action buttons
- Class listings with name, price, duration, schedule, description
- Back to directory link

### County Page (`/counties/[county]`)
- County name header
- All centers in that county as cards
- Breadcrumb navigation

## Components

| Component | Type | Description |
|-----------|------|-------------|
| `<SearchBar>` | Client island | Fuzzy search by name, city, county |
| `<CenterCard>` | Server | Card with image, name, location, starting price |
| `<CenterMap>` | Client island | Leaflet map with clustered markers |
| `<FilterSidebar>` | Client island | Filter by county, price range |
| `<CountyList>` | Server | Alphabetical county directory |
| `<ClassCard>` | Server | Individual class listing with details |
| `<ContactInfo>` | Server | Phone, email, website display |

## Design Theme
- **Colors:** Navy blue (#1e3a5f) primary, red (#c41e3a) accent, white backgrounds
- **Typography:** Clean sans-serif (Inter)
- **Layout:** Card-based grid, responsive (mobile-first)
- **Map style:** OpenStreetMap default tiles

## Client-Side Interactivity
- Search uses Fuse.js with fuzzy matching on name, city, county
- Filtering by county and price range (instant, no page reload)
- Map with marker clustering via Leaflet.markercluster
- All interactivity runs client-side using Astro `client:load` islands

## File Structure
```
/
├── src/
│   ├── components/
│   │   ├── SearchBar.astro
│   │   ├── CenterCard.astro
│   │   ├── CenterMap.astro (client island)
│   │   ├── FilterSidebar.astro (client island)
│   │   ├── CountyList.astro
│   │   ├── ClassCard.astro
│   │   └── ContactInfo.astro
│   ├── data/
│   │   └── centers.json
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── centers/
│   │   │   └── [slug].astro
│   │   └── counties/
│   │       └── [county].astro
│   └── styles/
│       └── global.css
├── public/
│   └── images/
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```
