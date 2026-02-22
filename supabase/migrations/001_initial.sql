-- ============================================================
-- MIGRATION 001: Initial Schema
-- AI Automation Agency — Lead Management System
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable Row Level Security by default
ALTER DEFAULT PRIVILEGES REVOKE ALL ON TABLES FROM PUBLIC;

-- ============================================================
-- ENUM TYPES
-- ============================================================

CREATE TYPE lead_category AS ENUM ('A', 'B', 'C');
CREATE TYPE lead_status AS ENUM (
  'new',
  'analyzing',
  'analyzed',
  'offer_generated',
  'email_sent',
  'follow_up',
  'converted',
  'lost'
);
CREATE TYPE company_size AS ENUM ('1-10', '11-50', '51-200', '201-500', '500+');
CREATE TYPE urgency_level AS ENUM ('high', 'medium', 'low');

-- ============================================================
-- LEADS TABLE
-- ============================================================

CREATE TABLE leads (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Contact information
  first_name          TEXT NOT NULL,
  last_name           TEXT NOT NULL,
  email               TEXT NOT NULL,
  phone               TEXT,
  company             TEXT NOT NULL,
  website             TEXT,

  -- Business context
  industry            TEXT NOT NULL,
  company_size        company_size NOT NULL,
  annual_revenue      TEXT,

  -- Project details
  automation_goal     TEXT NOT NULL,
  current_pain_points TEXT NOT NULL,
  budget              TEXT,
  timeline            TEXT,

  -- AI Analysis
  category            lead_category,
  score               SMALLINT CHECK (score BETWEEN 0 AND 100),
  analysis_reasoning  TEXT,
  analysis_strengths  JSONB,        -- string[]
  analysis_concerns   JSONB,        -- string[]
  recommended_services JSONB,       -- string[]
  estimated_value     TEXT,
  urgency             urgency_level,
  follow_up_strategy  TEXT,

  -- Status and tracking
  status              lead_status NOT NULL DEFAULT 'new',
  pdf_url             TEXT,
  email_sent_at       TIMESTAMPTZ,

  -- Marketing attribution
  utm_source          TEXT,
  utm_medium          TEXT,
  utm_campaign        TEXT,

  -- Technical metadata
  ip_address          INET,
  user_agent          TEXT,

  -- Timestamps
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Indexes for common queries
CREATE INDEX idx_leads_email       ON leads(email);
CREATE INDEX idx_leads_status      ON leads(status);
CREATE INDEX idx_leads_category    ON leads(category);
CREATE INDEX idx_leads_created_at  ON leads(created_at DESC);
CREATE INDEX idx_leads_company     ON leads(company);

-- ============================================================
-- EMAIL LOG TABLE
-- ============================================================

CREATE TABLE email_logs (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id     UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  type        TEXT NOT NULL,           -- 'offer', 'follow_up_1', 'follow_up_2'
  subject     TEXT NOT NULL,
  recipient   TEXT NOT NULL,
  provider_id TEXT,                    -- Resend message ID
  status      TEXT NOT NULL DEFAULT 'sent',
  sent_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  metadata    JSONB
);

CREATE INDEX idx_email_logs_lead_id ON email_logs(lead_id);
CREATE INDEX idx_email_logs_sent_at ON email_logs(sent_at DESC);

-- ============================================================
-- FOLLOW-UP SEQUENCES TABLE
-- ============================================================

CREATE TABLE follow_up_sequences (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id         UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  step            SMALLINT NOT NULL DEFAULT 1,
  scheduled_at    TIMESTAMPTZ NOT NULL,
  executed_at     TIMESTAMPTZ,
  status          TEXT NOT NULL DEFAULT 'pending',  -- pending, sent, skipped
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_follow_up_lead_id      ON follow_up_sequences(lead_id);
CREATE INDEX idx_follow_up_scheduled_at ON follow_up_sequences(scheduled_at)
  WHERE status = 'pending';

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE leads              ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_logs         ENABLE ROW LEVEL SECURITY;
ALTER TABLE follow_up_sequences ENABLE ROW LEVEL SECURITY;

-- Service role has full access (used by backend API)
CREATE POLICY "service_role_all_leads"
  ON leads FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "service_role_all_email_logs"
  ON email_logs FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "service_role_all_follow_up"
  ON follow_up_sequences FOR ALL
  USING (auth.role() = 'service_role');

-- ============================================================
-- HELPER VIEW: LEAD DASHBOARD
-- ============================================================

CREATE VIEW lead_dashboard AS
SELECT
  l.id,
  l.first_name || ' ' || l.last_name AS full_name,
  l.email,
  l.company,
  l.industry,
  l.category,
  l.score,
  l.status,
  l.urgency,
  l.estimated_value,
  l.created_at,
  COUNT(e.id) AS emails_sent
FROM leads l
LEFT JOIN email_logs e ON e.lead_id = l.id
GROUP BY l.id
ORDER BY l.created_at DESC;

COMMENT ON TABLE leads               IS 'All captured leads with AI analysis';
COMMENT ON TABLE email_logs          IS 'Log of all emails sent per lead';
COMMENT ON TABLE follow_up_sequences IS 'Scheduled follow-up actions per lead';
