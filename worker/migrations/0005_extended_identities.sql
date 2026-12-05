CREATE TABLE signatures_next (
  token_hash TEXT PRIMARY KEY NOT NULL,
  identity TEXT CHECK (identity IN (
    'student', 'wmu_medical', 'wmu_nonmedical', 'domestic', 'overseas', 'other_student', 'public',
    'university_hospital_staff', 'healthcare_industry', 'custom'
  )),
  display_name TEXT CHECK (length(display_name) BETWEEN 1 AND 40),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  message TEXT CHECK (length(message) BETWEEN 1 AND 500),
  public_listing INTEGER NOT NULL DEFAULT 0 CHECK (public_listing IN (0, 1)),
  public_message INTEGER NOT NULL DEFAULT 0 CHECK (public_message IN (0, 1)),
  custom_identity TEXT CHECK (length(custom_identity) BETWEEN 1 AND 8),
  CHECK (identity IS NOT NULL OR (display_name IS NULL AND message IS NULL)),
  CHECK ((identity IS 'custom') = (custom_identity IS NOT NULL))
) WITHOUT ROWID;

INSERT INTO signatures_next (
  token_hash, identity, display_name, created_at, expires_at, message, public_listing, public_message
)
SELECT token_hash, identity, display_name, created_at, expires_at, message, public_listing, public_message
FROM signatures;

DROP TABLE signatures;
ALTER TABLE signatures_next RENAME TO signatures;

CREATE INDEX signatures_active_expiry ON signatures(expires_at) WHERE identity IS NOT NULL;
CREATE INDEX signatures_visible_recency ON signatures(created_at DESC, token_hash DESC)
WHERE identity IS NOT NULL AND (public_listing = 1 OR (public_message = 1 AND message IS NOT NULL));
