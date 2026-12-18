-- AlterTable
ALTER TABLE "Quotation" ADD COLUMN     "vehicleCategoryId" TEXT,
ADD COLUMN     "vehicleFeatures" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "vehicleImageRepresentative" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "vehicleImageUrl" TEXT;

-- AddForeignKey
ALTER TABLE "Quotation" ADD CONSTRAINT "Quotation_vehicleCategoryId_fkey" FOREIGN KEY ("vehicleCategoryId") REFERENCES "VehicleCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
