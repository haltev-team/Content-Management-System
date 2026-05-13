# Haltev New CMS — Database Summary
**Internal Reference Document · April 2026**

---

## Overview

This document summarises every table in the Haltev CMS database. It is intended as a quick-reference guide for developers, content editors, and project stakeholders to understand what data the system stores and how it relates to the website and admin panel.

The schema covers 18 distinct data domains ranging from learning programmes and schedules to marketing content, media assets, and CRM-style form submissions. The database is designed for a PostgreSQL environment and uses native ENUMs, foreign-key constraints with CASCADE deletes, and partial indexes for performance-sensitive queries.

---

## Entity Summary

| # | Entity / Table | Purpose |
|---|----------------|---------|
| 1 | **categories** | Top-level groupings for all programmes |
| 2 | **programs** | All learning products (bootcamps, courses, certifications) |
| 3 | **program_features** | Bullet-point highlights per programme |
| 4 | **program_outcomes** | Learning outcomes per programme |
| 5 | **certification_tracks** | Formal certification levels and competencies |
| 6 | **instructors** | Teaching staff and mentor profiles |
| 7 | **schedules** | Class intakes and exam sessions with seat management |
| 8 | **promotions** | Time-bounded discount campaigns |
| 9 | **testimonials** | Student reviews and ratings |
| 10 | **partners** | Corporate partner logos and links |
| 11 | **locations** | Campus addresses, maps, and contact details |
| 12 | **services** | Digital service offerings |
| 13 | **faqs** | Global and programme-scoped FAQs |
| 14 | **pages** | CMS-managed static and dynamic pages |
| 15 | **media** | Centralised media library |
| 16 | **newsletter_subscribers** | Email marketing subscriber list |
| 17 | **corporate_inquiries** | B2B training enquiry form submissions |
| 18 | **site_settings** | Global key-value configuration (hero text, etc.) |

---

## Detailed Entity Reference

### 1. Program Categories

*Top-level groupings used to organise and filter all programs (e.g. Engineering, Data Science, Mobile, Marketing).*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **name** | VARCHAR(100) NOT NULL | Display name of the category |
| **slug** | VARCHAR(100) UNIQUE | URL-safe identifier |
| **description** | TEXT | Long-form description |
| **icon_url** | VARCHAR(500) | Icon asset for UI display |
| **sort_order** | INT DEFAULT 0 | Controls display ordering |
| **created_at / updated_at** | TIMESTAMPTZ | Audit timestamps |

---

### 2. Programs

*The central entity of the CMS. Stores all learning products: bootcamps, regular courses, intensive programmes, and certifications.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **type** | ENUM (bootcamp, reguler, intensive, certification) | Product category |
| **title / slug** | VARCHAR | Human-readable name and URL key |
| **description / short_description** | TEXT / VARCHAR(500) | Long and card-level descriptions |
| **thumbnail_url** | VARCHAR(500) | Cover image |
| **duration_weeks** | INT | Programme length |
| **price / discounted_price** | DECIMAL(12) | Standard and promotional pricing |
| **level** | ENUM (beginner, intermediate, advanced) | Difficulty level |
| **audience** | ENUM (kids, professional, corporate) | Target audience |
| **category_id** | FK → categories | Parent category link |
| **is_featured / is_published** | BOOLEAN | Visibility controls |
| **syllabus_url** | VARCHAR(500) | Downloadable curriculum |
| **prerequisites / max_enrollment** | TEXT / INT | Entry requirements and capacity |

---

### 3. Program Features

*Short bullet-point highlights displayed on programme cards and detail pages (e.g. 'Lifetime access', '1-on-1 Mentorship').*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **program_id** | FK → programs (CASCADE) | Owning programme |
| **feature** | VARCHAR(255) NOT NULL | Feature text |
| **sort_order** | INT DEFAULT 0 | Display order |

---

### 4. Program Learning Outcomes

*Structured list of skills or knowledge a learner will acquire upon completing a programme.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **program_id** | FK → programs (CASCADE) | Owning programme |
| **outcome** | VARCHAR(500) NOT NULL | Outcome statement |
| **sort_order** | INT DEFAULT 0 | Display order |

---

### 5. Certification Tracks & Competencies

*Defines formal certification levels (e.g. Level 6 Senior Systems Architect) linked to external issuing bodies such as AWS, CompTIA, or BNSP.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **name / slug** | VARCHAR(255) | Track name and URL key |
| **level** | VARCHAR(50) | e.g. 'Level 6', 'Level 7' |
| **description** | TEXT | Track overview |
| **issuing_body** | VARCHAR(255) | Certifying organisation |
| **badge_url** | VARCHAR(500) | Digital badge asset |
| **program_id** | FK → programs | Parent programme link |
| **competency (child table)** | VARCHAR(500) NOT NULL | Individual competency per track |

---

### 6. Instructors

*Profiles of teaching staff and mentors, linked to programmes via a many-to-many join table.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **name / title** | VARCHAR(255) | Full name and job title |
| **bio** | TEXT | Background description |
| **photo_url** | VARCHAR(500) | Profile image |
| **linkedin_url** | VARCHAR(500) | Professional profile link |
| **is_active** | BOOLEAN DEFAULT TRUE | Visibility toggle |
| **role (join table)** | VARCHAR(100) | instructor / mentor / lead |

---

### 7. Schedules

*Stores class intake batches and exam sessions, including dates, seats, location, and format.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **program_id** | FK → programs (CASCADE) | Linked programme |
| **type** | ENUM (class, exam) | Schedule type |
| **format** | ENUM (full_day, night, weekend, self_paced) | Delivery format |
| **title** | VARCHAR(255) | e.g. 'Batch 12 – Fullstack Web Dev' |
| **location** | VARCHAR(255) | Campus name or 'Online' |
| **start_date / end_date** | DATE | Programme window |
| **registration_deadline** | DATE | Enrolment cut-off |
| **seats_total / seats_filled** | INT | Capacity management |
| **is_open** | BOOLEAN DEFAULT TRUE | Registration open flag |

---

### 8. Promotions

*Time-bounded discount campaigns (percentage or fixed amount) that can be applied to one or more programmes.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **title / slug** | VARCHAR(255) | Campaign name and URL key |
| **description** | TEXT | Campaign details |
| **discount_type** | VARCHAR(20) | 'percentage' or 'fixed' |
| **discount_value** | DECIMAL(12,2) | Amount or percentage off |
| **banner_url** | VARCHAR(500) | Promotional banner image |
| **start_date / end_date** | TIMESTAMPTZ | Active window |
| **is_active** | BOOLEAN DEFAULT TRUE | On/off toggle |
| **promotion_programs (join)** | FK links | Many-to-many with programmes |

---

### 9. Testimonials / Reviews

*Student and alumni quotes used on programme pages and the homepage, with optional star ratings.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **author_name / title / company** | VARCHAR(255) | Attribution details |
| **author_photo_url** | VARCHAR(500) | Headshot image |
| **quote** | TEXT NOT NULL | Testimonial body |
| **rating** | INT (1–5) | Star rating |
| **program_id** | FK → programs (nullable) | Optional programme tie-in |
| **is_featured / is_published** | BOOLEAN | Homepage and visibility flags |

---

### 10. Partner Companies

*Logos and links for corporate partners displayed in the 'Our Partners' section of the site.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **name** | VARCHAR(255) NOT NULL | Company name |
| **logo_url** | VARCHAR(500) | Logo asset |
| **website_url** | VARCHAR(500) | External company link |
| **sort_order** | INT DEFAULT 0 | Display ordering |
| **is_active** | BOOLEAN DEFAULT TRUE | Visibility toggle |

---

### 11. Campus Locations

*Physical or virtual campus details, including address, map embed, and contact information.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **name** | VARCHAR(255) NOT NULL | e.g. 'Jakarta Campus' |
| **address / city** | TEXT / VARCHAR(100) | Full address |
| **description** | VARCHAR(500) | Campus blurb |
| **image_url** | VARCHAR(500) | Campus photo |
| **map_embed** | TEXT | Google Maps embed code |
| **phone / email** | VARCHAR | Contact details |
| **is_active** | BOOLEAN DEFAULT TRUE | Visibility toggle |

---

### 12. Digital Services

*Service offerings (e.g. AI Training, Solusi Bisnis) with their own description and feature list.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **title / slug** | VARCHAR(255) | Service name and URL key |
| **description / short_description** | TEXT / VARCHAR(500) | Long and card-level descriptions |
| **icon_url / thumbnail_url** | VARCHAR(500) | UI assets |
| **is_published / sort_order** | BOOLEAN / INT | Visibility and ordering |
| **service_features (child)** | VARCHAR(255) NOT NULL | Feature bullet points per service |

---

### 13. FAQs

*Frequently asked questions that can be scoped to a specific programme or displayed globally.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **question / answer** | TEXT NOT NULL | Q&A content |
| **program_id** | FK → programs (nullable) | NULL = global FAQ |
| **sort_order** | INT DEFAULT 0 | Display order |
| **is_published** | BOOLEAN DEFAULT TRUE | Visibility flag |

---

### 14. CMS Pages

*Generic static or dynamic pages (e.g. About, Privacy Policy) with rich-text content and full SEO metadata.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **title / slug** | VARCHAR(255) | Page title and URL key |
| **content** | TEXT | Rich text / MDX body |
| **meta_title / meta_description** | VARCHAR | SEO metadata |
| **og_image_url** | VARCHAR(500) | Open Graph image |
| **is_published / published_at** | BOOLEAN / TIMESTAMPTZ | Publish state and date |

---

### 15. Media Library

*Central repository of uploaded image and file assets used throughout the CMS.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **filename** | VARCHAR(255) NOT NULL | Original filename |
| **url** | VARCHAR(500) NOT NULL | CDN or storage URL |
| **alt_text** | VARCHAR(255) | Accessibility description |
| **mime_type** | VARCHAR(100) | File type (image/png, etc.) |
| **size_bytes** | BIGINT | File size |
| **uploaded_at** | TIMESTAMPTZ | Upload timestamp |

---

### 16. Newsletter Subscribers

*Email list for marketing communications, with subscription and unsubscription tracking.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **email** | VARCHAR(255) UNIQUE NOT NULL | Subscriber email |
| **is_subscribed** | BOOLEAN DEFAULT TRUE | Active subscription flag |
| **subscribed_at / unsubscribed_at** | TIMESTAMPTZ | Opt-in/out timestamps |

---

### 17. Corporate Inquiries

*B2B contact form submissions from companies interested in corporate training packages.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **id** | SERIAL PK | Unique identifier |
| **company_name / work_email** | VARCHAR(255) NOT NULL | Company contact details |
| **training_interest** | VARCHAR(255) | Dropdown selection |
| **headcount** | INT | Number of employees to train |
| **message** | TEXT | Free-text enquiry |
| **status** | VARCHAR(50) DEFAULT 'new' | new / contacted / closed |
| **submitted_at** | TIMESTAMPTZ | Submission timestamp |

---

### 18. Site Settings

*Key-value store for globally configurable copy such as hero headlines, subheadings, and other editable text.*

| Field Name | Type / Constraints | Purpose |
|---|---|---|
| **key** | VARCHAR(100) PK | Setting identifier (e.g. 'hero_headline') |
| **value** | TEXT NOT NULL | Setting content |
| **updated_at** | TIMESTAMPTZ | Last modified timestamp |

---

## Key Relationships

The following relationships are central to how the CMS entities connect with one another:

- Each **Programme** belongs to one **Category** and can have many **Features**, **Outcomes**, **Instructors**, **Schedules**, **Testimonials**, **FAQs**, and **Promotions**.
- **Certification Tracks** link back to a parent **Programme** and own a list of **Competencies**.
- **Instructors** are linked to **Programmes** via a join table (`program_instructors`) with a `role` field.
- **Promotions** are applied to **Programmes** through a join table (`promotion_programs`), enabling multi-programme campaigns.
- **FAQs** can be scoped to a specific **Programme** (`program_id IS NOT NULL`) or published globally (`program_id IS NULL`).
- **Testimonials** are optionally tied to a **Programme**; those without a programme link surface as general-purpose reviews.
- **Site Settings** provides a flexible key-value store for content that does not fit a structured entity model.

---

## ENUM Types

| ENUM Name | Values |
|---|---|
| **program_type** | bootcamp, reguler, intensive, certification |
| **program_level** | beginner, intermediate, advanced |
| **audience_type** | kids, professional, corporate |
| **schedule_type** | class, exam |
| **schedule_format** | full_day, night, weekend, self_paced |

---

## Database Indexes

The following indexes are defined to optimise the most frequent query patterns:

- `programs(type)` — filter programmes by product type
- `programs(category_id)` — filter by category
- `programs(audience)` — filter by target audience
- `programs(is_published)` — show/hide draft programmes
- `programs(is_featured) WHERE is_featured = TRUE` — partial index for homepage
- `schedules(program_id)` — look up schedules for a programme
- `schedules(start_date, end_date)` — date-range queries
- `schedules(is_open) WHERE is_open = TRUE` — partial index for open registrations
- `promotions(is_active, start_date, end_date)` — active campaign queries
- `testimonials(is_featured) WHERE is_featured = TRUE` — partial index for homepage
- `faqs(program_id)` — look up FAQs by programme