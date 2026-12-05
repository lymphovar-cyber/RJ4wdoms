CREATE TABLE signatures (
  token_hash TEXT PRIMARY KEY NOT NULL,
  identity TEXT CHECK (identity IN ('student', 'overseas', 'domestic')),
  display_name TEXT CHECK (length(display_name) BETWEEN 1 AND 40),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  CHECK (identity IS NOT NULL OR display_name IS NULL)
) WITHOUT ROWID;

CREATE INDEX signatures_active_expiry ON signatures(expires_at) WHERE identity IS NOT NULL;
