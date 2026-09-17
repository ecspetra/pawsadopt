/*
  Warnings:

  - You are about to drop the `Cat` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "AnimalType" AS ENUM ('Cat', 'Dog', 'Hamster', 'Mouse', 'Rabbit', 'Bird', 'Fish', 'Reptile');

-- DropForeignKey
ALTER TABLE "Cat" DROP CONSTRAINT "Cat_createdBy_fkey";

-- DropForeignKey
ALTER TABLE "FavoriteListItem" DROP CONSTRAINT "FavoriteListItem_catId_fkey";

-- DropTable
DROP TABLE "Cat";

-- CreateTable
CREATE TABLE "Animal" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "type" "AnimalType" NOT NULL,
    "color" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "preferableFood" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "friendlyWith" "FriendlyWith"[] DEFAULT ARRAY[]::"FriendlyWith"[],
    "description" TEXT NOT NULL,
    "isNeuteredOrSprayed" BOOLEAN NOT NULL DEFAULT false,
    "isPlayfull" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Animal_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Animal" ADD CONSTRAINT "Animal_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteListItem" ADD CONSTRAINT "FavoriteListItem_catId_fkey" FOREIGN KEY ("catId") REFERENCES "Animal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
