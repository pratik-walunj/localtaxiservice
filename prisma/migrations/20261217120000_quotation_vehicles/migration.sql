-- One quotation can now offer several vehicles, each with a quantity.

-- CreateTable
CREATE TABLE "QuotationVehicle" (
    "id" TEXT NOT NULL,
    "quotationId" TEXT NOT NULL,
    "vehicleCategoryId" TEXT,
    "name" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "imageUrl" TEXT,
    "imageRepresentative" BOOLEAN NOT NULL DEFAULT false,
    "features" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "QuotationVehicle_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "QuotationVehicle_quotationId_idx" ON "QuotationVehicle"("quotationId");

-- AddForeignKey
ALTER TABLE "QuotationVehicle" ADD CONSTRAINT "QuotationVehicle_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES "Quotation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuotationVehicle" ADD CONSTRAINT "QuotationVehicle_vehicleCategoryId_fkey" FOREIGN KEY ("vehicleCategoryId") REFERENCES "VehicleCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Keep the vehicle already on existing quotations.
INSERT INTO "QuotationVehicle" ("id", "quotationId", "vehicleCategoryId", "name", "quantity", "imageUrl", "imageRepresentative", "features", "sortOrder")
SELECT gen_random_uuid()::text, q."id", q."vehicleCategoryId", COALESCE(NULLIF(q."vehicleName", ''), vc."name"), 1,
       q."vehicleImageUrl", q."vehicleImageRepresentative", COALESCE(q."vehicleFeatures", ARRAY[]::TEXT[]), 0
FROM "Quotation" q
LEFT JOIN "VehicleCategory" vc ON vc."id" = q."vehicleCategoryId"
WHERE q."vehicleCategoryId" IS NOT NULL OR NULLIF(q."vehicleName", '') IS NOT NULL;

-- DropForeignKey
ALTER TABLE "Quotation" DROP CONSTRAINT "Quotation_vehicleCategoryId_fkey";

-- AlterTable
ALTER TABLE "Quotation" DROP COLUMN "vehicleCategoryId",
DROP COLUMN "vehicleFeatures",
DROP COLUMN "vehicleImageRepresentative",
DROP COLUMN "vehicleImageUrl";
