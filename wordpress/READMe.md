# Rheonics SRV — WordPress Product Page

## Project Overview

This project implements a standalone product page for the Rheonics SRV inline process viscometer as part of the Junior Web Developer Technical Challenge.

The page provides product information, features, process benefits, technical specifications, documentation resources, and quotation links.

## Technology Stack

- WordPress 7.1.5
- Twenty Twenty-Five theme
- PHP 8.3
- MariaDB 12.3.4
- Docker and Docker Compose
- Gutenberg
- HTML and CSS

## Setup Instructions

### Prerequisites

- Docker Desktop
- Docker Compose

### Installation

Open a terminal inside the `wordpress` directory and run:

```bash
docker compose up -d
```

Once the containers are running, open:

- Product page: http://localhost:8082
- Administration panel: http://localhost:8082/wp-admin/

The database is imported automatically when a new database volume is initialized. Product images, theme files, and other WordPress resources are included in the `wp-content` directory.

To stop the application:

```bash
docker compose stop
```

## Implementation Decisions

The product page was designed as a standalone experience rather than a direct reproduction of the Rheonics corporate website.

Native Gutenberg blocks were used to ensure that the content remains editable through the WordPress administration panel.

The design follows the Rheonics visual identity:

| Property | Value |
|---|---|
| Primary color | #005487 |
| Accent color | #37AAE1 |
| Text color | #3D3D3D |
| Background | #FFFFFF |
| Typography | Inter |

Custom CSS provides responsive layouts, consistent spacing, reusable design variables, accessible focus indicators, and mobile navigation refinements.

No custom plugins, external CSS frameworks, or custom JavaScript were required.

## Challenges and Solutions

### WordPress layout constraints

The default theme introduced unwanted margins and horizontal overflow. Scoped CSS rules were implemented to normalize the full-width blocks and maintain consistent layout dimensions.

### Responsive navigation

The native Gutenberg navigation block was adapted for desktop, tablet, and mobile devices.

### Content portability

Docker Compose, a database export, and the WordPress content directory were included to simplify restoration on another machine.

## Testing

The page was visually reviewed across desktop, laptop, tablet, and mobile resolutions.

The following checks were performed:

- Responsive layout and content organization.
- Product image rendering.
- Header and footer rendering.
- Mobile navigation.
- Horizontal overflow on desktop and laptop.
- Database restoration using independent Docker volumes.
- WordPress administration and content editability after restoration.

The independent restoration test was completed successfully.

Responsive screenshots are available in `../screenshots/wordpress/`.

## Limitations

- This project is a local technical demonstration, not a production deployment.
- Quotation buttons redirect to the official Rheonics quotation form.
- The page does not implement an independent quotation submission backend.
- Technical specifications should be interpreted according to the official product documentation and selected sensor configuration.
- Docker credentials are intended for local development only.

## Tools and Resources

### Development tools

- Visual Studio Code
- Docker Desktop
- Chrome DevTools
- GitHub Desktop
- WordPress Gutenberg Editor

### Official resources

- https://rheonics.com/
- https://rheonics.com/products/srv/
- https://rheonics.com/media-library/
- https://rheonics.com/request-for-quotation/srv/
- https://support.rheonics.com/
- https://developer.wordpress.org/

### AI Assistance

- Claude: AI-assisted troubleshooting, code review, and documentation.

## Disclaimer

This project was developed exclusively for technical assessment purposes. Rheonics trademarks, logos, and product imagery belong to their respective owners.