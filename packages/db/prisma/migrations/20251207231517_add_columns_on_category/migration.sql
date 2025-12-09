-- CreateEnum
CREATE TYPE "TransactionType" AS ENUM ('INCOME', 'EXPENSE');

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "budget" DOUBLE PRECISION,
ADD COLUMN     "color" TEXT,
ADD COLUMN     "type" "TransactionType" NOT NULL DEFAULT 'EXPENSE';

-- AlterTable
ALTER TABLE "Expense" ADD COLUMN     "type" "TransactionType" NOT NULL DEFAULT 'EXPENSE';
