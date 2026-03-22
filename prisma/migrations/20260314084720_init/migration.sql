/*
  Warnings:

  - You are about to drop the column `locked_type` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "locked_type",
ALTER COLUMN "last_login" DROP NOT NULL;
