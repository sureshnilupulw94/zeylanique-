# 01-initial-build

## Prompt

(Full Zeylanique project brief — see prompts.md)

## Response

I'll be upfront about the constraints before the code.

What I can and can't do here

- I have no repository, file system, browser or build tooling in this conversation, and the only input is the screenshot. I haven't run npm install, a type-check, a build or a browser test, so nothing below is verified. Treat it as an untested first drop to run and fix.

- Your brief asks for around 30 routes plus a portal, quiz, search, currency conversion and more. That can't be done honestly in one response. I built Priority 1 and the core of Priorities 2 and 4, and the checklist at the end lists everything not done.

- Price discrepancy: the screenshot shows The Living Kingdoms from $580, but your brief says $880. I haven't guessed. That price is null in the data, so the site shows "Price on request" until you confirm it. The other two prices come from the screenshot and are flagged unverified.

- Per your integrity rules, the site publishes no placeholder testimonials, no fake contacts (the hello@zeylanique.example address is not used) and no film button, and it contains no invented itineraries. Contact channels appear only when set in .env.

- I have no photography, so each image slot renders bespoke SVG fallback artwork, never broken images. Drop real files in later and the same components use them.

- The coastline is a hand-plotted schematic outline, not survey data. Replace it with Natural Earth GeoJSON before launch.

## Stack

Next.js 14 (App Router), TypeScript, plain CSS tokens, Zod. I added no GSAP: the motion here is CSS plus IntersectionObserver, and GSAP would be introduced only if you want heavier choreography.

```txt  // -> Next.js
zeylanique/
├─ package.json  tsconfig.json  next.config.mjs  .env.example  .gitignore
└─ src/
   ├─ styles/        tokens.css  globals.css
   ├─ types/         index.ts
   ├─ data/          site.ts  destinations.ts  journeys.ts  experiences.ts  coast.ts
   ├─ lib/           persisted-store.ts  collection.ts  matching.ts  format.ts  enquiry-schema.ts
   ├─ components/    brand/  layout/  home/  forms/  maps/  ui/
   └─ app/           layout, page, journeys, my-collection, contact, api/enquiry, sitemap, robots, not-found
```

## Config

package.json

```json  // -> package.json
{
  "name": "zeylanique",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "next": "^14.2.15",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/node": "^20.14.0",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.15",
    "typescript": "^5.5.4",
    "vitest": "^2.1.0"
  }
}
```

tsconfig.json

```json  // -> tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020", "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false, "skipLibCheck": true, "strict": true, "noEmit": true,
    "esModuleInterop": true, "module": "esnext", "moduleResolution": "bundler",
    "resolveJsonModule": true, "isolatedModules": true, "jsx": "preserve",
    "incremental": true, "plugins": [{ "name": "next" }],
    "baseUrl": ".", "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

next.config.mjs

```js  // -> next.config.mjs
/** @type {import('next').NextConfig} */
export default {
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,
};
```

.env.example

```sh  // -> _unnamed/01-config.sh
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Leave contact values EMPTY until verified. Empty = the channel is hidden everywhere.
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_CONTACT_PHONE=
NEXT_PUBLIC_WHATSAPP_NUMBER=        # international format, e.g. 94xxxxxxxxx
# Optional: POST each enquiry as JSON to your CRM / Zapier / Make / HubSpot webhook
ENQUIRY_WEBHOOK_URL=
```

.gitignore (add to the Next defaults)

```txt  // -> _unnamed/02-config.txt
.data/
.env*.local
```

## Design tokens

src/styles/tokens.css

```css  // -> src/styles/tokens.css
:root {
  --espresso-950:#160F0C; --espresso-900:#241711; --espresso-800:#352119;
  --espresso-700:#4A3024; --espresso-600:#674736; --espresso-500:#85634D;
  --white:#FFFFFF; --ivory-50:#FCFAF7; --ivory-100:#F8F5EF; --ivory-200:#F1EBE2;
  --ivory-300:#E8DFD2; --ivory-400:#D6C8B5;
  --gold-100:#F1E2C7; --gold-200:#E2CDA7; --gold-300:#C7A77B;
  --gold-400:#B39162; --gold-500:#967348; --gold-600:#76572F;
  --text-primary:#2A1D17; --text-secondary:#62564D; --text-muted:#73685F; --text-inverse:#FFFFFF;
  --success:#345C47; --error:#943F37; --warning:#805922; --information:#385568;

  --gradient-gold:linear-gradient(115deg,#87643D 0%,#B89668 20%,#E9D6B1 42%,#F2E3C7 50%,#C3A173 68%,#987346 100%);
  --gradient-espresso:linear-gradient(135deg,#38231A 0%,#241711 55%,#160F0C 100%);

  --duration-instant:150ms; --duration-fast:250ms; --duration-normal:450ms;
  --duration-slow:750ms; --duration-editorial:1000ms; --duration-cinematic:1400ms;
  --ease-standard:cubic-bezier(.2,.65,.3,1);
  --ease-luxury:cubic-bezier(.16,1,.3,1);
  --ease-cinematic:cubic-bezier(.65,0,.35,1);

  --container-wide:1600px; --container-main:1360px; --container-content:1120px;
  --container-editorial:760px; --container-text:640px; --container-form:560px;
  --gutter:clamp(1.25rem,5.5vw,6rem);
  --space-section:clamp(4rem,9vw,9rem);

  --radius-sm:2px; --radius-md:4px; --radius-modal:6px;
  --shadow-float:0 24px 60px -28px rgba(22,15,12,.45);
}
```

## Global styles

src/styles/globals.css

```css  // -> src/styles/globals.css
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--ivory-100);color:var(--text-primary);font-family:var(--font-body),system-ui,sans-serif;font-size:16px;line-height:1.7;-webkit-font-smoothing:antialiased}
img,svg{display:block;max-width:100%}
a{color:inherit}
h1,h2,h3,h4,p,ul,ol,figure{margin:0}
ul,ol{padding:0;list-style:none}
button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--gold-500);outline-offset:3px}
.dark :focus-visible,.site-header:not([data-solid=true]) :focus-visible{outline-color:var(--gold-200)}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip-link{position:absolute;left:1rem;top:-4rem;z-index:100;background:var(--espresso-900);color:var(--ivory-100);padding:.75rem 1rem}
.skip-link:focus{top:1rem}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}

/* Typography */
.display,.h2,.h3,.serif{font-family:var(--font-display),Georgia,serif;font-weight:500}
.display{font-size:clamp(3rem,7.6vw,6.9rem);line-height:1.0;letter-spacing:-.03em}
.h2{font-size:clamp(2.25rem,4.6vw,4.25rem);line-height:1.1;letter-spacing:-.025em}
.h3{font-size:clamp(1.65rem,2.8vw,2.6rem);line-height:1.15;letter-spacing:-.015em}
.display em,.h2 em,.h3 em{font-style:italic;font-weight:400}
.lead{font-size:clamp(1.05rem,1.5vw,1.3rem);line-height:1.65;color:var(--text-secondary);max-width:var(--container-text)}
.dark .lead{color:var(--ivory-300)}
.eyebrow{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:var(--gold-600);display:flex;align-items:center;gap:.9rem}
.eyebrow::before{content:"";width:2.25rem;height:1px;background:var(--gradient-gold)}
.dark .eyebrow,.hero .eyebrow{color:var(--gold-200)}
.muted{color:var(--text-muted)}

/* Layout */
.container{width:100%;max-width:calc(var(--container-main) + var(--gutter)*2);margin-inline:auto;padding-inline:var(--gutter)}
.container--content{max-width:calc(var(--container-content) + var(--gutter)*2)}
.container--editorial{max-width:calc(var(--container-editorial) + var(--gutter)*2)}
.section{padding-block:var(--space-section)}
.dark{background:var(--gradient-espresso);color:var(--ivory-100)}
.cashmere{background:var(--ivory-200)}
.page-top{padding-top:8.5rem}
.stack>*+*{margin-top:1.25rem}
.gold-rule{height:1px;border:0;background:var(--gradient-gold);width:4.5rem;margin:1.5rem 0;opacity:.9}

/* Reveal: content is visible unless JS is confirmed */
.js .reveal{opacity:0;transform:translateY(18px);transition:opacity var(--duration-slow) var(--ease-luxury),transform var(--duration-slow) var(--ease-luxury)}
.js .reveal.is-in{opacity:1;transform:none}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.85rem;min-height:56px;padding:0 1.9rem;border-radius:var(--radius-sm);border:1px solid transparent;text-decoration:none;font-size:.75rem;font-weight:600;letter-spacing:.13em;text-transform:uppercase;transition:background var(--duration-fast) var(--ease-standard),border-color var(--duration-fast),color var(--duration-fast)}
.btn .arrow{width:22px;height:1px;background:currentColor;position:relative;transition:transform var(--duration-fast) var(--ease-standard)}
.btn .arrow::after{content:"";position:absolute;right:0;top:-3px;width:6px;height:6px;border-top:1px solid currentColor;border-right:1px solid currentColor;transform:rotate(45deg)}
.btn:hover .arrow{transform:translateX(5px)}
.btn--primary{background:var(--espresso-900);color:var(--ivory-100);border-color:var(--gold-500)}
.btn--primary:hover{background:var(--espresso-700);border-color:var(--gold-300)}
.btn--secondary{background:transparent;color:var(--espresso-900);border-color:var(--gold-500)}
.btn--secondary:hover{border-color:var(--espresso-900)}
.dark .btn--secondary,.hero .btn--secondary{color:var(--ivory-100);border-color:var(--gold-300)}
.dark .btn--secondary:hover,.hero .btn--secondary:hover{background:rgba(255,255,255,.06)}
.btn--premium{background:var(--gradient-gold);color:var(--espresso-950)}
.btn--premium:hover{filter:brightness(1.05)}
.btn[disabled],.btn[aria-disabled=true]{opacity:.55;cursor:not-allowed}
.link-arrow{display:inline-flex;gap:.6rem;align-items:center;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;font-weight:600;text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;padding-bottom:4px;transition:background-size var(--duration-normal) var(--ease-luxury)}
.link-arrow:hover,.link-arrow:focus-visible{background-size:100% 1px}
.icon-btn{width:48px;height:48px;border-radius:50%;display:inline-grid;place-items:center;background:transparent;border:1px solid var(--gold-400);transition:background var(--duration-fast)}
.icon-btn:hover{background:rgba(199,167,123,.16)}
.icon-btn[disabled]{opacity:.4;cursor:not-allowed}
.heart{position:absolute;top:1rem;right:1rem;z-index:3;background:rgba(22,15,12,.35);border-color:rgba(255,255,255,.5);color:#fff}
.heart svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.4;transition:fill var(--duration-fast)}
.heart[aria-pressed=true] svg{fill:var(--gold-300);stroke:var(--gold-300)}

/* Media */
.media{position:absolute;inset:0;overflow:hidden}
.media svg{width:100%;height:100%}
.frame{position:relative;overflow:hidden;background:var(--espresso-800)}
.arch{border-radius:999px 999px 0 0}

/* Header */
.site-header{position:fixed;inset:0 0 auto 0;z-index:50;color:#fff;border-bottom:1px solid rgba(226,205,167,.28);transition:background var(--duration-normal),color var(--duration-normal),border-color var(--duration-normal)}
.site-header[data-solid=true]{background:rgba(252,250,247,.95);backdrop-filter:blur(10px);color:var(--text-primary);border-color:var(--ivory-300)}
.site-header__inner{display:flex;align-items:center;justify-content:space-between;gap:2rem;height:84px;transition:height var(--duration-normal)}
.site-header[data-solid=true] .site-header__inner{height:68px}
.logo{display:inline-flex;align-items:center;gap:.8rem;text-decoration:none}
.logo__word{font-family:var(--font-display),serif;font-size:1.35rem;letter-spacing:.3em;font-weight:500}
.nav{display:flex;gap:2.2rem}
.nav a{font-size:.82rem;letter-spacing:.02em;text-decoration:none;padding:.4rem 0;background:linear-gradient(var(--gold-300),var(--gold-300)) 0 100%/0 1px no-repeat;transition:background-size var(--duration-normal) var(--ease-luxury)}
.nav a:hover,.nav a[aria-current=page]{background-size:100% 1px}
.header-actions{display:flex;align-items:center;gap:1rem}
.header-actions .btn{min-height:44px;padding:0 1.2rem}
.collection-link{position:relative;display:grid;place-items:center;width:44px;height:44px;text-decoration:none}
.collection-link svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.3}
.count{position:absolute;top:2px;right:0;min-width:18px;height:18px;border-radius:9px;background:var(--gold-300);color:var(--espresso-950);font-size:.66rem;font-weight:600;display:grid;place-items:center}
.menu-toggle{display:none;width:44px;height:44px;background:none;border:0;color:inherit}
.menu-toggle span{display:block;width:24px;height:1px;background:currentColor;margin:7px auto}
.mobile-menu{position:fixed;inset:0;z-index:80;background:var(--gradient-espresso);color:var(--ivory-100);padding:1.5rem var(--gutter) calc(2rem + env(safe-area-inset-bottom));display:flex;flex-direction:column;opacity:0;visibility:hidden;transition:opacity var(--duration-normal),visibility var(--duration-normal);overflow-y:auto}
.mobile-menu[data-open=true]{opacity:1;visibility:visible}
.mobile-menu__top{display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem}
.mobile-menu nav a{display:block;font-family:var(--font-display),serif;font-size:2.4rem;line-height:1.2;padding:1rem 0;text-decoration:none;border-bottom:1px solid rgba(199,167,123,.4);opacity:0;transform:translateY(12px);transition:opacity var(--duration-slow) var(--ease-luxury),transform var(--duration-slow) var(--ease-luxury);transition-delay:calc(var(--i)*70ms)}
.mobile-menu[data-open=true] nav a{opacity:1;transform:none}
.mobile-menu__foot{margin-top:auto;padding-top:2rem;display:grid;gap:1rem}
@media (max-width:980px){.nav,.header-actions .btn{display:none}.menu-toggle{display:block}}

/* Hero */
.hero{position:relative;min-height:100svh;color:#fff;display:flex;align-items:flex-end;overflow:hidden;background:var(--espresso-950);padding:8rem 0 clamp(7rem,12vh,9rem)}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,15,12,.55) 0%,rgba(22,15,12,.05) 34%,rgba(22,15,12,.72) 100%);pointer-events:none;z-index:1}
.hero__slide{position:absolute;inset:0;opacity:0;transition:opacity var(--duration-cinematic) var(--ease-cinematic)}
.hero__slide .media{transform:scale(1.05);transition:transform 9s linear}
.hero__slide[data-active=true]{opacity:1}
.hero__slide[data-active=true] .media{transform:scale(1)}
.hero__content{position:relative;z-index:2;display:grid;gap:1.6rem;max-width:56rem}
.hero__ctas{display:flex;flex-wrap:wrap;gap:1rem;margin-top:1rem}
.hero__controls{position:absolute;z-index:2;right:var(--gutter);bottom:clamp(7rem,12vh,9rem);display:flex;align-items:center;gap:1.25rem}
.hero__chapters{display:flex;gap:.5rem}
.hero__chapters button{width:34px;height:20px;background:none;border:0;padding:0;position:relative}
.hero__chapters button::before{content:"";position:absolute;left:0;right:0;top:9px;height:1px;background:rgba(255,255,255,.4)}
.hero__chapters button[aria-current=true]::before{height:2px;top:8px;background:var(--gradient-gold)}
.hero__caption{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-100)}
.hero .icon-btn{color:#fff;border-color:rgba(226,205,167,.6)}
@media (max-width:700px){.hero__controls{position:relative;right:auto;bottom:auto;margin:2rem var(--gutter) 0}.hero{flex-direction:column;justify-content:flex-end;align-items:stretch}}

/* Finder */
.finder-wrap{position:relative;z-index:5;margin-top:-4.5rem}
.finder{background:var(--ivory-50);border:1px solid var(--ivory-300);box-shadow:var(--shadow-float);border-radius:var(--radius-md);display:grid;grid-template-columns:repeat(4,1fr) auto;align-items:stretch}
.finder__field{padding:1.1rem 1.5rem;border-right:1px solid var(--ivory-300);display:grid;gap:.3rem}
.finder label,.field label{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:var(--gold-600)}
.finder select,.finder input{font:inherit;font-size:1rem;border:0;background:transparent;color:var(--text-primary);padding:.2rem 0;width:100%;min-height:34px}
.finder .btn{border-radius:0 var(--radius-md) var(--radius-md) 0;min-height:100%}
.finder__note{margin-top:.8rem;font-size:.8rem;color:var(--text-muted)}
.party{display:flex;gap:1rem}
@media (max-width:1020px){.finder{grid-template-columns:1fr 1fr}.finder__field{border-bottom:1px solid var(--ivory-300)}.finder .btn{grid-column:1/-1;border-radius:0 0 var(--radius-md) var(--radius-md);min-height:60px}}
@media (max-width:560px){.finder{grid-template-columns:1fr}.finder__field{border-right:0}}

/* Philosophy */
.split{display:grid;grid-template-columns:5fr 6fr;gap:clamp(2rem,7vw,7rem);align-items:center}
.philosophy__media{position:relative;padding-bottom:12%}
.philosophy__main{aspect-ratio:4/5}
.philosophy__inset{position:absolute;width:44%;aspect-ratio:1;right:-8%;bottom:0;border:8px solid var(--ivory-100)}
.draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.6s var(--ease-cinematic)}
.is-in .draw,.draw.is-in{stroke-dashoffset:0}
@media (max-width:860px){.split{grid-template-columns:1fr}.philosophy__inset{right:0}}

/* Why */
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:0 clamp(2rem,5vw,5rem);margin-top:4rem}
.why li{border-top:1px solid var(--gold-300);padding:1.6rem 0 2.8rem}
.why h3{font-family:var(--font-display),serif;font-size:1.7rem;font-weight:500;line-height:1.2;margin-bottom:.6rem}
.why p{color:var(--text-secondary);font-size:.97rem}
@media (max-width:900px){.why{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.why{grid-template-columns:1fr}}

/* Experiences */
.exp{display:flex;gap:3px;height:min(76svh,700px);margin-top:3.5rem}
.exp__panel{position:relative;flex:1;overflow:hidden;color:#fff;transition:flex var(--duration-slow) var(--ease-luxury)}
.exp__panel[data-active=true]{flex:5}
.exp__panel::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(22,15,12,.62));pointer-events:none}
.exp__toggle{position:absolute;inset:0;z-index:2;background:none;border:0}
.exp__label{position:absolute;z-index:3;left:50%;bottom:1.5rem;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);font-family:var(--font-display),serif;font-size:1.3rem;white-space:nowrap;transition:opacity var(--duration-fast);pointer-events:none}
.exp__panel[data-active=true] .exp__label{opacity:0}
.exp__body{position:absolute;z-index:3;left:2rem;right:2rem;bottom:2rem;max-width:30rem;opacity:0;transform:translateY(14px);transition:opacity var(--duration-normal) var(--ease-luxury),transform var(--duration-normal) var(--ease-luxury);pointer-events:none}
.exp__panel[data-active=true] .exp__body{opacity:1;transform:none;transition-delay:.25s}
.exp__body a{pointer-events:auto}
.exp__body h3{font-family:var(--font-display),serif;font-size:2.2rem;font-weight:500;line-height:1.1}
.exp__body .gold-rule{width:0;transition:width var(--duration-slow) var(--ease-luxury) .35s}
.exp__panel[data-active=true] .gold-rule{width:4.5rem}
.exp__body p{margin-bottom:1.2rem;font-size:.97rem}
@media (max-width:800px){
  .exp{height:68svh;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(var(--gutter)*-1);padding-inline:var(--gutter);scrollbar-width:none}
  .exp__panel,.exp__panel[data-active=true]{flex:0 0 80%;scroll-snap-align:center}
  .exp__label{display:none}
  .exp__body{opacity:1;transform:none}
  .exp__body .gold-rule{width:4.5rem}
  .exp__toggle{display:none}
}

/* Journeys */
.section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:2rem;flex-wrap:wrap;margin-bottom:3rem}
.rail{display:flex;gap:clamp(1.25rem,2.5vw,2.5rem);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:1rem}
.rail::-webkit-scrollbar{display:none}
.jcard{flex:0 0 min(80vw,420px);scroll-snap-align:start;display:flex;flex-direction:column}
.jcard__media{position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--espresso-800)}
.jcard__media .media{transition:transform var(--duration-slow) var(--ease-luxury)}
.jcard:hover .jcard__media .media{transform:scale(1.045)}
.jcard__num{position:absolute;left:1.2rem;top:1.2rem;z-index:2;color:var(--gold-100);font-size:.72rem;letter-spacing:.18em}
.jcard__body{padding-top:1.5rem;display:grid;gap:.6rem}
.jcard__meta{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-200)}
.jcard h3{font-family:var(--font-display),serif;font-size:2rem;font-weight:500;line-height:1.1}
.jcard__price{font-size:.9rem;color:var(--ivory-300)}
.jcard__actions{display:flex;gap:1.5rem;flex-wrap:wrap;margin-top:.6rem}
.rail-ctrl{display:flex;align-items:center;gap:1rem}
.progress{flex:1;max-width:240px;height:1px;background:rgba(255,255,255,.25);position:relative}
.progress i{position:absolute;left:0;top:-.5px;height:2px;background:var(--gradient-gold);transition:width var(--duration-fast)}
.light .jcard h3{color:var(--text-primary)}
.light .jcard__meta{color:var(--gold-600)}
.light .jcard__price{color:var(--text-secondary)}
.grid-results{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:3rem 2rem}
.grid-results .jcard{flex:initial}
.reason{font-size:.85rem;color:var(--text-secondary);border-left:1px solid var(--gold-400);padding-left:.8rem}

/* Atlas */
.atlas{display:grid;grid-template-columns:11fr 9fr;gap:clamp(1.5rem,4vw,4rem);margin-top:3rem;align-items:start}
.atlas__map{background:var(--ivory-50);border:1px solid var(--ivory-300);padding:1rem;position:relative}
.atlas__map svg{width:100%;height:auto;max-height:78svh}
.coast{fill:var(--ivory-200);stroke:var(--gold-400);stroke-width:1.4;stroke-linejoin:round}
.marker{cursor:pointer;transition:opacity var(--duration-normal)}
.marker circle.dot{fill:var(--gold-500);stroke:var(--ivory-50);stroke-width:1.5;transition:r var(--duration-fast)}
.marker[data-selected=true] circle.dot{fill:var(--espresso-900);stroke:var(--gold-300);stroke-width:2}
.marker[data-dim=true]{opacity:.18}
.marker text{font-size:11px;font-family:var(--font-body),sans-serif;fill:var(--espresso-900);paint-order:stroke;stroke:var(--ivory-50);stroke-width:3px}
.route-line{fill:none;stroke:var(--gold-500);stroke-width:1.6;stroke-dasharray:1;stroke-dashoffset:1;animation:route 1.6s var(--ease-cinematic) forwards}
@keyframes route{to{stroke-dashoffset:0}}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem}
.chip{border:1px solid var(--ivory-400);background:transparent;padding:.45rem .9rem;font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;border-radius:var(--radius-sm)}
.chip[aria-pressed=true]{background:var(--espresso-900);color:var(--ivory-100);border-color:var(--gold-500)}
.panel{background:var(--ivory-50);border:1px solid var(--ivory-300)}
.panel__img{position:relative;aspect-ratio:3/2}
.panel__body{padding:1.6rem 1.8rem 2rem;display:grid;gap:1rem}
.facts{display:grid;grid-template-columns:1fr 1fr;gap:1rem;font-size:.9rem}
.facts dt{font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-600);font-weight:600}
.facts dd{margin:0}
.route-list li{display:flex;align-items:center;gap:.5rem;padding:.55rem 0;border-bottom:1px solid var(--ivory-300);font-size:.95rem}
.route-list li span{flex:1}
.mini{width:34px;height:34px;border:1px solid var(--ivory-400);background:none;border-radius:50%}
.mini[disabled]{opacity:.35}
.note{font-size:.8rem;color:var(--text-muted)}
.atlas__list{columns:3;font-size:.9rem;margin-top:1.5rem}
.atlas__list button{background:none;border:0;padding:.2rem 0;text-align:left;text-decoration:underline;text-decoration-color:var(--gold-300);text-underline-offset:3px}
@media (max-width:960px){.atlas{grid-template-columns:1fr}.atlas__list{columns:2}}

/* Concierge / forms */
.concierge{display:grid;grid-template-columns:5fr 6fr;gap:clamp(2rem,6vw,6rem);align-items:start}
.contact-list{display:grid;gap:.6rem;margin-top:2rem}
.contact-list a{color:var(--gold-100)}
.form{background:var(--ivory-50);color:var(--text-primary);border:1px solid var(--gold-400);padding:clamp(1.5rem,3.5vw,3rem);border-radius:var(--radius-md);display:grid;gap:1.3rem}
.form__row{display:grid;grid-template-columns:1fr 1fr;gap:1.3rem}
.field{display:grid;gap:.4rem}
.field input,.field select,.field textarea{font:inherit;font-size:1rem;padding:.8rem .9rem;border:1px solid var(--ivory-400);background:#fff;border-radius:var(--radius-sm);color:var(--text-primary);width:100%;min-height:48px}
.field textarea{min-height:120px;resize:vertical}
.field[data-error=true] input,.field[data-error=true] select,.field[data-error=true] textarea{border-color:var(--error)}
.field .err{color:var(--error);font-size:.82rem}
.check{display:flex;gap:.7rem;align-items:flex-start;font-size:.88rem;color:var(--text-secondary)}
.check input{margin-top:.3rem;width:18px;height:18px;accent-color:var(--espresso-800)}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.banner{padding:1rem 1.2rem;border-left:2px solid var(--error);background:#f6e9e6;font-size:.92rem}
.success{text-align:center;padding:2rem 1rem;display:grid;gap:1rem;justify-items:center}
@media (max-width:900px){.concierge{grid-template-columns:1fr}.form__row{grid-template-columns:1fr}}

/* Footer */
.footer{background:var(--espresso-950);color:var(--ivory-300);padding:clamp(4rem,8vw,7rem) 0 2rem}
.footer__grid{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:3rem;padding-bottom:3rem;border-bottom:1px solid rgba(199,167,123,.4)}
.footer h4{font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-200);margin:0 0 1.2rem;font-weight:600}
.footer li{margin-bottom:.6rem}
.footer a{text-decoration:none;font-size:.95rem}
.footer a:hover{color:#fff}
.footer__base{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding-top:1.5rem;font-size:.8rem;color:var(--ivory-400)}
@media (max-width:860px){.footer__grid{grid-template-columns:1fr 1fr}}

/* Widget */
.widget{position:fixed;right:1.25rem;bottom:calc(1.25rem + env(safe-area-inset-bottom));z-index:60}
.widget__btn{width:56px;height:56px;border-radius:50%;background:var(--espresso-900);border:1px solid var(--gold-300);color:var(--gold-200);display:grid;place-items:center;box-shadow:var(--shadow-float)}
.widget__panel{position:absolute;right:0;bottom:70px;width:min(320px,calc(100vw - 2.5rem));background:var(--ivory-50);border:1px solid var(--gold-400);border-radius:var(--radius-modal);padding:1.4rem;box-shadow:var(--shadow-float)}
.widget__panel a{display:block;padding:.7rem 0;border-bottom:1px solid var(--ivory-300);text-decoration:none;font-size:.95rem}
.widget__panel a:last-child{border:0}

/* Journey page */
.jhero{position:relative;min-height:78svh;color:#fff;display:flex;align-items:flex-end;padding:9rem 0 4rem;overflow:hidden;background:var(--espresso-950)}
.jhero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,15,12,.5),rgba(22,15,12,.1) 40%,rgba(22,15,12,.75))}
.jhero .container{position:relative;z-index:2}
.stops{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem;margin-top:1rem}
.stops li{display:flex;align-items:center;gap:.6rem}
.stops li+li::before{content:"";width:28px;height:1px;background:var(--gradient-gold)}
.highlights li{padding:1rem 0;border-top:1px solid var(--gold-300);font-family:var(--font-display),serif;font-size:1.5rem;line-height:1.3}
.crumbs{font-size:.8rem;letter-spacing:.08em;color:var(--gold-100);margin-bottom:1.5rem}
.crumbs a{text-decoration:none}
.empty{text-align:center;padding:5rem 0;display:grid;gap:1.2rem;justify-items:center}
```

## Types and data

src/types/index.ts

```ts  // -> src/types/index.ts
export type Interest =
  | 'culture' | 'wildlife' | 'tea' | 'coast' | 'wellness'
  | 'romance' | 'family' | 'adventure' | 'luxury' | 'culinary';

export type SceneKey = 'rock' | 'tea' | 'wildlife' | 'bridge' | 'coast' | 'wellness' | 'dusk' | 'trail';

export interface Media {
  src?: string;            // e.g. /images/journeys/living-kingdoms.jpg. Omit to use fallback artwork.
  alt: string;
  scene: SceneKey;
  focal?: string;          // CSS object-position, e.g. "50% 30%"
  credit?: string;
}

export interface Destination {
  id: string; name: string; region: string;
  lat: number; lng: number;
  interests: Interest[];
  bestMonths: number[];    // 1–12, indicative guidance only
  nights: string;
  blurb: string;
}

export interface Journey {
  id: string; slug: string; name: string;
  days: number; nights: number;
  stops: string[];         // destination ids, in order
  routeSummary: string;
  intro: string;
  interests: Interest[];
  highlights: string[];
  price: { amount: number | null; currency: 'USD'; basis: string; verified: boolean };
  itinerary: { day: number; title: string; text: string }[]; // empty until supplied
  media: Media;
  published: boolean;
}

export interface Experience { id: Interest; title: string; blurb: string; media: Media }
```

src/data/site.ts

```ts  // -> src/data/site.ts
const digits = (s?: string) => (s ? s.replace(/\D/g, '') : '') || null;

export const site = {
  name: 'Zeylanique',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  baseCurrency: 'USD',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
};
```

src/data/destinations.ts

```ts  // -> src/data/destinations.ts
import type { Destination } from '@/types';

const WEST = [11, 12, 1, 2, 3, 4];
const CULT = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const HILL = [1, 2, 3, 4];
const EAST = [4, 5, 6, 7, 8, 9];

// Months and durations are INDICATIVE editorial guidance. Have your local team verify before launch.
export const destinations: Destination[] = [
  { id:'colombo', name:'Colombo', region:'West Coast', lat:6.93, lng:79.85, interests:['culinary','culture'], bestMonths:WEST, nights:'1 night', blurb:"Sri Lanka's commercial capital: colonial-era architecture, a growing restaurant scene and a practical gateway." },
  { id:'negombo', name:'Negombo', region:'West Coast', lat:7.21, lng:79.84, interests:['coast'], bestMonths:WEST, nights:'1 night', blurb:'A fishing town close to the international airport, useful for arrival and departure nights.' },
  { id:'sigiriya', name:'Sigiriya', region:'Cultural Triangle', lat:7.96, lng:80.76, interests:['culture','adventure'], bestMonths:CULT, nights:'2 nights', blurb:'The fifth-century rock fortress rising above the central plains, best climbed at first light.' },
  { id:'dambulla', name:'Dambulla', region:'Cultural Triangle', lat:7.86, lng:80.65, interests:['culture'], bestMonths:CULT, nights:'Day visit', blurb:'A cave-temple complex with centuries of painted Buddhist murals.' },
  { id:'anuradhapura', name:'Anuradhapura', region:'North Central', lat:8.31, lng:80.40, interests:['culture'], bestMonths:CULT, nights:'1–2 nights', blurb:"One of the island's ancient capitals, with sacred sites, great dagobas and a living pilgrimage tradition." },
  { id:'polonnaruwa', name:'Polonnaruwa', region:'Cultural Triangle', lat:7.94, lng:81.0, interests:['culture','wildlife'], bestMonths:CULT, nights:'Day visit', blurb:'The medieval capital, with well-preserved ruins and the Gal Vihara rock carvings.' },
  { id:'mihintale', name:'Mihintale', region:'North Central', lat:8.35, lng:80.5, interests:['culture'], bestMonths:CULT, nights:'Day visit', blurb:'A sacred mountain associated with the arrival of Buddhism in Sri Lanka.' },
  { id:'kandy', name:'Kandy', region:'Hill Country', lat:7.29, lng:80.63, interests:['culture','tea'], bestMonths:[12,1,2,3,4], nights:'2 nights', blurb:'The last royal capital, set around a lake in the hills and home to the Temple of the Tooth.' },
  { id:'nuwara-eliya', name:'Nuwara Eliya', region:'Hill Country', lat:6.97, lng:80.77, interests:['tea','romance'], bestMonths:HILL, nights:'2 nights', blurb:'A cool-climate hill town among tea estates, with colonial-era bungalows.' },
  { id:'ella', name:'Ella', region:'Hill Country', lat:6.87, lng:81.05, interests:['tea','adventure'], bestMonths:[1,2,3,4,8,9], nights:'2 nights', blurb:'A hill village overlooking the Ella Gap, with walking trails and the railway close by.' },
  { id:'haputale', name:'Haputale', region:'Hill Country', lat:6.77, lng:80.96, interests:['tea','adventure'], bestMonths:[1,2,3,4,8,9], nights:'1–2 nights', blurb:'A quieter ridge-top tea town with long views towards the southern plains.' },
  { id:'horton-plains', name:'Horton Plains', region:'Hill Country', lat:6.8, lng:80.81, interests:['adventure','wildlife'], bestMonths:[1,2,3], nights:'Day visit', blurb:'A high plateau of grassland and cloud forest, known for World’s End; best visited early.' },
  { id:'knuckles', name:'Knuckles Range', region:'Hill Country', lat:7.43, lng:80.8, interests:['adventure'], bestMonths:HILL, nights:'1–2 nights', blurb:'A rugged massif of cloud forest and walking trails, away from the usual circuit.' },
  { id:'kitulgala', name:'Kitulgala', region:'West Hills', lat:6.99, lng:80.41, interests:['adventure'], bestMonths:[12,1,2,3,4], nights:'1 night', blurb:'A rainforest area on the Kelani River, known for river activities and birdlife.' },
  { id:'galle', name:'Galle Fort', region:'South Coast', lat:6.03, lng:80.22, interests:['culture','coast','romance'], bestMonths:WEST, nights:'2 nights', blurb:'A fortified old town on the southwest coast, shaped by Portuguese and Dutch rule.' },
  { id:'bentota', name:'Bentota', region:'West Coast', lat:6.42, lng:79.99, interests:['coast','wellness'], bestMonths:WEST, nights:'2–3 nights', blurb:'A beach-and-river stretch long associated with relaxed coastal stays and Ayurveda.' },
  { id:'mirissa', name:'Mirissa', region:'South Coast', lat:5.95, lng:80.46, interests:['coast','wildlife'], bestMonths:[11,12,1,2,3,4], nights:'2 nights', blurb:'A south-coast bay known for whale watching in season, and for quiet beaches.' },
  { id:'tangalle', name:'Tangalle', region:'South Coast', lat:6.02, lng:80.8, interests:['coast','romance','wellness'], bestMonths:WEST, nights:'3 nights', blurb:'An unhurried run of south-coast beaches and secluded villas.' },
  { id:'hiriketiya', name:'Hiriketiya', region:'South Coast', lat:5.97, lng:80.69, interests:['coast','adventure'], bestMonths:WEST, nights:'2 nights', blurb:'A small horseshoe bay near Dikwella, known for surfing and an easy-going atmosphere.' },
  { id:'rekawa', name:'Rekawa', region:'South Coast', lat:6.04, lng:80.85, interests:['coast','wildlife'], bestMonths:WEST, nights:'1 night', blurb:'A quiet beach known for turtle nesting and conservation work.' },
  { id:'yala', name:'Yala', region:'Southeast', lat:6.37, lng:81.52, interests:['wildlife'], bestMonths:[2,3,4,5,6,7], nights:'2 nights', blurb:'The best-known national park for leopard, in the dry southeast. Sightings are never guaranteed.' },
  { id:'udawalawe', name:'Udawalawe', region:'Southern Plains', lat:6.44, lng:80.89, interests:['wildlife','family'], bestMonths:[1,2,3,4,5,6,7,8,9,10,11,12], nights:'1–2 nights', blurb:'A national park of open grassland, known for its elephant herds.' },
  { id:'wilpattu', name:'Wilpattu', region:'Northwest', lat:8.45, lng:80.0, interests:['wildlife'], bestMonths:[2,3,4,5,6,7,8,9], nights:'2 nights', blurb:'The largest national park, a mosaic of forest and natural lakes known as villus.' },
  { id:'minneriya', name:'Minneriya', region:'Cultural Triangle', lat:8.03, lng:80.84, interests:['wildlife'], bestMonths:[7,8,9,10], nights:'Day visit', blurb:'A park known for the seasonal elephant gathering at its reservoir in the drier months.' },
  { id:'trincomalee', name:'Trincomalee', region:'East Coast', lat:8.57, lng:81.23, interests:['coast','culture'], bestMonths:EAST, nights:'3 nights', blurb:'A deep-water harbour town on the northeast coast, with the Koneswaram temple.' },
  { id:'nilaveli', name:'Nilaveli', region:'East Coast', lat:8.7, lng:81.19, interests:['coast','romance'], bestMonths:EAST, nights:'3 nights', blurb:'A long, calm beach north of Trincomalee, at its best in the east-coast season.' },
  { id:'pigeon-island', name:'Pigeon Island', region:'East Coast', lat:8.72, lng:81.2, interests:['coast','wildlife'], bestMonths:[5,6,7,8,9], nights:'Day visit', blurb:'A marine national park off Nilaveli, for snorkelling over coral and reef fish.' },
  { id:'pasikuda', name:'Pasikuda', region:'East Coast', lat:7.92, lng:81.56, interests:['coast','family'], bestMonths:EAST, nights:'2–3 nights', blurb:'A shallow, sheltered bay on the east coast, calm in season.' },
  { id:'arugam-bay', name:'Arugam Bay', region:'East Coast', lat:6.84, lng:81.83, interests:['coast','adventure'], bestMonths:[5,6,7,8,9], nights:'2–3 nights', blurb:'A surf town on the southeast coast; the season is typically May to September.' },
  { id:'jaffna', name:'Jaffna', region:'North', lat:9.67, lng:80.01, interests:['culture','culinary'], bestMonths:[2,3,4,5,6,7,8,9], nights:'2 nights', blurb:"The north's cultural capital, with distinctive Tamil heritage, temples and food." },
  { id:'mannar', name:'Mannar', region:'Northwest', lat:8.98, lng:79.91, interests:['wildlife','adventure'], bestMonths:[2,3,4,5,6,7,8,9], nights:'1–2 nights', blurb:'A dry island and coast known for baobab trees, birdlife and views towards Adam’s Bridge.' },
  { id:'kalpitiya', name:'Kalpitiya', region:'Northwest', lat:8.23, lng:79.76, interests:['coast','adventure','wildlife'], bestMonths:WEST, nights:'2 nights', blurb:'A lagoon-side peninsula known for dolphin watching and kitesurfing.' },
  { id:'sinharaja', name:'Sinharaja', region:'Southwest', lat:6.4, lng:80.4, interests:['wildlife','adventure'], bestMonths:HILL, nights:'1–2 nights', blurb:'A UNESCO-listed rainforest reserve, rich in endemic birds.' },
];

export const destinationById = (id: string) => destinations.find((d) => d.id === id);
```

src/data/journeys.ts

```ts  // -> src/data/journeys.ts
import type { Journey } from '@/types';
import { destinationById } from './destinations';

// Source: existing website screenshot. ALL fields must be confirmed by the business before launch.
// Living Kingdoms price is null on purpose: screenshot shows $580, the brief says $880.
const basis = 'per person, sharing';

export const journeys: Journey[] = [
  {
    id: 'living-kingdoms', slug: 'the-living-kingdoms', name: 'The Living Kingdoms',
    days: 6, nights: 5, stops: ['sigiriya', 'polonnaruwa', 'kandy'],
    routeSummary: 'Airport · Sigiriya · Kandy',
    intro: "A journey into Sri Lanka's first great civilisation, and the craftspeople who still carry it.",
    interests: ['culture'],
    highlights: ['Sigiriya at sunrise, before the crowds', 'A clay-pot lunch with a local family', 'Polonnaruwa and the elephant gathering', 'Evening drums at the Temple of the Tooth'],
    price: { amount: null, currency: 'USD', basis, verified: false },
    itinerary: [],
    media: { alt: 'Sigiriya rock rising through morning mist', scene: 'rock', focal: '50% 40%' },
    published: true,
  },
  {
    id: 'highland-terroir', slug: 'highland-terroir', name: 'Highland Terroir',
    days: 8, nights: 7, stops: ['kandy', 'nuwara-eliya', 'ella'],
    routeSummary: 'Airport · Kandy · Nuwara Eliya · Ella',
    intro: "From Kandy's royal hills up into cloud forest, following the story of Ceylon tea from leaf to cup.",
    interests: ['tea', 'adventure'],
    highlights: ['The scenic train from Kandy into tea country', "World's End on Horton Plains at first light", 'A private-estate tea tasting', 'Nine Arch Bridge and Little Adam’s Peak'],
    price: { amount: 1210, currency: 'USD', basis, verified: false },
    itinerary: [],
    media: { alt: 'Mist over terraced tea plantations', scene: 'tea' },
    published: true,
  },
  {
    id: 'grand-island', slug: 'the-grand-island', name: 'The Grand Island',
    days: 11, nights: 10, stops: ['sigiriya', 'polonnaruwa', 'kandy', 'nuwara-eliya', 'ella', 'yala', 'galle'],
    routeSummary: 'Airport · Sigiriya · Kandy · Nuwara Eliya · Ella · Yala · Galle',
    intro: 'Kingdoms, tea country, leopard forest and a sea fort, in one unhurried story.',
    interests: ['culture', 'tea', 'wildlife', 'coast', 'adventure'],
    highlights: ['Ancient cities and the sacred heritage of Kandy', 'The hill-country train and Horton Plains', 'A leopard safari in Yala', 'Galle Fort with a historian'],
    price: { amount: 1760, currency: 'USD', basis, verified: false },
    itinerary: [],
    media: { alt: 'Leopard resting in golden grass', scene: 'wildlife' },
    published: true,
  },
];

export const publishedJourneys = journeys.filter((j) => j.published);
export const journeyBySlug = (slug: string) => publishedJourneys.find((j) => j.slug === slug);
export const journeyStops = (j: Journey) => j.stops.map(destinationById).filter(Boolean) as NonNullable<ReturnType<typeof destinationById>>[];
```

src/data/experiences.ts

```ts  // -> src/data/experiences.ts
import type { Experience } from '@/types';

export const experiences: Experience[] = [
  { id: 'culture', title: 'Ancient Kingdoms & Heritage', blurb: 'Rock fortresses, cave temples and ruined capitals, read with someone who knows them.', media: { alt: 'Ancient temple architecture at sunrise', scene: 'rock' } },
  { id: 'wildlife', title: 'Private Wildlife Safaris', blurb: 'Unhurried, respectful time in the parks. Sightings are never promised; patience is.', media: { alt: 'Elephants in natural habitat', scene: 'wildlife' } },
  { id: 'tea', title: 'Hill Country & Tea Estates', blurb: 'Misted terraces, colonial bungalows and the long story of Ceylon tea.', media: { alt: 'Tea plantation in morning mist', scene: 'tea' } },
  { id: 'coast', title: 'Coastal Escapes', blurb: 'Quiet bays, fishing villages and the Indian Ocean at an easy pace.', media: { alt: 'Secluded beach with palm trees', scene: 'coast' } },
  { id: 'wellness', title: 'Wellness & Ayurveda', blurb: 'Restorative stays shaped around traditional Ayurvedic practice.', media: { alt: 'Ayurvedic treatment room with natural materials', scene: 'wellness' } },
  { id: 'culinary', title: 'Culinary Journeys', blurb: 'From home kitchens to market mornings, the island told through its food.', media: { alt: 'Sri Lankan dishes prepared by a private chef', scene: 'dusk' } },
  { id: 'romance', title: 'Romantic Escapes', blurb: 'Private dinners, secluded stays and time that belongs only to you.', media: { alt: 'Candlelit dinner at sunset on the beach', scene: 'dusk' } },
  { id: 'adventure', title: 'Adventure & Nature', blurb: 'Mountain trails, cloud forest and rivers, with a guide at your side.', media: { alt: 'Mountain trail above Ella', scene: 'trail' } },
];
```

src/data/coast.ts

```ts  // -> src/data/coast.ts
// Hand-plotted SCHEMATIC outline of Sri Lanka as [lat, lng], clockwise from Point Pedro.
// Replace with a simplified Natural Earth GeoJSON polygon for production accuracy.
export const coastline: [number, number][] = [
  [9.82,80.23],[9.6,80.43],[9.45,80.58],[9.27,80.81],[8.95,81.0],[8.7,81.19],[8.57,81.24],[8.45,81.27],
  [7.95,81.55],[7.72,81.71],[7.42,81.84],[6.84,81.85],[6.6,81.7],[6.35,81.45],[6.28,81.31],[6.12,81.12],
  [6.02,80.8],[5.92,80.59],[5.97,80.43],[6.03,80.22],[6.24,80.05],[6.42,79.99],[6.58,79.96],[6.93,79.84],
  [7.21,79.83],[7.58,79.79],[7.95,79.74],[8.23,79.7],[8.5,79.9],[8.82,79.9],[9.08,79.78],[9.1,79.72],
  [9.3,79.94],[9.52,80.18],[9.75,79.88],[9.82,80.04],
];
```

## Libraries

src/lib/persisted-store.ts

```ts  // -> src/lib/persisted-store.ts
'use client';
import { useSyncExternalStore } from 'react';

/** Tiny localStorage-backed store. Non-sensitive preferences only. */
export function createStore<T>(key: string, empty: T) {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const read = (): T => {
    if (cache !== undefined) return cache;
    try { const raw = localStorage.getItem(key); cache = raw ? (JSON.parse(raw) as T) : empty; }
    catch { cache = empty; }
    return cache as T;
  };
  const write = (v: T) => {
    cache = v;
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ }
    listeners.forEach((l) => l());
  };
  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => { if (e.key === key) { cache = undefined; cb(); } };
    window.addEventListener('storage', onStorage);
    return () => { listeners.delete(cb); window.removeEventListener('storage', onStorage); };
  };
  return function useStore(): [T, (next: T | ((prev: T) => T)) => void] {
    const value = useSyncExternalStore(subscribe, read, () => empty);
    const set = (next: T | ((prev: T) => T)) =>
      write(typeof next === 'function' ? (next as (p: T) => T)(read()) : next);
    return [value, set];
  };
}
```

src/lib/collection.ts

```ts  // -> src/lib/collection.ts
'use client';
import { createStore } from './persisted-store';

export type CollectionKind = 'journey' | 'destination';
export interface CollectionItem { kind: CollectionKind; id: string }

const useStore = createStore<CollectionItem[]>('zq:collection:v1', []);

export function useCollection() {
  const [items, setItems] = useStore();
  const has = (kind: CollectionKind, id: string) => items.some((i) => i.kind === kind && i.id === id);
  const toggle = (kind: CollectionKind, id: string) =>
    setItems((prev) => (prev.some((i) => i.kind === kind && i.id === id)
      ? prev.filter((i) => !(i.kind === kind && i.id === id))
      : [...prev, { kind, id }]));
  const remove = (kind: CollectionKind, id: string) =>
    setItems((prev) => prev.filter((i) => !(i.kind === kind && i.id === id)));
  const clear = () => setItems([]);
  return { items, count: items.length, has, toggle, remove, clear };
}
```

src/lib/format.ts

```ts  // -> src/lib/format.ts
import type { Journey } from '@/types';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export function formatMonths(months: number[]): string {
  const set = new Set(months);
  if (set.size === 12) return 'Year-round';
  const out: string[] = [];
  for (let m = 1; m <= 12; m++) {
    const prev = m === 1 ? 12 : m - 1;
    if (!set.has(m) || set.has(prev)) continue;
    let end = m;
    while (set.has(end === 12 ? 1 : end + 1) && (end === 12 ? 1 : end + 1) !== m) end = end === 12 ? 1 : end + 1;
    out.push(end === m ? MONTHS[m - 1] : `${MONTHS[m - 1]}–${MONTHS[end - 1]}`);
  }
  return out.join(', ');
}

export function priceLabel(j: Journey): string | null {
  if (j.price.amount == null) return null;
  return `From $${j.price.amount.toLocaleString('en-US')} ${j.price.basis}`;
}
```

src/lib/matching.ts

```ts  // -> src/lib/matching.ts
import type { Interest, Journey } from '@/types';
import { destinationById } from '@/data/destinations';

export type DurationBucket = '3-5' | '6-8' | '9-12' | '13-16' | '17+';
const ORDER: DurationBucket[] = ['3-5', '6-8', '9-12', '13-16', '17+'];

export interface Prefs { interests: Interest[]; duration?: DurationBucket; month?: number }
export interface Match { journey: Journey; score: number; reasons: string[] }

export function bucketFor(days: number): DurationBucket {
  if (days <= 5) return '3-5';
  if (days <= 8) return '6-8';
  if (days <= 12) return '9-12';
  if (days <= 16) return '13-16';
  return '17+';
}

export function parseDuration(v?: string): DurationBucket | undefined {
  return ORDER.includes(v as DurationBucket) ? (v as DurationBucket) : undefined;
}

/** Share of a journey's stops that are typically at their best in `month` (indicative). */
export function seasonFit(j: Journey, month: number): number {
  const stops = j.stops.map(destinationById).filter(Boolean);
  if (!stops.length) return 0;
  return stops.filter((d) => d!.bestMonths.includes(month)).length / stops.length;
}

/**
 * Transparent ranking: +3 per matching interest, +2 for the same duration band, +1 for an adjacent band.
 * If interests are given, journeys with no overlap are excluded. Month never excludes; it is reported by seasonFit.
 */
export function rankJourneys(journeys: Journey[], prefs: Prefs): Match[] {
  const filtering = prefs.interests.length > 0 || !!prefs.duration;
  const matches: Match[] = [];
  for (const journey of journeys) {
    let score = 0; const reasons: string[] = [];
    const overlap = prefs.interests.filter((i) => journey.interests.includes(i));
    if (prefs.interests.length && !overlap.length) continue;
    if (overlap.length) { score += overlap.length * 3; reasons.push(`Matches your interest in ${overlap.join(', ')}`); }
    if (prefs.duration) {
      const gap = Math.abs(ORDER.indexOf(bucketFor(journey.days)) - ORDER.indexOf(prefs.duration));
      if (gap === 0) { score += 2; reasons.push(`${journey.days} days fits your preferred length`); }
      else if (gap === 1) { score += 1; reasons.push(`${journey.days} days is close to your preferred length`); }
      else if (!prefs.interests.length) continue;
    }
    if (filtering && score === 0) continue;
    matches.push({ journey, score, reasons });
  }
  return matches.sort((a, b) => b.score - a.score);
}
```

src/lib/matching.test.ts

```ts  // -> src/lib/matching.test.ts
import { describe, expect, it } from 'vitest';
import { journeys } from '@/data/journeys';
import { rankJourneys } from './matching';

describe('rankJourneys', () => {
  it('returns everything when no preferences are set', () => {
    expect(rankJourneys(journeys, { interests: [] })).toHaveLength(journeys.length);
  });
  it('ranks by interest overlap', () => {
    const r = rankJourneys(journeys, { interests: ['tea'] });
    expect(r.map((m) => m.journey.id)).toContain('highland-terroir');
    expect(r.every((m) => m.journey.interests.includes('tea'))).toBe(true);
  });
  it('returns nothing rather than arbitrary matches', () => {
    expect(rankJourneys(journeys, { interests: ['romance'] })).toHaveLength(0);
  });
});
```

src/lib/enquiry-schema.ts

```ts  // -> src/lib/enquiry-schema.ts
import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(200),
  contactMethod: z.enum(['email', 'phone', 'whatsapp']),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  travelWhen: z.string().trim().max(120).optional().or(z.literal('')),
  adults: z.coerce.number().int().min(1, 'At least one adult').max(30),
  children: z.coerce.number().int().min(0).max(20),
  journey: z.string().trim().max(80).optional().or(z.literal('')),
  budget: z.string().trim().max(120).optional().or(z.literal('')),
  message: z.string().trim().max(3000).optional().or(z.literal('')),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please confirm so we may reply to this enquiry' }) }),
  website: z.string().max(0).optional(),         // honeypot
  startedAt: z.number().optional(),
  submissionId: z.string().min(8).max(64),
}).superRefine((v, ctx) => {
  if (v.contactMethod !== 'email' && !v.phone) {
    ctx.addIssue({ code: 'custom', path: ['phone'], message: 'Please add a number so we can reach you' });
  }
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
```

## Enquiry API

src/app/api/enquiry/route.ts

```ts  // -> src/app/api/enquiry/route.ts
import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { enquirySchema } from '@/lib/enquiry-schema';

export const runtime = 'nodejs';

const hits = new Map<string, number[]>();
const seen = new Map<string, number>();
const WINDOW = 10 * 60_000, LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now); hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again shortly.' }, { status: 429 });

  const text = await req.text();
  if (text.length > 20_000) return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 });

  let body: unknown;
  try { body = JSON.parse(text); } catch { return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot is a bot: acknowledge without storing.
    if ((body as { website?: string })?.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: 'Please check the highlighted fields.', fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { website: _hp, startedAt, ...data } = parsed.data;
  if (startedAt && Date.now() - startedAt < 2500) return NextResponse.json({ ok: true }); // too fast to be human

  // Duplicate-submission protection
  if (seen.has(data.submissionId)) return NextResponse.json({ ok: true, duplicate: true });

  const record = { ...data, receivedAt: new Date().toISOString(), source: 'website', delivery: 'stored' as string };

  try {
    const dir = path.join(process.cwd(), '.data');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'enquiries.jsonl'), JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    console.error('[enquiry] persistence failed', err);
    // Never report success if the enquiry was not saved.
    return NextResponse.json({ ok: false, error: 'We could not save your enquiry. Please try again.' }, { status: 500 });
  }
  seen.set(data.submissionId, Date.now());

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(record), signal: AbortSignal.timeout(5000) });
      if (!res.ok) throw new Error(String(res.status));
    } catch (err) {
      console.error('[enquiry] webhook delivery failed (enquiry is stored)', err);
    }
  }
  return NextResponse.json({ ok: true });
}
```

Persistence writes to .data/enquiries.jsonl, which suits local development and a VPS. On serverless hosts such as Vercel the disk is read-only, so the API will correctly return an error. Swap the file write for a database or a CRM before deploying there.

## Brand and UI components

src/components/brand/Lotus.tsx

```tsx  // -> src/components/brand/Lotus.tsx
export function Lotus({ size = 38 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} fill="none" stroke="url(#zq-gold)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 8C24 20 24 34 32 46C40 34 40 20 32 8Z" />
      <path d="M32 46C20 44 10 36 8 24C20 24 28 32 32 46Z" />
      <path d="M32 46C44 44 54 36 56 24C44 24 36 32 32 46Z" />
      <path d="M32 48C18 52 8 48 3 40" opacity=".7" />
      <path d="M32 48C46 52 56 48 61 40" opacity=".7" />
      <path d="M18 56H46" />
    </svg>
  );
}

export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="zq-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#87643D" /><stop offset=".3" stopColor="#B89668" />
          <stop offset=".5" stopColor="#E9D6B1" /><stop offset=".7" stopColor="#C3A173" /><stop offset="1" stopColor="#987346" />
        </linearGradient>
      </defs>
    </svg>
  );
}
```

src/components/ui/ArtScene.tsx (fallback artwork, so no empty boxes)

```tsx  // -> src/components/ui/ArtScene.tsx
import type { SceneKey } from '@/types';

const P: Record<SceneKey, { sky: [string, string, string]; far: string; mid: string; near: string; sun: string }> = {
  rock:     { sky: ['#F0D9B5', '#D7A77C', '#6F5444'], far: '#8A7A66', mid: '#4F5B43', near: '#26301F', sun: '#F7E7C4' },
  tea:      { sky: ['#DDE4D3', '#B9C7B0', '#6F7F63'], far: '#7C8D6F', mid: '#4D6240', near: '#2A3A25', sun: '#F4EEDC' },
  wildlife: { sky: ['#F3D8A4', '#D9A05C', '#6A4A33'], far: '#8B6A45', mid: '#5A4631', near: '#2A1F15', sun: '#FBE6B5' },
  bridge:   { sky: ['#D8E1D0', '#A9BB9E', '#566C4E'], far: '#6C8062', mid: '#3F5538', near: '#22301F', sun: '#F2EBD6' },
  coast:    { sky: ['#F6E3C3', '#E5B98A', '#5D7C86'], far: '#6C8F99', mid: '#3F6672', near: '#24444F', sun: '#FDEBC8' },
  wellness: { sky: ['#EFE5D3', '#D6C6A8', '#8C7A5E'], far: '#9C8B6D', mid: '#6B5C45', near: '#3A3024', sun: '#FAF2E0' },
  dusk:     { sky: ['#E9B98C', '#B5694B', '#40251F'], far: '#5B3A31', mid: '#3A2420', near: '#1B100E', sun: '#F8D3A0' },
  trail:    { sky: ['#D5DFE3', '#A9BDC5', '#5F7480'], far: '#71868F', mid: '#475E52', near: '#27382F', sun: '#F4F0E4' },
};

export function ArtScene({ scene }: { scene: SceneKey }) {
  const c = P[scene];
  const id = `sky-${scene}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.sky[0]} /><stop offset=".55" stopColor={c.sky[1]} /><stop offset="1" stopColor={c.sky[2]} />
        </linearGradient>
        <linearGradient id={`mist-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id})`} />
      <circle cx="1130" cy="330" r="86" fill={c.sun} opacity=".85" />
      <path d="M0 520 C220 440 380 500 600 450 C860 390 1040 470 1250 430 C1400 410 1500 440 1600 460 V900 H0Z" fill={c.far} opacity=".75" />
      {scene === 'rock' && <path d="M560 560 L600 330 C610 290 700 270 740 300 C790 330 800 420 820 560Z" fill={c.mid} />}
      {scene === 'bridge' && (
        <g fill="none" stroke={c.near} strokeWidth="14" opacity=".9">
          <path d="M300 560 H1300" />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${340 + i * 110} 560 v130 a45 55 0 0 1 90 0 v-130`} />)}
        </g>
      )}
      <rect y="470" width="1600" height="200" fill={`url(#mist-${scene})`} />
      <path d="M0 620 C260 560 520 640 800 600 C1080 560 1340 620 1600 580 V900 H0Z" fill={c.mid} />
      {scene === 'tea' && <g fill="none" stroke={c.far} strokeWidth="2" opacity=".5">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${660 + i * 34} C400 ${620 + i * 34} 1000 ${700 + i * 34} 1600 ${650 + i * 34}`} />)}</g>}
      {scene === 'coast' && <g fill="none" stroke="#fff" strokeWidth="2" opacity=".5">{[0, 1, 2].map((i) => <path key={i} d={`M0 ${700 + i * 40} q100 -22 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0`} />)}</g>}
      <path d="M0 760 C300 720 600 790 900 750 C1200 710 1420 770 1600 740 V900 H0Z" fill={c.near} />
    </svg>
  );
}
```

src/components/ui/MediaFrame.tsx

```tsx  // -> src/components/ui/MediaFrame.tsx
import Image from 'next/image';
import type { Media } from '@/types';
import { ArtScene } from './ArtScene';

interface Props { media: Media; sizes?: string; priority?: boolean }

/** Uses the real photograph when `media.src` exists; otherwise bespoke fallback artwork. Never an empty box. */
export function MediaFrame({ media, sizes = '100vw', priority }: Props) {
  return (
    <div className="media" role={media.src ? undefined : 'img'} aria-label={media.src ? undefined : media.alt}>
      {media.src ? (
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority}
          style={{ objectFit: 'cover', objectPosition: media.focal ?? '50% 50%' }} />
      ) : (
        <ArtScene scene={media.scene} />
      )}
    </div>
  );
}
```

src/components/ui/Button.tsx

```tsx  // -> src/components/ui/Button.tsx
import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'premium';
export function Button({ href, variant = 'primary', children, arrow = true }: { href: string; variant?: Variant; children: ReactNode; arrow?: boolean }) {
  return (
    <Link href={href} className={`btn btn--${variant}`}>
      {children}{arrow && <span className="arrow" aria-hidden="true" />}
    </Link>
  );
}

export function EditorialLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="link-arrow">{children}<span aria-hidden="true">→</span></Link>;
}
```

src/components/ui/Reveal.tsx

```tsx  // -> src/components/ui/Reveal.tsx
'use client';
import { useEffect, useRef, type ReactNode } from 'react';

export function Reveal({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'li' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as 'div';
  return <T ref={ref} className={`reveal ${className}`}>{children}</T>;
}
```

src/components/ui/HeartButton.tsx

```tsx  // -> src/components/ui/HeartButton.tsx
'use client';
import { useCollection, type CollectionKind } from '@/lib/collection';
import { useState } from 'react';

export function HeartButton({ kind, id, label }: { kind: CollectionKind; id: string; label: string }) {
  const { has, toggle } = useCollection();
  const [msg, setMsg] = useState('');
  const saved = has(kind, id);
  return (
    <>
      <button type="button" className="icon-btn heart" aria-pressed={saved}
        aria-label={saved ? `Remove ${label} from My Collection` : `Save ${label} to My Collection`}
        onClick={() => { toggle(kind, id); setMsg(saved ? `${label} removed from your collection` : `${label} saved to your collection`); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" /></svg>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{msg}</span>
    </>
  );
}
```

## Layout

src/components/layout/Header.tsx

```tsx  // -> src/components/layout/Header.tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Lotus } from '@/components/brand/Lotus';
import { useCollection } from '@/lib/collection';

const NAV = [
  { href: '/journeys', label: 'Journeys' },
  { href: '/#experiences', label: 'Experiences' },
  { href: '/#atlas', label: 'Island Atlas' },
  { href: '/contact', label: 'Concierge' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { count } = useCollection();
  const solid = scrolled || pathname !== '/';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [open]);

  return (
    <>
      <header className="site-header" data-solid={solid}>
        <div className="container site-header__inner">
          <Link href="/" className="logo" aria-label="Zeylanique, home">
            <Lotus size={34} /><span className="logo__word">ZEYLANIQUE</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>{n.label}</Link>)}
          </nav>
          <div className="header-actions">
            <Link href="/my-collection" className="collection-link" aria-label={`My Collection, ${count} saved`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" /></svg>
              {count > 0 && <span className="count" aria-hidden="true">{count}</span>}
            </Link>
            <Link href="/contact?intent=design" className="btn btn--primary">Plan My Journey</Link>
            <button ref={toggleRef} className="menu-toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" data-open={open} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} {...(!open ? { inert: '' as unknown as boolean } : {})}>
        <div className="mobile-menu__top">
          <span className="logo"><Lotus size={32} /><span className="logo__word">ZEYLANIQUE</span></span>
          <button ref={closeRef} className="icon-btn" aria-label="Close menu" onClick={() => { setOpen(false); toggleRef.current?.focus(); }}>
            <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" fill="none" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" /></svg>
          </button>
        </div>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => <Link key={n.href} href={n.href} style={{ ['--i' as string]: i }} onClick={() => setOpen(false)}>{n.label}</Link>)}
          <Link href="/my-collection" style={{ ['--i' as string]: NAV.length }} onClick={() => setOpen(false)}>My Collection{count ? ` (${count})` : ''}</Link>
        </nav>
        <div className="mobile-menu__foot">
          <Link href="/contact?intent=design" className="btn btn--premium" onClick={() => setOpen(false)}>Plan My Journey</Link>
        </div>
      </div>
    </>
  );
}
```

src/components/layout/Footer.tsx

```tsx  // -> src/components/layout/Footer.tsx
import Link from 'next/link';
import { Lotus } from '@/components/brand/Lotus';
import { site } from '@/data/site';
import { LankaClock } from './LankaClock';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href="/" className="logo" style={{ color: 'var(--ivory-100)' }}><Lotus size={40} /><span className="logo__word">ZEYLANIQUE</span></Link>
            <p style={{ marginTop: '1.2rem', maxWidth: '28ch', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.35rem', lineHeight: 1.3 }}>
              Every detail considered. Every journey entirely yours.
            </p>
          </div>
          <nav aria-label="Journeys"><h4>Journeys</h4><ul>
            <li><Link href="/journeys">Signature journeys</Link></li>
            <li><Link href="/contact?intent=design">Design your journey</Link></li>
          </ul></nav>
          <nav aria-label="Discover"><h4>Discover</h4><ul>
            <li><Link href="/#experiences">Experiences</Link></li>
            <li><Link href="/#atlas">Island Atlas</Link></li>
            <li><Link href="/my-collection">My Collection</Link></li>
          </ul></nav>
          <div><h4>Private concierge</h4><ul>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
            {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp</a></li>}
            <li><Link href="/contact">Send an enquiry</Link></li>
          </ul><LankaClock /></div>
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Zeylanique. All rights reserved.</span>
          <span>Prices shown are indicative and confirmed in your personal proposal.</span>
        </div>
      </div>
    </footer>
  );
}
```

src/components/layout/LankaClock.tsx

```tsx  // -> src/components/layout/LankaClock.tsx
'use client';
import { useEffect, useState } from 'react';

export function LankaClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone: 'Asia/Colombo' }).format(new Date()));
    f(); const id = setInterval(f, 30000); return () => clearInterval(id);
  }, []);
  return <p className="note" style={{ color: 'var(--ivory-400)', marginTop: '1rem' }}>{t && `Sri Lanka time ${t}`}</p>;
}
```

src/components/layout/ConciergeWidget.tsx

```tsx  // -> src/components/layout/ConciergeWidget.tsx
'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { Lotus } from '@/components/brand/Lotus';

export function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <div className="widget">
      {open && (
        <div className="widget__panel" role="dialog" aria-label="Your Private Concierge">
          <h2 className="serif" style={{ fontSize: '1.5rem', marginBottom: '.3rem' }}>Your Private Concierge</h2>
          <p className="note" style={{ marginBottom: '.6rem' }}>How may we assist you?</p>
          {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} rel="noopener">Chat on WhatsApp</a>}
          <Link href="/contact" onClick={() => setOpen(false)}>Send an enquiry</Link>
          <Link href="/contact?intent=design" onClick={() => setOpen(false)}>Continue planning my journey</Link>
          <Link href="/my-collection" onClick={() => setOpen(false)}>View My Collection</Link>
        </div>
      )}
      <button ref={btn} className="widget__btn" aria-expanded={open} aria-label={open ? 'Close concierge' : 'Open private concierge'} onClick={() => setOpen((o) => !o)}>
        <Lotus size={28} />
      </button>
    </div>
  );
}
```

## Homepage sections

src/components/home/Hero.tsx

```tsx  // -> src/components/home/Hero.tsx
'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { MediaFrame } from '@/components/ui/MediaFrame';
import type { Media } from '@/types';

const chapters: { caption: string; media: Media }[] = [
  { caption: 'Sigiriya · Cultural Triangle', media: { alt: 'Sigiriya through morning mist', scene: 'rock' } },
  { caption: 'Hill Country · Tea estates', media: { alt: 'Mist-covered tea plantations', scene: 'tea' } },
  { caption: 'Southern plains · Wildlife', media: { alt: 'Elephants at golden hour', scene: 'wildlife' } },
  { caption: 'Ella · Nine Arch Bridge', media: { alt: 'Nine Arch Bridge among the hills', scene: 'bridge' } },
  { caption: 'South Coast · Indian Ocean', media: { alt: 'Secluded beach at sunrise', scene: 'coast' } },
];

export function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % chapters.length), 7000);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <section className="hero" aria-label="Introduction">
      {chapters.map((c, n) => (
        <div key={c.caption} className="hero__slide" data-active={n === i} aria-hidden={n !== i}>
          <MediaFrame media={c.media} priority={n === 0} sizes="100vw" />
        </div>
      ))}
      <div className="container">
        <div className="hero__content">
          <p className="eyebrow">Private &amp; bespoke journeys through Sri Lanka</p>
          <h1 className="display">Sri Lanka,<br /><em>Beyond the Ordinary.</em></h1>
          <p className="lead" style={{ color: 'var(--ivory-200)' }}>
            Discover an island of extraordinary beauty through private journeys, exceptional stays and experiences curated entirely around you.
          </p>
          <div className="hero__ctas">
            <Button href="/journeys" variant="premium">Explore Our Journeys</Button>
            <Button href="/contact?intent=design" variant="secondary">Design Your Journey</Button>
          </div>
        </div>
      </div>
      <div className="hero__controls">
        <span className="hero__caption" aria-live="off">{chapters[i].caption}</span>
        <div className="hero__chapters" role="group" aria-label="Hero chapters">
          {chapters.map((c, n) => (
            <button key={c.caption} aria-label={`Show chapter ${n + 1}: ${c.caption}`} aria-current={n === i} onClick={() => setI(n)} />
          ))}
        </div>
        <button className="icon-btn" aria-label={playing ? 'Pause hero slideshow' : 'Play hero slideshow'} onClick={() => setPlaying((p) => !p)}>
          {playing
            ? <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" /><rect x="8.5" y="1" width="3.5" height="12" /></svg>
            : <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1l10 6-10 6z" /></svg>}
        </button>
      </div>
    </section>
  );
}
```

src/components/home/JourneyFinder.tsx

```tsx  // -> src/components/home/JourneyFinder.tsx
'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MONTH_NAMES } from '@/lib/format';
import { createStore } from '@/lib/persisted-store';

const INTERESTS = [
  ['', 'Not sure yet'], ['culture', 'Culture'], ['wildlife', 'Wildlife'], ['romance', 'Romance'], ['family', 'Family'],
  ['wellness', 'Wellness'], ['tea', 'Tea country'], ['coast', 'Coastal escape'], ['adventure', 'Adventure'], ['luxury', 'Luxury relaxation'],
] as const;
const DURATIONS = [['', 'Flexible'], ['3-5', '3–5 days'], ['6-8', '6–8 days'], ['9-12', '9–12 days'], ['13-16', '13–16 days'], ['17+', '17+ days']] as const;

export const usePrefs = createStore<Record<string, string>>('zq:prefs:v1', {});

export function JourneyFinder() {
  const router = useRouter();
  const [v, setV] = useState({ interest: '', month: '', duration: '', adults: '2', children: '0' });
  const [, setPrefs] = usePrefs();
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setPrefs(v);
    const q = new URLSearchParams();
    (Object.entries(v) as [string, string][]).forEach(([k, val]) => { if (val) q.set(k, val); });
    router.push(`/journeys?${q.toString()}`);
  }

  return (
    <div className="finder-wrap">
      <div className="container container--content">
        <form className="finder" onSubmit={submit} aria-label="Journey finder">
          <div className="finder__field">
            <label htmlFor="f-int">What inspires you?</label>
            <select id="f-int" value={v.interest} onChange={set('interest')}>{INTERESTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </div>
          <div className="finder__field">
            <label htmlFor="f-month">When would you like to travel?</label>
            <select id="f-month" value={v.month} onChange={set('month')}>
              <option value="">Undecided</option>
              {MONTH_NAMES.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <div className="finder__field">
            <label htmlFor="f-dur">How long?</label>
            <select id="f-dur" value={v.duration} onChange={set('duration')}>{DURATIONS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </div>
          <div className="finder__field">
            <span className="sr-only" id="party">Who is travelling?</span>
            <label htmlFor="f-ad">Who is travelling?</label>
            <div className="party" role="group" aria-labelledby="party">
              <select id="f-ad" aria-label="Adults" value={v.adults} onChange={set('adults')}>{[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>)}</select>
              <select aria-label="Children" value={v.children} onChange={set('children')}>{[0,1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} child{n === 1 ? '' : 'ren'}</option>)}</select>
            </div>
          </div>
          <button type="submit" className="btn btn--primary">Discover My Journey</button>
        </form>
        <p className="finder__note">Suggestions are matched to your interests and preferred length. Availability is confirmed by your travel designer.</p>
      </div>
    </div>
  );
}
```

src/components/home/Philosophy.tsx

```tsx  // -> src/components/home/Philosophy.tsx
import { Button } from '@/components/ui/Button';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Reveal } from '@/components/ui/Reveal';

export function Philosophy() {
  return (
    <section className="section" aria-labelledby="phil-h">
      <div className="container">
        <div className="split">
          <Reveal className="philosophy__media">
            <div className="frame arch philosophy__main"><MediaFrame media={{ alt: 'A colonial bungalow above misted hills', scene: 'tea' }} sizes="(max-width:860px) 100vw, 40vw" /></div>
            <div className="frame philosophy__inset"><MediaFrame media={{ alt: 'Tea poured into porcelain', scene: 'wellness' }} sizes="20vw" /></div>
          </Reveal>
          <Reveal className="stack">
            <p className="eyebrow">The Zeylanique difference</p>
            <h2 id="phil-h" className="h2">The Art of <em>Travelling Well.</em></h2>
            <svg viewBox="0 0 220 12" width="220" height="12" aria-hidden="true"><path className="draw" pathLength={1} d="M0 6 C40 0 70 12 110 6 S180 0 220 6" fill="none" stroke="url(#zq-gold)" strokeWidth="1.2" /></svg>
            <p className="lead">We believe true luxury is found in the freedom to travel entirely your way.</p>
            <p style={{ maxWidth: '40rem', color: 'var(--text-secondary)' }}>From the mist-covered hills of Ceylon to the secluded shores of the Indian Ocean, we create private journeys that reveal Sri Lanka at its most extraordinary. Every detail is considered, every experience personally curated, and every journey designed around you.</p>
            <Button href="/contact?intent=design" variant="secondary">Begin a Conversation</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
```

Philosophy CTA: the "Discover Our Philosophy" page (/about) doesn't exist yet, so I pointed it at the concierge instead of a dead link.

src/components/home/Why.tsx

```tsx  // -> src/components/home/Why.tsx
import { Reveal } from '@/components/ui/Reveal';

// Each statement must be true of the business. Confirm before launch (see checklist).
const items = [
  ['Entirely bespoke', 'Your journey is created around your interests, pace and preferred way of travelling.'],
  ['Personally selected stays', 'From intimate boutique hotels to secluded villas, places chosen to complement your journey.'],
  ['Private travel', 'Explore Sri Lanka at your own pace, with a private chauffeur-guide.'],
  ['Concierge support', 'Expert assistance before and during your journey.'],
  ['Local knowledge', 'Routes shaped by the island’s regions and seasons, not a fixed circuit.'],
  ['Transparent pricing', 'What is and isn’t included is made clear before you decide.'],
];

export function Why() {
  return (
    <section className="section cashmere" aria-labelledby="why-h">
      <div className="container">
        <Reveal className="stack" >
          <p className="eyebrow">Why travel with us</p>
          <h2 id="why-h" className="h2" style={{ maxWidth: '16ch' }}>Considered, from the first conversation.</h2>
        </Reveal>
        <ul className="why">
          {items.map(([t, d]) => <Reveal as="li" key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </ul>
      </div>
    </section>
  );
}
```

src/components/home/Experiences.tsx

```tsx  // -> src/components/home/Experiences.tsx
'use client';
import { useState } from 'react';
import { experiences } from '@/data/experiences';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { EditorialLink } from '@/components/ui/Button';

export function Experiences() {
  const [active, setActive] = useState(0);
  return (
    <section id="experiences" className="section" aria-labelledby="exp-h">
      <div className="container">
        <p className="eyebrow">Ways to travel</p>
        <h2 id="exp-h" className="h2" style={{ marginTop: '1rem' }}>Experiences Beyond <em>the Expected.</em></h2>
        <p className="lead" style={{ marginTop: '1.2rem' }}>Choose what draws you to Sri Lanka. We will weave your favourite experiences into a journey entirely your own.</p>
        <div className="exp">
          {experiences.map((e, n) => (
            <article key={e.id} className="exp__panel" data-active={n === active} onMouseEnter={() => setActive(n)}>
              <MediaFrame media={e.media} sizes="(max-width:800px) 80vw, 40vw" />
              <button className="exp__toggle" aria-expanded={n === active} aria-label={e.title} onClick={() => setActive(n)} onFocus={() => setActive(n)} />
              <span className="exp__label" aria-hidden="true">{e.title}</span>
              <div className="exp__body">
                <h3>{e.title}</h3>
                <hr className="gold-rule" />
                <p>{e.blurb}</p>
                <EditorialLink href={`/journeys?interest=${e.id}`}>Explore</EditorialLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

src/components/home/JourneyCard.tsx

```tsx  // -> src/components/home/JourneyCard.tsx
import Link from 'next/link';
import type { Journey } from '@/types';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { HeartButton } from '@/components/ui/HeartButton';
import { priceLabel } from '@/lib/format';

export function JourneyCard({ journey, index, note }: { journey: Journey; index: number; note?: string }) {
  const price = priceLabel(journey);
  return (
    <article className="jcard">
      <div className="jcard__media">
        <MediaFrame media={journey.media} sizes="(max-width:700px) 80vw, 420px" />
        <span className="jcard__num">{String(index + 1).padStart(2, '0')}</span>
        <HeartButton kind="journey" id={journey.id} label={journey.name} />
      </div>
      <div className="jcard__body">
        <p className="jcard__meta">{journey.days} days / {journey.nights} nights</p>
        <h3>{journey.name}</h3>
        <p className="jcard__meta" style={{ textTransform: 'none', letterSpacing: '.04em' }}>{journey.routeSummary}</p>
        <p style={{ opacity: .9 }}>{journey.intro}</p>
        {note && <p className="reason">{note}</p>}
        <p className="jcard__price">{price ?? 'Price on request'}</p>
        <div className="jcard__actions">
          <Link className="link-arrow" href={`/journeys/${journey.slug}`}>View journey <span aria-hidden="true">→</span></Link>
          <Link className="link-arrow" href={`/contact?journey=${journey.id}`}>Personalise</Link>
        </div>
      </div>
    </article>
  );
}
```

src/components/home/SignatureJourneys.tsx

```tsx  // -> src/components/home/SignatureJourneys.tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import type { Journey } from '@/types';
import { JourneyCard } from './JourneyCard';
import { Button } from '@/components/ui/Button';

export function SignatureJourneys({ journeys }: { journeys: Journey[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(20);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current; if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setPct(max <= 0 ? 100 : 20 + (el.scrollLeft / max) * 80);
      setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
    };
    on(); el.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const go = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * (rail.current.clientWidth * 0.6), behavior: 'smooth' });

  return (
    <section className="section dark" aria-labelledby="sig-h">
      <div className="container">
        <div className="section-head">
          <div className="stack">
            <p className="eyebrow">The signature collection</p>
            <h2 id="sig-h" className="h2">Journeys of <em>Distinction.</em></h2>
            <p className="lead">A selection of private journeys, each a starting point for your own extraordinary escape.</p>
          </div>
          <div className="rail-ctrl">
            <div className="progress" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
            <button className="icon-btn" aria-label="Previous journeys" disabled={edge.start} onClick={() => go(-1)}>←</button>
            <button className="icon-btn" aria-label="Next journeys" disabled={edge.end} onClick={() => go(1)}>→</button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={0} role="region" aria-label="Signature journeys, scrollable">
          {journeys.map((j, i) => <JourneyCard key={j.id} journey={j} index={i} />)}
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '3rem' }}>
          <Button href="/journeys" variant="premium">Explore All Journeys</Button>
          <Button href="/contact?intent=design" variant="secondary">Design Your Own Journey</Button>
        </div>
      </div>
    </section>
  );
}
```

src/components/maps/IslandAtlas.tsx

```tsx  // -> src/components/maps/IslandAtlas.tsx
'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { destinations } from '@/data/destinations';
import { publishedJourneys } from '@/data/journeys';
import { coastline } from '@/data/coast';
import { formatMonths } from '@/lib/format';
import { createStore } from '@/lib/persisted-store';
import { HeartButton } from '@/components/ui/HeartButton';
import { MediaFrame } from '@/components/ui/MediaFrame';
import type { Destination, Interest, SceneKey } from '@/types';

const S = 160, px = (lng: number) => (lng - 79.45) * S, py = (lat: number) => (10 - lat) * S;
const useRoute = createStore<string[]>('zq:route:v1', []);
const LABELS: Record<string, string> = { culture: 'Culture & Heritage', wildlife: 'Wildlife', coast: 'Coast', tea: 'Tea Country', wellness: 'Wellness', culinary: 'Culinary', adventure: 'Adventure', romance: 'Romantic', family: 'Family' };
const SCENE: Record<string, SceneKey> = { culture: 'rock', wildlife: 'wildlife', coast: 'coast', tea: 'tea', wellness: 'wellness', culinary: 'dusk', adventure: 'trail', romance: 'dusk', family: 'coast' };

function km(a: Destination, b: Destination) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export function IslandAtlas() {
  const [filter, setFilter] = useState<'all' | Interest>('all');
  const [selId, setSelId] = useState('sigiriya');
  const [route, setRoute] = useRoute();
  const sel = destinations.find((d) => d.id === selId)!;

  const filters = useMemo(() => {
    const present = new Set(destinations.flatMap((d) => d.interests));
    return (Object.keys(LABELS) as Interest[]).filter((k) => present.has(k));
  }, []);
  const nearby = useMemo(() => destinations.filter((d) => d.id !== sel.id).sort((a, b) => km(sel, a) - km(sel, b)).slice(0, 3), [sel]);
  const featuring = publishedJourneys.filter((j) => j.stops.includes(sel.id));
  const inRoute = route.includes(sel.id);
  const routeDests = route.map((id) => destinations.find((d) => d.id === id)!).filter(Boolean);
  const points = routeDests.map((d) => `${px(d.lng).toFixed(1)},${py(d.lat).toFixed(1)}`).join(' ');
  const move = (i: number, dir: -1 | 1) => setRoute((r) => { const n = [...r]; [n[i], n[i + dir]] = [n[i + dir], n[i]]; return n; });
  const coastPath = coastline.map(([la, ln], i) => `${i ? 'L' : 'M'}${px(ln).toFixed(1)} ${py(la).toFixed(1)}`).join(' ') + 'Z';
  const mainScene = SCENE[sel.interests[0]] ?? 'rock';

  return (
    <section id="atlas" className="section" aria-labelledby="atlas-h">
      <div className="container">
        <p className="eyebrow">The island atlas</p>
        <h2 id="atlas-h" className="h2" style={{ marginTop: '1rem', maxWidth: '18ch' }}>Beyond the usual circuit, <em>the whole of Lanka.</em></h2>
        <p className="lead" style={{ marginTop: '1.2rem' }}>From ancient kingdoms and mist-covered mountains to unhurried coastal towns, explore an island of extraordinary possibilities.</p>

        <div className="chips" role="group" aria-label="Filter destinations" style={{ marginTop: '2.5rem' }}>
          <button className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All destinations</button>
          {filters.map((f) => <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{LABELS[f]}</button>)}
        </div>

        <div className="atlas">
          <div className="atlas__map">
            <svg viewBox="0 0 430 700" role="group" aria-label="Illustrated map of Sri Lanka. A list of the same destinations follows below.">
              <path className="coast" d={coastPath} />
              {routeDests.length > 1 && <polyline key={route.join('-')} className="route-line" pathLength={1} points={points} />}
              {destinations.map((d) => {
                const dim = filter !== 'all' && !d.interests.includes(filter);
                const selected = d.id === selId;
                return (
                  <g key={d.id} className="marker" data-selected={selected} data-dim={dim} role="button" tabIndex={dim ? -1 : 0}
                    aria-label={`${d.name}, ${d.region}`} aria-pressed={selected}
                    onClick={() => setSelId(d.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelId(d.id); } }}>
                    <circle r="13" cx={px(d.lng)} cy={py(d.lat)} fill="transparent" />
                    <circle className="dot" r={selected ? 7 : 4.5} cx={px(d.lng)} cy={py(d.lat)} />
                    {(selected || route.includes(d.id)) && <text x={px(d.lng) + 11} y={py(d.lat) + 4}>{d.name}</text>}
                  </g>
                );
              })}
              <g transform="translate(372 56)" fill="none" stroke="url(#zq-gold)" strokeWidth="1.1" aria-hidden="true">
                <circle r="20" /><path d="M0 -26 L5 0 L0 26 L-5 0Z" /><path d="M-26 0 L0 -5 L26 0 L0 5Z" opacity=".6" />
                <text y="-32" textAnchor="middle" fontSize="10" fill="var(--espresso-900)" stroke="none">N</text>
              </g>
            </svg>
            <p className="note" style={{ padding: '.2rem .6rem' }}>Schematic map. Routes are illustrative connectors between stops, not driving directions or travel times.</p>
          </div>

          <div>
            <article className="panel" aria-live="polite">
              <div className="panel__img"><MediaFrame media={{ alt: `${sel.name}, illustrative artwork`, scene: mainScene }} sizes="(max-width:960px) 100vw, 40vw" /><HeartButton kind="destination" id={sel.id} label={sel.name} /></div>
              <div className="panel__body">
                <p className="eyebrow">{sel.region}</p>
                <h3 className="h3">{sel.name}</h3>
                <p>{sel.blurb}</p>
                <dl className="facts">
                  <div><dt>Typically best</dt><dd>{formatMonths(sel.bestMonths)}</dd></div>
                  <div><dt>Suggested stay</dt><dd>{sel.nights}</dd></div>
                  <div><dt>Experiences</dt><dd>{sel.interests.map((i) => LABELS[i]).join(', ')}</dd></div>
                  <div><dt>Nearby</dt><dd>{nearby.map((n) => n.name).join(', ')}</dd></div>
                </dl>
                {featuring.length > 0 && <p className="note">Featured in: {featuring.map((j, i) => <span key={j.id}>{i > 0 && ', '}<Link href={`/journeys/${j.slug}`}>{j.name}</Link></span>)}</p>}
                <p className="note">Seasons are indicative; weather and wildlife can never be guaranteed.</p>
                <button className={`btn ${inRoute ? 'btn--secondary' : 'btn--primary'}`} onClick={() => setRoute((r) => inRoute ? r.filter((x) => x !== sel.id) : [...r, sel.id])}>
                  {inRoute ? 'Remove from My Journey' : 'Add to My Journey'}
                </button>
              </div>
            </article>

            {routeDests.length > 0 && (
              <div className="panel" style={{ marginTop: '1.5rem', padding: '1.4rem 1.8rem' }}>
                <h3 className="serif" style={{ fontSize: '1.5rem' }}>My Journey, {routeDests.length} stop{routeDests.length > 1 ? 's' : ''}</h3>
                <ol className="route-list">
                  {routeDests.map((d, i) => (
                    <li key={d.id}>
                      <span>{i + 1}. {d.name} <em className="note">({d.nights})</em></span>
                      <button className="mini" aria-label={`Move ${d.name} earlier`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                      <button className="mini" aria-label={`Move ${d.name} later`} disabled={i === routeDests.length - 1} onClick={() => move(i, 1)}>↓</button>
                      <button className="mini" aria-label={`Remove ${d.name}`} onClick={() => setRoute((r) => r.filter((x) => x !== d.id))}>×</button>
                    </li>
                  ))}
                </ol>
                <div style={{ marginTop: '1.2rem' }}><Link className="btn btn--primary" href={`/contact?intent=design&stops=${route.join(',')}`}>Plan with these stops</Link></div>
              </div>
            )}
          </div>
        </div>

        <details style={{ marginTop: '2rem' }}>
          <summary>All destinations as a list</summary>
          <ul className="atlas__list">{destinations.map((d) => <li key={d.id}><button onClick={() => setSelId(d.id)}>{d.name}</button></li>)}</ul>
        </details>
      </div>
    </section>
  );
}
```

src/components/forms/EnquiryForm.tsx

```tsx  // -> src/components/forms/EnquiryForm.tsx
'use client';
import { useRef, useState } from 'react';
import { enquirySchema } from '@/lib/enquiry-schema';
import { publishedJourneys } from '@/data/journeys';

interface Defaults { journey?: string; message?: string }
type Errors = Partial<Record<string, string>>;
const uid = () => (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export function EnquiryForm({ defaults = {} }: { defaults?: Defaults }) {
  const [vals, setVals] = useState({
    name: '', email: '', contactMethod: 'email', phone: '', travelWhen: '', adults: '2', children: '0',
    journey: defaults.journey ?? '', budget: '', message: defaults.message ?? '', consent: false, website: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const submissionId = useRef(uid());
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setVals((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return; // duplicate-submit guard
    const payload = { ...vals, startedAt: startedAt.current, submissionId: submissionId.current };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const f: Errors = {}; parsed.error.issues.forEach((i) => { f[String(i.path[0])] ??= i.message; });
      setErrors(f); setStatus('idle');
      document.getElementById(`f-${Object.keys(f)[0]}`)?.focus();
      return;
    }
    setErrors({}); setStatus('sending'); setServerMsg('');
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(parsed.data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setStatus('done'); submissionId.current = uid(); return; }
      if (json.fields) setErrors(Object.fromEntries(Object.entries(json.fields).map(([k, v]) => [k, (v as string[])[0]])));
      setServerMsg(json.error ?? 'Something went wrong.'); setStatus('error');
    } catch {
      setServerMsg('We could not reach the server. Your details are still here, so please try again.'); setStatus('error');
    }
  }

  if (status === 'done') return (
    <div className="form success" role="status">
      <h3 className="h3">Your journey begins here.</h3>
      <p>Thank you for sharing your travel plans. Your enquiry has been received, and a travel designer will be in touch.</p>
    </div>
  );

  const F = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (
    <div className="field" data-error={!!errors[id]}>
      <label htmlFor={`f-${id}`}>{label}</label>{children}
      {errors[id] && <span className="err" id={`e-${id}`} role="alert">{errors[id]}</span>}
    </div>
  );
  const a = (id: string) => ({ id: `f-${id}`, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `e-${id}` : undefined });

  return (
    <form className="form" onSubmit={submit} noValidate aria-label="Private travel enquiry">
      {status === 'error' && <div className="banner" role="alert">{serverMsg}</div>}
      <F id="name" label="Full name"><input {...a('name')} autoComplete="name" value={vals.name} onChange={set('name')} /></F>
      <div className="form__row">
        <F id="email" label="Email address"><input {...a('email')} type="email" autoComplete="email" value={vals.email} onChange={set('email')} /></F>
        <F id="contactMethod" label="Preferred contact">
          <select {...a('contactMethod')} value={vals.contactMethod} onChange={set('contactMethod')}>
            <option value="email">Email</option><option value="phone">Phone call</option><option value="whatsapp">WhatsApp</option>
          </select>
        </F>
      </div>
      {vals.contactMethod !== 'email' && <F id="phone" label="Phone or WhatsApp number"><input {...a('phone')} type="tel" autoComplete="tel" value={vals.phone} onChange={set('phone')} /></F>}
      <F id="travelWhen" label="Travel dates or approximate month"><input {...a('travelWhen')} value={vals.travelWhen} onChange={set('travelWhen')} placeholder="e.g. February, flexible" /></F>
      <div className="form__row">
        <F id="adults" label="Adults"><input {...a('adults')} type="number" min={1} max={30} inputMode="numeric" value={vals.adults} onChange={set('adults')} /></F>
        <F id="children" label="Children"><input {...a('children')} type="number" min={0} max={20} inputMode="numeric" value={vals.children} onChange={set('children')} /></F>
      </div>
      <F id="journey" label="Preferred journey">
        <select {...a('journey')} value={vals.journey} onChange={set('journey')}>
          <option value="">Not sure yet</option>
          {publishedJourneys.map((j) => <option key={j.id} value={j.id}>{j.name}</option>)}
          <option value="bespoke">Something entirely bespoke</option>
        </select>
      </F>
      <F id="budget" label="Approximate budget per person (optional)"><input {...a('budget')} value={vals.budget} onChange={set('budget')} placeholder="Or: I'd like your recommendation" /></F>
      <F id="message" label="Special requests"><textarea {...a('message')} value={vals.message} onChange={set('message')} /></F>
      <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={vals.website} onChange={set('website')} /></label></div>
      <div className="field" data-error={!!errors.consent}>
        <label className="check" style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 400, color: 'var(--text-secondary)', fontSize: '.88rem' }}>
          <input id="f-consent" type="checkbox" checked={vals.consent} onChange={set('consent')} aria-describedby={errors.consent ? 'e-consent' : undefined} />
          I agree that Zeylanique may use these details to reply to my enquiry.
        </label>
        {errors.consent && <span className="err" id="e-consent" role="alert">{errors.consent}</span>}
      </div>
      <button type="submit" className="btn btn--primary" disabled={status === 'sending'} aria-busy={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request My Journey'}
      </button>
      <p className="note">No obligation. A travel designer will reply personally.</p>
    </form>
  );
}
```

src/components/home/Concierge.tsx

```tsx  // -> src/components/home/Concierge.tsx
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { site } from '@/data/site';

export function Concierge() {
  return (
    <section className="section dark" aria-labelledby="con-h" id="enquire">
      <div className="container">
        <div className="concierge">
          <div className="stack">
            <p className="eyebrow">Your private travel concierge</p>
            <h2 id="con-h" className="h2">Every exceptional journey <em>begins with a conversation.</em></h2>
            <p className="lead">Tell us what you imagine, and let us create a private journey through Sri Lanka that feels entirely your own.</p>
            <ul className="contact-list">
              <li>No obligation. Share as much or as little as you like.</li>
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
              {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} rel="noopener">Speak to our concierge on WhatsApp</a></li>}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
```

## App routes

src/app/layout.tsx

```tsx  // -> src/app/layout.tsx
import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ConciergeWidget } from '@/components/layout/ConciergeWidget';
import { GoldDefs } from '@/components/brand/Lotus';
import { site } from '@/data/site';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const body = Manrope({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Zeylanique | Private & Bespoke Journeys Through Sri Lanka', template: '%s | Zeylanique' },
  description: 'Private, tailor-made journeys through Sri Lanka: exceptional stays, private chauffeur-guides and experiences curated entirely around you.',
  openGraph: { type: 'website', siteName: 'Zeylanique', locale: 'en_GB' },
};

const jsonLd = { '@context': 'https://schema.org', '@type': 'TravelAgency', name: 'Zeylanique', url: site.url, description: 'Private, bespoke travel in Sri Lanka.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <GoldDefs />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ConciergeWidget />
      </body>
    </html>
  );
}
```

src/app/page.tsx

```tsx  // -> src/app/page.tsx
import { Hero } from '@/components/home/Hero';
import { JourneyFinder } from '@/components/home/JourneyFinder';
import { Philosophy } from '@/components/home/Philosophy';
import { Why } from '@/components/home/Why';
import { Experiences } from '@/components/home/Experiences';
import { SignatureJourneys } from '@/components/home/SignatureJourneys';
import { IslandAtlas } from '@/components/maps/IslandAtlas';
import { Concierge } from '@/components/home/Concierge';
import { publishedJourneys } from '@/data/journeys';

// Guest stories and Journal are intentionally omitted until real, permissioned content exists.
export default function Home() {
  return (
    <>
      <Hero />
      <JourneyFinder />
      <Philosophy />
      <Why />
      <Experiences />
      <SignatureJourneys journeys={publishedJourneys} />
      <IslandAtlas />
      <Concierge />
    </>
  );
}
```

src/app/journeys/page.tsx

```tsx  // -> src/app/journeys/page.tsx
import type { Metadata } from 'next';
import { publishedJourneys } from '@/data/journeys';
import { rankJourneys, parseDuration, seasonFit } from '@/lib/matching';
import { MONTH_NAMES } from '@/lib/format';
import { JourneyCard } from '@/components/home/JourneyCard';
import { Button } from '@/components/ui/Button';
import type { Interest } from '@/types';

export const metadata: Metadata = { title: 'Private Journeys Through Sri Lanka', description: 'Signature private journeys through Sri Lanka, each a starting point for your own.' };

export default function Journeys({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const interests = (searchParams.interest ?? '').split(',').filter(Boolean) as Interest[];
  const duration = parseDuration(searchParams.duration);
  const month = Number(searchParams.month) || undefined;
  const filtering = interests.length > 0 || !!duration;
  const matches = rankJourneys(publishedJourneys, { interests, duration, month });

  const noteFor = (id: string, reasons: string[]) => {
    const j = publishedJourneys.find((x) => x.id === id)!;
    const parts = [...reasons];
    if (month) {
      const fit = seasonFit(j, month);
      parts.push(fit >= 0.75 ? `Most stops are typically at their best in ${MONTH_NAMES[month - 1]}`
        : fit >= 0.4 ? `Some stops are less settled in ${MONTH_NAMES[month - 1]}; we would tailor the route`
        : `${MONTH_NAMES[month - 1]} is not typically ideal for much of this route; we can suggest alternatives`);
    }
    return parts.join('. ') || undefined;
  };

  return (
    <section className="section page-top light">
      <div className="container">
        <nav className="crumbs" style={{ color: 'var(--text-muted)' }} aria-label="Breadcrumb"><a href="/">Home</a> / Journeys</nav>
        <h1 className="h2">{filtering ? <>Journeys <em>for you.</em></> : <>Journeys of <em>Distinction.</em></>}</h1>
        <p className="lead" style={{ margin: '1rem 0 3rem' }}>
          {filtering ? 'Matched to your interests and preferred length. Every journey can be adjusted.' : 'Private journeys, each a starting point for your own.'}
        </p>
        {matches.length > 0 ? (
          <div className="grid-results">
            {matches.map((m, i) => <JourneyCard key={m.journey.id} journey={m.journey} index={i} note={noteFor(m.journey.id, m.reasons)} />)}
          </div>
        ) : (
          <div className="empty">
            <h2 className="h3">Let’s discover another possibility.</h2>
            <p className="lead">Try adjusting your preferences, or allow us to create a bespoke recommendation.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button href="/journeys" variant="secondary">View all journeys</Button>
              <Button href="/contact?intent=design">Create something bespoke</Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
```

src/app/journeys/[slug]/page.tsx

```tsx  // -> src/app/journeys/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { journeyBySlug, publishedJourneys, journeyStops } from '@/data/journeys';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { HeartButton } from '@/components/ui/HeartButton';
import { Button } from '@/components/ui/Button';
import { priceLabel, formatMonths } from '@/lib/format';

export const generateStaticParams = () => publishedJourneys.map((j) => ({ slug: j.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const j = journeyBySlug(params.slug);
  return j ? { title: `${j.name}, ${j.days} days`, description: j.intro, alternates: { canonical: `/journeys/${j.slug}` } } : {};
}

export default function JourneyPage({ params }: { params: { slug: string } }) {
  const j = journeyBySlug(params.slug);
  if (!j) notFound();
  const stops = journeyStops(j);
  const price = priceLabel(j);
  const jsonLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Journeys', item: '/journeys' }, { '@type': 'ListItem', position: 2, name: j.name } ] };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="jhero">
        <MediaFrame media={j.media} priority sizes="100vw" />
        <div className="container">
          <p className="crumbs"><Link href="/journeys">Journeys</Link> / {j.name}</p>
          <p className="eyebrow">{j.days} days / {j.nights} nights</p>
          <h1 className="display" style={{ margin: '1rem 0' }}>{j.name}</h1>
          <p className="lead" style={{ color: 'var(--ivory-200)' }}>{j.intro}</p>
          <ul className="stops">{stops.map((s) => <li key={s.id}>{s.name}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="container container--content">
          <div className="split" style={{ alignItems: 'start' }}>
            <div className="stack">
              <p className="eyebrow">Signature moments</p>
              <ul className="highlights">{j.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <div className="stack">
              <p className="eyebrow">At a glance</p>
              <dl className="facts">
                <div><dt>Route</dt><dd>{j.routeSummary}</dd></div>
                <div><dt>Duration</dt><dd>{j.days} days, {j.nights} nights</dd></div>
                <div><dt>Price</dt><dd>{price ?? 'On request'}</dd></div>
                <div><dt>Style</dt><dd>Private, tailored to you</dd></div>
              </dl>
              {price && <p className="note">Indicative, and confirmed in your personal proposal. Pricing details are being finalised.</p>}
              <h2 className="serif" style={{ fontSize: '1.6rem', marginTop: '1.5rem' }}>Seasons along the route</h2>
              <ul>{stops.map((s) => <li key={s.id} className="note" style={{ padding: '.25rem 0' }}>{s.name}: typically {formatMonths(s.bestMonths)}</li>)}</ul>
              <p className="note">Indicative guidance only; weather and wildlife cannot be guaranteed.</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem', position: 'relative' }}>
                <Button href={`/contact?journey=${j.id}`}>Request this journey</Button>
                <Button href={`/contact?intent=design&journey=${j.id}`} variant="secondary">Personalise it</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cashmere">
        <div className="container container--editorial stack">
          <h2 className="h3">Day by day</h2>
          {j.itinerary.length ? null : <p className="lead">The full day-by-day itinerary, with accommodation and experiences, is shared in your personal proposal. Tell us how you like to travel and we will shape it around you.</p>}
          <div style={{ position: 'relative', height: 52 }}><HeartButton kind="journey" id={j.id} label={j.name} /></div>
        </div>
      </section>
    </>
  );
}
```

The .heart class is absolutely positioned with a dark translucent background designed for photos. On this light section the save control may look off, so restyle it when you check the page.

src/app/my-collection/page.tsx

```tsx  // -> src/app/my-collection/page.tsx
'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useCollection } from '@/lib/collection';
import { journeys } from '@/data/journeys';
import { destinationById } from '@/data/destinations';
import { Button } from '@/components/ui/Button';

export default function MyCollection() {
  const { items, remove, clear } = useCollection();
  const [confirm, setConfirm] = useState(false);
  const js = items.filter((i) => i.kind === 'journey').map((i) => journeys.find((j) => j.id === i.id)).filter(Boolean);
  const ds = items.filter((i) => i.kind === 'destination').map((i) => destinationById(i.id)).filter(Boolean);
  const stops = ds.map((d) => d!.id).join(',');

  return (
    <section className="section page-top">
      <div className="container container--content">
        <h1 className="h2">My <em>Collection</em></h1>
        {items.length === 0 ? (
          <div className="empty">
            <h2 className="h3">Your collection awaits.</h2>
            <p className="lead">Save the destinations and journeys that inspire you, and we’ll help bring them together.</p>
            <Button href="/journeys">Explore journeys</Button>
          </div>
        ) : (
          <div className="stack" style={{ marginTop: '2rem' }}>
            {js.length > 0 && <><h2 className="serif" style={{ fontSize: '1.8rem' }}>Journeys</h2>
              <ul>{js.map((j) => <li key={j!.id} className="route-list"><div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '.8rem 0', borderBottom: '1px solid var(--ivory-300)' }}>
                <Link href={`/journeys/${j!.slug}`} style={{ flex: 1 }}>{j!.name} · {j!.days} days</Link>
                <button className="chip" onClick={() => remove('journey', j!.id)}>Remove</button></div></li>)}</ul></>}
            {ds.length > 0 && <><h2 className="serif" style={{ fontSize: '1.8rem' }}>Destinations</h2>
              <ul>{ds.map((d) => <li key={d!.id}><div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '.8rem 0', borderBottom: '1px solid var(--ivory-300)' }}>
                <span style={{ flex: 1 }}>{d!.name} <span className="note">· {d!.region}</span></span>
                <button className="chip" onClick={() => remove('destination', d!.id)}>Remove</button></div></li>)}</ul></>}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <Button href={`/contact?intent=design${stops ? `&stops=${stops}` : ''}${js[0] ? `&journey=${js[0]!.id}` : ''}`}>Create a journey from my collection</Button>
              {confirm
                ? <><button className="btn btn--primary" onClick={() => { clear(); setConfirm(false); }}>Yes, clear everything</button><button className="btn btn--secondary" onClick={() => setConfirm(false)}>Keep it</button></>
                : <button className="btn btn--secondary" onClick={() => setConfirm(true)}>Clear collection</button>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
```

src/app/contact/page.tsx

```tsx  // -> src/app/contact/page.tsx
import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { destinationById } from '@/data/destinations';
import { site } from '@/data/site';

export const metadata: Metadata = { title: 'Private Consultation & Enquiries', description: 'Tell us what you imagine and a travel designer will create a private journey through Sri Lanka around you.' };

export default function Contact({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const names = (searchParams.stops ?? '').split(',').map((id) => destinationById(id)?.name).filter(Boolean);
  const message = names.length ? `I'd like to include: ${names.join(', ')}.` : '';
  return (
    <section className="section page-top">
      <div className="container">
        <div className="concierge">
          <div className="stack">
            <p className="eyebrow">Your private travel concierge</p>
            <h1 className="h2">Every exceptional journey <em>begins with a conversation.</em></h1>
            <p className="lead">Share what you imagine. A travel designer will reply personally.</p>
            <ul className="contact-list" style={{ color: 'var(--text-secondary)' }}>
              {site.email && <li><a style={{ color: 'inherit' }} href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><a style={{ color: 'inherit' }} href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
              {site.whatsapp && <li><a style={{ color: 'inherit' }} href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp</a></li>}
            </ul>
          </div>
          <EnquiryForm defaults={{ journey: searchParams.journey, message }} />
        </div>
      </div>
    </section>
  );
}
```

src/app/not-found.tsx

```tsx  // -> src/app/not-found.tsx
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="jhero" style={{ minHeight: '100svh', alignItems: 'center' }}>
      <MediaFrame media={{ alt: 'Misted hills at dawn', scene: 'tea' }} />
      <div className="container stack">
        <h1 className="display">A little off <em>the beaten path.</em></h1>
        <p className="lead" style={{ color: 'var(--ivory-200)' }}>The page you’re looking for may have moved. Let’s guide you back.</p>
        <Button href="/" variant="premium">Return home</Button>
      </div>
    </section>
  );
}
```

src/app/sitemap.ts and src/app/robots.ts

```ts  // -> src/app/sitemap.ts
// sitemap.ts
import type { MetadataRoute } from 'next';
import { publishedJourneys } from '@/data/journeys';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/journeys', '/contact', ...publishedJourneys.map((j) => `/journeys/${j.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
```

```ts  // -> _unnamed/03-app-routes.ts
// robots.ts
import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/my-collection'] }, sitemap: `${site.url}/sitemap.xml` };
}
```

## Run it

```sh  // -> _unnamed/04-run-it.sh
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
npm run typecheck && npm test && npm run build
```

Submitted enquiries land in .data/enquiries.jsonl. Set ENQUIRY_WEBHOOK_URL to forward each one to your CRM or automation tool. A webhook failure is logged and the enquiry stays stored.

## Status

Built (written, not yet run):

- Design tokens and the type system (Cormorant Garamond + Manrope via next/font).

- The Golden Thread: gold SVG rules, route draw animation, lotus emblem.

- Responsive header, full-screen mobile menu and concierge widget.

- Cinematic hero slideshow with pause control and reduced-motion support.

- Working journey finder that ranks real journeys and says when nothing matches.

- Philosophy section, trust section and expanding experiences gallery.

- Signature journey rail.

- Island Atlas with markers, filters, route builder with reorder and remove, and an accessible list alternative.

- Persistent My Collection and the enquiry pipeline (client and server validation, honeypot, rate limit, duplicate protection, honest failure states).

- Journey index and detail pages, 404 page, sitemap and robots.

Not built yet (not silently dropped):

- Journey designer (/plan-your-journey): "Plan My Journey" currently goes to the enquiry form with your stops pre-filled.

- Quiz, comparison tool, site search and currency selector.

- Destination, experience, stays, guide, about and journal pages.

- Best-time-to-visit page and homepage seasonal guide.

- Mega menus, the first-visit brand reveal, the film player and the Stays section.

- Day-by-day itinerary UI (the data field exists but is empty).

- Legal pages. The consent line has no privacy link until /privacy exists, so this is required before launch.

- Client portal and payments.

- The homepage doesn't use a real video element yet.

Known gaps and risks:

- The experiences gallery shows all eight panels rather than a window of five.

- Save confirmation is an aria-live announcement plus the header count, not a visual toast.

- Mobile menu focus is handled with inert plus Escape and focus restore, not a full focus trap.

- Nothing has been checked in a browser, including the SVG map projection, layout at 320px and the inert typing in React 18.

## Production readiness checklist

Business information needed:

- Confirm the Living Kingdoms price ($580 or $880) and verify the other two.

- Confirm the "Why" claims, especially local knowledge, transparent pricing and chauffeur-guides.

- Supply the verified email, phone and WhatsApp number in .env.

- Provide the logo, if one exists, to replace the provisional lotus.

- Provide itineraries, inclusions and exclusions, and real guest testimonials with permission. The testimonial section stays hidden until then.

- Provide privacy, terms and booking-conditions text.

- Have your local team review the seasonal months and suggested nights in destinations.ts.

Media needed:

- Hero films or photography (16:9 and 9:16) with posters.

- Journey portraits at 4:5 and experience panels at 3:4.

- Destination images, a philosophy portrait and inset, and an OG share image.

- Set src on each Media object to switch from fallback art to real photography.

If you tell me which block matters most next, I'd suggest the journey designer, the privacy and legal pages, or destination pages. I'll build it to the same standard.
