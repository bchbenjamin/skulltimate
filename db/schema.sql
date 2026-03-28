-- ============================================================
-- MEMORIZE — Neon PostgreSQL Schema
-- Algorithm: FSRS v6 Three-Component Model
--
-- CITATION [C4]: Ye, J. (2023). FSRS algorithm — ACM KDD 2023.
-- CITATION [C6]: Karpicke & Roediger (2008). Retrieval-based learning.
--
-- Tables: users, topics, review_logs, calibrations
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- Users
-- ============================================================
CREATE TABLE users (
  id                        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email                     TEXT UNIQUE NOT NULL,
  password_hash             TEXT NOT NULL,
  -- Cognitive Fingerprint (Calibration) — [C6]
  declarative_speed_factor  FLOAT DEFAULT 1.0,  -- >1.0 = slower forgetter
  analytical_speed_factor   FLOAT DEFAULT 1.0,
  -- Settings
  target_retention          FLOAT DEFAULT 0.9,  -- Default 90% retention target
  theme                     TEXT DEFAULT 'system' CHECK (theme IN ('light', 'dark', 'system')),
  notifications_enabled     BOOLEAN DEFAULT true,
  telegram_chat_id          TEXT,
  created_at                TIMESTAMPTZ DEFAULT now(),
  updated_at                TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Topics — Core FSRS state variables per topic
-- [C4] Three-component model: R (retrievability), S (stability), D (difficulty)
-- ============================================================
CREATE TABLE topics (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT,
  subject_type    TEXT CHECK (subject_type IN ('Declarative', 'Analytical')) NOT NULL,
  -- FSRS State Variables [C4]
  stability       FLOAT DEFAULT 1.0,           -- S: days until R drops to 90%
  difficulty      FLOAT DEFAULT 5.0,           -- D: 1–10 inherent complexity
  retrievability  FLOAT DEFAULT 1.0,           -- R: current recall probability (0–1)
  mss             FLOAT GENERATED ALWAYS AS (ROUND(retrievability * 100)) STORED, -- MSS display score
  last_reviewed   TIMESTAMPTZ DEFAULT now(),
  next_review     TIMESTAMPTZ DEFAULT now(),
  review_count    INT DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now(),
  tags            TEXT[] DEFAULT '{}'
);

-- ============================================================
-- Review Logs — Every revision event for analytics
-- [C4] Stores before/after FSRS state for tracking memory evolution
-- ============================================================
CREATE TABLE review_logs (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  topic_id      UUID REFERENCES topics(id) ON DELETE CASCADE,
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  rating        INT CHECK (rating BETWEEN 1 AND 4) NOT NULL, -- 1=Again 2=Hard 3=Good 4=Easy
  s_before      FLOAT,
  d_before      FLOAT,
  r_before      FLOAT,
  s_after       FLOAT,
  d_after       FLOAT,
  r_after       FLOAT,
  elapsed_days  FLOAT,
  reviewed_at   TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Calibrations — Cognitive Fingerprint sessions
-- [C6] Karpicke & Roediger (2008): retrieval effort differs by knowledge type
-- ============================================================
CREATE TABLE calibrations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  subject_type    TEXT NOT NULL,
  recall_time_ms  INT NOT NULL,     -- Time taken to recall in ms
  baseline_ms     INT NOT NULL,     -- Population baseline for that type
  speed_factor    FLOAT NOT NULL,   -- recall_time_ms / baseline_ms
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Indexes for performance
-- ============================================================
CREATE INDEX idx_topics_user_id ON topics(user_id);
CREATE INDEX idx_topics_next_review ON topics(next_review);
CREATE INDEX idx_topics_mss ON topics(mss);
CREATE INDEX idx_review_logs_topic_id ON review_logs(topic_id);
CREATE INDEX idx_review_logs_reviewed_at ON review_logs(reviewed_at);
CREATE INDEX idx_calibrations_user_id ON calibrations(user_id);
