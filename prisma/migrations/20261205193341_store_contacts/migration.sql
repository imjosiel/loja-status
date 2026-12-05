-- CreateTable
CREATE TABLE "StoreContact" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT,
    "group" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "description" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isDefaultForOrders" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StoreContact_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "StoreContact_group_sortOrder_idx" ON "StoreContact"("group", "sortOrder");
