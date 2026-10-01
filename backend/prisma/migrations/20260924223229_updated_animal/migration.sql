/*
  Warnings:

  - Added the required column `sex` to the `Animal` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AnimalSex" AS ENUM ('Male', 'Female');

-- AlterTable
ALTER TABLE "Animal" ADD COLUMN     "sex" "AnimalSex" NOT NULL;
