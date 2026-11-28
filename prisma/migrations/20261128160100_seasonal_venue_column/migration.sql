-- AlterTable
ALTER TABLE "SeasonalSet" ADD COLUMN "venueSlug" "SpaceSlug" NOT NULL DEFAULT 'GLASS_HOUSE';

-- CreateIndex
CREATE INDEX "SeasonalSet_venueSlug_idx" ON "SeasonalSet"("venueSlug");

-- Existing barn-named sets use The Barn, not Glass House.
UPDATE "SeasonalSet"
SET "venueSlug" = 'BARN'
WHERE lower("name") LIKE '%barn%';
