/*
  Warnings:

  - The `friendlyWith` column on the `Animal` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `catId` on the `FavoriteListItem` table. All the data in the column will be lost.
  - Added the required column `animalId` to the `FavoriteListItem` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FavoriteListItem" DROP CONSTRAINT "FavoriteListItem_catId_fkey";

-- AlterTable
ALTER TABLE "Animal" ADD COLUMN     "isFriendlyWithChildren" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isFriendlyWithPeople" BOOLEAN NOT NULL DEFAULT false,
DROP COLUMN "friendlyWith",
ADD COLUMN     "friendlyWith" "AnimalType"[] DEFAULT ARRAY[]::"AnimalType"[];

-- AlterTable
ALTER TABLE "FavoriteListItem" DROP COLUMN "catId",
ADD COLUMN     "animalId" TEXT NOT NULL;

-- DropEnum
DROP TYPE "FriendlyWith";

-- AddForeignKey
ALTER TABLE "FavoriteListItem" ADD CONSTRAINT "FavoriteListItem_animalId_fkey" FOREIGN KEY ("animalId") REFERENCES "Animal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
