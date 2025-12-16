# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Nuxt.js 2 static website for BARR Digital Product Studio, a digital studio that creates web software and mobile apps. The site is multilingual (Italian/English) with content management via Nuxt Content, and is deployed as a static site to Netlify.

## Development Commands

```bash
# Install dependencies
yarn install

# Start development server with hot reload (localhost:3000)
yarn dev

# Build for production
yarn build

# Start production server (after build)
yarn start

# Generate static site for deployment
yarn generate

# Run ESLint
yarn lint

# Run ESLint with auto-fix
yarn lintfix

# Run Jest tests
yarn test
```

## Architecture & Key Directories

### Core Structure
- **`pages/`** - Vue.js pages with file-based routing:
  - `/` - Homepage
  - `/blog/` - Blog listing and individual posts (`_slug.vue`)
  - `/works/` - Portfolio/work listing and individual projects (`_slug.vue`)
  - `/studio/` - About page
  - `/contact/` - Contact page
  - `404.vue` - Custom 404 page

- **`components/`** - Reusable Vue components:
  - Layout components: `Header.vue`, `Footer.vue`, `Hero.vue`
  - Content components: `BlogContent.vue`, `ProjectContent.vue`
  - Interactive components: `NewsletterSubscription.vue`, `Cta.vue`

- **`layouts/default.vue`** - Main layout wrapper for all pages

- **`content/`** - Nuxt Content markdown and YAML files:
  - `blog/` - Blog posts in markdown
  - `work/` - Project case studies in markdown
  - `*.yaml` - Page content configuration files

### Internationalization
- **`langs/`** - Translation files (`it.js`, `en.js`)
- Default locale: Italian (`it`)
- Supported locales: Italian (`it-IT`), English (`en-GB`)
- Uses `nuxt-i18n` module for i18n management

### Styling
- **`assets/scss/`** - SCSS stylesheets with global imports:
  - `style.scss` - Main stylesheet
  - `core/mixins/_breakpoint.scss` - Responsive mixins
  - `core/function/_utilities.scss` - SCSS utility functions
  - `theme/_variables.scss` - Theme variables

### Configuration
- **`constants/global.js`** - Site-wide constants (title, description, language)
- **`mixins/head.js`** - Head management mixin
- **`nuxt.config.js`** - Main Nuxt configuration with modules, redirects, and sitemap

## Technology Stack

- **Framework**: Nuxt.js 2.17.0 (Vue.js 2.6.14)
- **Target**: Static site generation (`target: 'static'`)
- **CSS**: SCSS with global mixins and variables
- **Content**: Nuxt Content for markdown/YAML management
- **i18n**: nuxt-i18n for multilingual support
- **Testing**: Jest with Vue Test Utils
- **Linting**: ESLint with Nuxt configuration
- **Analytics**: Plausible.io integration
- **Privacy**: Iubenda integration for GDPR compliance

## Deployment

- **Platform**: Netlify
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 18.20.8

## Content Management

Content is managed through Nuxt Content:
- Blog posts: Markdown files in `content/blog/`
- Work/portfolio items: Markdown files in `content/work/`
- Page content: YAML files for structured content
- Static routes are pre-generated in `nuxt.config.js`

## SEO & Analytics

- Sitemap auto-generation with priority settings
- Meta tags configured per page
- Plausible analytics integration
- Redirects configured for legacy URLs (e.g., `/about-us` → `/studio`)

## Environment Configuration

Uses environment variables for:
- `BASE_URL` - Site base URL
- `PLAUSIBLE_DOMAIN` - Analytics domain
- `ENV` - Environment identifier