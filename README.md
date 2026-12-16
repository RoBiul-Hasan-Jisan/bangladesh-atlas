# Bangladesh 64 Districts and Upazila Atlas (Next.js + TypeScript)

## Run
    npm install
    npm run dev      # http://localhost:3000

## Build and deploy
    npm run build    # static site is written to ./out
Netlify: build command `npm run build`, publish directory `out` (or drag the `out` folder onto Netlify).

## Structure
- app/         pages: map, district/[slug], game, rankings, compare, about
- components/  interactive parts
- data/        summary.json (map + totals), districts.json (upazilas, unions, maps)
- lib/         types and helpers

Data sources and limits are listed on the Sources page. Municipalities are not included.
