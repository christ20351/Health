/*
  Warnings:

  - Added the required column `phone` to the `doctors` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "doctors" ADD COLUMN     "phone" TEXT NOT NULL;
