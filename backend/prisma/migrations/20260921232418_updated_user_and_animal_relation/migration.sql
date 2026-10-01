-- DropForeignKey
ALTER TABLE "Animal" DROP CONSTRAINT "Animal_createdBy_fkey";

-- AlterTable
ALTER TABLE "Animal" ALTER COLUMN "createdBy" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Animal" ADD CONSTRAINT "Animal_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
