# Mantopal Schools Website

A multi-page, responsive website for **Mantopal Schools**, built with **pure HTML, CSS, and vanilla JavaScript** (no frameworks, no build tools, and no external dependencies beyond Google Fonts).

---

## Campus Themes & Structure

- **Mantopal Schools (Home)** — Unified landing page introducing both campuses, parent testimonials, and quick navigation.
- **Mantopal Daycare & Nursery School** — Styled in **Red (`#D62828`)**, **Blue (`#1D63DC`)**, and **White (`#FFFFFF`)**.
- **Mantopal Primary School** — Styled in **Red (`#D62828`)**, **Green (`#1B7A43`)**, and **White (`#FFFFFF`)**.
- **Typography** — Uses **Montserrat** (loaded via Google Fonts in each HTML `<head>`).

---

## Project Files

```text
school/
├── index.html                 # Home page (Mantopal Schools overview + campus portals)
├── 404.html                   # Custom 404 Page Not Found (used automatically by static hosts)
├── README.md                  # Handover documentation
├── assets/
│   ├── css/
│   │   └── styles.css         # Shared stylesheet (themes, sticky header, animations)
│   └── js/
│       └── script.js          # Vanilla JavaScript for all interactive controls
├── nursery/                   # Mantopal Daycare & Nursery School (Red, Blue & White)
│   ├── index.html             # Nursery overview, classes, daily rhythm, care promises
│   ├── events.html            # Nursery upcoming events
│   └── gallery.html           # Nursery gallery
├── primary/                   # Mantopal Primary School (Red, Green & White)
│   ├── index.html             # Primary academics & interactive learning stages (P1–P7)
│   ├── clubs.html             # Filterable Primary clubs & Red vs. Green House scoreboard
│   ├── events.html            # Primary upcoming events
│   └── gallery.html           # Primary gallery
└── pages/                     # Shared school-wide & error pages
    ├── events.html            # Shared Events page with campus filters
    ├── admissions.html        # Admissions & Tour Inquiry page with liquid-glass toggle
    ├── 500.html               # Custom 500 Server Error / Maintenance page
    └── offline.html           # Custom Offline / Connection Lost page
```

---

## Key Features Implemented

1. **Sticky Header & Announcement Bar** (`styles.css`, `script.js`):
   - Top enrollment ribbon (dismissible) and main navbar stay fixed at the top while scrolling.
   - Clicking the **Mantopal Schools** crest returns to `index.html`.
   - Smooth animated dropdown menus for **Daycare & Nursery** and **Primary School**, plus **Events** and the **Admissions** CTA button.
   - Responsive mobile hamburger menu.

2. **Daycare & Nursery Pages** (`nursery*.html`):
   - Four age-group program cards (*Little Stars Daycare*, *Baby Class*, *Middle Class*, *Top Class*).
   - Interactive **Gentle Daily Rhythm** schedule tabs (`7:30 AM – 4:30 PM`).
   - Dedicated Nursery Events and Nursery Gallery pages.

3. **Primary School Pages** (`primary*.html`):
   - Interactive **Learning Stages** tabs (*Lower Primary*, *Middle Primary*, *Upper Primary*) with dynamic curriculum highlights and *Featured Term Project* cards.
   - Filterable **Clubs & Sports** (*All*, *STEM & Nature*, *Arts & Music*, *Sports & Play*).
   - Interactive **Crimson Lions (Red House)** vs. **Emerald Eagles (Green House)** point counters and progress bars.
   - Dedicated Primary Events and Primary Gallery pages.

4. **Shared Events & Admissions** (`events.html`, `admissions.html`):
   - Campus filter bar on `events.html`.
   - **Liquid-Glass Campus Toggle** on `admissions.html` with a spring-animated frosted slider and mouse-click ripple switching between **Daycare & Nursery** and **Primary School** (also supports `?campus=nursery` or `?campus=primary` URL parameters).
   - Client-side form validation and confirmation message.

---

## How to Run

### Option 1: Open Directly in a Browser (Simplest)
Double-click `index.html` (or open it in Chrome, Edge, Safari, or Firefox). All pages and relative links work out of the box with no installation required.

### Option 2: Serve Locally via a Static Server (Recommended for Testing)
If you want to serve it over HTTP (e.g., for testing on mobile devices on the same network):

- **Using Node.js (if installed):**
  ```powershell
  npx serve . -l 5173
  ```
- **Using VS Code:**
  Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

---

## Handover & Customization Notes

- **Navigation / Footer Updates:** Because this is pure static HTML without a template engine, the header and footer markup is duplicated in each `.html` file. If you add or rename a navbar link, update it across all `.html` files.
- **Form Submission Backend:** In `script.js`, the `#admissionsForm` submit handler currently validates inputs and displays an on-page confirmation state. To send inquiries to an email inbox or CRM, connect the form to a service like **Formspree**, **Web3Forms**, or your own backend endpoint inside the submit handler in `script.js`.
- **Replacing Gallery Illustrations:** `nursery-gallery.html` and `primary-gallery.html` currently use lightweight inline SVG scenes. You can swap any `<svg class="gallery-svg">` block with an `<img src="..." alt="..." class="gallery-svg" />` when real campus photos are ready.
- **House Points & Events:** House starting points (`440` / `455`) and Primary stage descriptions live in `script.js`; Nursery programs, events, and gallery cards live directly in their respective HTML files.
