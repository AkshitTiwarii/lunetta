[![npm](https://img.shields.io/npm/v/lunetta?style=flat-square)](https://www.npmjs.com/package/lunetta) [![Weekly downloads](https://img.shields.io/npm/dw/lunetta?style=flat-square)](https://www.npmjs.com/package/lunetta) [![Bundle size](https://img.shields.io/bundlephobia/minzip/lunetta?style=flat-square)](https://bundlephobia.com/package/lunetta) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/lunetta?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/lunetta/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/lunetta?style=flat-square)](https://github.com/AkshitTiwarii/lunetta/stargazers)

# Lunetta

Frame a screenshot in a phone, laptop or browser window.

**[Try the live playground](https://lunetta.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install lunetta
```

```js
import { svg } from 'lunetta';
console.log(svg('laptop', { src: '/screenshot.png', alt: 'Dashboard' }));
```

<p align="center">
  <img src="https://raw.githubusercontent.com/AkshitTiwarii/lunetta/main/.github/assets/banner.svg" alt="Lunetta. Frames for screenshots, drawn from numbers." width="100%">
</p>

<p align="center">
  <a href="https://lunetta.akshittiwari.cv"><b>Website</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://www.npmjs.com/package/lunetta"><b>npm</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/AkshitTiwarii/lunetta/issues"><b>Issues</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/sponsors/AkshitTiwarii"><b>Sponsor</b></a>
</p>

![Five Lunetta frames side by side: a monitor, a laptop, a tablet, a phone and a watch, each with a screen inside](./media/lunetta.png)

Lunetta puts a screenshot inside a frame. It draws 227 frames as clean SVG, from phones and laptops to browser windows, instant photos and arcade cabinets. Every frame comes in three finishes and any colour, and the whole library has no dependencies.

The name is the Italian word for a watch bezel, the ring that holds the glass.

```bash
npm i lunetta
```

## Why you might want it

- A product page, a portfolio or a README looks more finished when the screenshot sits inside a device.
- The frames are drawn from numbers, so they stay sharp at any size and weigh very little.
- One package covers plain HTML, React, Vue, Svelte, plain JavaScript, the command line and Markdown.
- The frames are original drawings of familiar shapes. They contain no logos or brand names.

## Use it

### HTML

The web component needs no build step. Give it a width with CSS and it keeps its own shape.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/lunetta/dist/element.js"></script>

<lunetta-frame frame="laptop" src="screenshot.png" alt="My app in a laptop frame" shadow="float" tilt></lunetta-frame>
```

### React

```jsx
import { Frame } from 'lunetta/react';

export function Hero() {
  return <Frame frame="phone" src="/screenshot.png" alt="My app in a phone frame" color="midnight" tilt />;
}
```

Anything you put between the opening and closing tags is shown on the screen instead of the image, so a frame can hold a live component or a video.

### Vue

```vue
<script setup>
import { Frame } from 'lunetta/vue';
</script>

<template>
  <Frame frame="browser" src="/screenshot.png" alt="My app in a browser frame" url="yourapp.com" />
</template>
```

### Svelte

```svelte
<script>
  import { Frame } from 'lunetta/svelte';
</script>

<Frame frame="watch" src="/screenshot.png" alt="My app in a watch frame" finish="clay" />
```

### Plain JavaScript

The `svg` function returns a string, so it also runs on a server, in a build script or in an edge function.

```js
import { svg } from 'lunetta';

const picture = svg('monitor-studio', {
  src: '/screenshot.png',
  shadow: 'float',
  background: 'moon',
});

document.querySelector('#hero').innerHTML = picture;
```

### Command line

The command reads your screenshot and writes a framed SVG or PNG next to it.

```bash
npx lunetta home.png --frame laptop --shadow float --background moon -o hero.svg
npx lunetta long-page.png --frame phone --scroll -o demo.svg
npx lunetta desktop.png mobile.png --scene duo -o both.png

# See every frame, or only one family
npx lunetta list
npx lunetta list phone
```

Writing a PNG uses the optional package `@resvg/resvg-js`. Install it next to Lunetta when you need bitmaps.

### README

A README cannot run components, so use a picture. Make the file with the command above, commit it, and link to it.

```md
![My app in a laptop frame](./hero.svg)
```

You can also host a small endpoint that fetches a public screenshot and returns it inside the frame you name. The endpoint is one file, `api/frame.js` in this repository. It runs as a serverless function on Vercel and behind any Node server.

```md
![My app in a laptop frame](https://your-domain.example/api/frame?frame=laptop&shadow=float&src=https://example.com/screenshot.png)
```

## Options

Every wrapper accepts the same options. In HTML they are attributes, in React, Vue and Svelte they are props, and on the command line they are flags.

| Option | What it does |
| --- | --- |
| `frame` | The frame to draw. The default is `phone`. |
| `src` | The screenshot to show on the screen. |
| `alt` | The text that describes the picture for people who cannot see it. |
| `finish` | `real` has gradients and glass, `clay` is one soft colour, and `line` is a simple outline. |
| `color` | A palette name such as `silver` or `midnight`, or any hex colour. |
| `shadow` | `none`, `soft`, `float` or `ground`. |
| `pose` | `flat`, `tilt`, `tilt-right`, `left`, `right`, `lay`, `iso-left` or `iso-right`. |
| `background` | `moon`, `dusk`, `mint`, `ember`, `ocean`, `night`, `rosewater`, `lemon`, or any hex colour. This applies to pictures made with `svg`, the command line and the image link. |
| `landscape` | Turns a phone or tablet on its side. |
| `glare` | Adds a soft reflection over the screen. |
| `ratio` | Sets the shape of the window for browser, window, print and media frames, such as `16/9`. |
| `theme` | `light` or `dark`, for frames that draw a window. |
| `url`, `title`, `tabs` | The text shown in the bar of a browser or window frame. |
| `caption` | A line of text for frames that have room for one, such as the instant photo. |
| `fit`, `position` | How the screenshot fills the screen. The defaults are `cover` and `top`. |
| `fill` | A colour for the body of a frame in the `line` finish. |
| `tilt` | Makes the frame lean toward the pointer. It stops for people who prefer less motion. |
| `scroll` | Scrolls a tall screenshot inside the frame. |

## Scenes

A scene places a few frames together, such as a laptop with a phone in front of it. You get one SVG back, so it works anywhere a single image works.

```js
import { scene } from 'lunetta';

const picture = scene('duo', {
  src: ['/desktop.png', '/mobile.png'],
  background: 'moon',
});
```

The layouts are `duo`, `trio`, `responsive`, `desk` and `stack`.

## More of the API

```js
import { list, families, html, layers, palette, finishes, poses, shadows } from 'lunetta';
import { tilt, autoScroll } from 'lunetta/behaviors';

list();              // every frame with its id, name, family, tags and colours
families();          // the ten family names
html('phone', { src: '/screenshot.png' });  // markup with a live screen area
layers('phone');     // the size of the frame and the position of its screen
```

Every frame name and option has TypeScript types, so your editor can suggest them.

## Add your own frame

A frame is a short function that returns its size, the position of the screen and a list of shapes. Each shape has a role, and the finish decides how that role is painted. This is why one drawing works in all three finishes.

```js
import { frames, svg } from 'lunetta';

frames['pocket-slab'] = {
  id: 'pocket-slab',
  name: 'Pocket Slab',
  family: 'gadget',
  tags: ['custom'],
  colors: ['graphite', 'silver'],
  make() {
    return {
      w: 400,
      h: 600,
      radius: 40,
      screen: { x: 30, y: 30, w: 340, h: 460, r: 16 },
      parts: [
        { role: 'shell', d: 'M40 0H360A40 40 0 0 1 400 40V560A40 40 0 0 1 360 600H40A40 40 0 0 1 0 560V40A40 40 0 0 1 40 0Z' },
        { role: 'screen', d: 'M46 30H354A16 16 0 0 1 370 46V474A16 16 0 0 1 354 490H46A16 16 0 0 1 30 474V46A16 16 0 0 1 46 30Z' },
        { role: 'button', d: 'M170 530H230A12 12 0 0 1 230 554H170A12 12 0 0 1 170 530Z' },
      ],
    };
  },
};

const picture = svg('pocket-slab', { src: '/screenshot.png', color: 'silver' });
```

The frames that ship with the library live in `src/frames`, one file for each family. They are the best examples to copy from.

## The frames

**Phones (33)**

`phone`, `phone-max`, `phone-mini`, `phone-notch`, `phone-punch`, `phone-corner`, `phone-drop`, `phone-bare`, `phone-slab`, `phone-edge`, `phone-chin`, `phone-classic`, `phone-classic-mini`, `phone-fold`, `phone-flip`, `phone-rugged`, `phone-keys`, `phone-retro`, `phone-tall`, `phone-dual`, `phone-boxy`, `phone-fold-cover`, `phone-trifold`, `phone-flip-closed`, `phone-slider`, `phone-clamshell`, `phone-side-slider`, `phone-popup`, `phone-gaming`, `phone-pebble`, `phone-minimal`, `phone-square`, `phone-radio`

**Tablets (14)**

`tablet`, `tablet-pro`, `tablet-mini`, `tablet-wide`, `tablet-classic`, `tablet-kids`, `reader`, `reader-slim`, `tablet-stand`, `tablet-counter`, `tablet-sketch`, `tablet-note`, `tablet-rugged`, `tablet-handle`

**Laptops (15)**

`laptop`, `laptop-notch`, `laptop-pro`, `laptop-air`, `laptop-lite`, `laptop-classic`, `laptop-gaming`, `laptop-detach`, `laptop-ultra`, `laptop-workstation`, `laptop-retro`, `laptop-netbook`, `laptop-open`, `laptop-duo`, `laptop-rugged`

**Displays (31)**

`monitor`, `monitor-wide`, `monitor-tall`, `monitor-studio`, `monitor-office`, `all-in-one`, `tv`, `tv-wall`, `tv-retro`, `crt`, `kiosk`, `projector`, `billboard`, `monitor-curved`, `monitor-arm`, `computer-classic`, `arcade`, `cash-machine`, `point-of-sale`, `signage-totem`, `bus-shelter`, `cinema`, `stage-screen`, `projector-tripod`, `whiteboard`, `tv-console`, `tv-soundbar`, `tv-cart`, `seatback`, `hanging-display`, `video-wall`

**Wearables (13)**

`watch`, `watch-round`, `watch-sport`, `band`, `watch-diver`, `watch-rugged`, `watch-kids`, `watch-flat`, `watch-digital`, `watch-calculator`, `watch-pocket`, `glasses`, `headset`

**Gadgets (28)**

`handheld`, `handheld-retro`, `player`, `car`, `pen-display`, `smart-display`, `camera`, `handheld-split`, `handheld-grip`, `handheld-clamshell`, `pocket-pet`, `calculator`, `pager`, `voice-recorder`, `pda`, `gps`, `action-camera`, `camcorder`, `drone-controller`, `card-reader`, `scanner`, `thermostat`, `wall-panel`, `intercom`, `portable-tv`, `lcd-game`, `car-portrait`, `car-cluster`

**Browsers (10)**

`browser`, `browser-tabs`, `browser-win`, `browser-minimal`, `browser-compact`, `browser-inset`, `browser-side`, `browser-address`, `browser-mobile`, `browser-mobile-bottom`

**Windows (8)**

`window`, `window-win`, `terminal`, `editor`, `window-glass`, `window-retro`, `card`, `card-stack`

**Print (49)**

`instant`, `instant-wide`, `gallery`, `gallery-thin`, `film`, `stamp`, `slide`, `taped`, `poster-rail`, `poster-pin`, `poster-peg`, `photo-strip`, `photo-stack`, `album-page`, `torn-paper`, `sticky-note`, `spiral-notebook`, `clipboard`, `postcard`, `envelope`, `magazine`, `book-cover`, `newspaper`, `certificate`, `trading-card`, `playing-card`, `ticket-stub`, `receipt`, `price-tag`, `wall-calendar`, `gallery-arch`, `gallery-round`, `gallery-ornate`, `gallery-float`, `gallery-museum`, `snap-frame`, `desk-frame`, `canvas-wrap`, `easel`, `banner-stand`, `street-sign`, `record-sleeve`, `disc-case`, `cassette-tape`, `game-cartridge`, `floppy-disk`, `lanyard-badge`, `tote-bag`, `t-shirt`

**Media (26)**

`video-player`, `video-overlay`, `watch-page`, `story`, `short-video`, `post`, `photo-post`, `link-card`, `chat-bubble`, `chat-bubble-sent`, `notification`, `widget`, `widget-wide`, `podcast`, `now-playing`, `video-call`, `screen-share`, `deck`, `store-shot`, `review-card`, `map-callout`, `pip`, `thumbnail`, `lower-third`, `carousel`, `compare`

## Develop

```bash
npm install
npm test          # runs the tests
npm run build     # writes the types and the browser bundles in dist
npm run sheet     # draws a contact sheet of every frame
```

## Support

If Lunetta makes your screenshots look more finished, you can support the work by [sponsoring me on GitHub](https://github.com/sponsors/AkshitTiwarii). A star on this repository also helps other people find it, and bug reports and ideas are welcome in the [issues](https://github.com/AkshitTiwarii/lunetta/issues).

## Licence

Lunetta is free and open source under the MIT licence. It is made by [Akshit Tiwari](https://akshittiwari.cv).

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv)  
[Chartcoal](https://chartcoal.akshittiwari.cv) · [Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/lunetta) or follow [@akshittiwarii](https://x.com/akshittiwarii).

[Canonical documentation](https://akshittiwari.cv/libraries/lunetta) · [Community showcase](https://akshittiwari.cv/showcase)

## Attribution (Optional)

Visible credit is off by default. No backlink is required. Keep the MIT notice when redistributing code.

Import the helper only if needed. Give the host `position: relative` and enough room in the lower right.

```js
import { createCredit } from 'lunetta/credit'
const credit = createCredit({ showCredit: true })
if (credit) host.append(credit)
// On unmount
credit?.remove()
```

## Colophon / Credit Snippet

```md
Built with [Lunetta](https://akshittiwari.cv/libraries/lunetta)
```

```html
Built with <a href="https://akshittiwari.cv/libraries/lunetta">Lunetta</a>
```
