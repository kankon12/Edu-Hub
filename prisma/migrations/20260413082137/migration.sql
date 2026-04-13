/*
  Warnings:

  - You are about to drop the column `emailVerifide` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "emailVerifide",
ADD COLUMN     "emailVerified" BOOLEAN NOT NULL DEFAULT true;
