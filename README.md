# Bible Study

A standalone Windows desktop application for reading and studying the Bible. Built with Electron, this application runs completely offline without requiring a web server.

## Features

- Read the Bible (KJV) in a clean, distraction-free interface
- Search across all books with case-sensitive and whole-word options
- Bookmark your favorite verses
- Highlight verses with multiple colors (yellow, green, blue, pink)
- Take personal notes linked to specific verses or as general study notes
- Navigate easily between books and chapters
- All data saved locally - no internet required

## Requirements

- Windows 10 or later (64-bit)
- Node.js 18+ (for development only)

## Installation

### For Users (Pre-built)

Download the latest release from the releases page and run the installer.

### For Developers

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/BibleStudy.git
   cd BibleStudy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the application:
   ```bash
   npm start
   ```

## Building for Windows

To create a Windows installer:

```bash
npm run build
```

This will create:
- An NSIS installer in `dist/`
- A portable executable in `dist/`

## Project Structure

```
BibleStudy/
├── src/
│   ├── main.js        # Electron main process
│   ├── preload.js     # Preload script for IPC
│   ├── index.html     # Main UI
│   ├── styles.css     # Application styles
│   └── renderer.js    # UI logic and functionality
├── data/
│   └── bible.json     # Bible text data (KJV)
├── assets/            # Icons and images
├── package.json       # Project configuration
└── README.md
```

## Adding More Bible Text

The `data/bible.json` file contains the Bible text in a structured JSON format. To add more books or chapters, follow this structure:

```json
{
  "BookName": {
    "1": ["Verse 1 text", "Verse 2 text", ...],
    "2": ["Verse 1 text", "Verse 2 text", ...]
  }
}
```

## License

MIT License
