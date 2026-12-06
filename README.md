# Krishna Gupta — Portfolio

A personal portfolio website for Krishna Gupta, a Computer Science student specializing in Cyber Security at Geeta University. The site introduces Krishna's interests and highlights work such as **PhishShield**, a phishing URL risk analyzer, and **Lens of Krishna**, a photography project.

## About the site

This repository contains a static, single-page portfolio. It is built with HTML, CSS, and JavaScript and does not use a JavaScript framework, package manager, or build step. Google Fonts are loaded by the page for typography.

## Project files

```text
.
├── index.html       # Website homepage (recommended filename)
├── README.md        # Project and deployment notes
└── LICENSE          # Repository license
```

The current source page is named `Krishna-Gupta-Portfolio.html`. To have the site open at the root address (`/`) on Vercel, rename that file to `index.html` in the repository root. Keep the filename lowercase. If you keep the current name, the page may be available at `/Krishna-Gupta-Portfolio.html`, while `/` can return a 404.

## View locally

Since this is a static HTML page, no dependency installation or build command is needed. Open `index.html` in a browser, or start a local web server from the project folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy on Vercel

Connect this GitHub repository to a Vercel project and use these settings:

| Setting | Value |
| --- | --- |
| Root Directory | Repository root |
| Framework Preset | Other |
| Build Command | Leave blank |
| Output Directory | `.` |

Ensure `index.html` is at the root of the deployed output. Once the change is pushed to the branch Vercel deploys from, Vercel will create a deployment. Open the deployment URL at `/` to confirm the homepage loads.

## Updating the portfolio

- Edit the text, page sections, styles, and scripts in `index.html`.
- Keep image, script, and stylesheet paths valid when moving or renaming files.
- Update this README when the project structure, setup, or deployment settings change.
- Avoid adding framework-specific build instructions unless the project is migrated to a framework.

## License

See [LICENSE](LICENSE) for the license that applies to this repository.
