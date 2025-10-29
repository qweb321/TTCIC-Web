-- CreateEnum
CREATE TYPE "RewardType" AS ENUM ('cash', 'points', 'miles');

-- CreateEnum
CREATE TYPE "CardRewardKeywordType" AS ENUM ('merchant', 'category', 'keyword');

-- CreateTable
CREATE TABLE "public"."card_reward_informations" (
    "id" BIGSERIAL NOT NULL,
    "cardId" BIGINT NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "merchant" VARCHAR(100) NOT NULL,
    "rewardRate" DOUBLE PRECISION NOT NULL,
    "rewardType" "RewardType" NOT NULL,
    "expiryDate" TIMESTAMP(3),
    "isExpiringSoon" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "fetchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "payload" JSONB,

    CONSTRAINT "card_reward_informations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "card_reward_informations_cardId_category_merchant_key" ON "public"."card_reward_informations"("cardId", "category", "merchant");

-- AddForeignKey
ALTER TABLE "public"."card_reward_informations" ADD CONSTRAINT "card_reward_informations_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "public"."card_informations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable
CREATE TABLE "public"."card_reward_keywords" (
    "id" BIGSERIAL NOT NULL,
    "cardRewardId" BIGINT NOT NULL,
    "keyword" VARCHAR(100) NOT NULL,
    "keywordType" "CardRewardKeywordType" NOT NULL,
    "searchVector" tsvector GENERATED ALWAYS AS (to_tsvector('simple', COALESCE("keyword", ''))) STORED,

    CONSTRAINT "card_reward_keywords_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "card_reward_keywords_cardRewardId_keywordType_keyword_key" ON "public"."card_reward_keywords"("cardRewardId", "keywordType", "keyword");

-- CreateIndex
CREATE INDEX "card_reward_keywords_search_idx" ON "public"."card_reward_keywords" USING GIN ("searchVector");

-- CreateIndex
CREATE INDEX "card_reward_keywords_keyword_idx" ON "public"."card_reward_keywords"("keyword");

-- AddForeignKey
ALTER TABLE "public"."card_reward_keywords" ADD CONSTRAINT "card_reward_keywords_cardRewardId_fkey" FOREIGN KEY ("cardRewardId") REFERENCES "public"."card_reward_informations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
