/*
  Warnings:

  - You are about to drop the column `campaignParticipantId` on the `Feedback` table. All the data in the column will be lost.
  - Added the required column `campaignId` to the `Feedback` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Feedback` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Feedback" DROP CONSTRAINT "Feedback_campaignParticipantId_fkey";

-- DropIndex
DROP INDEX "Feedback_campaignParticipantId_idx";

-- AlterTable
ALTER TABLE "Feedback" DROP COLUMN "campaignParticipantId",
ADD COLUMN     "campaignId" TEXT NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Feedback_userId_idx" ON "Feedback"("userId");

-- CreateIndex
CREATE INDEX "Feedback_campaignId_idx" ON "Feedback"("campaignId");

-- AddForeignKey
ALTER TABLE "Feedback" ADD CONSTRAINT "Feedback_userId_fkey" FOREIGN KEY ("userId") REFERENCES "CampaignParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feedback" ADD CONSTRAINT "Feedback_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
