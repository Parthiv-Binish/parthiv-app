# Parthiv Portfolio — Relational Table Design

**Status:** Proposed schema / documentation only  
**Source audited:** `main` branch, current React/Vite implementation  
**Database target:** PostgreSQL  
**Scope:** All portfolio content, child records, relationship tables, lookup/master data and navigation metadata.

> This repository currently stores portfolio content in `src/content.js` as JavaScript arrays and objects. It does not currently connect to a relational database. This document defines a normalized, migration-ready target schema; it does not claim that these tables have been deployed or that the frontend has been migrated.

## 1. Design principles

1. Every repeatable business/content record gets its own table.
2. Every reusable classification or controlled value gets a master table. Do not store status, type, audience, category or platform labels as free text in transactional tables.
3. Many-to-many relationships use junction tables with composite uniqueness.
4. Ordered lists such as project features, notes, service deliverables and navigation items retain an explicit `sort_order`.
5. Unknown dates and facts remain nullable. Do not infer exact dates from display labels such as `NOV 2025 — PRESENT`.
6. Use foreign keys, unique constraints and check constraints to protect data quality.
7. Public contact information is opt-in. Do not seed private email, phone or location details without explicit approval.
8. Keep implementation status honest: study/proposed work must not be represented as a live deployment.

## 2. Entity relationship overview

```mermaid
erDiagram
  PROFILE ||--o{ EXPERIENCE : has
  PROFILE ||--o{ EDUCATION : has
  PROFILE ||--o{ CERTIFICATION : has
  PROFILE ||--o{ PROFILE_CONTACT : publishes
  PROFILE ||--o{ PROFILE_INTEREST : has
  PROFILE ||--o{ CHANGE_RECORD : records
  PROJECT_STATUS ||--o{ PROJECT : classifies
  PROJECT_TYPE ||--o{ PROJECT : classifies
  PROJECT ||--o{ PROJECT_FEATURE : contains
  PROJECT ||--o{ PROJECT_NOTE : contains
  PROJECT ||--o{ PROJECT_LINK : links
  PROJECT ||--o{ PROJECT_TECHNOLOGY : uses
  TECHNOLOGY ||--o{ PROJECT_TECHNOLOGY : used_by
  SKILL_GROUP ||--o{ SKILL : groups
  TECHNOLOGY ||--o| SKILL : represents
  PROJECT ||--o{ PROJECT_AUDIENCE : targets
  AUDIENCE ||--o{ PROJECT_AUDIENCE : selected_for
  SERVICE_CATEGORY ||--o{ SERVICE : classifies
  SERVICE ||--o{ SERVICE_DELIVERABLE : includes
  KNOWLEDGE_STATUS ||--o{ KNOWLEDGE_ARTICLE : classifies
  CONTACT_PLATFORM ||--o{ PROFILE_CONTACT : identifies
  INTEREST ||--o{ PROFILE_INTEREST : identifies
  CHANGE_TYPE ||--o{ CHANGE_RECORD : classifies
  CHANGE_RECORD ||--o{ CHANGE_ITEM : contains
  TECHNOLOGY ||--o{ CHANGE_RECORD_TECHNOLOGY : referenced_by
  CHANGE_RECORD ||--o{ CHANGE_RECORD_TECHNOLOGY : references
  SITE_PAGE ||--o{ NAVIGATION_ITEM : appears_in
  AUDIENCE ||--o{ NAVIGATION_ITEM : visibility
```

## 3. PostgreSQL schema (DDL)

The following is the proposed complete table structure. Run it only after choosing and configuring a PostgreSQL environment and reviewing the migration plan in section 7.

### 3.1 Shared profile and master data

```sql
CREATE TABLE IF NOT EXISTS profile (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  professional_title TEXT,
  summary TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_status (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS project_type (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS audience (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS skill_group (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS technology (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  technology_kind TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS service_category (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS change_type (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS knowledge_status (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS contact_platform (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL UNIQUE,
  url_pattern TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS interest (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  label TEXT NOT NULL UNIQUE,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);
```

### 3.2 Experience, education and certification

```sql
CREATE TABLE IF NOT EXISTS experience (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  role_title TEXT NOT NULL,
  organisation TEXT NOT NULL,
  period_label TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);

CREATE TABLE IF NOT EXISTS experience_tag (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  experience_id BIGINT NOT NULL REFERENCES experience(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (experience_id, label)
);

CREATE TABLE IF NOT EXISTS education (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  qualification TEXT NOT NULL,
  institution TEXT NOT NULL,
  university TEXT,
  period_label TEXT,
  start_date DATE,
  end_date DATE,
  details TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS certification (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  issuer TEXT,
  credential_id TEXT,
  credential_url TEXT,
  issued_on DATE,
  expires_on DATE,
  notes TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  CHECK (expires_on IS NULL OR issued_on IS NULL OR expires_on >= issued_on)
);

CREATE TABLE IF NOT EXISTS skill (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  technology_id BIGINT NOT NULL REFERENCES technology(id) ON DELETE RESTRICT,
  skill_group_id BIGINT NOT NULL REFERENCES skill_group(id) ON DELETE RESTRICT,
  proficiency_label TEXT,
  years_experience NUMERIC(4,1),
  notes TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (profile_id, technology_id),
  CHECK (years_experience IS NULL OR years_experience >= 0)
);
```

### 3.3 Projects and project child tables

```sql
CREATE TABLE IF NOT EXISTS project (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  record_code TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  project_type_id BIGINT NOT NULL REFERENCES project_type(id) ON DELETE RESTRICT,
  project_status_id BIGINT NOT NULL REFERENCES project_status(id) ON DELETE RESTRICT,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  purpose TEXT,
  start_date DATE,
  end_date DATE,
  date_label TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);

CREATE TABLE IF NOT EXISTS project_feature (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (project_id, sort_order)
);

CREATE TABLE IF NOT EXISTS project_note (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  note_type TEXT NOT NULL DEFAULT 'general' CHECK (note_type IN ('general', 'implementation', 'validation', 'risk', 'scope')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (project_id, sort_order)
);

CREATE TABLE IF NOT EXISTS project_link (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  link_type TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (project_id, url)
);

CREATE TABLE IF NOT EXISTS project_technology (
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  technology_id BIGINT NOT NULL REFERENCES technology(id) ON DELETE RESTRICT,
  usage_type TEXT NOT NULL DEFAULT 'implemented' CHECK (usage_type IN ('implemented', 'proposed', 'evaluated')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (project_id, technology_id, usage_type)
);

CREATE TABLE IF NOT EXISTS project_audience (
  project_id BIGINT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  audience_id BIGINT NOT NULL REFERENCES audience(id) ON DELETE RESTRICT,
  emphasis INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (project_id, audience_id),
  CHECK (emphasis >= 0)
);
```

### 3.4 Services, knowledge and current focus

```sql
CREATE TABLE IF NOT EXISTS service (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  record_code TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  service_category_id BIGINT NOT NULL REFERENCES service_category(id) ON DELETE RESTRICT,
  description TEXT NOT NULL,
  scope_notes TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS service_deliverable (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  service_id BIGINT NOT NULL REFERENCES service(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (service_id, sort_order)
);

CREATE TABLE IF NOT EXISTS knowledge_article (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT,
  body_markdown TEXT NOT NULL,
  knowledge_status_id BIGINT NOT NULL REFERENCES knowledge_status(id) ON DELETE RESTRICT,
  published_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS current_focus (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  starts_on DATE,
  ends_on DATE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  CHECK (ends_on IS NULL OR starts_on IS NULL OR ends_on >= starts_on)
);

CREATE TABLE IF NOT EXISTS current_focus_item (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  current_focus_id BIGINT NOT NULL REFERENCES current_focus(id) ON DELETE CASCADE,
  item TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (current_focus_id, sort_order)
);
```

### 3.5 Contact, interests, change log and site navigation

```sql
CREATE TABLE IF NOT EXISTS profile_contact (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  contact_platform_id BIGINT NOT NULL REFERENCES contact_platform(id) ON DELETE RESTRICT,
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (profile_id, contact_platform_id, url)
);

CREATE TABLE IF NOT EXISTS profile_interest (
  profile_id BIGINT NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
  interest_id BIGINT NOT NULL REFERENCES interest(id) ON DELETE RESTRICT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_id, interest_id)
);

CREATE TABLE IF NOT EXISTS change_record (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  record_code TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  change_type_id BIGINT NOT NULL REFERENCES change_type(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  organisation TEXT,
  period_label TEXT,
  summary TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS change_item (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  change_record_id BIGINT NOT NULL REFERENCES change_record(id) ON DELETE CASCADE,
  item_group TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  CHECK (item_group IN ('shipped', 'learned'))
);

CREATE TABLE IF NOT EXISTS change_record_technology (
  change_record_id BIGINT NOT NULL REFERENCES change_record(id) ON DELETE CASCADE,
  technology_id BIGINT NOT NULL REFERENCES technology(id) ON DELETE RESTRICT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (change_record_id, technology_id)
);

CREATE TABLE IF NOT EXISTS site_page (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,
  path TEXT NOT NULL UNIQUE,
  page_type TEXT NOT NULL DEFAULT 'standard' CHECK (page_type IN ('standard', 'detail', 'utility', 'system')),
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS navigation_item (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  site_page_id BIGINT NOT NULL REFERENCES site_page(id) ON DELETE CASCADE,
  audience_id BIGINT REFERENCES audience(id) ON DELETE RESTRICT,
  label TEXT NOT NULL,
  path_override TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE
);
```

### 3.6 Reference/master-data seed values

These are the controlled values already evidenced in the current source. Seed them before importing records. The values are deliberately stored in lookup tables rather than hard-coded into project or service rows.

```sql
INSERT INTO project_status (code, label, sort_order) VALUES
  ('live', 'Live', 1),
  ('prototype', 'Prototype', 2),
  ('in_progress', 'In progress', 3),
  ('paused', 'Paused', 4),
  ('study', 'Study', 5),
  ('not_specified', 'Not specified', 6)
ON CONFLICT (code) DO NOTHING;

INSERT INTO audience (code, label, sort_order) VALUES
  ('recruiter', 'Recruiter', 1),
  ('client', 'Client', 2),
  ('developer', 'Developer', 3)
ON CONFLICT (code) DO NOTHING;

INSERT INTO skill_group (code, label, sort_order) VALUES
  ('monitoring', 'Monitoring', 1),
  ('network', 'Network', 2),
  ('backend', 'Backend', 3),
  ('frontend', 'Frontend', 4),
  ('databases', 'Databases', 5),
  ('cloud_deploy', 'Cloud / Deploy', 6),
  ('operations', 'Operations', 7),
  ('engineering', 'Engineering', 8)
ON CONFLICT (code) DO NOTHING;

INSERT INTO change_type (code, label, sort_order) VALUES
  ('role', 'Role', 1),
  ('training', 'Training', 2),
  ('education', 'Education', 3)
ON CONFLICT (code) DO NOTHING;

INSERT INTO knowledge_status (code, label, sort_order) VALUES
  ('draft', 'Draft', 1),
  ('published', 'Published', 2),
  ('archived', 'Archived', 3)
ON CONFLICT (code) DO NOTHING;

INSERT INTO contact_platform (code, label) VALUES
  ('github', 'GitHub'),
  ('linkedin', 'LinkedIn'),
  ('email', 'Email'),
  ('website', 'Website')
ON CONFLICT (code) DO NOTHING;

INSERT INTO project_type (code, label, sort_order) VALUES
  ('web_application', 'Web application', 1),
  ('computer_vision_frontend', 'Computer vision / frontend', 2),
  ('desktop_application', 'Desktop application', 3),
  ('business_case_study', 'Business case study / solution design', 4),
  ('client_discovery', 'Client discovery / digital transformation study', 5)
ON CONFLICT (code) DO NOTHING;

INSERT INTO service_category (code, label, sort_order) VALUES
  ('website_development', 'Website Development', 1),
  ('full_stack_development', 'Full-stack Development', 2),
  ('api_development', 'API Development', 3)
ON CONFLICT (code) DO NOTHING;

INSERT INTO interest (label) VALUES
  ('Network operations'),
  ('Data center operations'),
  ('Incident management'),
  ('Frontend development'),
  ('Backend APIs'),
  ('Databases and integrations')
ON CONFLICT (label) DO NOTHING;
```

## 4. Source-to-table coverage matrix

| Existing source in `src/content.js` | Target table(s) | Notes |
|---|---|---|
| `experience` | `experience`, `experience_tag` | Preserve source period label; exact dates remain NULL until verified |
| `education` | `education` | One row per qualification |
| `certifications` | `certification` | One row per credential |
| `projects` / derived `builds` | `project`, `project_feature`, `project_note`, `project_link` | Do not duplicate the derived `builds` array |
| project `stack` / `proposedStack` | `technology`, `project_technology` | Use `usage_type='implemented'` or `'proposed'` |
| project `audienceEmphasis` | `audience`, `project_audience` | Preserve recruiter/client/developer weighting |
| `skills` / `skillItems` | `technology`, `skill_group`, `skill` | `skillItems` is derived; do not persist a second duplicate list |
| `catalog` | `service_category`, `service`, `service_deliverable` | Service IDs become `record_code` |
| `knowledge` | `knowledge_article`, `knowledge_status` | Currently empty; schema is ready for future entries |
| `now` | `current_focus`, `current_focus_item` | Currently no published focus items |
| `interests` | `interest`, `profile_interest` | Reference rows plus profile association |
| `contactLinks` | `contact_platform`, `profile_contact` | Only public, approved links should be published |
| `changes` | `change_type`, `change_record`, `change_item`, `change_record_technology` | Existing change records are derived from experience/education/certification; avoid duplicate source-of-truth records |
| `NAV` in `src/App.jsx` | `site_page`, `navigation_item` | UI routes can remain code-defined until database-driven navigation is needed |

## 5. Complete master-data register

| Master table | Purpose | Current/evidenced values |
|---|---|---|
| `project_status` | Project lifecycle state | Live, Prototype, In progress, Paused, Study, Not specified |
| `project_type` | Project classification | Web application; Computer vision / frontend; Desktop application; Business case study / solution design; Client discovery / digital transformation study |
| `audience` | Portfolio presentation audience | Recruiter, Client, Developer |
| `skill_group` | Skill taxonomy | Monitoring, Network, Backend, Frontend, Databases, Cloud / Deploy; Operations and Engineering retained for the current grouped skill display |
| `technology` | Canonical technology/tool names | All unique values from skills, engineering, operations, project stacks and proposed stacks |
| `service_category` | Service classification | Website Development, Full-stack Development, API Development |
| `change_type` | Experience/change classification | Role, Training, Education |
| `knowledge_status` | Article publishing workflow | Draft, Published, Archived |
| `contact_platform` | Contact destination type | GitHub, LinkedIn, Email, Website |
| `interest` | Professional interest catalogue | Network operations, Data center operations, Incident management, Frontend development, Backend APIs, Databases and integrations |

**Additional controlled columns:** `project_note.note_type`, `project_technology.usage_type`, `change_item.item_group`, and `site_page.page_type` are constrained values. If administrators need to maintain these values dynamically, promote each to a dedicated lookup table instead of allowing arbitrary text.

## 6. Indexes and operational rules

Recommended indexes after the initial import:

```sql
CREATE INDEX IF NOT EXISTS idx_experience_profile_sort
  ON experience(profile_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_project_status
  ON project(project_status_id);
CREATE INDEX IF NOT EXISTS idx_project_type
  ON project(project_type_id);
CREATE INDEX IF NOT EXISTS idx_project_sort
  ON project(sort_order);
CREATE INDEX IF NOT EXISTS idx_project_feature_project
  ON project_feature(project_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_project_note_project
  ON project_note(project_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_skill_group_sort
  ON skill(skill_group_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_knowledge_status_published
  ON knowledge_article(knowledge_status_id, published_at);
CREATE INDEX IF NOT EXISTS idx_navigation_sort
  ON navigation_item(sort_order);
```

Operational guidance:

- Use parameterized queries; never concatenate user input into SQL.
- Keep public read access separate from admin write access.
- Enable row-level security if Supabase is selected; expose only published profile, project, service and knowledge rows publicly.
- Do not put service-role keys or database credentials in frontend code.
- Use migrations under version control and back up the database before applying schema changes.
- Add `created_at` / `updated_at` consistently to mutable content tables when implementing the admin workflow.
- Do not delete lookup rows that are referenced by content; deactivate them instead.

## 7. Migration plan

| Phase | Work | Completion condition |
|---|---|---|
| 0 — Design | Review this schema and confirm database/provider | Approved schema and ownership |
| 1 — Provision | Create database and apply versioned migrations | All tables, constraints and indexes exist |
| 2 — Master data | Seed lookup tables and canonical technologies | No uncontrolled status/type/group values |
| 3 — Content import | Import profile, experience, education, credentials, projects, skills, services, links and interests | Row counts and source-to-target checks reconcile |
| 4 — Read integration | Add typed data-access layer and replace static reads incrementally | Existing pages render from database without content loss |
| 5 — Admin/write path | Add authenticated editing workflow and validation | Writes are role-protected and auditable |
| 6 — Verification | Test routes, empty states, sorting, filters, mobile layouts, access policies and build | No regression; public data is intentionally scoped |

## 8. Current-code observations and items to resolve

- `src/content.js` is the current content source of truth. `builds` and `skillItems` are derived arrays and should remain derived views or SQL queries, not duplicate persisted entities.
- `changes` duplicates information already present in experience, education and certifications. In the target model, either derive change records from those source tables or explicitly define them as a separate editorial timeline. Do not import duplicates without a product decision.
- Project `dates` currently contain null values. The UI currently displays “Not specified”; do not invent dates.
- Project stacks and proposed stacks must remain distinguishable. Proposed technology must never be shown as implemented technology.
- `knowledge` and `now` are currently empty. Their tables are included so future content has a defined structure.
- Service `deliverables` are currently empty. The child table is included but no deliverables should be fabricated.
- Contact currently exposes GitHub and LinkedIn. The schema supports email and website records, but those should only be seeded when approved for public display.
- The current app's route registry, theme, audience selector and UI behaviour are application configuration. Only navigation/page metadata is modelled here; visual tokens and interaction state should stay in frontend code unless there is a specific admin requirement.

## 9. Out of scope for this schema

This is a portfolio content model, not an operational ServiceNow clone or an incident-management database. The current source does not contain real incident, task, caller, assignment group, configuration item, location, SLA or service-request records. Those tables should not be invented or populated with fake operational data. If a genuine service-management module is later required, design it as a separate domain with its own verified requirements and master data.

---
**Design file owner:** Parthiv portfolio repository  
**Next implementation step:** Review and approve this schema, then create a versioned migration and import verified source content.