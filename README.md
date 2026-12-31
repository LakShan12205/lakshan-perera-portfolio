# Lakshan Perera Portfolio

A professional cybersecurity-focused portfolio website built to present secure web development work, application security interests, business system projects, and client-ready case studies.

## Overview

This project is a modern personal portfolio for Lakshan Perera, a Junior Software Engineer and Cybersecurity Undergraduate. It is designed to support job applications, recruiter review, freelance opportunities, and professional networking.

The site focuses on:

- cybersecurity-focused web development
- application security thinking
- business system project work
- clean case-study style presentation

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React

## Features

- premium dark cybersecurity-inspired UI
- responsive homepage sections for desktop and mobile
- lightweight 3D-style hero visual
- project case-study cards
- security mindset section
- categorized skills section
- experience timeline
- frontend-only contact form with `mailto` fallback
- reusable component structure
- editable portfolio content from a central data file
- ready for Vercel deployment

## Project Structure

```text
app/                     Next.js app router files
components/              Reusable UI and section components
data/portfolio-content.ts Main editable portfolio content
public/                  Static assets you may add later
```

## How To Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser:

```text
http://localhost:3000
```

4. To create a production build locally:

```bash
npm run build
```

## Editing Content

Most portfolio content is stored in:

`data/portfolio-content.ts`

Update that file to change:

- name and contact details
- hero content
- services
- projects
- skills
- experience
- footer text

## Deployment Guide For Vercel

1. Push the project to GitHub.
2. Sign in to [Vercel](https://vercel.com/).
3. Click `Add New Project`.
4. Import your GitHub repository.
5. Keep the default Next.js settings.
6. Add any required environment variables later if your project grows.
7. Click `Deploy`.

After deployment, Vercel will give you a live URL. You can connect a custom domain later if needed.

## Screenshots

Add portfolio screenshots here later:

- hero section preview
- featured project case study preview
- mobile homepage preview

You can also create a `public/screenshots/` folder and store images there for documentation or sharing.

## SEO Notes

This project includes:

- page title metadata
- description metadata
- Open Graph metadata for social sharing such as LinkedIn

If you deploy to a live domain later, you may want to add:

- a custom Open Graph image
- `metadataBase`
- canonical URL settings

## Author

Lakshan Perera

## GitHub

- Portfolio GitHub profile: [https://github.com/LakShan12205](https://github.com/LakShan12205)
- Featured client-system repository: [https://github.com/LakShan12205/Office-inventory-system](https://github.com/LakShan12205/Office-inventory-system)
