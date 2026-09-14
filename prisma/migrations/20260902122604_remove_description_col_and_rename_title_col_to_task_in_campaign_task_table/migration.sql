/*
  Warnings:

  - You are about to drop the column `description` on the `CampaignTask` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `CampaignTask` table. All the data in the column will be lost.
  - Added the required column `task` to the `CampaignTask` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CampaignTask" DROP COLUMN "description",
DROP COLUMN "title",
ADD COLUMN     "task" TEXT NOT NULL;
