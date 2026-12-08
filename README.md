# Syafi Aiman Portfolio

A personal developer portfolio for Syafi Aiman, a Computer and Information Security undergraduate at Sejong University. The site is built for internship applications in software engineering, cybersecurity, AI, machine learning, IT, and related technology roles.

## Tech Stack

- React
- Vite
- JavaScript
- HTML
- CSS

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173/`.

## Building

```bash
npm run build
```

The production build is generated in `dist/`.

Preview that build locally:

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

Open `http://127.0.0.1:4173/`. In Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.

## Visual Design

The editorial design uses self-hosted Syne headings and IBM Plex Sans body text, numbered sections, teal accents, and light and dark palettes. Shared tokens live in `src/styles/main.css`; the presentation rules live in `src/styles/editorial.css`. Font licenses and source URLs are in `public/fonts/`.

Project cards, the profile photo, and zoomable dialog thumbnails use responsive WebP display copies. The image viewer and its full-size links use the original screenshots and diagrams. No originals are modified or cropped. To regenerate display copies after replacing a source image, install Pillow and run `python scripts/prepare-image-previews.py`. Add `--report sizes.json` to record original and display file sizes. This is an asset preparation step; Python is not required to build or run the site.

## Deployment

This project is ready to deploy to Vercel later.

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`

## Project Structure

```text
src/
  components/
  data/
    education.js
    experience.js
    languages.js
    profile.js
    projects.js
    skills.js
  sections/
  styles/
public/
  favicon.svg
```

## Updating Portfolio Information

Most content is stored in `src/data/`.

- Update name, email, LinkedIn, GitHub, resume path, graduation date, and profile image in `src/data/profile.js`.
- Update skills in `src/data/skills.js`.
- Add, remove, or edit projects in `src/data/projects.js`.
- Update work experience in `src/data/experience.js`.
- Update education and coursework in `src/data/education.js`.
- Update languages in `src/data/languages.js`.

## Adding a Project

Open `src/data/projects.js` and add a new object to the `projects` array.

Required fields:

- `id`
- `title`
- `description`
- `status`
- `technologies`

Set `externalLink` with an `href` and a `label` for a project write-up. Set `showDetails` to `false` if the card only needs external links. Use `technologyLimit` to override the number of technologies shown on the card.

Optional fields such as `subtitle`, `githubUrl`, `liveDemoUrl`, `screenshots`, `problem`, `solution`, `challenges`, and `learned` are hidden from the public UI when left empty.

## Removing a Project

Open `src/data/projects.js` and remove the project object from the `projects` array.

## Replacing Project Screenshots

Place screenshot files in:

```text
public/images/projects/
```

Then update the project entry in `src/data/projects.js`.

Example:

```js
screenshot: '/images/projects/bounce-main.png',
screenshots: [
  {
    src: '/images/projects/bounce-main.png',
    alt: 'Bounce itinerary screen',
    label: 'Main Bounce screenshot',
  },
],
```

## Replacing the Resume

Place the resume in `public/resume/`. The current file is:

```text
public/resume/Syafi Aiman Bin Syahrul Nizam - Resume.pdf
```

Then open `src/data/profile.js` and set:

```js
resume: {
  path: '/resume/Syafi Aiman Bin Syahrul Nizam - Resume.pdf',
  available: true,
},
```

When replacing the resume, keep the same filename to avoid changing the link. If you use a new filename, update `resume.path` to match it. Then run `npm run build` and preview the resume download before deploying.

## Updating LinkedIn

Open `src/data/profile.js` and replace:

```js
linkedin: 'YOUR_LINKEDIN_URL',
```

with your full LinkedIn profile URL.

## Updating Email

Open `src/data/profile.js` and update:

```js
email: 'syafiaiman66@gmail.com',
```

## Changing the Profile Picture

Place the image in:

```text
public/images/
```

Then update `src/data/profile.js`.

Example:

```js
profileImage: '/images/profile.jpg',
```

Until a real image is added, the site displays a professional photo placeholder.
