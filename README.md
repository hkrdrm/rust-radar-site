# rust-radar-site

The homepage for [rust-radar](https://github.com/hkrdrm/rust-radar), the open-source
self-hosted live radar and hurricane tracker. One static page, built with Next.js and
Tailwind and hosted on Vercel.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # every route prerenders as static content
```

All content is in `app/page.tsx`. Metadata is in `app/layout.tsx` and colours in
`app/globals.css`. `app/opengraph-image.jpg` is the link-preview image.

## Updating the screenshot

`public/screenshot.jpg` is a 1600×900 capture of a running rust-radar with GeoColor
satellite on. Replace it with a new capture of the same size and aspect ratio, and
regenerate `app/opengraph-image.jpg` (1200×630) from it.

## Deploy

Pushes to `main` deploy to production through Vercel's GitHub integration; pull
requests get preview URLs. No environment variables are needed.

## License

[MIT](LICENSE)
