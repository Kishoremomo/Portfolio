# Krishnakumar M — Portfolio Website

A modern, responsive and fast portfolio website for **Krishnakumar M**, Full-Stack Web Developer.

Built with plain HTML, CSS and JavaScript. No frameworks and no build step are needed.

## Features

- Modern dark and light theme with a toggle (saved in the browser)
- Fully responsive: mobile, tablet and desktop
- Animated hero with typing role text and floating cards
- Sections: About, Services, Skills, Projects, Experience, Education, Certifications, Contact
- Scroll reveal animations, animated counters and active navigation highlight
- Contact form that opens the visitor's email app with the message ready to send
- Resume PDF download button
- SEO metadata, Open Graph and Twitter Card tags, JSON-LD Person schema
- Accessible: skip link, labels, keyboard support, reduced-motion support

## Folder structure

```
.
├── index.html                      # Main page
├── css/
│   └── style.css                   # All styles and themes
├── js/
│   └── main.js                     # All interactions
├── assets/
│   ├── profile.jpg                 # Profile photo
│   ├── Krishnakumar-M-Resume.pdf   # Resume (downloadable CV)
│   ├── favicon.svg                 # Browser tab icon
│   └── og-image.png                # Social sharing preview image
├── netlify.toml                    # Netlify config (headers, publish folder)
└── README.md
```

## Run locally

Open `index.html` in a browser. That is enough.

Or start a local server:

```bash
python3 -m http.server 3002
```

Then open `http://localhost:3002`.

## Publish on Netlify (free)

### Option 1 — Drag and drop (fastest)

1. Go to <https://app.netlify.com/drop>.
2. Drag the whole project folder (or this ZIP) to the page.
3. Netlify gives you a live URL. In **Site configuration → Domain management**, connect your custom domain.

### Option 2 — Update your existing Netlify site

1. Open your site in the Netlify dashboard → **Deploys**.
2. Drag the project folder to the deploy area, or connect a GitHub repository with these files.
3. The new version goes live. Your existing URL stays the same.

## Publish on Vercel (free)

1. Push this folder to GitHub.
2. Go to <https://vercel.com/new> and import the repository.
3. Use these settings: Framework preset **Other**, Build command **empty**, Output directory **`.`**.
4. Click **Deploy**.

## Publish on GitHub Pages (free)

1. Push this folder to a GitHub repository (branch `main`).
2. Go to **Settings → Pages → Source** and select **Deploy from a branch**, then `main` / root.
3. The site is live at `https://<username>.github.io/<repo>/`.

## After publishing

Update these two things in `index.html` so link previews use the final address:

- `og:image` and `twitter:image`: change `assets/og-image.png` to `https://your-domain.com/assets/og-image.png`
- In the JSON-LD block, change `"url"` to your final website URL

## How to edit content

| What to change | Where |
| --- | --- |
| Name, role, intro, buttons | Hero section in `index.html` |
| Services, skills, projects | Matching `<section>` blocks in `index.html` |
| Experience, education, certifications | `#experience` section in `index.html` |
| Email, phone, address, social links | `#contact` section and footer in `index.html` |
| Colors, fonts, spacing | `:root` variables at the top of `css/style.css` |
| Photo / Resume | Replace files in `assets/` (keep the same file names) |
| Contact form email | `mailto:` link inside `js/main.js` |
| Typing roles in hero | `roles` array inside `js/main.js` |

## Contact

- Email: m.krishnakumar1656@gmail.com
- Phone: +91 78069 89864
- LinkedIn: <https://www.linkedin.com/in/krishna-kumar-a22891249>
- GitHub: <https://github.com/Kishoremomo>
