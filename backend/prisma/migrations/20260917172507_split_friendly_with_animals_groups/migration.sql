/*
  Warnings:

  - You are about to drop the column `friendlyWith` on the `Animal` table. All the data in the column will be lost.
  - You are about to drop the column `isFriendlyWithChildren` on the `Animal` table. All the data in the column will be lost.
  - You are about to drop the column `isFriendlyWithPeople` on the `Animal` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "FriendlyGroup" AS ENUM ('People', 'Children');

-- AlterTable
ALTER TABLE "Animal" DROP COLUMN "friendlyWith",
DROP COLUMN "isFriendlyWithChildren",
DROP COLUMN "isFriendlyWithPeople",
ADD COLUMN     "friendlyWithAnimals" "AnimalType"[] DEFAULT ARRAY[]::"AnimalType"[],
ADD COLUMN     "friendlyWithGroups" "FriendlyGroup"[] DEFAULT ARRAY[]::"FriendlyGroup"[];
