/*
  Warnings:

  - The values [CREDITS_REFUND] on the enum `ActivityType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ActivityType_new" AS ENUM ('CAMPAIGN_CREATED', 'CAMPAIGN_JOINED', 'CAMPAIGN_COMPLETED', 'CAMPAIGN_CANCELLED', 'TESTER_JOINED', 'TEST_COMPLETED', 'PARTICIPATION_APPROVED', 'PARTICIPATION_REJECTED', 'PARTICIPATION_WITHDRAWN', 'PARTICIPATION_EXPIRED', 'CREDITS_EARNED', 'CREDITS_REFUNDED', 'CREDITS_DEPOSITED', 'FEEDBACK_SUBMITTED', 'FEEDBACK_RECEIVED');
ALTER TABLE "UserActivity" ALTER COLUMN "type" TYPE "ActivityType_new" USING ("type"::text::"ActivityType_new");
ALTER TYPE "ActivityType" RENAME TO "ActivityType_old";
ALTER TYPE "ActivityType_new" RENAME TO "ActivityType";
DROP TYPE "public"."ActivityType_old";
COMMIT;

-- AlterTable
ALTER TABLE "UserActivity" ADD COLUMN     "creditTransactionId" TEXT;

-- CreateIndex
CREATE INDEX "UserActivity_creditTransactionId_idx" ON "UserActivity"("creditTransactionId");

-- AddForeignKey
ALTER TABLE "UserActivity" ADD CONSTRAINT "UserActivity_creditTransactionId_fkey" FOREIGN KEY ("creditTransactionId") REFERENCES "CreditTransaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;
