/*
  Warnings:

  - Added the required column `userAddress` to the `AdoptionListItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userEmail` to the `AdoptionListItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userFirstName` to the `AdoptionListItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userLastName` to the `AdoptionListItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AdoptionListItem" ADD COLUMN     "userAddress" TEXT NOT NULL,
ADD COLUMN     "userEmail" TEXT NOT NULL,
ADD COLUMN     "userFirstName" TEXT NOT NULL,
ADD COLUMN     "userLastName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "firstName" DROP DEFAULT,
ALTER COLUMN "lastName" DROP DEFAULT;
