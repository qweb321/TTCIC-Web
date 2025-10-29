-- CreateTable
CREATE TABLE "public"."bank_informations" (
    "id" BIGSERIAL NOT NULL,
    "name" VARCHAR(10) NOT NULL,
    "codename" VARCHAR(20) NOT NULL,
    "officalUrl" TEXT NOT NULL,

    CONSTRAINT "bank_informations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."card_informations" (
    "id" BIGSERIAL NOT NULL,
    "bankId" BIGINT NOT NULL,
    "cardName" VARCHAR(50) NOT NULL,
    "cardOfficalUrl" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL,

    CONSTRAINT "card_informations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "bank_informations_name_key" ON "public"."bank_informations"("name");

-- CreateIndex
CREATE UNIQUE INDEX "bank_informations_codename_key" ON "public"."bank_informations"("codename");

-- CreateIndex
CREATE UNIQUE INDEX "card_informations_bankId_cardName_key" ON "public"."card_informations"("bankId", "cardName");

-- AddForeignKey
ALTER TABLE "public"."card_informations" ADD CONSTRAINT "card_informations_bankId_fkey" FOREIGN KEY ("bankId") REFERENCES "public"."bank_informations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
