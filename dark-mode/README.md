# Dark Mode Toggle - 

A simple and clean dark mode / light mode toggle that respects the user's system preference and saves the selected theme using `localStorage`.

## Features - 

- Toggle between Dark and Light mode
- Detects system preference (`prefers-color-scheme`)
- Saves user preference in `localStorage`
- Theme persists after page reload
- Automatically updates if system theme changes (when no manual preference is saved)

## Tech Stack - 

- HTML
- CSS
- JavaScript
- `localStorage`
- `window.matchMedia`

## Concepts Practiced - 

- DOM manipulation
- Event handling
- `localStorage`
- `matchMedia` API
- Conditional class toggling
- System preference detection

## How It Works

1. On page load, the app checks `localStorage` for a saved theme
2. If no saved theme exists, it uses the system's preferred color scheme
3. Clicking the button switches between dark and light mode
4. The selected theme is saved in `localStorage`
5. If the user has not manually chosen a theme, the app responds to system theme changes

## What I Built - 

I wrote the logic for:

- Detecting system preference
- Saving and loading theme from `localStorage`
- Toggling classes and button text
- Handling system theme change events

## Live Demo -  
[View Live](https://frontend-mini-builds.netlify.app/dark-mode/)

## Getting Started - 

1. Clone the repository
2. Open `index.html` in your browser
3. Click the button to toggle between Dark and Light mode.