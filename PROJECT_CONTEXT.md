# Eli Gonzalez — Personal Website & Web Development Business

## Project Overview

This is the professional website and personal portfolio of
Eli Gonzalez, a software developer based in Nashville, Tennessee.

I am currently completing my bachelor's degree in Computer Science
at Southern New Hampshire University.

This website will serve as the foundation of my independent
web development business while showcasing my technical abilities
to potential clients and employers.

## Business Vision

My long-term goal is to work independently from home as a
software developer, building websites and applications for
businesses while maintaining recurring client relationships.

I want to establish a reputation as a reliable local developer
who provides personalized service, custom development, and
ongoing website maintenance.

Initially, I will operate under my own name and develop
my personal brand.

## Business Objectives

- Attract paying clients.
- Establish professional credibility.
- Showcase completed and ongoing projects.
- Advertise custom website development.
- Offer recurring monthly website maintenance.
- Establish long-term client relationships.
- Demonstrate my software development abilities.
- Provide a straightforward way to contact me.

## Brand Identity

- Name: Eli Gonzalez
- Logo: Custom interconnected EG monogram
- Brand color: Forest green (#15553C)
- Professional title: Web Designer & Developer
- Location: Nashville, Tennessee
- Potential domain: eligonzalez.dev
- Potential email: hello@eligonzalez.dev

Domain availability and purchase have not been confirmed.

### Approved logo and icon assets

All paths below are relative to `images/logos/`.

| Asset | Use |
| --- | --- |
| `eg.svg` | Primary navigation monogram in forest green (#15553C) |
| `eg-white.svg` | White monogram for dark backgrounds |
| `favicon.svg` | Primary browser tab icon |
| `favicon.ico` | Browser tab fallback with 16, 32, and 48 px icons |
| `favicon-180.png` | 180 × 180 px Apple touch icon |

Use the finalized SVG for the monogram shape. Follow the homepage
mockup for placement, spacing, and alignment. Render “Eli Gonzalez”
beside the monogram as bold HTML text in Geist Sans. Keep the name
separate from the image so its typography can adapt to screen size.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Git
- GitHub
- VS Code
- Live Server

This project intentionally uses traditional web technologies.

We previously explored Next.js, React, TypeScript, and Tailwind
CSS but decided to restart using HTML, CSS, and JavaScript.

The previous Next.js project was backed up on GitHub under
the nextjs-backup branch.

## Project Structure

```text
eli-gonzalez/
  index.html
  css/styles.css
  js/script.js
  fonts/Geist-Variable.woff2
  images/logos/
  design/homepage-reference.png
  .gitignore
  AGENTS.md
  PROJECT_CONTEXT.md
  README.md
```

## Approved Design Direction

The selected design is a modern, minimalist web development
studio aesthetic with bold typography, structured layouts,
intentional whitespace, and forest green accents.

The website should feel professionally designed, sophisticated,
personal, and approachable.

Use `design/homepage-reference.png` as the primary visual reference.

## Color Palette

Primary background: #FAFCFA
Primary text: #111111
Secondary text: #666666
Forest green accent: #15553C
White: #FFFFFF

Use CSS custom properties to manage these colors globally.

Forest green should be used intentionally for:

- EG logo
- Headline punctuation
- Primary action buttons
- Interactive elements
- Selected navigation states
- Subtle design accents

## Typography

Primary font: Geist Sans

The stylesheet registers the self-hosted variable font as `Geist`
using `@font-face` with weights 100–900, normal style, and
`font-display: swap`. The body uses `"Geist", sans-serif` at
`1rem` with a unitless line height of `1.5`.

Typography should include:

- Large, bold headlines
- Tight headline letter spacing
- Clean, readable body text
- Consistent font weights
- Responsive font sizing
- Strong visual hierarchy

## Responsive Layout Foundation

Use the shared `.container` class to align the navigation, hero,
and project showcase. It uses `width: 100%` and `margin-inline: auto`.

- `--container-width: 90rem` caps the width at 1440px with a 16px root.
- `--container-padding: clamp(1rem, 3vw, 2rem)` sets the padding
  on each side. Global `border-box` sizing includes it in the width.

Compare these starting values with the mockup once content is visible.
Check alignment at desktop, tablet, and mobile widths.

## Design Principles

- Minimalist and professional
- Clean geometric alignment
- Generous whitespace
- Strong typography
- Thin horizontal dividers
- Restrained color usage
- Primarily square corners
- Large project previews
- Subtle hover effects
- Smooth transitions
- Responsive layouts

Avoid:

- Excessive gradients
- Glowing effects
- Generic AI-generated aesthetics
- Unnecessary decorative elements
- Excessive rounded cards
- Fake terminal interfaces
- Floating technology icons
- Excessive animations
- Generic marketing language

## Homepage Layout

### 1. Navigation

Left side:

- Forest green interconnected EG monogram (`images/logos/eg.svg`)
- Eli Gonzalez in bold Geist Sans as adjacent HTML text

Center:

- Work
- Services
- About

Right side:

- Email me with a diagonal arrow

The navigation should be clean, minimal, and horizontally
aligned on desktop.

Mobile navigation will use a responsive menu.

### 2. Hero Section

Desktop layout uses two columns.

Left side:

Large, bold headline displayed across two lines:

Web design &
development.

The period after development should be forest green.

Right side:

Introductory paragraph:

"I'm Eli, a developer in Nashville. I build and maintain
websites for small businesses."

Primary call-to-action button:

Start a project ↗

Button styling:

- Forest green background
- White text
- Minimal corner rounding
- Subtle hover transition

A thin horizontal divider separates the hero from the
project showcase.

### 3. Selected Work

An interactive project showcase featuring one project
at a time.

Approximately 25% of the desktop layout contains
project information.

Approximately 75% contains the project preview.

Left column:

- Selected work heading
- Project counter (01 / 02)
- Project name
- Project category
- Project location when applicable
- Previous and next navigation arrows

Right column:

- Large authentic project screenshot
- Project preview or case study link

Functionality:

- Previous and next controls
- Smooth project transitions
- Dynamic project counter
- Keyboard-accessible controls
- Responsive mobile layout
- Easily expandable project collection

Use JavaScript to manage project information and switching
between projects.

### 4. Services

Communicate the services available to potential clients.

- Custom website design and development
- Website redesign
- Responsive development
- Website maintenance
- Monthly content updates
- Technical support
- Custom web applications where appropriate

Emphasize direct communication with a local developer
and ongoing support after launch.

Pricing has not been finalized.

### 5. About

Include:

- Personal introduction
- Nashville location
- Computer science background
- Professional experience
- Development philosophy
- Personal interests
- Professional photograph when available

Keep the writing authentic, approachable, and concise.

### 6. Contact

Provide an easy way for potential clients to inquire
about projects.

Planned features:

- Name
- Email address
- Business name
- Project description
- Submit button
- Direct email alternative

A form submission service or backend will be selected later.

### 7. Footer

- Eli Gonzalez branding
- Email
- GitHub
- LinkedIn
- Resume
- Copyright
- Back to top link

## Featured Projects

### Project 01 — Kávé Coffee House

Location: Gallatin, Tennessee
Status: Website concept
Category: Website design and development

Technologies:

- HTML
- CSS
- JavaScript

A custom coffee shop website concept designed for a local
business in Gallatin, Tennessee.

The goal is to present the website to the business owner
and potentially establish a paying client relationship.

Kávé is currently a prospective client.

Do not claim an official partnership, paid engagement,
or completed client relationship unless the status changes.

### Project 02 — BrewAtlas

Status: In development
Category: Web application

Technologies:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Mapbox GL JS
- Google Places API

A coffee shop discovery application that allows users to
explore coffee shops through an interactive map.

Implemented and planned features include:

- Interactive maps
- Location-based searching
- Coffee shop information
- Custom map markers
- Search area functionality
- Drink and food filtering
- User profiles
- Community reviews

BrewAtlas is an independent personal software project.

## Development Roadmap

### Phase 1 — Project Setup

- [x] Establish business objectives
- [x] Select development technologies
- [x] Select visual design direction
- [x] Select color palette
- [x] Create local project directory
- [x] Create initial project structure
- [x] Configure AGENTS.md
- [x] Create PROJECT_CONTEXT.md
- [x] Save approved design reference
- [x] Reconnect local project to GitHub
- [x] Configure Live Server
- [x] Verify local development environment

### Phase 2 — Foundation

- [x] Create HTML boilerplate
- [x] Connect CSS stylesheet
- [x] Connect JavaScript file
- [x] Link browser favicons and Apple touch icon
- [x] Self-host Geist Sans and verify rendering
- [x] Configure CSS variables
- [x] Establish CSS reset and global styles
- [x] Define reusable responsive container

### Phase 3 — Homepage

- [x] Finalize EG monogram and icon assets
- [x] Pair the monogram with the HTML wordmark in the navigation
- [x] Build desktop navigation with hover and keyboard focus styles
- [x] Add the hero heading, introduction, and Start a project link
- [x] Style the responsive headline, green period, and section padding
- [x] Define reusable button styles and primary colors
- [ ] Add and test the primary button hover and keyboard focus styles
- [ ] Arrange the hero in two columns on desktop and style the introduction
- [ ] Add the hero divider and compare the layout with the mockup
- [ ] Create project showcase
- [ ] Implement project switching
- [ ] Build services section
- [ ] Build about section
- [ ] Build contact section
- [ ] Build footer

### Phase 4 — Refinement

- [ ] Mobile navigation
- [ ] Responsive layout testing
- [ ] Hover effects
- [ ] Animations and transitions
- [ ] Accessibility testing
- [ ] Image optimization
- [ ] SEO and metadata
- [ ] Contact form integration
- [ ] Cross-browser testing
- [ ] Performance testing

### Phase 5 — Launch

- [ ] Choose hosting provider
- [ ] Purchase custom domain
- [ ] Configure professional email
- [ ] Deploy website
- [ ] Test production website
- [ ] Begin client outreach

## Current Development Status

Phase 3 is in progress. The Phase 2 foundation was pushed to
`main` in commit `867690e`. The desktop header and hero work is
local. JavaScript is linked and still empty.

The desktop header uses Grid to center the navigation between the
brand and email link. Flexbox aligns the content within each group.
`hello@eligonzalez.dev` is a placeholder. The Work, Services, About,
and Contact targets still need their corresponding sections.

The hero has a two-line heading with a forest green period, a
Nashville introduction, and a “Start a project” link to `#contact`.
The heading uses Geist 800 with `-0.055em` letter spacing. The
introduction and link still sit below the heading.

### Resume at Step 26.4 — Button interactions

In `css/styles.css`, the `.button` and `.button-primary` rules are
complete through Step 26.3. The background transition is in place.
Guide Eli through adding `--color-accent-hover` to `:root`, followed
by `.button-primary:hover` and `.button:focus-visible` in the Buttons
section. Test with the mouse and Tab key before moving on to the
two-column hero layout, introduction styling, and divider.

## Learning Preferences

I want to become capable of independently building and
maintaining professional websites.

Guide me through development in manageable steps.

Explain the purpose of each section of code and how
different technologies work together.

Have me manually type smaller code sections.

Allow copying and pasting for larger sections.

Wait for confirmation before proceeding to major steps.

Follow the instructions in AGENTS.md.

## Maintaining This Document

Update this document as development progresses.

Keep design decisions, completed tasks, known issues,
and future priorities accurate.

Never mark incomplete features as completed.
