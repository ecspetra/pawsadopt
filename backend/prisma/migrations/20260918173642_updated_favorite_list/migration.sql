/*
  Warnings:

  - You are about to drop the `FavoriteList` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "FavoriteList" DROP CONSTRAINT "FavoriteList_animalId_fkey";

-- DropForeignKey
ALTER TABLE "FavoriteList" DROP CONSTRAINT "FavoriteList_userId_fkey";

-- DropTable
DROP TABLE "FavoriteList";

-- CreateTable
CREATE TABLE "FavoriteListItem" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "animalId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FavoriteListItem_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "FavoriteListItem" ADD CONSTRAINT "FavoriteListItem_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteListItem" ADD CONSTRAINT "FavoriteListItem_animalId_fkey" FOREIGN KEY ("animalId") REFERENCES "Animal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
