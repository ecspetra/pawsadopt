/*
  Warnings:

  - Added the required column `message` to the `AdoptionListItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userPhone` to the `AdoptionListItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AdoptionListItem" ADD COLUMN     "hasOtherPets" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "message" TEXT NOT NULL,
ADD COLUMN     "reviewNote" TEXT,
ADD COLUMN     "reviewedBy" TEXT,
ADD COLUMN     "userPhone" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "AdoptionListItem" ADD CONSTRAINT "AdoptionListItem_reviewedBy_fkey" FOREIGN KEY ("reviewedBy") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
