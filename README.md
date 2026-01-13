# Bible Study

A comprehensive desktop Bible study application built with Electron and React, featuring Greek/Hebrew translation tools, Strong's concordance, Matthew Henry commentary, and interlinear text display.

## Features

- **Multiple Bible Translations**: KJV, WEB, ASV, YLT and more
- **Greek/Hebrew Lexicon**: Full Strong's concordance with definitions, transliterations, and usage statistics
- **Interlinear View**: Word-by-word original language display with English translations
- **Matthew Henry Commentary**: Verse-by-verse commentary on the entire Bible
- **Search Functionality**: Full-text search across all translations
- **Cross-Platform**: Runs on Windows, macOS, and Linux

## Screenshots

The application features:
- A sidebar for book and chapter navigation
- Main reading pane with verse highlighting
- Right panel with tabs for Commentary, Lexicon, Interlinear, and Search

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd BibleStudy
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Package the application:
```bash
# For all platforms
npm run package

# For specific platforms
npm run package:win    # Windows
npm run package:mac    # macOS
npm run package:linux  # Linux
```

## Usage

### Bible Reading
- Select a book from the sidebar
- Click on chapter numbers to navigate
- Click on a verse to highlight it and see related commentary

### Greek/Hebrew Lexicon
- Click the "Lexicon" tab in the right panel
- Enter a Strong's number (e.g., G3056 for "logos" or H430 for "elohim")
- Click on any word in the interlinear view to see its definition

### Interlinear View
- Click the "Interlinear" tab in the right panel
- Enter a verse number to see word-by-word original language breakdown
- Try John 1:1 (Greek) or Genesis 1:1 (Hebrew) for demo data

### Commentary
- Click the "Commentary" tab to see Matthew Henry's commentary
- Commentary is displayed for the current chapter
- Navigate to different chapters to see related commentary

### Search
- Click the "Search" tab in the right panel
- Enter keywords to search across the Bible
- Click on any result to navigate to that verse

## Project Structure

```
BibleStudy/
├── electron/               # Electron main process
│   ├── main.ts            # Main entry point
│   ├── preload.ts         # Preload scripts for IPC
│   └── services/          # Backend services
│       ├── bibleService.ts
│       ├── lexiconService.ts
│       └── commentaryService.ts
├── src/                   # React renderer
│   ├── components/        # UI components
│   │   ├── BibleReader.tsx
│   │   ├── Sidebar.tsx
│   │   ├── LexiconPanel.tsx
│   │   ├── CommentaryPanel.tsx
│   │   ├── InterlinearView.tsx
│   │   └── SearchPanel.tsx
│   ├── types/            # TypeScript interfaces
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # React entry point
│   └── index.css         # Tailwind styles
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## API Services

The application uses the following data sources:
- **Bible Text**: [Bolls.life API](https://bolls.life) for Bible text retrieval
- **Strong's Concordance**: Built-in lexicon data with API fallback
- **Matthew Henry Commentary**: Built-in commentary excerpts

## Technologies

- **Electron**: Cross-platform desktop framework
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests

## Development

### Running in Development Mode

```bash
npm run dev
```

This starts:
- Vite dev server on http://localhost:5173
- Electron main process connecting to the dev server

### Building

```bash
npm run build
```

This compiles:
- TypeScript main process to `dist/main/`
- React renderer to `dist/renderer/`

### Type Checking

```bash
npx tsc --noEmit
```

## Extending the Application

### Adding New Translations

Edit `electron/services/bibleService.ts`:
1. Add translation to `TRANSLATIONS` array
2. Add mapping to `BOLLS_TRANSLATION_MAP`

### Adding More Lexicon Data

Edit `electron/services/lexiconService.ts`:
1. Add entries to `GREEK_LEXICON` or `HEBREW_LEXICON`
2. Or configure additional API endpoints

### Adding More Commentary

Edit `electron/services/commentaryService.ts`:
1. Add chapter content to `MATTHEW_HENRY_COMMENTARY`
2. Or integrate additional commentary APIs

## License

MIT License - feel free to use and modify for personal or commercial use.

## Acknowledgments

- Bible text from various public domain translations
- Strong's Concordance data (public domain)
- Matthew Henry's Commentary (public domain, 1706)
- [Bolls.life](https://bolls.life) for Bible API services
