# Movie Search App — React

A React movie search app built for the Luminar Technolab task.

## Requirements covered

- Search movie by title
- Display poster
- Display release year
- Display IMDb rating
- Display plot summary
- Show a "Movie not found" message
- Uses React components and React Hooks (`useState`, `useEffect`)
- Uses the `fetch()` method for OMDb API calls
- Responsive UI
- Ready for Netlify deployment

## 1. Install

Open the project folder in VS Code terminal:

```bash
npm install
```

## 2. Add your OMDb API key

Create a file named `.env` in the project root:

```env
VITE_OMDB_API_KEY=your_omdb_api_key_here
```

Do not commit your real API key to GitHub.

## 3. Run

```bash
npm run dev
```

Open the localhost URL shown by Vite.

## 4. Build

```bash
npm run build
```

## 5. Netlify

Use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

If you connect the GitHub repository to Netlify, add the environment variable:

`VITE_OMDB_API_KEY`

with your OMDb API key.

## API

This project uses OMDb:

- Search: `https://www.omdbapi.com/?s=TITLE&apikey=KEY`
- Details: `https://www.omdbapi.com/?i=IMDB_ID&plot=full&apikey=KEY`
