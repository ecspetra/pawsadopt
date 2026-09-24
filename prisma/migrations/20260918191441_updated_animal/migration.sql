/*
  Warnings:

  - Changed the type of `location` on the `Animal` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "AdoptionLocation" AS ENUM ('Downtown Shelter', 'Westside Rescue', 'North Valley Center', 'Eastside Animal Center', 'Riverside Shelter', 'Greenfield Rescue', 'Lakeside Animal Center', 'Hillside Shelter', 'Sunset Rescue', 'Maplewood Animal Center', 'Parkview Shelter', 'Cedar Grove Rescue', 'Harbor Side Shelter', 'Meadowbrook Center', 'Oakwood Animal Rescue');

-- AlterTable
ALTER TABLE "Animal" DROP COLUMN "location",
ADD COLUMN     "location" "AdoptionLocation" NOT NULL;
