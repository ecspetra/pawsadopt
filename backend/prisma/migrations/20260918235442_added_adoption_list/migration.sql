/*
  Warnings:

  - A unique constraint covering the columns `[userId,animalId]` on the table `FavoriteListItem` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "AdoptionRequestStatus" AS ENUM ('Pending', 'Approved', 'Rejected');

-- CreateTable
CREATE TABLE "AdoptionListItem" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "animalId" TEXT NOT NULL,
    "status" "AdoptionRequestStatus" NOT NULL DEFAULT 'Pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdoptionListItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdoptionListItem_userId_animalId_key" ON "AdoptionListItem"("userId", "animalId");

-- CreateIndex
CREATE UNIQUE INDEX "FavoriteListItem_userId_animalId_key" ON "FavoriteListItem"("userId", "animalId");

-- AddForeignKey
ALTER TABLE "AdoptionListItem" ADD CONSTRAINT "AdoptionListItem_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdoptionListItem" ADD CONSTRAINT "AdoptionListItem_animalId_fkey" FOREIGN KEY ("animalId") REFERENCES "Animal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
