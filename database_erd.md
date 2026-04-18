```mermaid
erDiagram
    categories {
        serial id PK
        varchar name
        varchar slug
        text description
        varchar icon_url
        int sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    programs {
        serial id PK
        program_type type
        varchar title
        varchar slug
        text description
        varchar short_description
        varchar thumbnail_url
        int duration_weeks
        decimal price
        decimal discounted_price
        program_level level
        audience_type audience
        int category_id FK
        boolean is_featured
        boolean is_published
        varchar syllabus_url
        text prerequisites
        int max_enrollment
        timestamptz created_at
        timestamptz updated_at
    }

    program_features {
        serial id PK
        int program_id FK
        varchar feature
        int sort_order
    }

    program_outcomes {
        serial id PK
        int program_id FK
        varchar outcome
        int sort_order
    }

    certification_tracks {
        serial id PK
        varchar name
        varchar slug
        varchar level
        text description
        varchar issuing_body
        varchar badge_url
        int program_id FK
        timestamptz created_at
    }

    certification_competencies {
        serial id PK
        int certification_track_id FK
        varchar competency
        int sort_order
    }

    instructors {
        serial id PK
        varchar name
        varchar title
        text bio
        varchar photo_url
        varchar linkedin_url
        boolean is_active
        timestamptz created_at
    }

    program_instructors {
        int program_id FK
        int instructor_id FK
        varchar role
    }

    schedules {
        serial id PK
        int program_id FK
        schedule_type type
        schedule_format format
        varchar title
        varchar location
        date start_date
        date end_date
        date registration_deadline
        int seats_total
        int seats_filled
        boolean is_open
        timestamptz created_at
        timestamptz updated_at
    }

    promotions {
        serial id PK
        varchar title
        varchar slug
        text description
        varchar discount_type
        decimal discount_value
        varchar banner_url
        timestamptz start_date
        timestamptz end_date
        boolean is_active
        timestamptz created_at
    }

    promotion_programs {
        int promotion_id FK
        int program_id FK
    }

    testimonials {
        serial id PK
        varchar author_name
        varchar author_title
        varchar author_company
        varchar author_photo_url
        text quote
        int rating
        int program_id FK
        boolean is_featured
        boolean is_published
        timestamptz created_at
    }

    partners {
        serial id PK
        varchar name
        varchar logo_url
        varchar website_url
        int sort_order
        boolean is_active
    }

    locations {
        serial id PK
        varchar name
        text address
        varchar city
        varchar description
        varchar image_url
        text map_embed
        varchar phone
        varchar email
        boolean is_active
    }

    services {
        serial id PK
        varchar title
        varchar slug
        text description
        varchar short_description
        varchar icon_url
        varchar thumbnail_url
        boolean is_published
        int sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    service_features {
        serial id PK
        int service_id FK
        varchar feature
        int sort_order
    }

    faqs {
        serial id PK
        text question
        text answer
        int program_id FK
        int sort_order
        boolean is_published
        timestamptz created_at
    }

    pages {
        serial id PK
        varchar title
        varchar slug
        text content
        varchar meta_title
        varchar meta_description
        varchar og_image_url
        boolean is_published
        timestamptz published_at
        timestamptz created_at
        timestamptz updated_at
    }

    media {
        serial id PK
        varchar filename
        varchar url
        varchar alt_text
        varchar mime_type
        bigint size_bytes
        timestamptz uploaded_at
    }

    newsletter_subscribers {
        serial id PK
        varchar email
        boolean is_subscribed
        timestamptz subscribed_at
        timestamptz unsubscribed_at
    }

    corporate_inquiries {
        serial id PK
        varchar company_name
        varchar work_email
        varchar training_interest
        int headcount
        text message
        varchar status
        timestamptz submitted_at
    }

    site_settings {
        varchar key PK
        text value
        timestamptz updated_at
    }

    %% Relationships
    categories           ||--o{ programs               : "has"
    programs             ||--o{ program_features        : "has"
    programs             ||--o{ program_outcomes        : "has"
    programs             ||--o{ certification_tracks    : "has"
    programs             ||--o{ program_instructors     : "taught via"
    programs             ||--o{ schedules               : "has"
    programs             ||--o{ promotion_programs      : "included in"
    programs             ||--o{ testimonials            : "reviewed in"
    programs             ||--o{ faqs                    : "has"
    certification_tracks ||--o{ certification_competencies : "has"
    instructors          ||--o{ program_instructors     : "teaches via"
    promotions           ||--o{ promotion_programs      : "applies to"
    services             ||--o{ service_features        : "has"
```