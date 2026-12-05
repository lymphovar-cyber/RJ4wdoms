ALTER TABLE signatures ADD COLUMN public_listing INTEGER NOT NULL DEFAULT 0 CHECK (public_listing IN (0, 1));

CREATE INDEX signatures_public_recency ON signatures(created_at DESC, token_hash DESC)
WHERE public_listing = 1 AND identity IS NOT NULL AND display_name IS NOT NULL;
