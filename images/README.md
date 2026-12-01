# Images

Drop your pictures into this folder using the exact file names below, then push.
The page picks them up by itself. Until a file is added, the page keeps its
built-in drawn version, so nothing ever shows as a broken image.

## Avatars (`images/avatars/`)

Square photos, at least 200 × 200 px, `.jpg`.

| File | Where it shows |
|---|---|
| `michel.jpg` | Michel Jackson on the two lower phones |

## Top banner (`images/hero.png`)

The whole picture on the right of "Join the best Cryptocurrency Exchange":
phone, Top Bids, GPU mining and rates cards. Transparent PNG, 638 × 615 px.
To change it, replace the file with one of the same size and layout.

## Phones in lower sections (`images/`)

Transparent `.png` works best (e.g. a hand holding a phone, or a phone mockup).
When one is added it replaces the drawn phone in that section; the floating
cards around it stay.

| File | Section | Suggested size |
|---|---|---|
| `benefit-phone.png` | "Benefit and regulated exchange" (centre) | 300 × 420 px |
| `trusted-phone.png` | "Trusted by the people around the world" | 340 × 440 px |

## Partner logos (`images/partners/`)

`.png` or with a transparent background, roughly 300 × 100 px. Each logo replaces
the placeholder name in that position (left to right, top row first).

| File | Replaces |
|---|---|
| `partner-1.png` | Nexora |
| `partner-2.png` | Voltix |
| `partner-3.png` | Lumen |
| `partner-4.png` | Orbitly |
| `partner-5.png` | Breeze |
| `partner-6.png` | Crestal |
| `partner-7.png` | Pixelo |
| `partner-8.png` | Summit |

To show a partner's real name to screen readers, also change its
`data-name="..."` in `index.html`.
