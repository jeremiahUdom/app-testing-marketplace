/*
  Warnings:

  - You are about to drop the `Feedback` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Feedback" DROP CONSTRAINT "Feedback_campaignId_fkey";

-- DropForeignKey
ALTER TABLE "Feedback" DROP CONSTRAINT "Feedback_userId_fkey";

-- DropTable
DROP TABLE "Feedback";

-- CreateTable
CREATE TABLE "CampaignFeedback" (
    "id" TEXT NOT NULL,
    "feedback" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,

    CONSTRAINT "CampaignFeedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CampaignFeedback_userId_idx" ON "CampaignFeedback"("userId");

-- CreateIndex
CREATE INDEX "CampaignFeedback_campaignId_idx" ON "CampaignFeedback"("campaignId");

-- AddForeignKey
ALTER TABLE "CampaignFeedback" ADD CONSTRAINT "CampaignFeedback_userId_fkey" FOREIGN KEY ("userId") REFERENCES "CampaignParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampaignFeedback" ADD CONSTRAINT "CampaignFeedback_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
