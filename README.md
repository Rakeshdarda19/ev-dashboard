# EV Dashboard — Clean & Professional

This dashboard is wired to the provided `Electric_Vehicle_Population_Data.csv`. To keep the app fast, an aggregated snapshot is precomputed in `src/data/ev_summary.json`.

## Sections
- Overview (KPIs)
- Trends by Year
- Top Manufacturers
- BEV vs PHEV
- Range Insights
- Geographic Distribution (Top Counties & Cities)
- Data Table (first 50 rows)

## Run
```bash
npm install
npm run dev   # or: npm start
```
Open http://localhost:5173

## Notes
- No animations; search removed.
- Sidebar buttons scroll to each section.
- Tailwind v3, Vite ESM config, and `@vitejs/plugin-react` included.
