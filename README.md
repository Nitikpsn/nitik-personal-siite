# nitikpsn.xyz

This is my personal site.

![Screenshot of the site](img/banner.jpg)

**Live site: https://www.nitikpsn.xyz**

## What this is

My personal site. A short intro, a little about how I got into building things, the projects I have finished so far, ways to reach me, and a photo gallery. I kept the main site to one page because that is all it needs right now, with a second page for photos.

## What is on it

- **Text first.** Plain black text on a white background, with one banner image at the top.
- **Playfair Display** for all text, self-hosted so there is no external font request.
- **No bright colors, cards, shadows or animation.**
- **Automatic light and dark theme.** The page follows the device setting.
- **A photo gallery.** Photos from coding events and classroom sessions, set up so they can show up in Google Images.
- **A personal timeline.** My story so far, in phases.
- **Two projects**, plus a link to the rest on GitHub.
- **Responsive by default.** Photos move below the text on small screens.

## How it works

The site is a few static files. `index.html` holds the home page, `photos.html` holds the photo gallery, and `css/style.css` holds the small text-first stylesheet. `js/main.js` is compiled from the TypeScript source in `src/main.ts`. Images live in `img/`, the self-hosted Playfair Display font lives in `fonts/`, and `favicon.ico` stays in the root because browsers ask for it there. `sitemap.xml` and `robots.txt` help search engines find the pages and images.

There is no framework and no runtime dependency. The only build step compiles the TypeScript, and the compiled `js/main.js` is committed, so the site also works if you just open `index.html`.

## Development

```sh
npm install
npm run build   # compile src/main.ts -> js/main.js
npm run watch   # recompile on change
```

Then open `index.html` in a browser.

## Project layout

```text
index.html
photos.html
favicon.ico
robots.txt
sitemap.xml
css/style.css
src/main.ts
js/main.js
fonts/playfair-display-latin.woff2
img/banner.jpg
img/gallery/
img/nitik.jpg
img/apple-touch-icon.png
img/icon-192.png
package.json
tsconfig.json
```
