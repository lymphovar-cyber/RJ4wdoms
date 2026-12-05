ALTER TABLE signatures ADD COLUMN public_message INTEGER NOT NULL DEFAULT 0 CHECK (public_message IN (0, 1));

DROP INDEX signatures_public_recency;
CREATE INDEX signatures_visible_recency ON signatures(created_at DESC, token_hash DESC)
WHERE identity IS NOT NULL AND (public_listing = 1 OR (public_message = 1 AND message IS NOT NULL));
