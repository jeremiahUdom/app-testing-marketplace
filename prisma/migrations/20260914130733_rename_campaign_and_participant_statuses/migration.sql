/*
  Warnings:

  - The values [COMPLETED,EXPIRED] on the enum `CampaignStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [COMPLETED] on the enum `ParticipantStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [REJECTED] on the enum `ParticipantTaskStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "CampaignStatus_new" AS ENUM ('OPEN', 'FULL', 'CLOSED', 'CANCELLED');
ALTER TABLE "public"."Campaign" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Campaign" ALTER COLUMN "status" TYPE "CampaignStatus_new" USING ("status"::text::"CampaignStatus_new");
ALTER TYPE "CampaignStatus" RENAME TO "CampaignStatus_old";
ALTER TYPE "CampaignStatus_new" RENAME TO "CampaignStatus";
DROP TYPE "public"."CampaignStatus_old";
ALTER TABLE "Campaign" ALTER COLUMN "status" SET DEFAULT 'OPEN';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "ParticipantStatus_new" AS ENUM ('JOINED', 'SUBMITTED', 'APPROVED', 'REJECTED', 'EXPIRED', 'WITHDRAWN');
ALTER TABLE "public"."CampaignParticipant" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "CampaignParticipant" ALTER COLUMN "status" TYPE "ParticipantStatus_new" USING ("status"::text::"ParticipantStatus_new");
ALTER TYPE "ParticipantStatus" RENAME TO "ParticipantStatus_old";
ALTER TYPE "ParticipantStatus_new" RENAME TO "ParticipantStatus";
DROP TYPE "public"."ParticipantStatus_old";
ALTER TABLE "CampaignParticipant" ALTER COLUMN "status" SET DEFAULT 'JOINED';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "ParticipantTaskStatus_new" AS ENUM ('PENDING', 'COMPLETED');
ALTER TABLE "public"."CampaignParticipantTask" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "CampaignParticipantTask" ALTER COLUMN "status" TYPE "ParticipantTaskStatus_new" USING ("status"::text::"ParticipantTaskStatus_new");
ALTER TYPE "ParticipantTaskStatus" RENAME TO "ParticipantTaskStatus_old";
ALTER TYPE "ParticipantTaskStatus_new" RENAME TO "ParticipantTaskStatus";
DROP TYPE "public"."ParticipantTaskStatus_old";
ALTER TABLE "CampaignParticipantTask" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;
