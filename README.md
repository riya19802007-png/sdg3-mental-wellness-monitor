# Mindful - SDG 3 mental wellness monitor

A detailed, responsive React (Vite) front-end project. No backend or database needed.

## Run it

```bash
npm install
npm run dev      # open the local URL shown in the terminal
```

## Build a static site

```bash
npm run build    # output goes to /dist, host it anywhere (GitHub Pages, Netlify, etc.)
```

## What it does

- Daily check-in: mood rating + 5 screening questions + optional Unicode note in any language
- On-device keyword analysis for English, Hindi, Spanish, French, German, Portuguese, Arabic,
  Bengali and Tamil. Language detection and keyword coverage are limited; other languages are
  stored verbatim but not scored. This is not a clinical or diagnostic model.
- Trends: line chart, average, direction (improving / steady / declining) and history table
- Counsellor report: share or download a text report with check-in answers and notes verbatim
- Counsellors: manually search local listings and save trusted provider contact details in-browser
- Support page: helplines (Tele-MANAS 14416, KIRAN 1800-599-0019), healthy habits, SDG 3 note
- Check-ins and saved counsellor contacts are stored in the browser's localStorage only. Maps searches
  open on an external site when selected.

## Folder structure

```
src/
  App.jsx            page layout and tabs
  analysis.js        scoring + text analysis logic
  storage.js         localStorage helpers
  components/        CheckIn, Trends, Support, Ring
  styles.css
```

Not a medical diagnosis tool. Questions are modelled on the standard PHQ-2 / GAD-2 style screening.
