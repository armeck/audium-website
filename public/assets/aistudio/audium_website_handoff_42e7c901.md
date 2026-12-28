# Audium Companion Website — Handoff Kit

I've packaged everything into **`/website-kit/`** inside your project (kept outside `app/src/` so it never bloats the Android APK). You can export/download that folder straight from the file explorer or push to GitHub and pull it into your new website project.

---

## 1. Visual Assets Included (`website-kit/assets/`)

- **`audium_icon.svg`** — Crisp scalable full-color logo mark (great for header & favicon)
- **`audium_icon_monochrome.svg`** — Single-color `currentColor` icon mark (matches Android 13+ themed icon)
- **`audium_icon.jpg`** — Raster copy of the live Android launcher icon
- **`audium_hero_banner.jpg`** — 16:9 hero banner (`#2F586A` slate gradient, coral `#F15D51` concentric waves, warm cream stacked folders on the right with clear left space for headline copy)
- **`audium_auto_feature.jpg`** — 16:9 editorial artwork for the Android Auto section
- **`audium_offline_feature.jpg`** — 16:9 editorial artwork for the Offline Downloads section
- **`illustration_folders.jpg`** & **`illustration_downloads.jpg`** — Audium's real in-app illustrations

> **Heads-up on screenshots:** This build environment has no emulator/ADB for automated captures, so I avoided shipping fake AI-text mockups. Grab 6 quick real screenshots from your streaming emulator or phone (`home.png`, `folders.png`, `player_dark.png`, `shows_grid.png`, `discover_preview.png`, `settings_nav.png`) and drop them right into your website's gallery!

---

## 2. Importable Code & Content Files (`website-kit/`)

- **`tokens.json`** — Exact brand hex colors, Light/Dark/OLED True Black themes, all 10 folder color swatches, font families, type scale, and corner radii
- **`theme.css`** — Drop-in CSS variables (`:root`, `[data-theme="dark"]`, `[data-theme="true-black"]`)
- **`content.json`** — Structured hero text, tagline, 8 core features, 5 navigation tabs, privacy/permissions summary, and 6 FAQ entries
- **`README.md`** — Full inventory and setup checklist

---

## 3. Brand Color Scheme Summary

| Role | Light | Dark | True Black |
| --- | --- | --- | --- |
| Primary (Slate) | `#2F586A` | `#86B7CC` | `#86B7CC` |
| Accent / Unread (Coral) | `#D94338` | `#F15D51` | `#F15D51` |
| Background | `#F6F5F1` | `#101A1F` | `#000000` |
| Card / Surface Low | `#EFEEEA` | `#162228` | `#0B0B0B` |
| Text Primary | `#182328` | `#E5E9EB` | `#E5E9EB` |
| Icon Cream | `#EDECE8` | `#EDECE8` | `#EDECE8` |

**Fonts:** `Plus Jakarta Sans` (display/headings) + `Inter` (body/UI labels)

---

## 4. Paste-Ready Starter Prompt for Your New Website Project

Upload/drag the files from `website-kit/` into your new AI Studio web project and paste this prompt:

> Build a modern, minimalist companion product website for **Audium**, an Android podcast player centered around custom color-coded topic folders, a personalized Home feed, offline downloads, and native Android Auto support. Use the exact brand palette from the uploaded `tokens.json` / `theme.css` (`#2F586A` deep ocean slate, `#F15D51` coral red, `#F6F5F1` warm cream light surface, `#101A1F` slate dark mode, and `#000000` OLED True Black), paired with **Plus Jakarta Sans** headings and **Inter** body text. Include a working **Light / Dark / True Black** theme switcher in the header so visitors can preview Audium's real themes, a hero section using `audium_hero_banner.jpg` and `audium_icon.svg`, a responsive feature showcase highlighting the items in `content.json`, dedicated sections for **Android Auto** (`audium_auto_feature.jpg`) and **Offline Downloads & OPML** (`audium_offline_feature.jpg`), a folder-color swatch preview strip (all 10 folder colors), a clean screenshot gallery ready for my 6 emulator captures, a privacy & permissions summary, an interactive FAQ accordion, and a clean Beta CTA section with placeholder links for APK/Play/GitHub.
