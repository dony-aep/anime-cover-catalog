# Anime Cover Catalog

A web application for browsing and discovering anime cover art. Built with Angular, this catalog provides an intuitive interface to explore, search, and organize anime artwork.

![Anime Cover Catalog - Home](home-anime-cover-catalog.jpg)

## Features

- **Browse Anime Covers**: View a gallery of high-quality anime cover images organized by various categories
- **Advanced Filtering**: Filter anime by genre, demographic, theme, type (TV, Movie, OVA, Special, etc.) and release year
- **Search Functionality**: Quickly find specific anime titles with real-time search
- **Anime Requests**: Ask for a missing anime from an empty search through a prefilled GitHub issue
- **Sorting Options**: Sort by name (A-Z, Z-A) or release date (newest, oldest)
- **Alternative Covers**: Multiple cover images per anime with navigation and selection
- **Favorites System**: Save your favorite anime covers with persistent local storage
- **Dark/Light Theme**: Toggle between dark and light modes for comfortable viewing
- **Responsive Design**: Optimized for desktop and mobile devices
- **Anime Details**: View detailed information including episodes, genres, demographics, and themes
- **Trailer Support**: Watch anime trailers directly within the application
- **Image Download**: Download high-resolution cover images
- **Public REST API**: Read the same catalog from your own code at `/api/v1`, documented in the app at `/docs` and in [api/README.md](api/README.md)

## Technology Stack

- **Framework**: Angular 22.3
- **Language**: TypeScript 6.0
- **Styling**: CSS with CSS Variables for theming
- **State Management**: Angular Signals
- **Routing**: Angular Router
- **Icons**: Lucide (`@lucide/angular`)
- **Hosting**: Vercel (app, API and thumbnails), Cloudflare R2 (full-size covers)
- **Analytics**: Vercel Web Analytics

## Development

### Prerequisites

- Node.js 24 (v24.15.0 or higher within 24.x)
- npm (v11.6.4 or higher)

### Installation

```bash
npm install
```

### Development Server

The app loads the catalog from the API, so local development needs two servers. The Angular dev server proxies `/api` to the local API (`proxy.conf.json`).

```bash
npm run api:dev   # terminal 1: API on http://localhost:8787
npm start         # terminal 2: app on http://localhost:4200
```

Navigate to `http://localhost:4200/`. The application reloads when source files change. Without the API running, the catalog loads empty.

### Building

```bash
ng build
```

Build artifacts will be stored in the `dist/` directory. The production build optimizes the application for performance.

### Running Tests

```bash
ng test
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
