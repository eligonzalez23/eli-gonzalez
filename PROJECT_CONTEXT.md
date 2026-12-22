# Eli Gonzalez — Developer Portfolio

## Project Overview

This is the personal portfolio and professional website of Eli Gonzalez,
a software developer based in Nashville, Tennessee, currently completing
a bachelor's degree in Computer Science at Southern New Hampshire University.

This website will serve as the foundation of a future independent
web development business.

## Long-Term Vision

Build a sustainable web development business that allows me to work
independently from home, develop websites and applications for businesses,
and maintain recurring client relationships.

The website should grow alongside my career, experience, and client base.

## Website Objectives

- Establish a professional identity as a software developer.
- Showcase completed and ongoing projects.
- Attract potential clients and employers.
- Advertise custom website and application development.
- Offer ongoing website maintenance and support.
- Provide access to my resume, GitHub, and contact information.
- Make adding future projects simple and scalable.
- Demonstrate my technical and design abilities.

## Technology Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- ESLint
- Git and GitHub
- Vercel (planned deployment)

## Project Configuration

- TypeScript enabled
- ESLint enabled
- React Compiler disabled
- Tailwind CSS enabled
- src directory enabled
- Cache Components disabled
- Default import alias (@/\*)
- AGENTS.md enabled

## Development Environment

- Windows 11
- Visual Studio Code
- Codex
- Node.js
- npm
- Google Chrome

## Design Direction

The website should feel intentionally designed, modern, professional,
minimalist, and sophisticated.

Avoid generic AI-generated website aesthetics.

Design preferences:

- Clean and modern typography
- Intentional whitespace
- Neutral color palette
- Strong visual hierarchy
- Subtle animations and transitions
- Authentic project screenshots
- Simple and intuitive navigation
- Responsive desktop, tablet, and mobile layouts
- Consistent spacing and alignment
- Restrained use of accent colors
- Personal and approachable presentation

Avoid:

- Excessive gradients
- Glowing backgrounds
- Unnecessary animations
- Excessive rounded cards
- Generic technology icons
- Fake terminal interfaces
- Overly complicated layouts
- Generic marketing language
- Unnecessary visual clutter

The final visual identity has not yet been approved.
Discuss major design decisions before implementing them.

## Planned Website Sections

### Navigation

- Eli Gonzalez wordmark
- Work
- About
- Services
- Contact
- GitHub

### Hero Section

- Professional introduction
- Software developer identity
- Nashville, Tennessee location
- Brief description of services
- Contact link

### Selected Work

- Project previews
- Project descriptions
- Development status
- Technologies used
- Individual project pages
- Live website links when available
- GitHub repositories when available

### Services

- Custom website development
- Web application development
- Website redesign
- Ongoing maintenance
- Content updates
- Technical support

### About

- Personal introduction
- Educational background
- Development experience
- Professional goals
- Personal interests

### Contact

- Professional email
- GitHub
- LinkedIn
- Downloadable resume

## Current Projects

### BrewAtlas

Status: In development

A coffee shop discovery application designed to help users discover
coffee shops through an interactive map and location-based search.

Technologies:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Mapbox GL JS
- Google Places API

Features implemented or planned:

- Interactive map
- Coffee shop discovery
- Location-based searching
- Coffee shop information
- Custom map markers
- Search area functionality
- Drink and food filtering
- User profiles
- Community reviews and posts

BrewAtlas is a personal software development project.

### Kávé Coffee House

Status: Website concept in development

A custom website concept for a local coffee shop located in
Gallatin, Tennessee.

Technologies:

- HTML
- CSS
- JavaScript

The goal is to create a professional website concept, demonstrate
it to the business owner, and potentially establish a paying
client relationship with ongoing maintenance services.

Kávé is currently a prospective client.

Do not represent Kávé as an existing paying client or claim
an official business partnership unless its status changes.

## Architecture Goals

Build a maintainable, reusable, and scalable project structure.

Planned source structure:

src/
app/
layout.tsx
page.tsx
globals.css
work/
[slug]/
page.tsx
components/
Navbar.tsx
Hero.tsx
ProjectCard.tsx
Services.tsx
About.tsx
Contact.tsx
Footer.tsx
data/
projects.ts
types/
project.ts

public/
images/
projects/
resume/

This structure is preliminary and may evolve throughout development.

Project information should eventually be stored in a centralized
data file so new projects can be added without manually rebuilding
the website layout.

Use reusable React components where appropriate.

## Learning Preferences

I am actively learning software development and want to become
capable of independently building professional websites and applications.

When assisting me:

- Guide me through development step by step.
- Explain what each section of code does.
- Explain why a particular approach is being used.
- Explain programming concepts in understandable language.
- Have me manually type smaller sections of code.
- Allow copying and pasting for larger sections.
- Explain unfamiliar syntax and terminology.
- Identify which file I should be working in.
- Explain where code belongs within that file.
- Wait for confirmation before advancing to another major step.
- Encourage good development practices.
- Help me understand and troubleshoot errors.
- Avoid completing the entire website at once.

My goal is to understand the code well enough to maintain,
modify, and build similar projects independently.

## Development Guidelines

- Prioritize readable and maintainable code.
- Follow modern development practices.
- Use TypeScript appropriately.
- Use semantic HTML.
- Follow accessibility best practices.
- Design responsive layouts.
- Avoid unnecessary dependencies.
- Avoid unnecessary complexity.
- Keep components focused on their responsibilities.
- Explain architectural decisions.
- Preserve existing functionality.
- Discuss significant design changes before implementation.
- Do not modify unrelated projects or directories.
- Do not expose API keys or sensitive information.
- Use original designs instead of premade templates.

## Development Roadmap

### Phase 1 — Planning and Setup

- [x] Establish project purpose
- [x] Define business objectives
- [x] Explore initial design concepts
- [x] Create local project directory
- [x] Initialize Next.js
- [x] Configure TypeScript
- [x] Configure Tailwind CSS
- [x] Configure ESLint
- [x] Create PROJECT_CONTEXT.md
- [x] Verify local development server with `npm run dev`
- [x] Customize AGENTS.md
- [x] Create and connect GitHub repository
- [x] Push initial project to GitHub

### Phase 2 — Design Foundation

- [ ] Finalize visual direction
- [ ] Select typography
- [x] Choose a starting color palette
- [ ] Apply the starting palette and remove the automatic dark mode override
- [ ] Establish spacing and layout system
- [x] Replace the default Next.js homepage with a basic Home component
- [x] Review CSS variables, Tailwind theme mappings, and automatic dark mode
- [ ] Configure global styling

### Phase 3 — Homepage Development

- [ ] Navigation
- [ ] Hero section
- [ ] Selected work
- [ ] Reusable project components
- [ ] Services
- [ ] About
- [ ] Contact
- [ ] Footer

### Phase 4 — Project Pages

- [ ] Centralized project data
- [ ] Dynamic project routes
- [ ] BrewAtlas project page
- [ ] Kávé Coffee House project page
- [ ] Authentic project screenshots

### Phase 5 — Refinement

- [ ] Responsive design testing
- [ ] Mobile navigation
- [ ] Subtle animations
- [ ] Accessibility testing
- [ ] SEO and metadata
- [ ] Image optimization
- [ ] Performance testing
- [ ] Cross-browser testing

### Phase 6 — Deployment

- [ ] Production build testing
- [ ] Deploy to Vercel
- [ ] Purchase custom domain
- [ ] Configure domain
- [ ] Establish professional email
- [ ] Launch website

## Potential Domain

eligonzalez.dev

Domain availability and purchase have not been confirmed.

## Current Development Status

Phase 1 is complete. Phase 2 (Design Foundation) is underway.
The local `main` branch tracks `origin/main`.

The Home component in `src/app/page.tsx` displays “Eli Gonzalez” as
the main heading and “Software Developer” as a paragraph.
The final homepage layout and visual identity are still open.

| Color | Starting palette | Current default in `src/app/globals.css` |
| --- | --- | --- |
| Background | `#fafaf9` | `#ffffff` |
| Foreground | `#171717` | `#171717` |
| Secondary text | `#666666` | Undefined |

The dark mode media query still overrides the background and foreground
when the system prefers dark mode. The root layout loads Geist Sans and
Geist Mono, while the body still specifies Arial, Helvetica, sans-serif.

1. Set the global colors, expose secondary text through Tailwind, and
   remove the dark mode override. Verify the colors in the browser.
2. Choose and configure typography, then establish spacing and layout.
3. Discuss the navigation and homepage design before building them.

## Future Session Instructions

Read this file at the beginning of a new development session.

Review the existing project files before recommending or making changes.

Maintain awareness of previous design decisions and completed work.

Update this document as major milestones are completed, decisions
are finalized, or project requirements change.

This project is independent of the BrewAtlas and Kávé repositories.
