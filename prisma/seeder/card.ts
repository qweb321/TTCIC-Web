import { PrismaClient } from "../../app/generated/prisma";

const prisma = new PrismaClient();

const crawlerBaseUrl =
  process.env.CRAWLER_BASE_URL ?? "http://10.66.88.40:1108/api/v1/crawler";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type BankRecord = {
  id: bigint;
  codename: string;
  officalUrl: string;
};

type CardBody = {
  title?: string;
  url?: string;
};

type CardPage = {
  page_url?: string;
  cards?: CardBody[];
};

type CardSummary = {
  bank_code?: string;
  bank_name?: string;
  pages?: CardPage[];
};

async function requestCardListId(bank: BankRecord): Promise<string | null> {
  const response = await fetch(`${crawlerBaseUrl}/card-list`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      bank_code: bank.codename,
      url: bank.officalUrl,
    }),
  });

  if (!response.ok) {
    console.error(`Failed to fetch list id for bank ${bank.codename}: ${response.statusText}`);
    return null;
  }

  const payload = await response.json();
  const listId: unknown = payload?.data?.list_id ?? payload?.list_id;
  if (typeof listId !== "string" || !listId) {
    console.error(`Missing list_id in response for bank ${bank.codename}`, payload);
    return null;
  }

  return listId;
}

async function requestCardSummaries(listId: string): Promise<CardSummary> {
  const response = await fetch(`${crawlerBaseUrl}/card-list/${listId}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const responseBody = await response.text();
    console.error(
      `Failed to fetch card summaries for list ${listId}: ${response.status} ${response.statusText}`,
      responseBody
    );
    throw new Error(`Failed to fetch card summaries for list ${listId}`);
  }

  const payload = await response.json();
  const data = payload?.data;
  if (typeof data !== "object" || data === null) {
    throw new Error(`Unexpected card summary payload for list ${listId}`);
  }

  return data as CardSummary;
}

async function upsertCardsForBank(bank: BankRecord): Promise<void> {
  const listId = await requestCardListId(bank);
  if (!listId) {
    return;
  }

  let summary: CardSummary;
  try {
    await wait(5000);
    summary = await requestCardSummaries(listId);
  } catch (error) {
    console.error(error);
    return;
  }

  const validCards = (summary.pages ?? [])
    .flatMap((page) => page.cards ?? [])
    .filter(
      (card): card is CardBody & { title: string; url: string } =>
        typeof card.title === "string" &&
        card.title.trim().length > 0 &&
        typeof card.url === "string" &&
        card.url.trim().length > 0
    )
    .map((card) => ({
      title: card.title.trim(),
      url: card.url.trim(),
    }));

  if (!validCards.length) {
    console.warn(`No cards returned for bank ${bank.codename} (list: ${listId})`);
    return;
  }

  for (const card of validCards) {
    const cardName = card.title;
    const cardUrl = card.url;

    try {
      await prisma.card.upsert({
        where: {
          bankId_cardName: {
            bankId: bank.id,
            cardName,
          },
        },
        update: {
          cardOfficalUrl: cardUrl,
          status: true,
        },
        create: {
          bankId: bank.id,
          cardName,
          cardOfficalUrl: cardUrl,
          status: true,
        },
      });
    } catch (error) {
      console.error(`Upsert failed for bank ${bank.codename} card ${cardName}`, error);
    }
  }
}

async function main() {
  const banks = await prisma.bank.findMany({
    select: {
      id: true,
      codename: true,
      officalUrl: true,
    },
  });

  for (const bank of banks) {
    await upsertCardsForBank(bank);
  }
}

main()
  .catch((error) => {
    console.error("Failed to seed card data", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
