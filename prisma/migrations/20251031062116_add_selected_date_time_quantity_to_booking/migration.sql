-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "quantity" INTEGER DEFAULT 1,
ADD COLUMN     "selectedDate" TEXT,
ADD COLUMN     "selectedTime" TEXT;
