CREATE TABLE signatures_next (
  token_hash TEXT PRIMARY KEY NOT NULL,
  identity TEXT CHECK (identity IN ('student', 'wmu_medical', 'wmu_nonmedical', 'domestic', 'overseas', 'other_student', 'public')),
  display_name TEXT CHECK (length(display_name) BETWEEN 1 AND 40),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  message TEXT CHECK (length(message) BETWEEN 1 AND 500),
  CHECK (identity IS NOT NULL OR (display_name IS NULL AND message IS NULL))
) WITHOUT ROWID;

INSERT INTO signatures_next (token_hash, identity, display_name, created_at, expires_at)
SELECT token_hash, identity, display_name, created_at, expires_at FROM signatures;

DROP TABLE signatures;
ALTER TABLE signatures_next RENAME TO signatures;
CREATE INDEX signatures_active_expiry ON signatures(expires_at) WHERE identity IS NOT NULL;
