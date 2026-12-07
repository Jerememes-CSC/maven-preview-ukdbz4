# Maven Marketing: mock website (static)

Private mockup for Paul — not a live site. Plain HTML, CSS and a little JS. No build step.
Open `index.html` in a browser, or serve the folder (`python3 -m http.server -d .`).

Style is sampled from the Maven open house cards (the Maven-colors reference):
`/workspace/maven-mock-site-src/style-refs/openhouse-heather-61st.jpg` and `openhouse-clearlake.jpg`.

Palette (hex values sampled from the cards):
- Near-black field `#080000` (corners `#0A0000`–`#120000`, deep field `#050000`)
- Deep red vignette `#200000`
- Gold hairlines `#C9AA78` (darker gold `#B99369`; photo-border median about `#CBAF75`)
- Maven / MARKETING red `#B31017` (logo ribbon about `#B70F16`)
- Script (“Open House”) `#AC0D15`
- Phone numerals `#B10E18`
- Maroon pills / spec bar `#2C0001`
- MAVEN silver `#C4C4C4`, name serif `#D4D3D3`, caps `#DBDBDB`
- Price numerals `#FAF2F2`

Type (self-hosted):
- Pinyon Script for section and hero headlines (closest match to “Open House”)
- Playfair Display for names, prices, and buttons
- Montserrat, widely spaced, for eyebrows and caps lines

## Where to drop videos

Put files in **`videos/`** using these exact names. Until a file exists, the slot shows its poster and a red "VIDEO SLOT" label. When the file loads, the label disappears on its own.

| # | File name | Section | Shape | Status on this build |
|---|-----------|---------|-------|----------------------|
| 1 | `videos/hero-reel.mp4` | Hero + Marketing Videos | 16:9 | Filled: Maven compilation showreel (from Dropbox Website Materials) |
| 2 | `videos/commercial-reel.mp4` | Marketing Videos + Listing Media | 16:9 | Filled: Maven real estate commercial |
| 3 | `videos/listing-video.mp4` | Marketing Videos + Listing Media | 16:9 | Filled: Clearlake listing film |
| 4 | `videos/jingle-vertical.mp4` | Jingles | 9:16 | Empty — drop a vertical jingle film |
| 5 | `videos/arm-industry-video.mp4` | Marketing Videos | 16:9 | Empty — Maven ARM cut |
| 6 | `videos/strategy-intro.mp4` | Strategy session | 16:9 | Empty — short welcome from Paul & Jeremy |
| 7 | `videos/short-commercial.mp4` | Marketing Videos | 16:9 | Filled: Perfect Day 30-second spot |
| 8 | `videos/social-vertical.mp4` | Social Media Campaigns | 9:16 | Empty — vertical social cut |
| 9 | `videos/mascot-reel.mp4` | Mascots | 16:9 | Filled: Bizzy mascot spot |
| 10 | `videos/music-video.mp4` | Music Video Creation | 16:9 | Filled: Hello Haven |

Audio (already in the Jingles section):
- `audio/jingle-clearlake.mp3` — original Clearlake listing jingle
- `audio/jingle-nancy-riley.mp3` — Nancy Riley agent brand jingle

## Dropbox sources

Read-only copies live in `/workspace/maven-mock-site-src/website-materials/`
from `/Maven marketing/Website Materials`. Nothing in Dropbox was changed.
A second folder, `/Maven marketing/Maven commercials/Website Materials`, was empty.

## Review notes
- Pricing and retainer scope lists are drafts.
- Maven ARM stills are an illustrative client example (ARMServ is a sample brand).
- Website stills are also from that illustrative video, not a live client site.
- The form is a non-functional mockup. `noindex` is set.
