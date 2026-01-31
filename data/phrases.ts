export type Category = "dining" | "transport" | "shopping";

export interface Phrase {
  id: string;
  category: Category;
  zh: string;
  ja: string;
  romaji: string;
  note?: string;
  expandContent?: string;
}

export const phrases: Phrase[] = [
  // Dining - 8
  {
    id: "d1",
    category: "dining",
    zh: "請給我菜單。",
    ja: "メニューをください。",
    romaji: "Menyū o kudasai.",
    note: "餐廳點餐",
    expandContent: "進店後可對店員說。也可說「メニューを見せてください」（請讓我看菜單）。",
  },
  {
    id: "d2",
    category: "dining",
    zh: "我要點這個。",
    ja: "これを注文します。",
    romaji: "Kore o chūmon shimasu.",
    note: "點餐",
    expandContent: "手指菜單上的品項說即可。",
  },
  {
    id: "d3",
    category: "dining",
    zh: "請給我水。",
    ja: "お水をください。",
    romaji: "Omizu o kudasai.",
    note: "要水",
  },
  {
    id: "d4",
    category: "dining",
    zh: "請問有素食嗎？",
    ja: "ベジタリアン料理はありますか。",
    romaji: "Bejitarian ryōri wa arimasu ka.",
    note: "詢問素食",
    expandContent: "部分餐廳可能選擇較少，可先查詢或事先告知。",
  },
  {
    id: "d5",
    category: "dining",
    zh: "請結帳。",
    ja: "お会計お願いします。",
    romaji: "O-kaikei onegai shimasu.",
    note: "結帳",
  },
  {
    id: "d6",
    category: "dining",
    zh: "可以分開付嗎？",
    ja: "別々に払えますか。",
    romaji: "Betsubetsu ni haraemasu ka.",
    note: "分開付款",
  },
  {
    id: "d7",
    category: "dining",
    zh: "這個不要辣。",
    ja: "辛くしないでください。",
    romaji: "Karaku shinaide kudasai.",
    note: "口味調整",
  },
  {
    id: "d8",
    category: "dining",
    zh: "很好吃，謝謝。",
    ja: "とても美味しかったです。ありがとうございました。",
    romaji: "Totemo oishikatta desu. Arigatō gozaimashita.",
    note: "用餐後道謝",
  },
  // Transport - 8
  {
    id: "t1",
    category: "transport",
    zh: "請問往東京的月台在哪裡？",
    ja: "東京行きのホームはどこですか。",
    romaji: "Tōkyō-yuki no hōmu wa doko desu ka.",
    note: "詢問月台",
    expandContent: "「ホーム」即月台；也可說「〇〇行き」（往〇〇）。",
  },
  {
    id: "t2",
    category: "transport",
    zh: "這班車到京都嗎？",
    ja: "この電車は京都に行きますか。",
    romaji: "Kono densha wa Kyōto ni ikimasu ka.",
    note: "確認列車",
  },
  {
    id: "t3",
    category: "transport",
    zh: "請給我一張到新宿的票。",
    ja: "新宿まで一枚お願いします。",
    romaji: "Shinjuku made ichimai onegai shimasu.",
    note: "買票",
  },
  {
    id: "t4",
    category: "transport",
    zh: "請問洗手間在哪裡？",
    ja: "トイレはどこですか。",
    romaji: "Toire wa doko desu ka.",
    note: "車站內詢問",
  },
  {
    id: "t5",
    category: "transport",
    zh: "我要下車。",
    ja: "降ります。",
    romaji: "Orimasu.",
    note: "下車時",
    expandContent: "在擁擠車廂中要下車時可說「すみません、降ります」（不好意思，我要下車）。",
  },
  {
    id: "t6",
    category: "transport",
    zh: "這張卡可以搭地鐵嗎？",
    ja: "このカードで地下鉄に乗れますか。",
    romaji: "Kono kādo de chikatetsu ni noremasu ka.",
    note: "IC 卡",
  },
  {
    id: "t7",
    category: "transport",
    zh: "請問末班車是幾點？",
    ja: "終電は何時ですか。",
    romaji: "Shūden wa nanji desu ka.",
    note: "末班車",
  },
  {
    id: "t8",
    category: "transport",
    zh: "我要預約指定席。",
    ja: "指定席を予約したいです。",
    romaji: "Shiteiseki o yoyaku shitai desu.",
    note: "新幹線等",
  },
  // Shopping - 8
  {
    id: "s1",
    category: "shopping",
    zh: "請問這個多少錢？",
    ja: "これはいくらですか。",
    romaji: "Kore wa ikura desu ka.",
    note: "問價錢",
  },
  {
    id: "s2",
    category: "shopping",
    zh: "可以退稅嗎？",
    ja: "免税になりますか。",
    romaji: "Menzei ni narimasu ka.",
    note: "免稅",
    expandContent: "通常需在同一店家消費滿一定金額，並出示護照。",
  },
  {
    id: "s3",
    category: "shopping",
    zh: "可以試穿嗎？",
    ja: "試着できますか。",
    romaji: "Shichaku dekimasu ka.",
    note: "服飾",
  },
  {
    id: "s4",
    category: "shopping",
    zh: "有別的顏色嗎？",
    ja: "他の色はありますか。",
    romaji: "Hoka no iro wa arimasu ka.",
    note: "顏色",
  },
  {
    id: "s5",
    category: "shopping",
    zh: "我要這個。",
    ja: "これにします。",
    romaji: "Kore ni shimasu.",
    note: "決定購買",
  },
  {
    id: "s6",
    category: "shopping",
    zh: "請幫我包成禮物。",
    ja: "贈り物用に包んでください。",
    romaji: "Okurimono-yō ni tsutsunde kudasai.",
    note: "送禮包裝",
  },
  {
    id: "s7",
    category: "shopping",
    zh: "請問哪裡可以退稅？",
    ja: "免税手続きはどこでできますか。",
    romaji: "Menzei tetsuzuki wa doko de dekimasu ka.",
    note: "百貨等",
  },
  {
    id: "s8",
    category: "shopping",
    zh: "請給我收據。",
    ja: "領収書をください。",
    romaji: "Ryōshūsho o kudasai.",
    note: "收據",
  },
];

export function getPhrasesByCategory(category: Category): Phrase[] {
  return phrases.filter((p) => p.category === category);
}

export function getPhraseById(id: string): Phrase | undefined {
  return phrases.find((p) => p.id === id);
}
