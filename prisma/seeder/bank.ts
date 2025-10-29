import { PrismaClient } from "../../app/generated/prisma";

const prisma = new PrismaClient();

const banks: Array<{ name: string; codename: string; officalUrl: string }> = [
  {
    name: "台新銀行",
    codename: "taishin",
    officalUrl: "https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/",
  },
  {
    name: "星展銀行",
    codename: "dbs",
    officalUrl: "https://www.dbs.com.tw/personal-zh/cards/dbs-credit-cards/default.page",
  },
  {
    name: "國泰世華",
    codename: "cathaybk",
    officalUrl: "https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/",
  },
  {
    name: "永豐銀行",
    codename: "sinopac",
    officalUrl: "https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/list.html",
  },
  {
    name: "台北富邦銀行",
    codename: "fubon",
    officalUrl: "https://www.fubon.com/banking/personal/credit_card/all_card/all_card.htm",
  },
  {
    name: "玉山銀行",
    codename: "esunbank",
    officalUrl: "https://www.esunbank.com/zh-tw/personal/credit-card/intro",
  },
  {
    name: "滙豐銀行",
    codename: "hsbc",
    officalUrl: "https://www.hsbc.com.tw/credit-cards/",
  },
  {
    name: "中國信託",
    codename: "ctbcbank",
    officalUrl:
      "https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index.html",
  },
  {
    name: "第一銀行",
    codename: "firstbank",
    officalUrl: "https://card.firstbank.com.tw/sites/card/touch/1565690685468",
  },
  {
    name: "遠東商銀",
    codename: "feib",
    officalUrl: "https://www.feib.com.tw/introduce/cardInfo",
  },
  {
    name: "台灣樂天",
    codename: "rakuten",
    officalUrl: "https://www.card.rakuten.com.tw/corp/product/",
  },
  {
    name: "美國運通",
    codename: "americanexpress",
    officalUrl: "https://www.americanexpress.com/zh-tw/credit-cards/all-cards/",
  },
  {
    name: "聯邦銀行",
    codename: "ubot",
    officalUrl: "https://card.ubot.com.tw/Card?category=%E7%86%B1%E9%96%80%E6%8E%A8%E8%96%A6",
  },
  {
    name: "元大銀行",
    codename: "yuantabank",
    officalUrl: "https://www.yuantabank.com.tw/bank/creditCard/creditCard/list.do",
  },
  {
    name: "兆豐銀行",
    codename: "megabank",
    officalUrl: "https://www.megabank.com.tw/personal/credit-card/card/overview",
  },
  {
    name: "華南銀行",
    codename: "hncb",
    officalUrl:
      "https://www.hncb.com.tw/wps/portal/HNCB/card/!ut/p/z1/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziDQw93T3cnQ18DQIsDAzMAk3M_UMtwoxCPY30w_EpMDI0148iSj8O4GhApH7cCqLwGx-uH4XPCrAPCJlRkBsaGmGQ6QgAkO1qlw!!/?1dmy&urile=wcm%3Apath%3A/wps/wcm/connect/hncb_v2/site_map/hncb/card/introduce/othercard/cards_overview",
  },
  {
    name: "新光銀行",
    codename: "skbank",
    officalUrl: "https://www.skbank.com.tw/CC-Creditcard",
  },
  {
    name: "合作金庫",
    codename: "tcb",
    officalUrl: "https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview",
  },
  {
    name: "彰化銀行",
    codename: "bankchb",
    officalUrl: "https://www.bankchb.com/frontend/mashup.jsp?funcId=f0f6e5d215",
  },
  {
    name: "上海銀行",
    codename: "scsb",
    officalUrl: "https://www.scsb.com.tw/content/card/card03.html",
  },
  {
    name: "渣打銀行",
    codename: "sc",
    officalUrl: "https://www.sc.com/tw/credit-cards/",
  },
  {
    name: "凱基銀行",
    codename: "kgibank",
    officalUrl: "https://www.kgibank.com.tw/zh-tw/personal/credit-card/list",
  },
  {
    name: "土地銀行",
    codename: "landbank",
    officalUrl: "https://www.landbank.com.tw/Category/Items/%E9%8A%80%E8%A1%8C%E5%8D%A1_",
  },
  {
    name: "臺灣銀行",
    codename: "bot",
    officalUrl: "https://ecard.bot.com.tw/Pages/Cards/P10.html",
  },
  {
    name: "台灣企銀",
    codename: "tbb",
    officalUrl: "https://www.tbb.com.tw/zh-tw/personal/cards/products/overview",
  },
  {
    name: "台中銀行",
    codename: "tcbbank",
    officalUrl: "https://www.tcbbank.com.tw/CreditCard/J_02.html",
  },
  {
    name: "安泰銀行",
    codename: "entiebank",
    officalUrl: "https://www.entiebank.com.tw/entie/1_3_1_2",
  },
  {
    name: "陽信銀行",
    codename: "sunnybank",
    officalUrl: "https://www.sunnybank.com.tw/net/Page/Smenu/125",
  },
  {
    name: "高雄銀行",
    codename: "bok",
    officalUrl: "https://www.bok.com.tw/credit-card",
  },
  {
    name: "王道銀行",
    codename: "obank",
    officalUrl: "https://www.o-bank.com/retail/debit/cobranded-card",
  },
];

async function main() {
  await prisma.$transaction(
    banks.map((bank) =>
      prisma.bank.upsert({
        where: { codename: bank.codename },
        update: {
          name: bank.name,
          officalUrl: bank.officalUrl,
        },
        create: bank,
      })
    )
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed bank data", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
