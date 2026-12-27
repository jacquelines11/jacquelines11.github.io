# jacquelines11.github.io

Personal portfolio of **Jacqueline Sapon Rodriguez**, a Stanford computer science student (EE minor) interested in software engineering, robotics, and AI.

Live site: <https://jacquelines11.github.io/>

## How it's built

Plain HTML, CSS, and JavaScript, with no framework and no build step. GitHub Pages serves the files exactly as they are in the repository (the `.nojekyll` file turns off Jekyll processing).

```
index.html            Home + About (hero, about, skills, contact)
projects.html         Projects
experience.html       Experience, certifications, clubs
theTimer.html         Browser project: focus timer
hwLog.html            Browser project: homework log
prod_page.html        Browser project: productivity hub
Playlist_page.html    Browser project: study playlists
jsp.html              Browser project: p5.js bouncing ball
me.html, portfolio.html, Certificates.html
                      Redirects from the old site's URLs (keep so old links work)
404.html              Not-found page

assets/css/style.css  All styles. Colors and the light/dark themes are tokens at the top.
assets/js/theme.js    Applies the saved light/dark theme before the page paints.
assets/js/main.js     Mobile menu, theme toggle, typing animation.
assets/js/demos/      Scripts for the browser projects.
assets/fonts/         "Sapon Pixel Serif" display font (SIL OFL, see OFL.txt)
assets/img/           Portrait, project screenshots, certificate thumbnails
assets/certificates/  Certificate PDFs
assets/vendor/p5/     p5.js 1.11.13 (LGPL-2.1), used only by jsp.html
tools/                Script that builds the pixel font
```

## Common edits

- **Add a link to an "Earlier work" project:** open `projects.html` and search for `EARLIER-WORK LINK`.
- **Add a link to a current project:** search `projects.html` for `LINKS:`.
- **Header and footer:** each page has its own copy, marked `Site header` in a comment. If you change the navigation, update it in every `.html` file.
- **Résumé:** replace `assets/Jacqueline-Sapon-Rodriguez-Resume.pdf`, keeping the same filename.
- **Colors:** edit the tokens at the top of `assets/css/style.css`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Security notes

- Every page sets a Content-Security-Policy that only allows scripts, styles, and fonts from this site. Only the playlist page may embed Spotify, and no other page can embed anything. Inline `<script>` blocks and `onclick="..."` attributes are blocked by that policy, so put JavaScript in a `.js` file and use `addEventListener`.
- Never commit API keys or tokens (for example, a Telegram bot token). Everything in this repository is public, including its history.
