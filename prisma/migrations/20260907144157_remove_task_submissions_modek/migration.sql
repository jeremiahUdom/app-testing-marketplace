/*
  Warnings:

  - You are about to drop the column `screenshotUrl` on the `Feedback` table. All the data in the column will be lost.
  - You are about to drop the `TaskSubmission` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "TaskSubmission" DROP CONSTRAINT "TaskSubmission_participantId_fkey";

-- DropForeignKey
ALTER TABLE "TaskSubmission" DROP CONSTRAINT "TaskSubmission_taskId_fkey";

-- AlterTable
ALTER TABLE "Feedback" DROP COLUMN "screenshotUrl";

-- DropTable
DROP TABLE "TaskSubmission";
