/*
  Warnings:

  - A unique constraint covering the columns `[name,sessionId]` on the table `City` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "City_name_key";

-- DropIndex
DROP INDEX "SearchHistory_searchedAt_idx";

-- AlterTable
ALTER TABLE "City" ADD COLUMN     "sessionId" TEXT NOT NULL DEFAULT 'default';

-- AlterTable
ALTER TABLE "SearchHistory" ADD COLUMN     "sessionId" TEXT NOT NULL DEFAULT 'default';

-- CreateIndex
CREATE INDEX "City_sessionId_idx" ON "City"("sessionId");

-- CreateIndex
CREATE UNIQUE INDEX "City_name_sessionId_key" ON "City"("name", "sessionId");

-- CreateIndex
CREATE INDEX "SearchHistory_sessionId_searchedAt_idx" ON "SearchHistory"("sessionId", "searchedAt");
