/*
  Warnings:

  - The values [Request Submitted] on the enum `AdoptionStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AdoptionStatus_new" AS ENUM ('Available', 'Pending', 'Adopted', 'Rejected');
ALTER TABLE "public"."Animal" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Animal" ALTER COLUMN "status" TYPE "AdoptionStatus_new" USING ("status"::text::"AdoptionStatus_new");
ALTER TYPE "AdoptionStatus" RENAME TO "AdoptionStatus_old";
ALTER TYPE "AdoptionStatus_new" RENAME TO "AdoptionStatus";
DROP TYPE "public"."AdoptionStatus_old";
ALTER TABLE "Animal" ALTER COLUMN "status" SET DEFAULT 'Available';
COMMIT;
