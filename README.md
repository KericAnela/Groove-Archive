# Groove Archive

Groove Archive is a personal cataloging app for organization, rating, and tracking of vinyl records, cassette tapes, and CDs. It allows collectors to maintain their archive history, log condition grades, and attach photos of rare album art directly from their device.

## How to run the project

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

## Features

- [ ] Camera and image picker for photographing album art
- [ ] Local data caching for offline support 
- [ ] Secure email and password login using Supabase; 
- [ ] Strict input validation, keyboard handling, and global state management via Context or Zustand

## Screenshots

![Home in light mode](docs/home-light.png)
![Home in dark mode](docs/home-dark.png)

## Tabs

![Home tab](docs/home-dark.png)
![Stats tab](docs/tab-stats.png)

## Form fields

| Field | Input | Keyboard | Rule |
| :--- | :--- | :--- | :--- |
| `title` | text | default | Required; non-empty trimmed string, maximum 120 characters. |
| `artist` | text | default | Required; non-empty trimmed string, maximum 120 characters. |
| `releaseYear` | text | numeric | Optional; if entered, 4-digit year string. |
| `format` | choice | none | Required; must be one of `Vinyl`, `Cassette`, or `CD`. |
| `rating` | number | numeric | Required; integer or number from `1` to `5`. |
| `condition` | choice | none | Required; numeric grade selected from a fixed scale. |
| `image` | text | default | Optional; valid image URI/path or `null` when no image is selected. |
| `notes` | text | default | Optional; string up to 500 characters. |