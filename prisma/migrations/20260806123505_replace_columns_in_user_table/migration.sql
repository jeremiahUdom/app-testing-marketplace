/*
  Warnings:

  - You are about to drop the column `appLink` on the `Campaign` table. All the data in the column will be lost.
  - You are about to drop the column `deadline` on the `Campaign` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Campaign` table. All the data in the column will be lost.
  - Added the required column `appName` to the `Campaign` table without a default value. This is not possible if the table is not empty.
  - Added the required column `googlePlayTestLink` to the `Campaign` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Campaign" DROP COLUMN "appLink",
DROP COLUMN "deadline",
DROP COLUMN "title",
ADD COLUMN     "appName" TEXT NOT NULL,
ADD COLUMN     "googlePlayTestLink" TEXT NOT NULL;
