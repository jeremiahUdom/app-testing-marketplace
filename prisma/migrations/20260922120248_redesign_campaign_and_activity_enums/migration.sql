/*
  Warnings:

  - The values [CAMPAIGN_JOINED,CAMPAIGN_COMPLETED,CAMPAIGN_CANCELLED,TEST_COMPLETED,PARTICIPATION_REJECTED] on the enum `ActivityType` will be removed. If these variants are still used in the database, this will fail.
  - The values [FULL,CANCELLED] on the enum `CampaignStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [REJECTED] on the enum `ParticipantStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ActivityType_new" AS ENUM ('CAMPAIGN_CREATED', 'CAMPAIGN_CLOSED', 'TESTER_JOINED', 'PARTICIPATION_SUBMITTED', 'PARTICIPATION_APPROVED', 'PARTICIPATION_WITHDRAWN', 'PARTICIPATION_EXPIRED', 'CREDITS_EARNED', 'CREDITS_REFUNDED', 'CREDITS_DEPOSITED', 'FEEDBACK_SUBMITTED', 'FEEDBACK_RECEIVED');
ALTER TABLE "UserActivity" ALTER COLUMN "type" TYPE "ActivityType_new" USING ("type"::text::"ActivityType_new");
ALTER TYPE "ActivityType" RENAME TO "ActivityType_old";
ALTER TYPE "ActivityType_new" RENAME TO "ActivityType";
DROP TYPE "public"."ActivityType_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "CampaignStatus_new" AS ENUM ('OPEN', 'CLOSED');
ALTER TABLE "public"."Campaign" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Campaign" ALTER COLUMN "status" TYPE "CampaignStatus_new" USING ("status"::text::"CampaignStatus_new");
ALTER TYPE "CampaignStatus" RENAME TO "CampaignStatus_old";
ALTER TYPE "CampaignStatus_new" RENAME TO "CampaignStatus";
DROP TYPE "public"."CampaignStatus_old";
ALTER TABLE "Campaign" ALTER COLUMN "status" SET DEFAULT 'OPEN';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "ParticipantStatus_new" AS ENUM ('JOINED', 'SUBMITTED', 'APPROVED', 'EXPIRED', 'WITHDRAWN');
ALTER TABLE "public"."CampaignParticipant" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "CampaignParticipant" ALTER COLUMN "status" TYPE "ParticipantStatus_new" USING ("status"::text::"ParticipantStatus_new");
ALTER TYPE "ParticipantStatus" RENAME TO "ParticipantStatus_old";
ALTER TYPE "ParticipantStatus_new" RENAME TO "ParticipantStatus";
DROP TYPE "public"."ParticipantStatus_old";
ALTER TABLE "CampaignParticipant" ALTER COLUMN "status" SET DEFAULT 'JOINED';
COMMIT;

-- AlterTable
ALTER TABLE "CreditTransaction" ADD COLUMN     "campaignId" TEXT;

-- AddForeignKey
ALTER TABLE "CreditTransaction" ADD CONSTRAINT "CreditTransaction_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE SET NULL ON UPDATE CASCADE;
