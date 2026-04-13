-- Persist replay-stable runtime lineage alongside each performance.
ALTER TABLE "Performance"
ADD COLUMN "lineage" JSONB;
