-- Role pasa de enum a tabla conservando el rol de cada usuario existente.
-- Una tabla "Role" crea también un tipo compuesto "Role": primero se aparta el enum.
ALTER TYPE "Role" RENAME TO "Role_old";

-- CreateTable
CREATE TABLE "Role" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Role_name_key" ON "Role"("name");

-- Roles base (deben coincidir con ROLES en src/shared/lib/permissions.ts)
INSERT INTO "Role" ("id", "name", "updatedAt") VALUES
    (gen_random_uuid()::text, 'ADMIN', CURRENT_TIMESTAMP),
    (gen_random_uuid()::text, 'STAFF', CURRENT_TIMESTAMP);

-- Rellenar roleId a partir de la columna enum antigua
ALTER TABLE "User" ADD COLUMN "roleId" TEXT;
UPDATE "User" u SET "roleId" = r."id" FROM "Role" r WHERE r."name" = u."role"::text;
ALTER TABLE "User" ALTER COLUMN "roleId" SET NOT NULL;
ALTER TABLE "User" DROP COLUMN "role";
DROP TYPE "Role_old";

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AlterTable
ALTER TABLE "Drink" ADD COLUMN "stock" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "Drink_stock_idx" ON "Drink"("stock");
