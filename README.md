# MagicBricks Property Listing Clone

A responsive React + Vite frontend clone inspired by the MagicBricks “Post Property” experience. The app includes a multi-section property listing form with dynamic fields that change based on the selected property type and listing purpose.

## Features

- Responsive property listing form
- Dynamic feature section based on purpose and property type
- Guided progress flow for the listing experience
- Form validation for required fields
- Photo upload UI with preview cards
- Modern real-estate themed layout

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Icons

## Getting Started

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173/
```

### Build for production

```bash
npm run build
```

The production build will be generated in the `dist` folder.

## Deployment

### Vercel

1. Push the project to GitHub
2. Import the repository in Vercel
3. Use the default build settings
4. Deploy

### Netlify

1. Push the project to GitHub
2. Create a new site from Git
3. Set the build command to:

```bash
npm run build
```

4. Set the publish directory to:

```text
dist
```

## Notes

This project is frontend-only and does not include backend storage, authentication, or database integration.
