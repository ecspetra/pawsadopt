/*
  Warnings:

  - Added the required column `dateOfIntake` to the `Animal` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AdoptionStatus" AS ENUM ('Available', 'Pending', 'Adopted');

-- AlterTable: add as nullable first, existing rows can't get a real value from nowhere
ALTER TABLE "Animal" ADD COLUMN     "dateOfIntake" TIMESTAMP(3);

-- Backfill existing rows: no real intake date was ever recorded for them, createdAt is the closest we have
UPDATE "Animal" SET "dateOfIntake" = "createdAt" WHERE "dateOfIntake" IS NULL;

-- Now that every row has a value, enforce NOT NULL going forward
ALTER TABLE "Animal" ALTER COLUMN "dateOfIntake" SET NOT NULL;
