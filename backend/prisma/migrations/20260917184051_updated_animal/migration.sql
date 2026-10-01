/*
  Warnings:

  - You are about to drop the column `isPlayfull` on the `Animal` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Animal" DROP COLUMN "isPlayfull",
ADD COLUMN     "isPlayful" BOOLEAN NOT NULL DEFAULT false;
