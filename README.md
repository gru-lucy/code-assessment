# Resume Bot

Desktop resume builder with a JSON editor, live preview, and PDF export.

Built with React, Vite, Tailwind CSS, Electron, and Python (FastAPI + Playwright).

## Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Python](https://www.python.org/) 3.11+
- Python packages and Playwright Chromium:

```bash
pip install -r python/requirements.txt
playwright install chromium
```

## Web app (browser)

```bash
npm install
```

Run in two terminals:

```bash
npm run dev
npm run pdf-server
```

Open http://localhost:5173

## Desktop app (Electron)

### Development

```bash
npm install
npm run electron:dev
```

Starts Vite, the Python PDF service, and opens the app in a desktop window.

### Build installer (Windows)

```bash
npm install
npm run desktop
```

Installer output: `release/`

> Python must be installed on the machine where the built app runs (`python` on PATH, with requirements above).

## Usage

1. Edit resume JSON in the left panel (`targetCompany`, `applyJobTitle`, etc.)
2. Click **Generate** to update the preview
3. Click **Browse…** to choose a download folder
4. Click **Download PDF** — saves to `Apply Job Title (Target Company)/Name_Resume.pdf`

## Project structure

| Path | Description |
| --- | --- |
| `src/` | React UI |
| `python/server.py` | PDF generation, folder picker, file save API |
| `electron/` | Desktop app shell |
