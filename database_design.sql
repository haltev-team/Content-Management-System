-- ============================================
  -- 1. PROGRAM CATEGORIES
  -- ============================================
  CREATE TABLE categories (
      id            SERIAL PRIMARY KEY,
      name          VARCHAR(100) NOT NULL,         -- e.g. "Engineering", "Data Science", "Mobile", "Marketing"
      slug          VARCHAR(100) NOT NULL UNIQUE,
      description   TEXT,
      icon_url      VARCHAR(500),
      sort_order    INT DEFAULT 0,
      created_at    TIMESTAMPTZ DEFAULT NOW(),
      updated_at    TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 2. PROGRAMS (unified: bootcamp, course, certification)
  -- ============================================
  CREATE TYPE program_type AS ENUM ('bootcamp', 'reguler', 'intensive', 'certification');
  CREATE TYPE program_level AS ENUM ('beginner', 'intermediate', 'advanced');
  CREATE TYPE audience_type AS ENUM ('kids', 'professional', 'corporate');

  CREATE TABLE programs (
      id              SERIAL PRIMARY KEY,
      type            program_type NOT NULL,
      title           VARCHAR(255) NOT NULL,        -- "AI-Enhanced Full Stack Developer"
      slug            VARCHAR(255) NOT NULL UNIQUE,
      description     TEXT,
      short_description VARCHAR(500),               -- card-level blurb
      thumbnail_url   VARCHAR(500),
      duration_weeks  INT,                           -- 6, 8, 12 weeks
      price           DECIMAL(12),                -- $149 - $499
      discounted_price DECIMAL(12),               -- for promos
      level           program_level,
      audience        audience_type DEFAULT 'professional',
      category_id     INT REFERENCES categories(id),
      is_featured     BOOLEAN DEFAULT FALSE,         -- show on homepage
      is_published    BOOLEAN DEFAULT FALSE,
      syllabus_url    VARCHAR(500),
      prerequisites   TEXT,
      max_enrollment  INT,
      created_at      TIMESTAMPTZ DEFAULT NOW(),
      updated_at      TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 3. PROGRAM FEATURES (bullet points on cards)
  -- ============================================
  CREATE TABLE program_features (
      id          SERIAL PRIMARY KEY,
      program_id  INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
      feature     VARCHAR(255) NOT NULL,             -- "Lifetime access", "1-on-1 Mentorship"
      sort_order  INT DEFAULT 0
  );

  -- ============================================
  -- 4. PROGRAM LEARNING OUTCOMES
  -- ============================================
  CREATE TABLE program_outcomes (
      id          SERIAL PRIMARY KEY,
      program_id  INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
      outcome     VARCHAR(500) NOT NULL,
      sort_order  INT DEFAULT 0
  );

  -- ============================================
  -- 5. CERTIFICATION TRACKS (Level 6, Level 7 etc.)
  -- ============================================
  CREATE TABLE certification_tracks (
      id              SERIAL PRIMARY KEY,
      name            VARCHAR(255) NOT NULL,          -- "Senior Systems Architect"
      slug            VARCHAR(255) NOT NULL UNIQUE,
      level           VARCHAR(50),                    -- "Level 6", "Level 7"
      description     TEXT,
      issuing_body    VARCHAR(255),                   -- "AWS", "CompTIA", "BNSP"
      badge_url       VARCHAR(500),
      program_id      INT REFERENCES programs(id),    -- links to parent certification program
      created_at      TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE certification_competencies (
      id                      SERIAL PRIMARY KEY,
      certification_track_id  INT NOT NULL REFERENCES certification_tracks(id) ON DELETE CASCADE,
      competency              VARCHAR(500) NOT NULL,
      sort_order              INT DEFAULT 0
  );

  -- ============================================
  -- 6. INSTRUCTORS
  -- ============================================
  CREATE TABLE instructors (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(255) NOT NULL,
      title       VARCHAR(255),                      -- "Senior AI Engineer"
      bio         TEXT,
      photo_url   VARCHAR(500),
      linkedin_url VARCHAR(500),
      is_active   BOOLEAN DEFAULT TRUE,
      created_at  TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE program_instructors (
      program_id    INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
      instructor_id INT NOT NULL REFERENCES instructors(id) ON DELETE CASCADE,
      role          VARCHAR(100) DEFAULT 'instructor', -- "instructor", "mentor", "lead"
      PRIMARY KEY (program_id, instructor_id)
  );

  -- ============================================
  -- 7. SCHEDULES (class & exam schedules)
  -- ============================================
  CREATE TYPE schedule_type AS ENUM ('class', 'exam');
  CREATE TYPE schedule_format AS ENUM ('full_day', 'night', 'weekend', 'self_paced');

  CREATE TABLE schedules (
      id              SERIAL PRIMARY KEY,
      program_id      INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
      type            schedule_type NOT NULL,
      format          schedule_format,
      title           VARCHAR(255),                  -- "Batch 12 - Fullstack Web Dev"
      location        VARCHAR(255),                  -- "Jakarta Campus" or "Online"
      start_date      DATE NOT NULL,
      end_date        DATE,
      registration_deadline DATE,
      seats_total     INT,
      seats_filled    INT DEFAULT 0,
      is_open         BOOLEAN DEFAULT TRUE,
      created_at      TIMESTAMPTZ DEFAULT NOW(),
      updated_at      TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 8. PROMOTIONS
  -- ============================================
  CREATE TABLE promotions (
      id              SERIAL PRIMARY KEY,
      title           VARCHAR(255) NOT NULL,         -- "Early Bird Discount"
      slug            VARCHAR(255) NOT NULL UNIQUE,
      description     TEXT,
      discount_type   VARCHAR(20) NOT NULL,          -- 'percentage' or 'fixed'
      discount_value  DECIMAL(12, 2) NOT NULL,       -- 20 (%) or 500000 (IDR)
      banner_url      VARCHAR(500),
      start_date      TIMESTAMPTZ NOT NULL,
      end_date        TIMESTAMPTZ NOT NULL,
      is_active       BOOLEAN DEFAULT TRUE,
      created_at      TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE promotion_programs (
      promotion_id INT NOT NULL REFERENCES promotions(id) ON DELETE CASCADE,
      program_id   INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
      PRIMARY KEY (promotion_id, program_id)
  );

  -- ============================================
  -- 9. TESTIMONIALS / REVIEWS
  -- ============================================
  CREATE TABLE testimonials (
      id              SERIAL PRIMARY KEY,
      author_name     VARCHAR(255) NOT NULL,         -- "Ahmad Ridwan"
      author_title    VARCHAR(255),                  -- "Software Engineer"
      author_company  VARCHAR(255),                  -- "TechGiant"
      author_photo_url VARCHAR(500),
      quote           TEXT NOT NULL,
      rating          INT CHECK (rating BETWEEN 1 AND 5),
      program_id      INT REFERENCES programs(id),   -- optional: tied to a specific program
      is_featured     BOOLEAN DEFAULT FALSE,         -- show on homepage
      is_published    BOOLEAN DEFAULT TRUE,
      created_at      TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 10. PARTNER COMPANIES
  -- ============================================
  CREATE TABLE partners (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(255) NOT NULL,             -- "TechGiant", "Neurolink", "DataFlow"
      logo_url    VARCHAR(500),
      website_url VARCHAR(500),
      sort_order  INT DEFAULT 0,
      is_active   BOOLEAN DEFAULT TRUE
  );

  -- ============================================
  -- 11. CAMPUS / LOCATIONS
  -- ============================================
  CREATE TABLE locations (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(255) NOT NULL,             -- "Jakarta Campus"
      address     TEXT,
      city        VARCHAR(100),
      description VARCHAR(500),
      image_url   VARCHAR(500),
      map_embed   TEXT,                              -- Google Maps embed
      phone       VARCHAR(50),
      email       VARCHAR(255),
      is_active   BOOLEAN DEFAULT TRUE
  );

  -- ============================================
  -- 12. DIGITAL SERVICES
  -- ============================================
  CREATE TABLE services (
      id              SERIAL PRIMARY KEY,
      title           VARCHAR(255) NOT NULL,         -- "AI Training", "Solusi Bisnis"
      slug            VARCHAR(255) NOT NULL UNIQUE,
      description     TEXT,
      short_description VARCHAR(500),
      icon_url        VARCHAR(500),
      thumbnail_url   VARCHAR(500),
      is_published    BOOLEAN DEFAULT FALSE,
      sort_order      INT DEFAULT 0,
      created_at      TIMESTAMPTZ DEFAULT NOW(),
      updated_at      TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE service_features (
      id          SERIAL PRIMARY KEY,
      service_id  INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      feature     VARCHAR(255) NOT NULL,
      sort_order  INT DEFAULT 0
  );

  -- ============================================
  -- 13. FAQ
  -- ============================================
  CREATE TABLE faqs (
      id          SERIAL PRIMARY KEY,
      question    TEXT NOT NULL,
      answer      TEXT NOT NULL,
      program_id  INT REFERENCES programs(id),       -- NULL = global FAQ
      sort_order  INT DEFAULT 0,
      is_published BOOLEAN DEFAULT TRUE,
      created_at  TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 14. CMS PAGES (static/dynamic pages)
  -- ============================================
  CREATE TABLE pages (
      id              SERIAL PRIMARY KEY,
      title           VARCHAR(255) NOT NULL,
      slug            VARCHAR(255) NOT NULL UNIQUE,
      content         TEXT,                           -- rich text / MDX
      meta_title      VARCHAR(255),
      meta_description VARCHAR(500),
      og_image_url    VARCHAR(500),
      is_published    BOOLEAN DEFAULT FALSE,
      published_at    TIMESTAMPTZ,
      created_at      TIMESTAMPTZ DEFAULT NOW(),
      updated_at      TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 15. MEDIA LIBRARY
  -- ============================================
  CREATE TABLE media (
      id          SERIAL PRIMARY KEY,
      filename    VARCHAR(255) NOT NULL,
      url         VARCHAR(500) NOT NULL,
      alt_text    VARCHAR(255),
      mime_type   VARCHAR(100),
      size_bytes  BIGINT,
      uploaded_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 16. NEWSLETTER SUBSCRIBERS
  -- ============================================
  CREATE TABLE newsletter_subscribers (
      id              SERIAL PRIMARY KEY,
      email           VARCHAR(255) NOT NULL UNIQUE,
      is_subscribed   BOOLEAN DEFAULT TRUE,
      subscribed_at   TIMESTAMPTZ DEFAULT NOW(),
      unsubscribed_at TIMESTAMPTZ
  );

  -- ============================================
  -- 17. CORPORATE INQUIRIES (form submissions)
  -- ============================================
  CREATE TABLE corporate_inquiries (
      id                  SERIAL PRIMARY KEY,
      company_name        VARCHAR(255) NOT NULL,
      work_email          VARCHAR(255) NOT NULL,
      training_interest   VARCHAR(255),               -- dropdown value
      headcount           INT,
      message             TEXT,
      status              VARCHAR(50) DEFAULT 'new',  -- new, contacted, closed
      submitted_at        TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 18. HERO CAROUSEL ITEMS
  -- ============================================
  CREATE TABLE carousel_items (
      id              SERIAL PRIMARY KEY,
      title           VARCHAR(255),                       -- optional overlay headline
      subtitle        VARCHAR(500),                       -- optional overlay subtext
      image_url       VARCHAR(500) NOT NULL,              -- banner/slide image
      url             VARCHAR(500),                       -- destination link (campaign, promo, page)
      url_target      VARCHAR(10) DEFAULT '_self',        -- '_self' or '_blank'
      sort_order      INT DEFAULT 0,                      -- slide order
      is_active       BOOLEAN DEFAULT TRUE,
      start_date      TIMESTAMPTZ,                        -- show from (NULL = always)
      end_date        TIMESTAMPTZ,                        -- show until (NULL = always)
      created_at      TIMESTAMPTZ DEFAULT NOW(),
      updated_at      TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 19. LEADS (syllabus request submissions)
  -- ============================================
  CREATE TYPE lead_status AS ENUM ('new', 'contacted', 'qualified', 'converted', 'dropped');
  CREATE TYPE lead_source AS ENUM ('website', 'landing_page', 'social_media', 'referral', 'ads', 'other');

  CREATE TABLE leads (
      id              SERIAL PRIMARY KEY,
      name            VARCHAR(255) NOT NULL,
      phone           VARCHAR(50)  NOT NULL,
      email           VARCHAR(255) NOT NULL,
      program_id      INT REFERENCES programs(id) ON DELETE SET NULL,

      -- where the request came from
      source          lead_source DEFAULT 'website',

      -- marketing attribution (UTM params from the URL)
      utm_source      VARCHAR(100),                       -- e.g. "google", "instagram"
      utm_medium      VARCHAR(100),                       -- e.g. "cpc", "email"
      utm_campaign    VARCHAR(100),                       -- e.g. "bootcamp-q2-2026"

      -- lead qualification
      status          lead_status DEFAULT 'new',
      notes           TEXT,                               -- internal sales notes

      -- optional enrichment
      city            VARCHAR(100),                       -- where the person is based
      current_job     VARCHAR(255),                       -- e.g. "Fresh Graduate", "Junior Dev"
      motivation      TEXT,                               -- why they want this program

      -- timestamps
      requested_at    TIMESTAMPTZ DEFAULT NOW(),
      contacted_at    TIMESTAMPTZ,                        -- set when first follow-up is made
      updated_at      TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- 19. SITE SETTINGS (key-value for hero text, etc.)
  -- ============================================
  CREATE TABLE site_settings (
      key         VARCHAR(100) PRIMARY KEY,           -- "hero_headline", "hero_subheading"
      value       TEXT NOT NULL,
      updated_at  TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- INDEXES
  -- ============================================
  CREATE INDEX idx_programs_type ON programs(type);
  CREATE INDEX idx_programs_category ON programs(category_id);
  CREATE INDEX idx_programs_audience ON programs(audience);
  CREATE INDEX idx_programs_published ON programs(is_published);
  CREATE INDEX idx_programs_featured ON programs(is_featured) WHERE is_featured = TRUE;
  CREATE INDEX idx_schedules_program ON schedules(program_id);
  CREATE INDEX idx_schedules_dates ON schedules(start_date, end_date);
  CREATE INDEX idx_schedules_open ON schedules(is_open) WHERE is_open = TRUE;
  CREATE INDEX idx_promotions_active ON promotions(is_active, start_date, end_date);
  CREATE INDEX idx_testimonials_featured ON testimonials(is_featured) WHERE is_featured = TRUE;
  CREATE INDEX idx_faqs_program ON faqs(program_id);
  CREATE INDEX idx_carousel_active ON carousel_items(is_active, sort_order) WHERE is_active = TRUE;
  CREATE INDEX idx_leads_program ON leads(program_id);
  CREATE INDEX idx_leads_status ON leads(status);
  CREATE INDEX idx_leads_email ON leads(email);
  CREATE INDEX idx_leads_requested_at ON leads(requested_at DESC);