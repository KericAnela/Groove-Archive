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

## States

| State | What it is | Screens that need it | Local or Global |
| :--- | :--- | :--- | :--- |
| `item` | Selected Music album record initialized by ID | MusicDetailsScreen | Local |
| `status` | Load lifecycle state for the archive list | HomeScreen | Local |
| `musicItems` | List of music items displayed in the home archive | HomeScreen | Local |
| `refreshing` | Pull-to-refresh indicator boolean | HomeScreen | Local |
| `attempt` | Trigger for reloading list data | HomeScreen | Local |
| `selectedCategory` | Active category filter value (default is 'All') | HomeScreen | Local |
| `sortBy` | Active sort mode ('default' | 'newest' | 'longest') | HomeScreen | Local |
| `values` | Single form state object for all input fields | MusicForm | Local |
| `hasSubmitted` | Boolean tracking whether Save was pressed to show validation errors | MusicForm | Local |
| `showNotes` | Switch state controlling whether the optional notes field is visible | MusicForm | Local |
| `saving` | Boolean disabling Save and showing loading state during save | MusicForm | Local |

## Saved on the device

**Saved:**
* `musicItems` — Music archive items created, edited, or deleted by the user.

**Not saved:**
* `item` — Derived from the selected ID and `musicItems` for one screen (`MusicDetailsScreen`).
* `status` — Transient load state, replaced by local device storage and `hydrated`.
* `refreshing` — Transient pull-to-refresh UI state only for `HomeScreen`.
* `attempt` — Transient reload trigger for remote fetching, no longer needed.
* `selectedCategory` — Transient filter choice only for `HomeScreen`.
* `sortBy` — Transient sort choice only for `HomeScreen`.
* `values` — Unsubmitted form inputs only for `MusicForm`.
* `hasSubmitted` — Transient form validation flag only for `MusicForm`.
* `showNotes` — Transient UI toggle only for `MusicForm`.
* `saving` — Transient button loading flag only for `MusicForm`.