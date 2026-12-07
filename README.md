# Zone IT & Telecom — signal motion build (Albanian)

The website for **ZONE GROUP IT & TELECOM**: rrjete kompjuterike, Wi-Fi
profesional, fibër optike, kabllim strukturor, serverë, rack,
telekomunikim dhe pajisje IT.

Sibling to the Zone Real Estate site — same architecture, same build
philosophy, its own visual identity. Plain HTML, CSS and JavaScript. No
build tools, no dependencies, no monthly fees.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

---

## The design decisions

**Flow direction: along the path, left to right and downstream.** Zone
Real Estate had one rule — everything flows down and to the right, like
water. This site has the same kind of rule, but the substance is a
signal instead of a liquid: packets travel right through the dividers,
pulses run downstream through the topology, card highlights and nav
underlines draw in from the left, the link rail fills top to bottom. If
you add anything later, make it travel the same way.

**Palette: engineered, not neon.** The mandated Zone Group blue system,
used with restraint. `#4F78E8` is reserved for things you can act on —
buttons, active states, live nodes. `#91B5FF` is reserved for
connections and data — lines, pulses, port indicators, diagram edges.
Keeping those two jobs separate is what stops a dark blue site turning
into a gaming interface. There are no glows, no matrix backgrounds and
no padlocks: this company installs real cable in real buildings.

**Type: rack labels, not luxury.** Archivo slightly expanded for the
display face (it reads like equipment silkscreen and signage), IBM Plex
Sans for body, IBM Plex Mono for every label, number and technical
caption. The mono face does real work here — port numbers, step
counters, status readouts — rather than being decoration.

**Signature: the link rail.** Down the right edge on desktop. It fills
as you scroll, and the packet tracks the true level through a spring
simulation — it overshoots when you stop and settles back, the way a
buffer catches up. Paired with it, scroll velocity feeds a `--traffic`
variable that brightens the packets in the section dividers. Scroll
hard and the line gets busy.

**Second signature: the hero topology.** The panel in the hero is the
thing the company actually sells, drawn live — ISP, fibre, router, core
switch, servers, APs, users, with the nodes commissioning one at a time
from upstream down. The same seven points are then explained one by one
in *Nga lidhja deri te përdoruesi*.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Ambient field | Behind everything | Four blurred masses on 47s–71s cycles over a fading technical grid. The periods are deliberately unequal so the combined pattern effectively never repeats. |
| Rise | All content | Comes up from below and slightly left as it enters the viewport, on a small overshoot curve. |
| Trace dividers | Between sections | A hairline run with packets travelling right. Brightness reacts to scroll velocity. |
| Link rail | Right edge, desktop | Spring-simulated packet with a percentage readout. |
| Topology pulses | Hero diagram | Dashed strokes running downstream on staggered delays. |
| Pointer wake | Desktop only | A cool halo lagging heavily behind the cursor. |
| Card highlight | Hover | A gradient line draws across the top edge from the left; the icon lights up and two patch-panel ports come live. |
| Detail panel | On open | Arrives short and expands into place, the way a link comes up. |
| Filter chips | On select | The active state floods in from the left rather than switching. |
| Wordmark node | In the wordmark | A link node that pings, forever. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place — nothing gets stuck invisible.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Your phone number, every word on the site, all services | **Yes — this is your file** |
| `images/` | The technical illustrations | **Yes — swap in photos here** |
| `index.html` | Page structure | No |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds every section from your data | No |
| `signal.js` | The motion engine | No |

---

## Step 1 — Your contact details

At the top of `content.js`:

```js
DISPLAY_PHONE: "+383 49 588 211",
CALL_PHONE:    "+38349588211",
WHATSAPP:      "38349588211",
EMAIL:         "info@zonegroup-ks.com",
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled: country code, then digits
only, no spaces. **WHATSAPP** is the same number without the `+`.

The number in there now is the Zone Group number carried over from the
real estate site. **The email address is a placeholder** — change it to
a mailbox somebody actually reads before you go live, because the form
sends there.

## Step 2 — The Albanian text

Everything the visitor reads lives in `content.js`, in labelled blocks:

- `FACTS` — the three items under the hero. Keep them true; they are
  read in about a second each.
- `TEXT` — interface words that repeat across the site (`"Detajet"`,
  `"Telefono"`, `"Hapi"`). Change these only if you want different
  wording everywhere at once.
- `SERVICES` — the ten service cards and everything in their panels.
- `PATH`, `FOCUS`, `SECTORS`, `REASONS`, `STEPS` — the remaining
  sections, each a plain list.
- `FORM` — the dropdown options, the service chips, and every
  validation message.

Technical terms that Albanian speakers in the industry actually use in
English — Wi-Fi, LAN, VLAN, switch, router, Access Point, rack, patch
panel, UPS — are left in English on purpose. Everything around them is
Albanian.

## Step 3 — Add or change a service

Each service is one block in `SERVICES`:

```js
{
  id: "wifi",
  icon: "wifi",
  group: "lidhje",
  title: "Wi-Fi profesional",
  tagline: "Wi-Fi i qëndrueshëm, kudo ku ju nevojitet.",
  summary: "Rreshti i shkurtër në kartelë.",
  details: "Përshkrimi i gjatë kur hapet paneli.",
  includes: ["Çfarë përfshin shërbimi", "Një pikë për rresht"],
  good_for: ["Hotele", "Zyra"]
},
```

- **To add one:** copy a block from `{` to `}` including the comma
  after it, paste, change the values.
- **To remove one:** delete the whole block and its comma.

**Two rules that will break things if you ignore them:**

1. `group` must match an `id` in the `GROUPS` list at the top —
   `lidhje`, `infra` or `mirembajtje`. A service with a group that
   doesn't exist disappears from every filter but "Të gjitha".
2. `icon` must be one of the ten drawn icons: `network`, `wifi`,
   `fiber`, `cabling`, `server`, `rack`, `telecom`, `devices`, `test`,
   `support`. An unknown name falls back to the network icon rather
   than breaking.

## Step 4 — The images

The site ships with four drawn technical illustrations — a rack
elevation, a patch panel, a Wi-Fi coverage plan and a fibre splice tray
— so it looks finished straight away and the colours are guaranteed to
match.

To use real photographs instead:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `rack-prishtine.jpg`, not `rack prishtinë.jpg`. Web
   servers handle ë and ç in filenames badly.
3. Change that block's `image:` line in the `FOCUS` list to match, and
   rewrite its `alt:` line to describe the new photo.

Resize photos to about 1400px wide first. Straight-from-the-phone photos
are often 5MB each and will make the site slow.

**What to photograph:** finished racks with the cables combed and
labelled, patch panels, fibre terminations, technicians working, tidy
technical rooms. **What not to:** anything with visible cable spaghetti.
The entire trust argument on this site is that your installations are
organised, and one messy photo undoes all the copy.

## Step 5 — Where the form goes

There is no server behind this site, so the form does not pretend to
send anything by itself. It validates what was typed, assembles the
request, and hands it either to WhatsApp (**Kërko ofertë**) or to the
visitor's mail programme (**Dërgo me email**). The visitor sees the
message and presses send themselves.

That means: nothing about visitors is stored anywhere, no database can
leak, and no enquiry can silently vanish into a broken script. It also
means the enquiry only reaches you once they press send in the app that
opens — so the phone number stays visible in the header the whole way
down the page.

---

## Step 6 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g. `zone-it-telecom`.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Live in a minute or two at
   `https://yourusername.github.io/zone-it-telecom/`

## Step 7 — Your own domain

The `CNAME` file in here points at `it.zonegroup-ks.com`, matching the
`realestate.zonegroup-ks.com` pattern of the sister site. To use a
different one, edit that file — one line, no `https://`, no trailing
slash — then enter the same domain under **Settings → Pages** and tick
**Enforce HTTPS** once it appears (usually within an hour).

## Making updates later

Edit `content.js`, upload it to your repository, done. You can edit it
directly on GitHub — click the file, click the pencil, edit, commit. The
live site updates within a minute or two.

---

## Security

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get
  broken into don't apply.
- Nothing about visitors is collected or stored.

---

## Tuning the motion

All in `style.css`, at the top in `:root`:

- `--primary`, `--secondary`, `--background`, `--surface`,
  `--foreground` — the five mandated colours. Everything else in the
  file is derived from them, so changing one here changes it
  everywhere. Don't hardcode a hex in a component.
- `--settle` — the overshoot curve. Raise the third number (currently
  `1.12`) for a bouncier feel; set it to `1` to take the spring out
  entirely.
- `--section-gap` — vertical rhythm between sections.

**To calm the background down:** find `.field__mass` and lower the
`opacity` values, or raise the animation durations on `--a` through
`--d`. To remove the grid entirely, delete `.field__grid`.

**To change how much the dividers react to scrolling:** in `.trace::after`,
`opacity: calc(0.1 + var(--traffic) * 0.55)`. Raise `0.55` for a busier
line, set it to `0` to switch the reaction off.

**To turn off the pointer wake:** delete the `<div class="wake">` line
from `index.html`.

**To move the link rail to the left edge:** in `.rail`, swap `right: 22px`
for `left: 22px`. It hides itself below 1100px either way.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://it-telecom.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **`images/en/`** holds the English copies of the illustrations that contain text; the English page swaps them in automatically.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
