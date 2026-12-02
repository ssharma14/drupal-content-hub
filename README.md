# Drupal Content Hub with Faceted Search

A Drupal CMS project featuring structured content types, taxonomy-based organization, and dynamic faceted search for content discovery.

## Overview

- Built a Drupal CMS with structured content types and taxonomy-based organization
- Implemented Search API and faceted filtering for dynamic content discovery
- Developed a custom Drupal module to alter search queries and improve result prioritization
- Designed scalable and accessible user interfaces with focus on performance

## Tech Stack

Drupal 11 | PHP | MySQL | Search API | Facets | Twig | JavaScript

## Features

### Content Architecture
- **Article** — News, blog posts, and editorial content
- **Events** — Time-based content with date and location fields
- **Resource** — Downloadable files, videos, and external links
- **Categories & Tags** — Taxonomy-based content organization

### Faceted Search
- Full-text search powered by Search API
- Sidebar checkbox filters for Content Type, Category, and Tags
- AJAX-powered dynamic filtering with no page reload
- Result counts on each facet item

### Custom Modules
- **Content Hub Enhancements** — Alters Search API queries using `hook_search_api_query_alter()` to boost article results and support featured content prioritization
- **Content Hub Styling** — Custom CSS, JavaScript, and Twig template overrides for the Content Hub page layout

## Local Development

This project uses [DDEV](https://ddev.readthedocs.io/) for local development.

### Prerequisites
- Docker
- DDEV

### Setup

```bash
git clone https://github.com/ssharma14/drupal-content-hub.git
cd drupal-content-hub
ddev start
ddev composer install
ddev drush site:install --existing-config -y
ddev drush search-api:index
ddev drush cr
```

`--existing-config` installs the site from `config/sync/`, which holds the content types, taxonomy, the Content Hub view, the Search API index and the facets. Content itself is not in the repository, so add some articles, events and resources (or import a database dump) before searching.

### Configuration workflow

Site configuration is stored in `config/sync/` (outside the web root) and tracked in git.

```bash
ddev drush config:export -y   # after changing config in the admin UI
ddev drush config:import -y   # after pulling config changes
```

Environment-specific values (database credentials, site email, page cache max-age) are set in an untracked `web/sites/default/settings.cpanel.php` on the production server and are not part of the exported configuration.

Visit `https://drupal-content-hub.ddev.site` to view the site.

## Project Structure

```
config/sync/                     # Exported site configuration
web/modules/custom/
├── content_hub_enhancements/    # Search query alteration module
│   ├── content_hub_enhancements.info.yml
│   └── content_hub_enhancements.module
└── content_hub_styling/         # Theme and layout customizations
    ├── content_hub_styling.info.yml
    ├── content_hub_styling.libraries.yml
    ├── content_hub_styling.module
    ├── css/content-hub.css
    ├── js/content-hub.js
    └── templates/field--node--field-tags.html.twig
```
