# YouTube Channel Dashboard

A React app that loads videos from a YouTube channel with the YouTube Data API and shows them in a searchable grid. Click a video to open it on YouTube.

## Features

- **Live search:** filters the loaded videos by title as you type.
- **Empty results:** shows a "video not found" message when nothing matches.
- **Dark and light themes:** a toggle button, with the theme shared through React Context.
- **Responsive grid:** CSS grid fits the number of columns to the screen.
- **Sticky top bar:** search and the theme button stay in view while you scroll.
- **Loading state:** a message shows while the videos are being fetched.

## Tech stack

React 19, Vite, Context API, YouTube Data API v3, React Icons, plain CSS

## Run it locally

You need Node.js and a [YouTube Data API key](https://developers.google.com/youtube/v3/getting-started).

**1. Clone and install**

```bash
git clone https://github.com/Nath-10/react-youtube-explorer.git
cd react-youtube-explorer
npm install
```

**2. Add your API key**

Create a file named `.env` in the project root:

```
VITE_YOUTUBE_API_KEY=your_key_here
```

`.env` is in `.gitignore`, so the key stays out of the repository. Vite does include `VITE_` variables in the built site, so restrict the key in Google Cloud before you deploy.

**3. Start the app**

```bash
npm run dev
```

## Show a different channel

Change the `channelId` value in the request URL in `src/Components/Youtube/Youtube.jsx`.

## Project structure

```
src/
  App.jsx                  renders the dashboard
  Components/Youtube/
    ThemeContext.js        theme context
    ThemeToggle.jsx        theme state and provider
    Youtube.jsx            fetching, search and video grid
    style.css              layout and theme styles
```

## Known limitation

If the request fails, the error is only logged to the browser console and the loading message stays on screen.
