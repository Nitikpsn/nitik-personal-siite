# nitikpsn.xyz

yo. this is my personal site. my name is Nitik Paswan and I am a class 11 student from Delhi. I build small things and this site is where I keep them. it is live at https://www.nitikpsn.xyz

I kept it simple on purpose. one page about me and one page for photos. no framework. no build magic. just plain files that load fast and do not get in the way.

## what is on it

- a short intro about me
- my story so far in phases
- the projects I finished so far
- a photo gallery from coding events and classroom sessions
- a contact section so people can reach me
- light and dark theme that follows your device

## tech stack

- HTML for the pages
- CSS for the styling
- TypeScript for the small script
- tsc to compile TypeScript into JavaScript
- Playfair Display font self hosted in the repo
- Vercel for hosting
- no framework
- no runtime dependency

## how to run it

you do not need a build step to see the site. just open index.html in a browser.

if you want to change the TypeScript:

```sh
npm install
npm run build
npm run watch
```

the compiled file lives in js/main.js and I commit it. so the site still works even if you never run the build.

## how it works

index.html is the home page. photos.html is the gallery. css/style.css holds all the styles. src/main.ts is my only script and all it does is highlight the nav link for the section you are reading. images sit in img/ and the gallery ones sit in img/gallery/. the font sits in fonts/ so the site never calls an outside server. favicon.ico stays in the root because browsers keep asking for it. robots.txt and sitemap.xml help search engines find the pages and the photos.

## notes

- the page is readable even without CSS or JavaScript
- the gallery uses plain links so every photo opens full size
- the layout drops to one column on small screens
- I add every project by hand so the site stays boring and fast

## contact

Email: nitikpsn@email.com

GitHub: https://github.com/Nitikpsn

LinkedIn: https://www.linkedin.com/in/nitik-paswan-10474b356/

if you built something cool send it to me. I reply to almost everything.

> AI Usage 
> Gemani for stur and aliment and deploy guide