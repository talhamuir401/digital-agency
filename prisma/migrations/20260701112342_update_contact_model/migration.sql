/*
  Warnings:

  - Added the required column `updatedAt` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Made the column `service` on table `contact` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX `Contact_email_key` ON `contact`;

-- AlterTable
ALTER TABLE `contact` ADD COLUMN `status` ENUM('PENDING', 'CONTACTED', 'IN_PROGRESS', 'COMPLETED', 'CLOSED') NOT NULL DEFAULT 'PENDING',
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `service` VARCHAR(191) NOT NULL;
