/*
  Warnings:

  - The `testInstructions` column on the `Campaign` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Campaign" DROP COLUMN "testInstructions",
ADD COLUMN     "testInstructions" TEXT[] DEFAULT ARRAY[]::TEXT[];
