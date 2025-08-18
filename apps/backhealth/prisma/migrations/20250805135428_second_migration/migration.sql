/*
  Warnings:

  - A unique constraint covering the columns `[adminId,name]` on the table `workspace` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "workspace_name_key";

-- CreateIndex
CREATE UNIQUE INDEX "workspace_adminId_name_key" ON "workspace"("adminId", "name");
