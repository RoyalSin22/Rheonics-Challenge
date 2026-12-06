# Rheonics SRV — WordPress Product Page

## 1. Project Overview

This project implements a standalone product page for the Rheonics SRV inline process viscometer as part of the Junior Web Developer Technical Challenge.

The page presents product information, features, process benefits, technical specifications, documentation resources, and quotation links.

The objective is to provide a professional, responsive, and editable product presentation that follows Rheonics branding.

## 2. Technology Stack

| Technology | Version / Description |
|---|---|
| WordPress | 7.1.5 |
| PHP | 8.3 |
| MariaDB | 12.3.4 |
| Theme | Twenty Twenty-Five |
| Editor | Gutenberg |
| Environment | Docker and Docker Compose |
| Styling | HTML and CSS |

## 3. Setup Instructions

### Prerequisites

- Docker Desktop.
- Docker Compose.
- A modern web browser.
- Local port 8082 available.

### Installation

Clone the repository:

```bash
git clone https://github.com/RoyalSin22/Rheonics-Challenge.git
```

Navigate to the WordPress directory:

```bash
cd Rheonics-Challenge/wordpress
```

Start the environment:

```bash
docker compose up -d
```

Check the container status:

```bash
docker compose ps
```

Once the containers are running, open:

- Product page: http://localhost:8082/
- Administration panel: http://localhost:8082/wp-admin/

The database is automatically imported when a new database volume is initialized.

Product images, theme files, and other WordPress resources are included in the `wp-content` directory.

### Stop the Environment

```bash
docker compose stop
```

### Restart the Environment

```bash
docker compose up -d
```

### Restore the Original Database

For a clean restoration of the assessment database:

```bash
docker compose down -v
docker compose up -d
```

**Warning:** The `down -v` command removes the project's Docker volumes, including locally stored database changes. Use it only when a fresh restoration is required.

### WordPress Administration

The restored installation includes an existing WordPress administrator account.

If administrator access is required, the local password can be reset using WordPress password recovery or an appropriate local administrator recovery procedure.

Personal administrator credentials should not be included in the repository.

### Environment Configuration

Database connection settings are defined in `docker-compose.yml` for local development.

No external database service or production environment is required.

## 4. Project Structure

```text
wordpress/
├── database/
│   └── wordpress.sql
├── wp-content/
│   ├── themes/
│   ├── plugins/
│   └── uploads/
├── docker-compose.yml
└── README.md
```

The database export contains the WordPress page content, block configuration, and site settings.

The `wp-content` directory contains the resources necessary to restore the product page.

WordPress core is provided by the Docker image rather than duplicated in the repository.

## 5. Implementation Decisions

### 5.1. WordPress and Gutenberg

WordPress was selected to provide an editable content management environment.

Native Gutenberg blocks and the existing Twenty Twenty-Five theme were used to minimize unnecessary development complexity.

The page remains editable through the WordPress administration interface.

No custom WordPress theme, custom plugin, external CSS framework, or custom JavaScript was required.

### 5.2. Product Page Structure

The page includes:

- Product introduction.
- SRV product imagery.
- Main features and benefits.
- Technical specifications.
- Application-related information.
- Technical documentation resources.
- Request for quotation calls to action.

The design was developed as a standalone product presentation rather than a direct reproduction of the original Rheonics corporate website.

### 5.3. Branding

| Property | Value |
|---|---|
| Primary color | `#005487` |
| Accent color | `#37AAE1` |
| Text color | `#3D3D3D` |
| Background | `#FFFFFF` |
| Typography | Inter |

Official Rheonics logos and product imagery were used for the assessment.

Custom CSS provides responsive layouts, consistent spacing, reusable design variables, focus indicators, and navigation refinements.

### 5.4. SEO and Accessibility

The page uses basic web development practices, including:

- Descriptive page content.
- Structured heading hierarchy.
- Semantic content organization.
- Product image descriptions.
- Descriptive navigation and resource links.
- Responsive layouts.
- Visible interaction and focus states.

The implementation does not claim formal SEO performance or accessibility certification.

### 5.5. Docker Environment

Docker Compose provides a reproducible environment containing WordPress and MariaDB.

Database initialization uses the included SQL export.

Persistent volumes maintain local application and database state, while the included WordPress content directory provides the required themes and media resources.

## 6. Challenges and Solutions

| Challenge | Solution |
|---|---|
| Default theme spacing and unwanted margins | Applied scoped CSS to normalize layout behavior. |
| Horizontal overflow | Adjusted full-width block styles and responsive layout rules. |
| Responsive navigation | Adapted the native Gutenberg navigation block. |
| Content portability | Included the database export and WordPress content directory. |
| Reproducible installation | Configured a Docker Compose environment with database initialization. |
| Brand consistency | Applied Rheonics colors, typography settings, and official media resources. |

## 7. Testing

The page was manually reviewed across desktop, laptop, tablet, and mobile layouts.

| Test | Observed Result |
|---|---|
| Product page rendering | Product content displayed. |
| Product image rendering | Images displayed during visual review. |
| Header and footer | Displayed across reviewed layouts. |
| Responsive layout | Desktop, laptop, tablet, and mobile layouts reviewed. |
| Horizontal overflow | Desktop and laptop checks performed. |
| Database restoration | Independent Docker restoration completed successfully. |

The restoration test was performed using a separate Docker Compose project and independent database volumes.

Responsive visual evidence is available in [screenshots/wordpress](../screenshots/wordpress/).

Full cross-browser regression testing and a formal accessibility audit are outside the confirmed testing results.

## 8. Assumptions

- The product page is intended to demonstrate a proposed content presentation and user experience.
- Product content is based on the Rheonics reference materials consulted during development.
- Technical specifications may depend on the selected sensor variant and operating conditions.
- Quotation links redirect users to the official Rheonics quotation form.
- Application imagery supports the presentation of industrial use cases and should not be interpreted as proof of a specific installation configuration.
- Local database settings are intended exclusively for development and assessment purposes.
- The WordPress page and the React quotation prototype are independent technical deliverables.

## 9. Limitations

- The project is a local technical demonstration rather than a production deployment.
- No independent quotation submission backend is implemented.
- No commercial transaction or CRM integration is provided.
- Technical specifications remain subject to official product documentation and engineering confirmation.
- No production hosting, CDN, analytics, or caching infrastructure is configured.
- Comprehensive accessibility certification and SEO performance measurement are outside the implemented scope.

## 10. Tools and Resources

### Development Tools

- Visual Studio Code.
- Docker Desktop.
- Docker Compose.
- Google Chrome DevTools.
- GitHub Desktop.
- WordPress Gutenberg Editor.

### Documentation and Product Resources

- Rheonics: https://rheonics.com/
- Rheonics SRV: https://rheonics.com/products/srv/
- Rheonics Media Library: https://rheonics.com/media-library/
- Rheonics RFQ: https://rheonics.com/request-for-quotation/srv/
- Rheonics Support: https://support.rheonics.com/
- WordPress Developer Resources: https://developer.wordpress.org/
- WordPress Documentation: https://wordpress.org/documentation/
- Docker Compose: https://docs.docker.com/compose/
- MDN Web Docs: https://developer.mozilla.org/

### AI Assistance

- Claude: AI-assisted development, troubleshooting, code review, and technical documentation.

## Disclaimer

This project was developed exclusively for the Rheonics Junior Web Developer Technical Challenge.

Rheonics trademarks, logos, and product imagery belong to their respective owners.

The project is an independent technical assessment implementation and is not an official production website.