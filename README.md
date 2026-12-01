# Shreya Sinha — Product Portfolio

Next.js 16 + Tailwind CSS 4. Swiss-timetable design: products listed like departures that actually left the station.

## Edit content (no code changes needed)

- `content/site.ts`: hero copy, the Shipped board, proof numbers, More work, How I work, domains, research, about, contact, and **live product links**.
- `content/work.ts`: the three case studies (SubSense, PM Prep Quest, NPST), all using the same template.
- `public/Shreya_Sinha_APM.pdf`: the résumé the site links to. Replace it with your updated résumé, keeping the same name.

Anything still missing shows as a dashed red "To add" note when you run `npm run dev`. Those notes never appear on the live site, and empty links are hidden there too.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000, shows the "To add" notes
npm run build    # production build check
```

## Deploy (keeps shreya-sinha.vercel.app)

1. Push this folder to a GitHub repo.
2. In Vercel, open the existing `shreya-sinha` project, go to Settings, then Git, and connect the new repo.
3. Turn on Analytics in the Vercel project to see which case studies recruiters open.
