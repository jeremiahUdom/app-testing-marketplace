/*
  Warnings:

  - You are about to drop the column `completed` on the `TaskSubmission` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "ParticipantTaskStatus" AS ENUM ('PENDING', 'COMPLETED', 'REJECTED');

-- DropForeignKey
ALTER TABLE "TaskSubmission" DROP CONSTRAINT "TaskSubmission_participantId_fkey";

-- DropForeignKey
ALTER TABLE "TaskSubmission" DROP CONSTRAINT "TaskSubmission_taskId_fkey";

-- AlterTable
ALTER TABLE "TaskSubmission" DROP COLUMN "completed";

-- CreateTable
CREATE TABLE "CampaignParticipantTask" (
    "id" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "status" "ParticipantTaskStatus" NOT NULL DEFAULT 'PENDING',
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CampaignParticipantTask_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CampaignParticipantTask_participantId_idx" ON "CampaignParticipantTask"("participantId");

-- CreateIndex
CREATE INDEX "CampaignParticipantTask_taskId_idx" ON "CampaignParticipantTask"("taskId");

-- CreateIndex
CREATE UNIQUE INDEX "CampaignParticipantTask_participantId_taskId_key" ON "CampaignParticipantTask"("participantId", "taskId");

-- AddForeignKey
ALTER TABLE "CampaignParticipantTask" ADD CONSTRAINT "CampaignParticipantTask_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "CampaignParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampaignParticipantTask" ADD CONSTRAINT "CampaignParticipantTask_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "CampaignTask"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskSubmission" ADD CONSTRAINT "TaskSubmission_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "CampaignTask"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskSubmission" ADD CONSTRAINT "TaskSubmission_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "CampaignParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
