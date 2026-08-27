/*
  Warnings:

  - You are about to drop the column `participationId` on the `UserActivity` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "UserActivity" DROP CONSTRAINT "UserActivity_participationId_fkey";

-- AlterTable
ALTER TABLE "UserActivity" DROP COLUMN "participationId",
ADD COLUMN     "actorId" TEXT;

-- CreateIndex
CREATE INDEX "UserActivity_campaignId_idx" ON "UserActivity"("campaignId");

-- CreateIndex
CREATE INDEX "UserActivity_actorId_idx" ON "UserActivity"("actorId");

-- AddForeignKey
ALTER TABLE "UserActivity" ADD CONSTRAINT "UserActivity_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "CampaignParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
