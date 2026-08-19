-- ---------------------------------------------------------------------------
-- Sri Lalitha Sahasranama Parayana Mahotsavam - registration schema
-- Applied automatically on server boot (idempotent).
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS registrations (
  id                       BIGSERIAL PRIMARY KEY,
  registration_id          TEXT        NOT NULL UNIQUE,
  full_name                TEXT        NOT NULL,
  trust_name               TEXT,
  member_reference         TEXT,
  mobile                   VARCHAR(15) NOT NULL,
  event_date               DATE        NOT NULL,
  sitting_preference       TEXT        NOT NULL,
  language                 TEXT        NOT NULL,
  id_reference             TEXT,
  attendance_confirmation  TEXT        NOT NULL,
  participants             INTEGER     NOT NULL DEFAULT 1 CHECK (participants >= 1),
  remarks                  TEXT,
  consent                  BOOLEAN     NOT NULL DEFAULT FALSE,
  status                   TEXT        NOT NULL DEFAULT 'confirmed',
  source                   TEXT        NOT NULL DEFAULT 'web',
  ip_hash                  TEXT,       -- sha256(ip + salt); raw IP is never stored
  user_agent               TEXT,
  created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Sequence backing the human friendly registration id (LSP-2026-0001).
CREATE SEQUENCE IF NOT EXISTS registration_number_seq START WITH 1 INCREMENT BY 1;

CREATE INDEX IF NOT EXISTS idx_registrations_mobile      ON registrations (mobile);
CREATE INDEX IF NOT EXISTS idx_registrations_event_date  ON registrations (event_date);
CREATE INDEX IF NOT EXISTS idx_registrations_created_at  ON registrations (created_at DESC);

-- One registration per mobile per event date (only enforced when the server is
-- started with BLOCK_DUPLICATE_MOBILE=true, which is the default).
CREATE UNIQUE INDEX IF NOT EXISTS uniq_registration_mobile_date
  ON registrations (mobile, event_date);

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_registrations_updated_at ON registrations;
CREATE TRIGGER trg_registrations_updated_at
  BEFORE UPDATE ON registrations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
