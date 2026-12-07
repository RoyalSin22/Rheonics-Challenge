# Rheonics — Junior Web Developer Technical Challenge

**Candidate:** Johan Christopher Barrera Barrera  
**Position:** Junior Web Developer  
**Location:** Lima, Peru  
**Assessment:** December 2026

## Overview

This repository contains the technical deliverables developed for the Rheonics Junior Web Developer Technical Challenge.

The assessment combines industrial technology research, WordPress development, frontend development, user experience design, quality assurance, and technical documentation.

The implementation prioritizes simplicity, maintainability, responsive design, reproducibility, and clear communication of technical decisions.

## Deliverables

| Assessment | Description | Location |
|---|---|---|
| Part A — Research | Rheonics products, viscosity and density, and investment casting research | [Research PDF](Rheonics_Research.pdf) |
| Part B — Task 1 | WordPress SRV product page | [WordPress Project](wordpress/) |
| Part B — Task 2 | SRV Request for Quotation frontend | [Frontend Project](frontend/) |
| Part B — Task 3 | Quality assurance and visual evidence | [Screenshots](screenshots/) |

## Part A — Research

The research document covers:

- Rheonics company specialization.
- Viscosity and density fundamentals.
- Differences between the SRV and SRD sensors.
- Investment casting manufacturing stages.
- Ceramic casting slurry and its role.
- Importance of viscosity and density monitoring.
- Traditional measurement methods.

| Part A — Research | Rheonics products, viscosity and density, and investment casting research | [Research PDF](Rheonics_Research.pdf) |

## Part B — Technical Projects

### 1. WordPress SRV Product Page

A responsive, editable product page developed using WordPress, Gutenberg, and an existing WordPress theme.

The page includes product information, features, benefits, technical specifications, official imagery, documentation resources, and quotation links.

Docker Compose, a database export, and the WordPress content directory are included to support local restoration.

**Technology stack:**

- WordPress.
- Gutenberg.
- PHP.
- MariaDB.
- Docker Compose.
- HTML and CSS.

**Quick Start**

```bash
cd wordpress
docker compose up -d
```

Local address:

http://localhost:8082/

Full documentation: [WordPress README](wordpress/README.md)

### 2. SRV Request for Quotation Frontend

A responsive frontend prototype that reorganizes the SRV quotation configuration into four structured steps.

The application includes technical configuration options, conditional fields, form validation, a dynamic configuration summary, and a simulated submission confirmation.

**Technology stack:**

- React.
- Vite.
- JavaScript.
- CSS.
- ESLint.
- Fontsource Inter.

**Quick Start**

```bash
cd frontend
npm ci
npm run dev
```

Local address:

http://localhost:5173/

Full documentation: [Frontend README](frontend/README.md)

The projects can be executed independently.

## Repository Structure

```text
Rheonics-Challenge/
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
├── screenshots/
│   ├── frontend/
│   └── wordpress/
├── wordpress/
│   ├── database/
│   ├── wp-content/
│   ├── docker-compose.yml
│   └── README.md
├── .gitattributes
├── .gitignore
└── README.md
```

## Quality Assurance

Both technical projects were manually reviewed during development.

The available evidence includes responsive layouts, WordPress restoration, frontend configuration workflows, conditional field behavior, dynamic configuration summaries, and simulated submission confirmation.

Detailed testing observations, assumptions, and limitations are documented in each project's README.

### Visual Evidence

- [WordPress Screenshots](screenshots/wordpress/)
- [Frontend Screenshots](screenshots/frontend/)

## Implementation Principles

- Keep implementations simple and maintainable.
- Use appropriate technologies for the assessment scope.
- Maintain consistent Rheonics branding.
- Support responsive layouts and basic accessibility.
- Separate interface components, configuration data, and application logic.
- Document assumptions and technical limitations.
- Provide reproducible local development environments.
- Avoid unnecessary dependencies and production integrations.

## Assumptions and Scope

Both projects are independent technical assessment implementations.

The quotation prototype does not perform actual submissions or certify engineering compatibility between sensor configurations.

Product-specific technical information remains subject to official Rheonics documentation and engineering review.

Detailed implementation decisions, known limitations, and excluded functionality are described in the corresponding project documentation.

## Tools and Resources

- Visual Studio Code.
- Docker Desktop.
- Chrome DevTools.
- Git and GitHub Desktop.
- Official Rheonics documentation and media resources.
- Official WordPress, React, and Vite documentation.
- Claude for AI-assisted research, development, troubleshooting, code review, and documentation.

## Author

Johan Christopher Barrera Barrera

GitHub: https://github.com/RoyalSin22

## Disclaimer

This repository was created exclusively for the Rheonics Junior Web Developer Technical Challenge.

Rheonics trademarks, logos, and product imagery belong to their respective owners and are used solely for assessment purposes.

Neither project represents an official Rheonics production application.
