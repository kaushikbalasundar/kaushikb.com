# kaushikb.com — Kaushik Balasundar

Personal robotics portfolio, interactive control bench, AI for Industry Challenge (AIC) showcase, exported Overleaf research papers & CMU final course projects, and speaking hub.

## Features
- **Interactive Admittance Cable-Insertion Sandbox (`js/admittance-sim.js`)**: Real-time 60 FPS 2-link IK arm with spring-damper admittance dynamics, Verlet-simulated flexible orange fiber-optic cable, live force/torque oscilloscope, and a `MuJoCo ↔ Gazebo` parity switcher.
- **AI for Industry Challenge (AIC) Spotlight**: Interactive hardware workcell callouts and a 5-stage engineering pipeline explorer linking directly to Kaushik's 28 PRs on [`intrinsic-dev/aic`](https://github.com/intrinsic-dev/aic) and `intrinsic-ai/sdk-ros`.
- **Complete CMU Final Course Projects & Research Papers (`assets/papers/`)**: 9 downloadable PDFs exported from Overleaf with extracted figures, spec sheets, and one-click BibTeX citations.
- **Speaking & Community Hub**: Ready-to-book robotics talk topics, interactive email invite composer, one-click organizer speaker kit (short/full bio + downloadable headshots), and inline video playback for past podcasts & workshops.
- **ROS 2 Command Palette (`⌘K` / `Ctrl+K`)**: Quick navigation across papers, talks, filters, and simulator demos.

## Local Preview
No build step required—serve the root directory with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Updating Content
All AIC PRs, career entries, projects, papers, talks, and bios live in [`js/data.js`](js/data.js).

## Deploying to `kaushikb.com` via GitHub Pages (with Free HTTPS)
1. In GitHub repo **Settings → Pages**, set **Source** to `Deploy from a branch`, select `main` and `/ (root)`.
2. GitHub Pages automatically reads the included [`CNAME`](CNAME) file (`kaushikb.com`).
3. At your domain DNS provider, point `kaushikb.com` (`A` records) to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` (`CNAME`) to `kaushikbalasundar.github.io`, then enable **Enforce HTTPS** in GitHub Pages settings.
