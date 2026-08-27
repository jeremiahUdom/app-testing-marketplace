/*
  Warnings:

  - The values [FEEDBACK_SUBMITTED] on the enum `ParticipantStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [CREATE_CAMPAIGN,TESTER_REWARD,CAMPAIGN_REFUND] on the enum `TransactionType` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `testingDuration` to the `Campaign` table without a default value. This is not possible if the table is not empty.
  - Added the required column `testDeadline` to the `CampaignParticipant` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ActivityType" AS ENUM ('CAMPAIGN_CREATED', 'CAMPAIGN_JOINED', 'CAMPAIGN_COMPLETED', 'CAMPAIGN_CANCELLED', 'TESTER_JOINED', 'TEST_COMPLETED', 'PARTICIPATION_APPROVED', 'PARTICIPATION_REJECTED', 'PARTICIPATION_WITHDRAWN', 'PARTICIPATION_EXPIRED', 'CREDITS_EARNED', 'CREDITS_REFUND', 'FEEDBACK_SUBMITTED', 'FEEDBACK_RECEIVED');

-- AlterEnum
ALTER TYPE "CampaignStatus" ADD VALUE 'EXPIRED';

-- AlterEnum
BEGIN;
CREATE TYPE "ParticipantStatus_new" AS ENUM ('JOINED', 'COMPLETED', 'APPROVED', 'REJECTED', 'EXPIRED', 'WITHDRAWN');
ALTER TABLE "public"."CampaignParticipant" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "CampaignParticipant" ALTER COLUMN "status" TYPE "ParticipantStatus_new" USING ("status"::text::"ParticipantStatus_new");
ALTER TYPE "ParticipantStatus" RENAME TO "ParticipantStatus_old";
ALTER TYPE "ParticipantStatus_new" RENAME TO "ParticipantStatus";
DROP TYPE "public"."ParticipantStatus_old";
ALTER TABLE "CampaignParticipant" ALTER COLUMN "status" SET DEFAULT 'JOINED';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "TransactionType_new" AS ENUM ('CREDIT_DEBIT', 'CREDIT_REWARD', 'CREDIT_REFUND');
ALTER TABLE "CreditTransaction" ALTER COLUMN "type" TYPE "TransactionType_new" USING ("type"::text::"TransactionType_new");
ALTER TYPE "TransactionType" RENAME TO "TransactionType_old";
ALTER TYPE "TransactionType_new" RENAME TO "TransactionType";
DROP TYPE "public"."TransactionType_old";
COMMIT;

-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN     "testingDuration" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "CampaignParticipant" ADD COLUMN     "approvedAt" TIMESTAMP(3),
ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "rejectedAt" TIMESTAMP(3),
ADD COLUMN     "testDeadline" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "UserActivity" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "ActivityType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "campaignId" TEXT,
    "participationId" TEXT,
    "metadata" JSONB,

    CONSTRAINT "UserActivity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserActivity_userId_createdAt_idx" ON "UserActivity"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "UserActivity" ADD CONSTRAINT "UserActivity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserActivity" ADD CONSTRAINT "UserActivity_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserActivity" ADD CONSTRAINT "UserActivity_participationId_fkey" FOREIGN KEY ("participationId") REFERENCES "CampaignParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
