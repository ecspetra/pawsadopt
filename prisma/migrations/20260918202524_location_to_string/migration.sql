/*
  Warnings:

  - Changed the type of `location` on the `Animal` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable: convert in place instead of drop+recreate, existing values are preserved via the enum-to-text cast
ALTER TABLE "Animal" ALTER COLUMN "location" TYPE TEXT USING "location"::text;

-- DropEnum
DROP TYPE "AdoptionLocation";
