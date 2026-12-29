# Alexandre Dembele's portfolio

One descent through a real-time sky, from the summit of Mount Cameroon (4,040 m) to Douala at sea level.

- **Sky:** raw WebGL2, no 3D library. Ray-marched volumetric clouds, a baked height map for the mountain, sea, city lights, stars, rainbow and lightning (`src/sky`).
- **Weather:** each section names its weather with `data-weather`; `src/sky/weather.ts` holds the settings and the engine blends between them on scroll. Every project has its own.
- **Certifications:** a star chart, one constellation per issuer (`src/components/Stars.tsx`).
- The render resolution adapts to the machine. `prefers-reduced-motion` gets still pictures, and without WebGL2 the page falls back to a gradient.

Text content lives in `src/data`.

```
npm run dev
npm run lint
npm run build && npm start
```

Next.js 16, TypeScript, plain CSS. Typeface: Ysabeau (OFL), self-hosted.
