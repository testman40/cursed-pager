"use strict";

const PROLOGUE_CSV = "docs/台本/序章_SC0001-SC0006_台本.csv";
const CHAPTER_ONE_CSV = "docs/台本/第一章_SC1001-SC1007_台本.csv";
const CHAPTER_TWO_CSV = "docs/台本/第二章_SC2001-SC2007_台本.csv";
const CHAPTER_THREE_CSV = "docs/台本/第三章_SC3001-SC3008_台本.csv";
const CHAPTER_FOUR_CSV = "docs/台本/第四章_SC4001-SC4008_台本.csv";
const CHAPTER_FIVE_CSV = "docs/台本/第五章_SC5001-SC5009_台本.csv";
const FINAL_CHAPTER_CSV = "docs/台本/最終章_SC6001-SC6003_台本.csv";
const TRUE_END_CSV = "docs/台本/TRUE_END_SC7001-SC7005_台本.csv";
const BAD_END_CSV = "docs/台本/BAD_END_SC8001-SC8004_台本.csv";
const PAGER_CODE = "004412254410";
const PAGER_DISPLAY = "0044 1225 4410";
const FORMAL_DECODE = "四人で、本当のことを話して";
const CHAPTER_ONE_PAGER_CODE = "073000002217";
const CHAPTER_ONE_PAGER_DISPLAY = "0730 0000 2217";
const CHAPTER_ONE_PAGER_STAGES = Object.freeze([
  "0730",
  "0730 0000",
  "0730 0000 2217",
]);
const CHAPTER_ONE_FINAL_SUBTITLE = "ナゼ ダレモ キカナカッタ";
const CHAPTER_TWO_PAGER_CODE = "000110001001";
const CHAPTER_TWO_PAGER_DISPLAY = "0001 1000 1001";
const CHAPTER_TWO_PAGER_STAGES = Object.freeze([
  "0001",
  "0001 1000",
  "0001 1000 1001",
]);
const CHAPTER_TWO_FINAL_SUBTITLE = "ヒトリ ダケ モドッタ";
const CHAPTER_THREE_RECORDED_PAGER_CODE = "071005011101";
const CHAPTER_THREE_RECORDED_PAGER_DISPLAY = "0710 0501 1101";
const CHAPTER_THREE_RECORDED_SUBTITLE = "ナオト ガ コナイ";
const CHAPTER_THREE_FINAL_PAGER_CODE = "400412254410";
const CHAPTER_THREE_FINAL_PAGER_DISPLAY = "4004 1225 4410";
const CHAPTER_THREE_FINAL_PAGER_STAGES = Object.freeze([
  "4004",
  "4004 1225",
  "4004 1225 4410",
]);
const CHAPTER_THREE_FINAL_SUBTITLE =
  "ヨニンメ ホントウノコトヲ ハナシテ";
const DEFAULT_MASTER_VOLUME = 0.35;
const WAITING_BY_WINDOW_BASE_VOLUME = 0.38;
const WAITING_BY_WINDOW_FADE_MS = 600;
const MASTER_VOLUME_STORAGE_KEY = "cursedPagerMasterVolume";
const SAVE_STORAGE_KEY = "cursedPagerSaveSlotsV1";
const ENDING_PROGRESS_STORAGE_KEY = "cursedPagerEndingProgressV1";
const SAVE_VERSION = 1;
const SLOT_IDS = Object.freeze(["1", "2", "3"]);
const TITLE_ENDING_BACKGROUNDS = Object.freeze({
  true: "assets/images/cg/group_photo_1998_5p_v101.webp",
  bad: "assets/images/cg/bad_end_kaori_approach_v101.webp",
});
const CHARACTER_PROFILES = Object.freeze([
  {
    id: "naoto",
    name: "直人（主人公）",
    age: "48歳（1998年当時20歳）",
    role: "本作の視点人物。2026年の再会を提案した、四人のうちの一人。",
    relationships:
      "美咲・健吾・絵里とは1998年の山荘に集まった友人。香織の不在を長く引きずっている。",
    personality:
      "物静かで、自分を香織を守れなかった側として捉えている。地の文には直人自身の主観や自己解釈が混じる。",
    past1998:
      "五人で山荘を訪れた。1998年の出来事について、ほかの三人とは異なる記憶の持ち方をしている。",
    present:
      "独身。香織を失ってから仕事を転々とし、生活を前へ進められずにいる。",
    storyRole:
      "プレイヤーが最も近くから物語を見る主人公。三人の証言を聞き、1998年の記憶をたどる。",
    relatedScenes: "SC0001～SC0006、SC4001～SC4008、SC5001～SC5009、SC6001～SC6003",
    trueSpoiler:
      "絵里の名前を使った偽メッセージで香織を観測小屋へ呼び出し、途中で引き返した事実を告白する。TRUE ENDでは三人とともに真相を公表し、責任から逃げない道を選ぶ。",
    badSpoiler:
      "香織の復讐心だけを都合よく拾い、残る三人を呪いへ差し出そうとする。しかし香織から、自分の気持ちを再び決めつけたとして拒絶される。",
  },
  {
    id: "misaki",
    name: "美咲",
    age: "48歳（1998年当時20歳）",
    role: "第一章で、自分が聞いた着信と足音について証言する。",
    relationships:
      "直人・健吾・絵里とは1998年からの友人。香織を含む五人で山荘に集まっていた。",
    personality:
      "明るく振る舞おうとするが、昔のようには話せない。香織の名前を口にすることをためらう。",
    past1998:
      "香織に対して複雑な感情を抱えていた。1998年の夜に聞いた音を、長く自分なりの物語として記憶していた。",
    present:
      "夫と子ども二人がいる。物価高を理由にパートを始めたが、職場の人間関係で孤立している。",
    storyRole:
      "最初の証言者。現在の孤立を通して、香織が感じていた孤独へ近づいていく。",
    relatedScenes: "SC0001～SC0006、SC1001～SC1007、SC6001～SC6003",
    trueSpoiler:
      "1998年に香織へ嫉妬し、直人が香織を重いと思っていると嘘をついた責任を認める。直人をすぐには許さないが、四人で真相を公表する決断に加わる。",
    badSpoiler:
      "直人が香織の復讐を自分に都合よく解釈した際、呪いへ差し出そうとする三人の一人にされる。これは香織本人の望みではない。",
  },
  {
    id: "kengo",
    name: "健吾",
    age: "48歳（1998年当時20歳）",
    role: "第二章の証言者。成功者らしい態度を保とうとする、四人のうちの一人。",
    relationships:
      "直人・美咲・絵里とは1998年からの友人。香織を含む五人で山荘に集まっていた。",
    personality:
      "成功者らしく振る舞う一方、スマートフォンを頻繁に確認するなど余裕のなさが行動に表れる。",
    past1998:
      "ポケベルに慣れた若者だった。過去について問われると、冗談めかして距離を取ろうとする。",
    present:
      "30代でベンチャー企業を立ち上げ、一時は成功。現在は私生活上の問題と市場への対応遅れで会社が傾いている。",
    storyRole:
      "二人目の証言者。軽率さと早い否定が、過去と現在の両方で自分へ返ってくる。",
    relatedScenes: "SC0001～SC0006、SC2001～SC2007、SC6001～SC6003",
    trueSpoiler:
      "過去の悪ふざけと、異変を深く確かめなかった軽率さを自分の責任として認める。香織の気持ちを誰かが勝手に決めることを止め、真相公表に加わる。",
    badSpoiler:
      "直人の曲解を止めようとするが、直人から呪いへ差し出す対象として扱われる。香織はその選択を拒絶する。",
  },
  {
    id: "eri",
    name: "絵里",
    age: "48歳（1998年当時20歳）",
    role: "第三章の証言者。古い記録、暗号表、予備のポケベルを持参する。",
    relationships:
      "香織と最も親しかった。直人・美咲・健吾とは1998年からの友人。",
    personality:
      "口数が少なく、記録を手放さないため何かを隠しているようにも見える。断定を急がず、事実を確かめようとする。",
    past1998:
      "香織と最も近い友人として相談を受けていた。現在まで残した記録の全容は、本編の証言を通して明らかになる。",
    present:
      "毎年、香織の命日に墓参りを続けている。1998年の記録と荷物を山荘へ持参した。",
    storyRole:
      "初見では疑いを集める人物。しかし残した記録は、四人が信じてきた物語を崩す手がかりになる。",
    relatedScenes: "SC0001～SC0006、SC3001～SC3008、SC5001～SC5009、SC6001～SC6003",
    trueSpoiler:
      "香織から直人への想いを相談され、二人を近づけようとしていた。直人が自分の名前を偽メッセージに使った事実を知り、すぐには許さず、それでも真相公表に加わる。",
    badSpoiler:
      "香織の復讐心を利用しようとする直人の解釈に同意しない。三人を差し出す選択は、香織本人からも拒絶される。",
  },
  {
    id: "kaori",
    name: "香織",
    age: "事件当時20歳",
    role: "1998年の山荘にいた五人の一人。2026年の再会には不在だが、写真、記録、沈黙、ポケベルを通して存在し続ける。",
    relationships:
      "絵里と最も親しく、直人に惹かれていた。美咲・健吾を含む五人で山荘に集まっていた。",
    personality:
      "誰か一人の都合で説明できる人物ではない。怒り、孤独、復讐心と、それでも本当の気持ちを聞きたい願いを併せ持つ。",
    past1998:
      "五人で山荘に集まった夜を境に、四人の日常から失われた。詳しい経緯は、それぞれの証言で少しずつ示される。",
    present:
      "本人はその場にいない。写真、部屋の沈黙、避けられる話題を通して、2026年の再会に影を落としている。",
    storyRole:
      "怪異の恐怖だけでなく、四人が長く書き換えてきた記憶を本当の言葉へ戻す中心人物。単純な善霊・悪霊には分類されない。",
    relatedScenes: "SC0001～SC0006、SC5001～SC5009、SC6001～SC6003、SC7001～SC7005、SC8001～SC8004",
    trueSpoiler:
      "直人の偽メッセージで観測小屋へ向かい、翌朝、山荘とは反対方向の川沿いで発見された。手紙には、自分の気持ちを誰かの都合で決めず、本当のことを皆で話してほしいという言葉が残されている。",
    badSpoiler:
      "直人が復讐心だけを拾って三人を差し出そうとしたとき、『それは私の言葉じゃない』『また、私の気持ちを決めるの？』と拒絶する。",
  },
]);
const FLOOR_SOUND = "sound/環境・移動音/フローリングの上を歩く2.mp3";
const PROLOGUE_COUNTS = Object.freeze({
  SC0001: 17,
  SC0002: 33,
  SC0003: 17,
  SC0004: 21,
  SC0005: 22,
  SC0006: 22,
});
const CHAPTER_ONE_VISIBLE_COUNTS = Object.freeze({
  SC1001: 19,
  SC1002: 23,
  SC1003: 21,
  SC1004: 19,
  SC1005: 20,
  SC1006: 24,
  SC1007: 24,
});
const CHAPTER_TWO_VISIBLE_COUNTS = Object.freeze({
  SC2001: 22,
  SC2002: 23,
  SC2003: 22,
  SC2004: 24,
  SC2005: 23,
  SC2006: 27,
  SC2007: 21,
});
const CHAPTER_THREE_VISIBLE_COUNTS = Object.freeze({
  SC3001: 23,
  SC3002: 22,
  SC3003: 25,
  SC3004: 23,
  SC3005: 22,
  SC3006: 29,
  SC3007: 30,
  SC3008: 25,
});
const CHAPTER_FOUR_VISIBLE_COUNTS = Object.freeze({
  SC4001: 22,
  SC4002: 20,
  SC4003: 25,
  SC4004: 23,
  SC4005: 20,
  SC4006: 25,
  SC4007: 23,
  SC4008: 26,
});
const CHAPTER_FIVE_VISIBLE_COUNTS = Object.freeze({
  SC5001: 46,
  SC5001A: 23,
  SC5001B: 28,
  SC5002: 33,
  SC5003: 16,
  SC5004: 17,
  SC5005: 18,
  SC5006: 32,
  SC5008: 5,
  SC5009: 37,
});
const PROLOGUE_TOTAL_ROW_COUNT = 132;
const PROLOGUE_VISIBLE_COUNT = 112;
const PROLOGUE_DIRECTION_COUNT = 20;
const CHAPTER_ONE_VISIBLE_COUNT = 150;
const CHAPTER_TWO_VISIBLE_COUNT = 162;
const CHAPTER_THREE_VISIBLE_COUNT = 199;
const CHAPTER_FOUR_VISIBLE_COUNT = 184;
const CHAPTER_FIVE_VISIBLE_COUNT = 255;
const FINAL_CHAPTER_VISIBLE_COUNTS = Object.freeze({
  SC6001: 11,
  SC6002: 18,
  SC6003: 3,
});
const TRUE_END_VISIBLE_COUNTS = Object.freeze({
  SC7001: 13,
  SC7002: 13,
  SC7003: 8,
  SC7004: 9,
  SC7005: 4,
});
const BAD_END_VISIBLE_COUNTS = Object.freeze({
  SC8001: 11,
  SC8002: 6,
  SC8003: 4,
  SC8004: 3,
});
const FINAL_CHAPTER_VISIBLE_COUNT = 32;
const TRUE_END_VISIBLE_COUNT = 47;
const BAD_END_VISIBLE_COUNT = 24;
const COMMON_VISIBLE_COUNT =
  PROLOGUE_VISIBLE_COUNT +
  CHAPTER_ONE_VISIBLE_COUNT +
  CHAPTER_TWO_VISIBLE_COUNT +
  CHAPTER_THREE_VISIBLE_COUNT +
  CHAPTER_FOUR_VISIBLE_COUNT +
  CHAPTER_FIVE_VISIBLE_COUNT +
  FINAL_CHAPTER_VISIBLE_COUNT;
const FINAL_CHOICE_A = "香織の言葉を最後まで聞く";
const FINAL_CHOICE_B = "香織の復讐を完成させる";

const SCENE_NAMES = Object.freeze({
  SC0001: "雨の山荘へ到着",
  SC0002: "四人の再会",
  SC0003: "五人の集合写真",
  SC0004: "最初の怪異メッセージ",
  SC0005: "停電と五人目の気配",
  SC0006: "証言の順番",
  SC1001: "美咲が語り始める",
  SC1002: "五人の夏",
  SC1003: "客室で休む香織",
  SC1004: "電話室へ向かう直人",
  SC1005: "客室から聞こえた着信",
  SC1006: "美咲が話さなかったこと",
  SC1007: "沈黙を問うメッセージ",
  SC2001: "健吾のためらい",
  SC2002: "22時17分の電話室",
  SC2003: "電話室を出る直人",
  SC2004: "観測小屋へ向かう灯り",
  SC2005: "引き返す灯り",
  SC2006: "灯りの持ち主を問わなかった",
  SC2007: "一人だけ戻った",
  SC3001: "絵里が残していた記録",
  SC3002: "『直人が来ない』の受信",
  SC3003: "絵里が記録を見せる",
  SC3004: "返信しなかった絵里",
  SC3005: "残された受信記録",
  SC3006: "絵里が認める責任",
  SC3007: "三つの記録がつながる",
  SC3008: "『四人目、本当のことを話して』",
  SC4001: "直人の否定",
  SC4002: "二つの『2時17分』",
  SC4003: "固定電話の送信メモ",
  SC4004: "引き返した道の記憶",
  SC4005: "山荘を出る四人",
  SC4006: "雨の山道を登る",
  SC4007: "直人が引き返した道",
  SC4008: "灯りのついた観測小屋",
  SC5001: "観測小屋に残った手紙とポケベル",
  SC5001A: "直人の部屋・現在",
  SC5001B: "香織と直人の帰り道・1998年",
  SC5002: "22時17分の偽メッセージ",
  SC5003: "香織に届く22時17分の呼び出し",
  SC5004: "観測小屋へ向かう香織",
  SC5005: "非常電話からの「どうして来ないの」",
  SC5006: "途中で引き返す直人",
  SC5008: "翌朝の捜索と川沿いでの発見",
  SC5009: "直人が認める1998年の行動",
  SC6001: "『私の言葉を最後まで聞いて』",
  SC6002: "香織の言葉か、復讐か",
  SC6003: "最後の選択",
  SC7001: "香織の言葉を最後まで聞く",
  SC7002: "四人が認める責任",
  SC7003: "香織の手紙の最後",
  SC7004: "真相を公表する朝",
  SC7005: "TRUE END「届いたメッセージ」",
  SC8001: "直人が復讐を曲解する",
  SC8002: "『また、私の気持ちを決めるの？』",
  SC8003: "香織の接近",
  SC8004: "BAD END「君のために」",
});

const SCENE_BACKGROUNDS = Object.freeze({
  SC0001: "assets/images/backgrounds/lodge_exterior_night_v101.webp",
  SC0002: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC0003: "assets/images/cg/group_photo_1998_5p_v101.webp",
  SC0004: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC0005: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC0006: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC1001: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC1002: "assets/images/backgrounds/lodge_living_1998_v101.webp",
  SC1003: "assets/images/backgrounds/lodge_guest_room_v101.webp",
  SC1004: "assets/images/backgrounds/lodge_second_floor_hall_v101.webp",
  SC1005: "assets/images/backgrounds/lodge_second_floor_hall_v101.webp",
  SC1006: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC1007: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC2001: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC2002: "assets/images/backgrounds/lodge_phone_room_v101.webp",
  SC2003: "assets/images/backgrounds/lodge_second_floor_hall_v101.webp",
  SC2004: "assets/images/backgrounds/mountain_road_rain_v101.webp",
  SC2005: "assets/images/backgrounds/old_work_road_v101.webp",
  SC2006: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC2007: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC3001: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC3002: "assets/images/backgrounds/lodge_living_1998_v101.webp",
  SC3003: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC3004: "assets/images/backgrounds/lodge_living_1998_v101.webp",
  SC3005: "assets/images/backgrounds/lodge_guest_room_v101.webp",
  SC3006: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC3007: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC3008: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC4001: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC4002: "assets/images/backgrounds/lodge_living_2026_v101.webp",
  SC4003: "assets/images/backgrounds/lodge_phone_room_v101.webp",
  SC4004: "assets/images/backgrounds/lodge_phone_room_v101.webp",
  SC4005: "assets/images/backgrounds/lodge_exterior_night_v101.webp",
  SC4006: "assets/images/backgrounds/mountain_road_rain_v101.webp",
  SC4007: "assets/images/backgrounds/old_work_road_v101.webp",
  SC4008: "assets/images/backgrounds/observation_hut_exterior_night_v101.webp",
  SC5001: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC5001A: "assets/images/backgrounds/naoto_room_2026_v101.webp",
  SC5001B: "assets/images/backgrounds/naoto_kaori_street_1998_v101.webp",
  SC5002: "assets/images/backgrounds/lodge_phone_room_v101.webp",
  SC5003: "assets/images/backgrounds/lodge_guest_room_v101.webp",
  SC5004: "assets/images/backgrounds/mountain_road_rain_v101.webp",
  SC5005: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC5006: "assets/images/backgrounds/old_work_road_v101.webp",
  SC5008: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC5008_RIVERSIDE:
    "assets/images/backgrounds/kaori_discovery_riverside_1998_v101.webp",
  SC5009: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC6001: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC6002: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC6003: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC7001: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC7002: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC7003: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC7004: "assets/images/backgrounds/lodge_exterior_dawn_v101.webp",
  SC7005: "assets/images/cg/group_photo_1998_5p_v101.webp",
  SC8001: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC8002: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC8003: "assets/images/backgrounds/observation_hut_interior_v101.webp",
  SC8004: "assets/images/backgrounds/observation_hut_interior_v101.webp",
});

const MOBILE_BACKGROUND_QUERY = window.matchMedia("(max-width: 599px)");
const MOBILE_BACKGROUND_ASSETS = Object.freeze({
  "assets/images/backgrounds/kaori_discovery_riverside_1998_v101.webp":
    "assets/images/backgrounds/kaori_discovery_riverside_1998_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_exterior_dawn_v101.webp":
    "assets/images/backgrounds/lodge_exterior_dawn_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_exterior_night_v101.webp":
    "assets/images/backgrounds/lodge_exterior_night_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_guest_room_v101.webp":
    "assets/images/backgrounds/lodge_guest_room_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_living_1998_v101.webp":
    "assets/images/backgrounds/lodge_living_1998_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_living_2026_v101.webp":
    "assets/images/backgrounds/lodge_living_2026_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_phone_room_v101.webp":
    "assets/images/backgrounds/lodge_phone_room_mobile_800_v101.webp",
  "assets/images/backgrounds/lodge_second_floor_hall_v101.webp":
    "assets/images/backgrounds/lodge_second_floor_hall_mobile_800_v101.webp",
  "assets/images/backgrounds/mountain_road_rain_v101.webp":
    "assets/images/backgrounds/mountain_road_rain_mobile_800_v101.webp",
  "assets/images/backgrounds/naoto_kaori_street_1998_v101.webp":
    "assets/images/backgrounds/naoto_kaori_street_1998_mobile_800_v101.webp",
  "assets/images/backgrounds/naoto_room_2026_v101.webp":
    "assets/images/backgrounds/naoto_room_2026_mobile_800_v101.webp",
  "assets/images/backgrounds/observation_hut_exterior_night_v101.webp":
    "assets/images/backgrounds/observation_hut_exterior_night_mobile_800_v101.webp",
  "assets/images/backgrounds/observation_hut_interior_v101.webp":
    "assets/images/backgrounds/observation_hut_interior_mobile_800_v101.webp",
  "assets/images/backgrounds/old_work_road_v101.webp":
    "assets/images/backgrounds/old_work_road_mobile_800_v101.webp",
});

const MOBILE_BACKGROUND_POSITIONS = Object.freeze({
  "assets/images/backgrounds/kaori_discovery_riverside_1998_v101.webp": "45% center",
  "assets/images/backgrounds/lodge_exterior_dawn_v101.webp": "55% center",
  "assets/images/backgrounds/lodge_exterior_night_v101.webp": "45% center",
  "assets/images/backgrounds/lodge_guest_room_v101.webp": "40% center",
  "assets/images/backgrounds/lodge_living_1998_v101.webp": "40% center",
  "assets/images/backgrounds/lodge_phone_room_v101.webp": "70% center",
  "assets/images/backgrounds/mountain_road_rain_v101.webp": "60% center",
  "assets/images/backgrounds/observation_hut_exterior_night_v101.webp": "60% center",
  "assets/images/backgrounds/observation_hut_interior_v101.webp": "60% center",
});

const SOUND = Object.freeze({
  longWalk: "sound/BGM/The_Long_Walk_Back.mp3",
  summer: "sound/BGM/The_View_From_Bench_Six.mp3",
  unfinished: "sound/BGM/Unfinished_Letters.mp3",
  endingTheme: "sound/BGM/ending_unspoken_words_1998.mp3",
  seventhAndBroadway: "sound/BGM/Seventh_and_Broadway.mp3",
  stillnessAtThreshold: "sound/BGM/Stillness_at_the_Threshold.mp3",
  lightsOnWetPavement: "sound/BGM/Lights_on_Wet_Pavement.mp3",
  whereMountainsBend: "sound/BGM/Where_Mountains_Bend.mp3",
  waitingByWindow: "sound/BGM/窓辺で待つ夜.mp3",
  heavyRain: "sound/環境・移動音/街を襲う集中豪雨.mp3",
  thunder: "sound/環境・移動音/雷雨.mp3",
  floor: FLOOR_SOUND,
  phone: "sound/電話・恐怖演出/携帯電話の着信音1.mp3",
  pagerAnomaly: "sound/ポケベル・電子音/ポケベル着信音_怪異.mp3",
  pagerNormal: "sound/ポケベル・電子音/ポケベル着信音_通常.mp3",
  electricNoise: "sound/ポケベル・電子音/電気ノイズ_3秒ループ.mp3",
  telephoneRing: "sound/電話・恐怖演出/電話の呼び出し音.mp3",
  wind: "sound/環境・移動音/風が吹く3.mp3",
  wetFootsteps: "sound/環境・移動音/雨で濡れた道路を歩く.mp3",
  dissonance: "sound/電話・恐怖演出/恐怖の不協和音.mp3",
});

const TRUE_END_CREDITS_DURATION_MS = 171696;
const TRUE_END_CREDITS_FADE_MS = 800;
const TRUE_END_CREDITS_AUDIO_FADE_IN_MS = 2000;
const TRUE_END_CREDITS_SKIP_UNLOCK_MS = 5000;
const TRUE_END_CREDITS_VOLUME = 0.5;
const TRUE_END_CREDIT_CARDS = Object.freeze([
  { startMs: 6000, endMs: 14000, heading: "TRUE END", body: "" },
  { startMs: 14000, endMs: 22000, heading: "届かなかった言葉", body: "" },
  { startMs: 22000, endMs: 30000, heading: "呪いのポケベル", body: "" },
  { startMs: 30000, endMs: 40000, heading: "登場人物", body: "" },
  {
    startMs: 40000,
    endMs: 54000,
    heading: "",
    body: "香織\n直人\n美咲\n健吾\n絵里",
  },
  {
    startMs: 54000,
    endMs: 66000,
    kind: "roles",
    groups: [
      { role: "企画・構成", names: "奇妙映像ライブラリー" },
      { role: "ストーリー構成支援", names: "ChatGPT" },
    ],
  },
  {
    startMs: 66000,
    endMs: 78000,
    kind: "roles",
    groups: [
      { role: "脚本", names: "奇妙映像ライブラリー" },
      { role: "脚本制作協力", names: "ChatGPT" },
    ],
  },
  {
    startMs: 78000,
    endMs: 90000,
    kind: "roles",
    groups: [
      { role: "ゲーム制作・実装", names: "奇妙映像ライブラリー" },
      { role: "演出・編集", names: "奇妙映像ライブラリー" },
    ],
  },
  {
    startMs: 90000,
    endMs: 102000,
    kind: "roles",
    groups: [
      { role: "UIデザイン", names: "奇妙映像ライブラリー／ChatGPT" },
      { role: "背景画像制作", names: "奇妙映像ライブラリー／ChatGPT" },
    ],
  },
  {
    startMs: 102000,
    endMs: 114000,
    kind: "roles",
    groups: [
      {
        role: "キャラクター設定・背景制作",
        names: "奇妙映像ライブラリー／ChatGPT",
      },
      {
        role: "サウンド構成",
        names: "奇妙映像ライブラリー／ChatGPT／Gemini",
      },
    ],
  },
  {
    startMs: 114000,
    endMs: 126000,
    kind: "roles",
    groups: [
      { role: "効果音", names: "効果音ラボ" },
      {
        role: "プロンプト設計・修正",
        names: "奇妙映像ライブラリー／ChatGPT",
      },
    ],
  },
  {
    startMs: 126000,
    endMs: 138000,
    kind: "roles",
    groups: [
      { role: "テストプレイ・品質確認", names: "奇妙映像ライブラリー" },
      { role: "宣伝・公開", names: "奇妙映像ライブラリー" },
    ],
  },
  {
    startMs: 138000,
    endMs: 153000,
    kind: "theme",
    label: "Ending Theme",
    title: "“Unspoken Words (1998)”",
    source: "Created with Google Flow Music",
  },
  {
    startMs: 153000,
    endMs: 163000,
    kind: "notice",
    heading: "このゲームはフィクションです。",
    body:
      "登場する人物、団体、事件、場所などは架空であり、\n実在するものとは関係ありません。",
  },
  {
    startMs: 163000,
    endMs: 170000,
    kind: "thanks",
    heading: "Thank you for playing.",
    body: "あの日、届かなかった言葉を\n最後まで聞いてくれてありがとう。",
  },
]);

const CHAPTER_FIVE_CUTINS = Object.freeze({
  workJackets: "assets/images/cg/naoto_work_jackets_v101.webp",
  contractNonrenewal:
    "assets/images/cg/naoto_contract_nonrenewal_v101.webp",
  overdueMail: "assets/images/cg/naoto_overdue_mail_v101.webp",
  wallMemos: "assets/images/cg/naoto_wall_memos_v101.webp",
});

const PROLOGUE_DIRECTIVE_ROWS = new Set([
  1, 7, 17, 18, 24, 26, 46, 50, 51, 67, 68, 70, 71, 88, 89, 92, 93, 111,
  129, 132,
]);
const CHAPTER_ONE_DIRECTIVE_ROWS = new Set([
  1, 13, 22, 23, 47, 48, 61, 71, 72, 88, 93, 94, 100, 111, 117, 118, 143,
  144, 148, 170,
]);
const CHAPTER_TWO_DIRECTIVE_ROWS = new Set([
  1, 14, 25, 26, 32, 40, 52, 53, 62, 77, 78, 84, 104, 105, 120, 130, 131,
  159, 160, 161, 165, 170, 173, 175, 187,
]);
const CHAPTER_THREE_DIRECTIVE_ROWS = new Set([
  1, 24, 26, 27, 34, 37, 42, 52, 54, 55, 60, 77, 83, 84, 96, 109, 110,
  116, 134, 135, 157, 166, 167, 173, 199, 200, 202, 204, 209, 214, 219,
  231,
]);
const CHAPTER_FOUR_DIRECTIVE_ROWS = new Set([
  1, 8, 25, 26, 34, 36, 49, 50, 57, 68, 78, 79, 82, 100, 105, 106, 108,
  128, 129, 137, 146, 157, 158, 167, 172, 184, 185, 212,
]);
const CHAPTER_FIVE_DIRECTIVE_ROWS = new Set([
  1, 26, 33, 34, 37, 41, 49, 52, 58, 61, 64, 65, 91, 94, 96, 110, 114,
  115, 128, 144, 151, 156, 159, 170, 171, 182, 190, 191, 197, 211, 212,
  220, 231, 236, 238, 241, 248, 251, 256, 258, 279, 284, 298,
]);

if (
  typeof PAGER_CODE !== "string" ||
  PAGER_CODE.length !== 12 ||
  !PAGER_CODE.startsWith("00")
) {
  throw new Error("ポケベル内部値は先頭00を含む12桁文字列である必要があります。");
}
if (
  typeof CHAPTER_ONE_PAGER_CODE !== "string" ||
  CHAPTER_ONE_PAGER_CODE.length !== 12 ||
  !CHAPTER_ONE_PAGER_CODE.startsWith("0")
) {
  throw new Error("SC1007内部値は先頭0を含む12桁文字列である必要があります。");
}
if (
  typeof CHAPTER_TWO_PAGER_CODE !== "string" ||
  CHAPTER_TWO_PAGER_CODE.length !== 12 ||
  !CHAPTER_TWO_PAGER_CODE.startsWith("0")
) {
  throw new Error("SC2007内部値は先頭0を含む12桁文字列である必要があります。");
}
if (
  typeof CHAPTER_THREE_RECORDED_PAGER_CODE !== "string" ||
  CHAPTER_THREE_RECORDED_PAGER_CODE.length !== 12 ||
  !CHAPTER_THREE_RECORDED_PAGER_CODE.startsWith("0")
) {
  throw new Error("SC3002内部値は先頭0を含む12桁文字列である必要があります。");
}
if (
  typeof CHAPTER_THREE_FINAL_PAGER_CODE !== "string" ||
  CHAPTER_THREE_FINAL_PAGER_CODE.length !== 12
) {
  throw new Error("SC3008内部値は12桁文字列である必要があります。");
}

function clampVolume(value) {
  return Math.min(1, Math.max(0, value));
}

function loadMasterVolume() {
  try {
    const savedValue = localStorage.getItem(MASTER_VOLUME_STORAGE_KEY);
    if (savedValue === null || savedValue.trim() === "") {
      return DEFAULT_MASTER_VOLUME;
    }
    const parsedValue = Number(savedValue);
    if (
      !Number.isFinite(parsedValue) ||
      parsedValue < 0 ||
      parsedValue > 1
    ) {
      return DEFAULT_MASTER_VOLUME;
    }
    return parsedValue;
  } catch {
    return DEFAULT_MASTER_VOLUME;
  }
}

function saveMasterVolume(value) {
  try {
    localStorage.setItem(MASTER_VOLUME_STORAGE_KEY, String(value));
  } catch {
    // Storage may be unavailable. Volume control remains usable for this session.
  }
}

function createEmptyEndingProgress() {
  return {
    trueCleared: false,
    badCleared: false,
    lastEnding: null,
    trueClearedAt: null,
    badClearedAt: null,
  };
}

function validEndingTimestamp(value) {
  return typeof value === "string" && !Number.isNaN(Date.parse(value))
    ? value
    : null;
}

function normalizeEndingProgress(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return createEmptyEndingProgress();
  }
  const progress = {
    trueCleared: value.trueCleared === true,
    badCleared: value.badCleared === true,
    lastEnding:
      value.lastEnding === "true" || value.lastEnding === "bad"
        ? value.lastEnding
        : null,
    trueClearedAt: validEndingTimestamp(value.trueClearedAt),
    badClearedAt: validEndingTimestamp(value.badClearedAt),
  };
  if (progress.lastEnding === "true" && !progress.trueCleared) {
    progress.lastEnding = null;
  }
  if (progress.lastEnding === "bad" && !progress.badCleared) {
    progress.lastEnding = null;
  }
  if (!progress.trueCleared) progress.trueClearedAt = null;
  if (!progress.badCleared) progress.badClearedAt = null;
  return progress;
}

function loadEndingProgress() {
  try {
    const raw = localStorage.getItem(ENDING_PROGRESS_STORAGE_KEY);
    if (raw === null || raw.trim() === "") return createEmptyEndingProgress();
    return normalizeEndingProgress(JSON.parse(raw));
  } catch {
    return createEmptyEndingProgress();
  }
}

function saveEndingProgress(progress) {
  try {
    localStorage.setItem(
      ENDING_PROGRESS_STORAGE_KEY,
      JSON.stringify(normalizeEndingProgress(progress)),
    );
  } catch {
    // Storage may be unavailable. The current session remains playable.
  }
}

function resolveTitleEnding(progress) {
  if (progress.trueCleared && !progress.badCleared) return "true";
  if (progress.badCleared && !progress.trueCleared) return "bad";
  if (!progress.trueCleared || !progress.badCleared) return null;
  if (progress.lastEnding === "true" || progress.lastEnding === "bad") {
    return progress.lastEnding;
  }
  const trueTime = progress.trueClearedAt
    ? Date.parse(progress.trueClearedAt)
    : Number.NEGATIVE_INFINITY;
  const badTime = progress.badClearedAt
    ? Date.parse(progress.badClearedAt)
    : Number.NEGATIVE_INFINITY;
  if (badTime > trueTime) return "bad";
  return "true";
}

const dom = {
  app: document.querySelector("#game-app"),
  stage: document.querySelector("#stage"),
  backgrounds: [
    document.querySelector("#background-a"),
    document.querySelector("#background-b"),
  ],
  vignette: document.querySelector("#photo-vignette"),
  memoryVignette: document.querySelector("#memory-vignette"),
  dark: document.querySelector("#dark-overlay"),
  flash: document.querySelector("#flash-overlay"),
  smartphone: document.querySelector("#smartphone-status"),
  smartphoneLabel: document.querySelector("#smartphone-label"),
  pager: document.querySelector("#pager-ui"),
  pagerImage: document.querySelector("#pager-ui img"),
  pagerCode: document.querySelector("#pager-code"),
  pagerCaption: document.querySelector("#pager-caption"),
  storyImageUi: document.querySelector("#story-image-ui"),
  storyImage: document.querySelector("#story-image"),
  choiceOverlay: document.querySelector("#choice-overlay"),
  choiceList: document.querySelector("#choice-list"),
  endingOverlay: document.querySelector("#ending-overlay"),
  endingKicker: document.querySelector("#ending-kicker"),
  endingTitle: document.querySelector("#ending-title"),
  endingCredits: document.querySelector("#ending-credits"),
  endingCreditCard: document.querySelector("#ending-credit-card"),
  endingCreditHeading: document.querySelector("#ending-credit-heading"),
  endingCreditBody: document.querySelector("#ending-credit-body"),
  endingCreditGroups: document.querySelector("#ending-credit-groups"),
  endingThemeCredit: document.querySelector("#ending-theme-credit"),
  endingThemeLabel: document.querySelector("#ending-theme-label"),
  endingThemeTitle: document.querySelector("#ending-theme-title"),
  endingThemeSource: document.querySelector("#ending-theme-source"),
  endingSkipInstruction: document.querySelector("#ending-skip-instruction"),
  chapterTitle: document.querySelector("#chapter-title"),
  chapterTitleText: document.querySelector("#chapter-title-text"),
  chapterTitleInstruction: document.querySelector("#chapter-title-instruction"),
  textBox: document.querySelector("#text-box"),
  speaker: document.querySelector("#speaker"),
  message: document.querySelector("#message"),
  continueMark: document.querySelector("#continue-mark"),
  sceneNumber: document.querySelector("#scene-number"),
  sceneName: document.querySelector("#scene-name"),
  progress: document.querySelector("#progress"),
  startOverlay: document.querySelector("#start-overlay"),
  startButton: document.querySelector("#start-button"),
  loadingStatus: document.querySelector("#loading-status"),
  controls: document.querySelector("#controls"),
  volumeControls: document.querySelector("#volume-controls"),
  volumeSlider: document.querySelector("#master-volume"),
  volumeValue: document.querySelector("#master-volume-value"),
  muteButton: document.querySelector("#mute-button"),
  mobileQuickControls: document.querySelector("#mobile-quick-controls"),
  mobileMuteButton: document.querySelector("#mobile-mute-button"),
  mobileAutoButton: document.querySelector("#mobile-auto-button"),
  mobileMenuButton: document.querySelector("#mobile-menu-button"),
  mobileControlsBackdrop: document.querySelector("#mobile-controls-backdrop"),
  mobileControlsClose: document.querySelector("#mobile-controls-close"),
  autoButton: document.querySelector("#auto-button"),
  loadButton: document.querySelector("#load-button"),
  startLoadButton: document.querySelector("#start-load-button"),
  materialsButton: document.querySelector("#materials-button"),
  updateHistoryButton: document.querySelector("#update-history-button"),
  developerInfoButton: document.querySelector("#developer-info-button"),
  materialsOverlay: document.querySelector("#materials-overlay"),
  materialsDialog: document.querySelector("#materials-dialog"),
  materialsBackButton: document.querySelector("#materials-back-button"),
  characterList: document.querySelector("#character-list"),
  characterProfile: document.querySelector("#character-profile"),
  informationOverlay: document.querySelector("#information-overlay"),
  informationDialog: document.querySelector("#information-dialog"),
  informationKicker: document.querySelector("#information-kicker"),
  informationTitle: document.querySelector("#information-title"),
  informationContent: document.querySelector("#information-content"),
  informationCloseButton: document.querySelector("#information-close-button"),
  updateHistoryPanel: document.querySelector("#update-history-panel"),
  developerInfoPanel: document.querySelector("#developer-info-panel"),
  restartButton: document.querySelector("#restart-button"),
  fatalError: document.querySelector("#fatal-error"),
  modalBackdrop: document.querySelector("#modal-backdrop"),
  dialog: document.querySelector("#save-load-dialog"),
  dialogTitle: document.querySelector("#dialog-title"),
  dialogContent: document.querySelector("#dialog-content"),
  dialogStatus: document.querySelector("#dialog-status"),
};

const state = {
  rows: [],
  prologueRows: [],
  chapterOneRows: [],
  chapterTwoRows: [],
  chapterThreeRows: [],
  chapterFourRows: [],
  chapterFiveRows: [],
  finalChapterRows: [],
  trueEndRows: [],
  badEndRows: [],
  baseRows: [],
  allStoryDataLoaded: false,
  totalStoryCount: 0,
  index: -1,
  currentScene: null,
  backgroundLayer: 0,
  inputLocked: true,
  processing: false,
  ended: false,
  muted: false,
  masterVolume: loadMasterVolume(),
  endingProgress: loadEndingProgress(),
  runToken: 0,
  pendingWaits: new Set(),
  events: [],
  startTimestamp: 0,
  phase: "loading",
  modalOpen: false,
  mobileMenuOpen: false,
  autoEnabled: false,
  autoAdvanceTimerId: 0,
  autoAdvanceGeneration: 0,
  modalMode: null,
  modalReturnFocus: null,
  inputLockedBeforeModal: true,
  pendingCheckpoint: null,
  saveBusy: false,
  chapterTwoPreRingSilenceStarted: 0,
  chapterThreeSilentScene: false,
  waitingByWindowBgmStarted: false,
  choiceDecisionPending: false,
  selectedEnding: null,
  trueEndingCreditsActive: false,
  trueEndingCreditsFinishing: false,
  trueEndingCreditsSkipEnabled: false,
  trueEndingCreditsStartedAt: 0,
  trueEndingCreditsRaf: 0,
  trueEndingCreditsFallbackId: 0,
  trueEndingCreditsAudio: null,
  trueEndingCreditsAudioEndedHandler: null,
  trueEndingCreditsResolve: null,
  trueEndingCreditsCurrentCard: -2,
  materialsOpen: false,
  materialsReturnFocus: null,
  informationOpen: false,
  informationMode: null,
  informationReturnFocus: null,
  selectedProfileId: CHARACTER_PROFILES[0].id,
};

let allStoryDataPromise = null;
const imagePreloadCache = new Map();

function record(event, detail = {}) {
  const time = performance.now();
  state.events.push({
    event,
    time,
    elapsed: state.startTimestamp ? time - state.startTimestamp : 0,
    ...detail,
  });
}

function getEndingProgress() {
  return { ...state.endingProgress };
}

function applyTitleBackgroundFromEndingProgress() {
  const titleEnding = resolveTitleEnding(state.endingProgress);
  dom.startOverlay.classList.toggle("title-ending-true", titleEnding === "true");
  dom.startOverlay.classList.toggle("title-ending-bad", titleEnding === "bad");
  document.documentElement.classList.remove("title-theme-loading");
  return titleEnding;
}

function recordEndingClear(kind) {
  if (kind !== "true" && kind !== "bad") {
    throw new TypeError(`未対応のエンディング種別です: ${kind}`);
  }
  const progress = getEndingProgress();
  const timestamp = new Date().toISOString();
  if (kind === "true") {
    progress.trueCleared = true;
    progress.trueClearedAt = timestamp;
  } else {
    progress.badCleared = true;
    progress.badClearedAt = timestamp;
  }
  progress.lastEnding = kind;
  state.endingProgress = normalizeEndingProgress(progress);
  saveEndingProgress(state.endingProgress);
  applyTitleBackgroundFromEndingProgress();
  if (state.materialsOpen) renderCharacterProfile(state.selectedProfileId);
  record("ending-progress-saved", { kind });
  return getEndingProgress();
}

function appendProfileField(list, label, value) {
  const term = document.createElement("dt");
  term.textContent = label;
  const description = document.createElement("dd");
  description.textContent = value;
  list.append(term, description);
}

function appendSpoilerPanel(container, title, unlocked, value, lockMessage) {
  const section = document.createElement("section");
  section.className = `spoiler-panel${unlocked ? "" : " locked"}`;
  const heading = document.createElement("h3");
  heading.textContent = title;
  const body = document.createElement("p");
  body.textContent = unlocked ? value : lockMessage;
  section.append(heading, body);
  container.append(section);
}

function renderCharacterProfile(profileId) {
  const profile =
    CHARACTER_PROFILES.find((item) => item.id === profileId) ??
    CHARACTER_PROFILES[0];
  state.selectedProfileId = profile.id;
  for (const button of dom.characterList.querySelectorAll(".character-button")) {
    const selected = button.dataset.profileId === profile.id;
    button.setAttribute("aria-current", String(selected));
    button.tabIndex = selected ? 0 : -1;
  }

  const heading = document.createElement("h2");
  heading.className = "profile-heading";
  heading.textContent = profile.name;
  const fields = document.createElement("dl");
  fields.className = "profile-fields";
  appendProfileField(fields, "年齢・年代", profile.age);
  appendProfileField(fields, "立場", profile.role);
  appendProfileField(fields, "人物関係", profile.relationships);
  appendProfileField(fields, "性格", profile.personality);
  appendProfileField(fields, "1998年当時", profile.past1998);
  appendProfileField(fields, "現在の状況", profile.present);
  appendProfileField(fields, "物語上の役割", profile.storyRole);
  appendProfileField(fields, "関連シーン", profile.relatedScenes);
  dom.characterProfile.replaceChildren(heading, fields);
  appendSpoilerPanel(
    dom.characterProfile,
    "TRUE END関連設定",
    state.endingProgress.trueCleared,
    profile.trueSpoiler,
    "TRUE END到達後に解放されます",
  );
  appendSpoilerPanel(
    dom.characterProfile,
    "BAD END関連設定",
    state.endingProgress.badCleared,
    profile.badSpoiler,
    "BAD END到達後に解放されます",
  );
  dom.characterProfile.scrollTop = 0;
}

function renderCharacterList() {
  const fragment = document.createDocumentFragment();
  for (const profile of CHARACTER_PROFILES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "character-button";
    button.dataset.profileId = profile.id;
    button.textContent = profile.name;
    button.addEventListener("click", () => renderCharacterProfile(profile.id));
    fragment.append(button);
  }
  dom.characterList.replaceChildren(fragment);
  renderCharacterProfile(state.selectedProfileId);
}

function openMaterials() {
  if (state.materialsOpen || state.informationOpen || state.modalOpen) return;
  state.materialsOpen = true;
  state.materialsReturnFocus = document.activeElement;
  renderCharacterList();
  dom.startOverlay.setAttribute("aria-hidden", "true");
  dom.startOverlay.inert = true;
  dom.materialsOverlay.classList.add("visible");
  dom.materialsOverlay.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    const selected = dom.characterList.querySelector(
      '.character-button[aria-current="true"]',
    );
    (selected ?? dom.materialsDialog).focus();
  });
  record("materials-opened");
}

function closeMaterials() {
  if (!state.materialsOpen) return;
  state.materialsOpen = false;
  dom.materialsOverlay.classList.remove("visible");
  dom.materialsOverlay.setAttribute("aria-hidden", "true");
  dom.startOverlay.inert = false;
  dom.startOverlay.setAttribute("aria-hidden", "false");
  const returnFocus = state.materialsReturnFocus;
  state.materialsReturnFocus = null;
  if (returnFocus instanceof HTMLElement && returnFocus.isConnected) {
    returnFocus.focus();
  } else {
    dom.materialsButton.focus();
  }
  record("materials-closed");
}

function openInformation(mode) {
  if (
    state.informationOpen ||
    state.materialsOpen ||
    state.modalOpen ||
    !["updates", "developer"].includes(mode)
  ) {
    return;
  }
  state.informationOpen = true;
  state.informationMode = mode;
  state.informationReturnFocus = document.activeElement;
  const showingUpdates = mode === "updates";
  dom.informationKicker.textContent = showingUpdates ? "UPDATE" : "INFORMATION";
  dom.informationTitle.textContent = showingUpdates
    ? "アップデート履歴"
    : "開発者インフォメーション";
  dom.updateHistoryPanel.hidden = !showingUpdates;
  dom.developerInfoPanel.hidden = showingUpdates;
  dom.informationContent.scrollTop = 0;
  dom.startOverlay.setAttribute("aria-hidden", "true");
  dom.startOverlay.inert = true;
  dom.informationOverlay.classList.add("visible");
  dom.informationOverlay.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => dom.informationCloseButton.focus());
  record("information-opened", { mode });
}

function closeInformation() {
  if (!state.informationOpen) return;
  const mode = state.informationMode;
  state.informationOpen = false;
  state.informationMode = null;
  dom.informationOverlay.classList.remove("visible");
  dom.informationOverlay.setAttribute("aria-hidden", "true");
  dom.startOverlay.inert = false;
  dom.startOverlay.setAttribute("aria-hidden", "false");
  const returnFocus = state.informationReturnFocus;
  state.informationReturnFocus = null;
  if (returnFocus instanceof HTMLElement && returnFocus.isConnected) {
    returnFocus.focus();
  } else if (mode === "updates") {
    dom.updateHistoryButton.focus();
  } else {
    dom.developerInfoButton.focus();
  }
  record("information-closed", { mode });
}

function setDebugEndingState(mode) {
  const now = Date.now();
  const earlier = new Date(now - 1000).toISOString();
  const later = new Date(now).toISOString();
  const patterns = {
    true: {
      trueCleared: true,
      badCleared: false,
      lastEnding: "true",
      trueClearedAt: later,
      badClearedAt: null,
    },
    bad: {
      trueCleared: false,
      badCleared: true,
      lastEnding: "bad",
      trueClearedAt: null,
      badClearedAt: later,
    },
    bothTrueLast: {
      trueCleared: true,
      badCleared: true,
      lastEnding: "true",
      trueClearedAt: later,
      badClearedAt: earlier,
    },
    bothBadLast: {
      trueCleared: true,
      badCleared: true,
      lastEnding: "bad",
      trueClearedAt: earlier,
      badClearedAt: later,
    },
  };
  if (!Object.hasOwn(patterns, mode)) {
    throw new TypeError(`未対応のデバッグ状態です: ${mode}`);
  }
  state.endingProgress = normalizeEndingProgress(patterns[mode]);
  saveEndingProgress(state.endingProgress);
  applyTitleBackgroundFromEndingProgress();
  if (state.materialsOpen) renderCharacterProfile(state.selectedProfileId);
  return getEndingProgress();
}

function resetDebugEndingProgress() {
  try {
    localStorage.removeItem(ENDING_PROGRESS_STORAGE_KEY);
  } catch {
    // Storage may be unavailable. Reset the in-memory state regardless.
  }
  state.endingProgress = createEmptyEndingProgress();
  applyTitleBackgroundFromEndingProgress();
  if (state.materialsOpen) renderCharacterProfile(state.selectedProfileId);
  return getEndingProgress();
}

applyTitleBackgroundFromEndingProgress();

function abortError() {
  return new DOMException("Sequence replaced", "AbortError");
}

function cancelPendingWaits() {
  for (const pending of state.pendingWaits) {
    clearTimeout(pending.id);
    pending.reject(abortError());
  }
  state.pendingWaits.clear();
}

function wait(ms, token = state.runToken) {
  return new Promise((resolve, reject) => {
    const pending = {
      id: 0,
      reject,
    };
    pending.id = window.setTimeout(() => {
      state.pendingWaits.delete(pending);
      if (token !== state.runToken) {
        reject(abortError());
        return;
      }
      resolve();
    }, ms);
    state.pendingWaits.add(pending);
  });
}

function waitForTransition(element, propertyName, fallbackMs, token = state.runToken) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      element.removeEventListener("transitionend", onEnd);
      state.pendingWaits.delete(pending);
      if (token !== state.runToken) {
        reject(abortError());
        return;
      }
      resolve();
    };
    const onEnd = (event) => {
      if (event.target === element && event.propertyName === propertyName) finish();
    };
    const pending = {
      id: window.setTimeout(finish, fallbackMs),
      reject: (error) => {
        if (settled) return;
        settled = true;
        element.removeEventListener("transitionend", onEnd);
        reject(error);
      },
    };
    state.pendingWaits.add(pending);
    element.addEventListener("transitionend", onEnd, { once: false });
  });
}

class AudioManager {
  constructor() {
    this.channels = new Map();
    this.baseVolumes = new Map();
    this.fadeTokens = new Map();
  }

  effectiveVolume(baseVolume) {
    return clampVolume(baseVolume * state.masterVolume);
  }

  applyMasterVolume() {
    for (const [channel, audio] of this.channels) {
      const baseVolume = this.baseVolumes.get(channel) ?? 0;
      audio.volume = this.effectiveVolume(baseVolume);
      audio.muted = state.muted;
    }
  }

  async play(channel, src, options = {}) {
    const {
      loop = false,
      volume = 0.55,
      restart = true,
    } = options;
    if (restart) this.stop(channel);
    let audio = this.channels.get(channel);
    if (!audio) {
      audio = new Audio();
      audio.preload = "auto";
      this.channels.set(channel, audio);
    }
    audio.src = src;
    audio.loop = loop;
    this.baseVolumes.set(channel, clampVolume(volume));
    audio.volume = this.effectiveVolume(volume);
    audio.muted = state.muted;
    try {
      await audio.play();
      record("audio-start", { channel, src });
    } catch (error) {
      record("audio-play-failed", { channel, src, message: String(error) });
    }
    return audio;
  }

  stop(channel) {
    const audio = this.channels.get(channel);
    if (!audio) return;
    this.fadeTokens.set(channel, Symbol("stopped"));
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {
      // Metadata may not be available yet. Pausing is sufficient.
    }
    audio.removeAttribute("src");
    audio.load();
    this.channels.delete(channel);
    this.baseVolumes.delete(channel);
    record("audio-stop", { channel });
  }

  pause(channel) {
    const audio = this.channels.get(channel);
    if (!audio || audio.paused) return;
    audio.pause();
    record("audio-pause", { channel });
  }

  async resume(channel) {
    const audio = this.channels.get(channel);
    if (!audio) return false;
    audio.volume = this.effectiveVolume(this.baseVolumes.get(channel) ?? 0);
    audio.muted = state.muted;
    try {
      await audio.play();
      record("audio-resume", { channel });
    } catch (error) {
      record("audio-play-failed", {
        channel,
        src: decodeURI(audio.currentSrc || audio.src),
        message: String(error),
      });
    }
    return true;
  }

  stopAll() {
    for (const channel of [...this.channels.keys()]) this.stop(channel);
    record("audio-stop-all");
  }

  setMuted(muted) {
    state.muted = muted;
    this.applyMasterVolume();
  }

  async fadeTo(channel, targetVolume, durationMs, token = state.runToken) {
    const audio = this.channels.get(channel);
    if (!audio) return;
    const fadeToken = Symbol("fade");
    this.fadeTokens.set(channel, fadeToken);
    const startVolume = this.baseVolumes.get(channel) ?? 0;
    const started = performance.now();
    while (performance.now() - started < durationMs) {
      if (
        token !== state.runToken ||
        this.fadeTokens.get(channel) !== fadeToken ||
        !this.channels.has(channel)
      ) {
        return;
      }
      const ratio = Math.min(1, (performance.now() - started) / durationMs);
      const baseVolume =
        startVolume + (targetVolume - startVolume) * ratio;
      this.baseVolumes.set(channel, clampVolume(baseVolume));
      audio.volume = this.effectiveVolume(baseVolume);
      await wait(Math.min(50, durationMs), token);
    }
    if (this.channels.has(channel) && this.fadeTokens.get(channel) === fadeToken) {
      this.baseVolumes.set(channel, clampVolume(targetVolume));
      audio.volume = this.effectiveVolume(targetVolume);
    }
  }

  async startBgm(src, targetVolume, fadeMs, token = state.runToken) {
    await this.play("bgm", src, { loop: true, volume: 0 });
    record("bgm-command-start", { src });
    void this.fadeTo("bgm", targetVolume, fadeMs, token).catch(handleAsyncError);
  }

  async ensureBgm(src, targetVolume, fadeMs, token = state.runToken) {
    const current = this.channels.get("bgm");
    const currentSrc = current ? decodeURI(current.currentSrc || current.src) : "";
    if (current && currentSrc.endsWith(src)) {
      if (current.paused) {
        try {
          await current.play();
        } catch {
          // The next user gesture can resume playback. Timing still continues.
        }
      }
      await this.fadeTo("bgm", targetVolume, fadeMs, token);
      return;
    }
    await this.startBgm(src, targetVolume, fadeMs, token);
  }

  async crossfadeBgm(src, targetVolume, durationMs, token = state.runToken) {
    const current = this.channels.get("bgm");
    const currentSrc = current ? decodeURI(current.currentSrc || current.src) : "";
    if (!current || current.paused) {
      await this.startBgm(src, targetVolume, durationMs, token);
      await wait(durationMs, token);
      return;
    }
    if (currentSrc.endsWith(src)) {
      await this.fadeTo("bgm", targetVolume, durationMs, token);
      return;
    }

    await this.play("bgm-next", src, {
      loop: true,
      volume: 0,
      restart: true,
    });
    await Promise.all([
      this.fadeTo("bgm", 0, durationMs, token),
      this.fadeTo("bgm-next", targetVolume, durationMs, token),
    ]);
    this.stop("bgm");
    const next = this.channels.get("bgm-next");
    const nextBase = this.baseVolumes.get("bgm-next") ?? targetVolume;
    if (next) {
      this.channels.set("bgm", next);
      this.baseVolumes.set("bgm", nextBase);
      this.channels.delete("bgm-next");
      this.baseVolumes.delete("bgm-next");
      this.fadeTokens.delete("bgm-next");
    }
    record("bgm-crossfade-complete", { src, durationMs });
  }

  async playAndWait(channel, src, options = {}, token = state.runToken) {
    const audio = await this.play(channel, src, { ...options, loop: false });
    if (audio.paused) {
      await wait(120, token);
      return;
    }
    await new Promise((resolve, reject) => {
      let settled = false;
      const finish = (reason) => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyId);
        audio.removeEventListener("ended", onEnded);
        audio.removeEventListener("error", onError);
        if (token !== state.runToken) {
          reject(abortError());
          return;
        }
        record("audio-finished", { channel, src, reason });
        resolve();
      };
      const onEnded = () => finish("ended");
      const onError = () => finish("error");
      const safetyId = window.setTimeout(() => finish("safety-timeout"), 12000);
      audio.addEventListener("ended", onEnded, { once: true });
      audio.addEventListener("error", onError, { once: true });
    });
  }

  async waitForEnd(channel, timeoutMs = 5000, token = state.runToken) {
    const audio = this.channels.get(channel);
    if (!audio || audio.paused || audio.ended) return;
    await new Promise((resolve, reject) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyId);
        audio.removeEventListener("ended", onEnded);
        audio.removeEventListener("error", onEnded);
        if (token !== state.runToken) {
          reject(abortError());
          return;
        }
        resolve();
      };
      const onEnded = () => finish();
      const safetyId = window.setTimeout(finish, timeoutMs);
      audio.addEventListener("ended", onEnded, { once: true });
      audio.addEventListener("error", onEnded, { once: true });
    });
  }

  snapshot() {
    return Object.fromEntries(
      [...this.channels.entries()].map(([channel, audio]) => [
        channel,
        {
          src: decodeURI(audio.currentSrc || audio.src),
          paused: audio.paused,
          ended: audio.ended,
          loop: audio.loop,
          currentTime: audio.currentTime,
          baseVolume: this.baseVolumes.get(channel) ?? 0,
          volume: audio.volume,
          muted: audio.muted,
        },
      ]),
    );
  }
}

const audio = new AudioManager();

function stopNonBgmAudio() {
  for (const channel of [...audio.channels.keys()]) {
    if (channel !== "bgm") audio.stop(channel);
  }
  record("audio-stop-non-bgm");
}

async function startWaitingByWindowBgm({
  restart = false,
  reason = "sc4008-light-visible",
  token = state.runToken,
} = {}) {
  const current = audio.channels.get("bgm");
  const currentSrc = current ? decodeURI(current.currentSrc || current.src) : "";
  const alreadyPlaying =
    current &&
    !current.paused &&
    currentSrc.endsWith(SOUND.waitingByWindow);

  if (!restart && state.waitingByWindowBgmStarted && alreadyPlaying) {
    record("sc4008-waiting-bgm-reused", { reason });
    return;
  }

  if (restart) audio.stop("bgm");
  state.waitingByWindowBgmStarted = true;
  record("sc4008-waiting-bgm-request", { reason });
  await audio.ensureBgm(
    SOUND.waitingByWindow,
    WAITING_BY_WINDOW_BASE_VOLUME,
    WAITING_BY_WINDOW_FADE_MS,
    token,
  );
}

const mobilePortraitQuery = window.matchMedia(
  "(max-width: 599px) and (orientation: portrait)",
);

function closeMobileControls({ restoreFocus = true } = {}) {
  if (!state.mobileMenuOpen && mobilePortraitQuery.matches) {
    dom.controls.inert = true;
    dom.controls.setAttribute("aria-hidden", "true");
    return;
  }
  state.mobileMenuOpen = false;
  dom.controls.classList.remove("mobile-open");
  dom.mobileQuickControls.classList.remove("menu-open");
  dom.mobileControlsBackdrop.hidden = true;
  dom.mobileMenuButton.setAttribute("aria-expanded", "false");
  if (mobilePortraitQuery.matches) {
    dom.controls.inert = true;
    dom.controls.setAttribute("aria-hidden", "true");
  } else {
    dom.controls.inert = false;
    dom.controls.setAttribute("aria-hidden", "false");
  }
  if (restoreFocus && mobilePortraitQuery.matches) {
    dom.mobileMenuButton.focus({ preventScroll: true });
  }
  scheduleAutoAdvance();
}

function openMobileControls() {
  if (
    !mobilePortraitQuery.matches ||
    state.mobileMenuOpen ||
    state.modalOpen ||
    state.materialsOpen ||
    state.informationOpen
  ) {
    return;
  }
  cancelAutoAdvance();
  state.mobileMenuOpen = true;
  dom.controls.inert = false;
  dom.controls.setAttribute("aria-hidden", "false");
  dom.controls.classList.add("mobile-open");
  dom.mobileQuickControls.classList.add("menu-open");
  dom.mobileControlsBackdrop.hidden = false;
  dom.mobileMenuButton.setAttribute("aria-expanded", "true");
  dom.mobileControlsClose.focus({ preventScroll: true });
}

function syncMobileControlsLayout() {
  if (mobilePortraitQuery.matches) {
    closeMobileControls({ restoreFocus: false });
  } else {
    state.mobileMenuOpen = false;
    dom.controls.classList.remove("mobile-open");
    dom.mobileQuickControls.classList.remove("menu-open");
    dom.mobileControlsBackdrop.hidden = true;
    dom.mobileMenuButton.setAttribute("aria-expanded", "false");
    dom.controls.inert = false;
    dom.controls.setAttribute("aria-hidden", "false");
  }
}

function updateVolumeUI() {
  const percent = Math.round(state.masterVolume * 100);
  dom.volumeSlider.value = String(percent);
  dom.volumeValue.textContent = `${percent}%`;
  dom.muteButton.textContent = state.muted ? "ミュート解除" : "ミュート";
  dom.muteButton.setAttribute("aria-pressed", String(state.muted));
  dom.muteButton.setAttribute(
    "aria-label",
    state.muted ? "ゲーム音声のミュートを解除" : "ゲーム音声をミュート",
  );
  dom.mobileMuteButton.textContent = state.muted ? "ミュート解除" : "ミュート";
  dom.mobileMuteButton.setAttribute("aria-pressed", String(state.muted));
  dom.mobileMuteButton.setAttribute(
    "aria-label",
    state.muted ? "ゲーム音声のミュートを解除" : "ゲーム音声をミュート",
  );
}

function setMasterVolume(value) {
  const parsedValue = Number(value);
  state.masterVolume = Number.isFinite(parsedValue)
    ? clampVolume(parsedValue)
    : DEFAULT_MASTER_VOLUME;
  audio.applyMasterVolume();
  updateVolumeUI();
  saveMasterVolume(state.masterVolume);
  record("master-volume-change", { value: state.masterVolume });
}

function toggleMuted() {
  audio.setMuted(!state.muted);
  updateVolumeUI();
  record("master-mute-change", { muted: state.muted });
}

updateVolumeUI();
updateAutoControls();

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
      continue;
    }
    if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n") {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  if (field || row.length) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }
  if (rows[0]?.[0]?.charCodeAt(0) === 0xfeff) {
    rows[0][0] = rows[0][0].slice(1);
  }
  return rows;
}

function loadRows(csvText, label) {
  const matrix = parseCsv(csvText);
  const headers = matrix.shift();
  if (!headers || headers.length !== 11) {
    throw new Error(`${label}CSVの列数が11列ではありません。`);
  }
  return matrix
    .filter((row) => row.some((cell) => cell !== ""))
    .map((row) =>
      Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ""])),
    );
}

function validateMaterials(rows) {
  const rejectedDirectory = ["_rejected", "generated"].join("_");
  if (
    rows.some((row) =>
      [row.背景, row.UI素材, row.BGM, row.効果音].some((value) =>
        value.includes(rejectedDirectory),
      ),
    )
  ) {
    throw new Error("未採用素材への参照が含まれています。");
  }
}

function validatePrologueRows(rows) {
  if (rows.length !== PROLOGUE_TOTAL_ROW_COUNT) {
    throw new Error(`序章の進行行数が132ではありません: ${rows.length}`);
  }
  const visibleCount = rows.filter((row) => row.種別 !== "演出").length;
  const directionCount = rows.filter((row) => row.種別 === "演出").length;
  if (visibleCount !== PROLOGUE_VISIBLE_COUNT) {
    throw new Error(`序章の本文数が112ではありません: ${visibleCount}`);
  }
  if (directionCount !== PROLOGUE_DIRECTION_COUNT) {
    throw new Error(`序章の演出数が20ではありません: ${directionCount}`);
  }
  const counts = Object.fromEntries(
    Object.keys(PROLOGUE_COUNTS).map((scene) => [
      scene,
      rows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
  for (const [scene, expected] of Object.entries(PROLOGUE_COUNTS)) {
    if (counts[scene] !== expected) {
      throw new Error(`${scene}の行数が${expected}ではありません: ${counts[scene]}`);
    }
  }
  const unexpectedScenes = rows.filter(
    (row) => !Object.hasOwn(PROLOGUE_COUNTS, row.シーン番号),
  );
  if (unexpectedScenes.length) throw new Error("第一章以降の行が混入しています。");
  if (rows.some((row) => row.種別 === "選択肢")) {
    throw new Error("序章台本に選択肢が含まれています。");
  }
  const directives = rows
    .map((row, index) => (row.種別 === "演出" ? index + 1 : null))
    .filter(Boolean);
  if (
    directives.length !== PROLOGUE_DIRECTIVE_ROWS.size ||
    directives.some((rowNumber) => !PROLOGUE_DIRECTIVE_ROWS.has(rowNumber))
  ) {
    throw new Error("演出行の位置が確定台本と一致しません。");
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  if (visibleRows.some((row) => row.本文.includes(FORMAL_DECODE))) {
    throw new Error("SC0004の可視テキストに正式解読文が含まれています。");
  }
  validateMaterials(rows);
  return counts;
}

function validateChapterOneRows(rows) {
  if (rows.length !== 170) {
    throw new Error(`第一章CSVのデータ行が170ではありません: ${rows.length}`);
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  if (visibleRows.length !== CHAPTER_ONE_VISIBLE_COUNT) {
    throw new Error(
      `第一章の本文表示数が150ではありません: ${visibleRows.length}`,
    );
  }
  const counts = Object.fromEntries(
    Object.keys(CHAPTER_ONE_VISIBLE_COUNTS).map((scene) => [
      scene,
      visibleRows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
  for (const [scene, expected] of Object.entries(CHAPTER_ONE_VISIBLE_COUNTS)) {
    if (counts[scene] !== expected) {
      throw new Error(
        `${scene}の本文表示数が${expected}ではありません: ${counts[scene]}`,
      );
    }
  }
  if (
    rows.some(
      (row) => !Object.hasOwn(CHAPTER_ONE_VISIBLE_COUNTS, row.シーン番号),
    )
  ) {
    throw new Error("第一章CSVに対象外シーンが混入しています。");
  }
  if (rows.some((row) => row.種別 === "選択肢")) {
    throw new Error("第一章台本に選択肢が含まれています。");
  }
  const directives = rows
    .map((row, index) => (row.種別 === "演出" ? index + 1 : null))
    .filter(Boolean);
  if (
    directives.length !== CHAPTER_ONE_DIRECTIVE_ROWS.size ||
    directives.some(
      (rowNumber) => !CHAPTER_ONE_DIRECTIVE_ROWS.has(rowNumber),
    )
  ) {
    throw new Error("第一章の演出行位置が確定台本と一致しません。");
  }
  if (
    !rows.some(
      (row) =>
        row.シーン番号 === "SC1007" &&
        row.種別 === "ポケベル表示" &&
        row.本文 === CHAPTER_ONE_FINAL_SUBTITLE,
    )
  ) {
    throw new Error("SC1007の最終字幕が確定台本と一致しません。");
  }
  if (
    !rows.some(
      (row) =>
        row.シーン番号 === "SC1007" &&
        row.種別 === "演出" &&
        row.本文.includes(CHAPTER_ONE_PAGER_CODE) &&
        row.本文.includes(CHAPTER_ONE_PAGER_DISPLAY),
    )
  ) {
    throw new Error("SC1007の固定意味コード注記が見つかりません。");
  }
  validateMaterials(rows);
  return counts;
}

function validateChapterTwoRows(rows) {
  if (rows.length !== 187) {
    throw new Error(`第二章CSVのデータ行が187ではありません: ${rows.length}`);
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  if (visibleRows.length !== CHAPTER_TWO_VISIBLE_COUNT) {
    throw new Error(
      `第二章の本文表示数が162ではありません: ${visibleRows.length}`,
    );
  }
  const counts = Object.fromEntries(
    Object.keys(CHAPTER_TWO_VISIBLE_COUNTS).map((scene) => [
      scene,
      visibleRows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
  for (const [scene, expected] of Object.entries(CHAPTER_TWO_VISIBLE_COUNTS)) {
    if (counts[scene] !== expected) {
      throw new Error(
        `${scene}の本文表示数が${expected}ではありません: ${counts[scene]}`,
      );
    }
  }
  if (
    rows.some(
      (row) => !Object.hasOwn(CHAPTER_TWO_VISIBLE_COUNTS, row.シーン番号),
    )
  ) {
    throw new Error("第二章CSVに対象外シーンが混入しています。");
  }
  if (rows.some((row) => row.種別 === "選択肢")) {
    throw new Error("第二章台本に選択肢が含まれています。");
  }
  const directives = rows
    .map((row, index) => (row.種別 === "演出" ? index + 1 : null))
    .filter(Boolean);
  if (
    directives.length !== CHAPTER_TWO_DIRECTIVE_ROWS.size ||
    directives.some(
      (rowNumber) => !CHAPTER_TWO_DIRECTIVE_ROWS.has(rowNumber),
    )
  ) {
    throw new Error("第二章の演出行位置が確定台本と一致しません。");
  }
  if (
    !rows.some(
      (row) =>
        row.シーン番号 === "SC2007" &&
        row.種別 === "ポケベル表示" &&
        row.本文 === CHAPTER_TWO_FINAL_SUBTITLE,
    )
  ) {
    throw new Error("SC2007の最終字幕が確定台本と一致しません。");
  }
  if (
    !rows.some(
      (row) =>
        row.シーン番号 === "SC2007" &&
        row.種別 === "演出" &&
        row.本文.includes(CHAPTER_TWO_PAGER_CODE) &&
        row.本文.includes(CHAPTER_TWO_PAGER_DISPLAY),
    )
  ) {
    throw new Error("SC2007の固定意味コード注記が見つかりません。");
  }
  validateMaterials(rows);
  return counts;
}

function validateChapterThreeRows(rows) {
  if (rows.length !== 231) {
    throw new Error(`第三章CSVのデータ行が231ではありません: ${rows.length}`);
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  if (visibleRows.length !== CHAPTER_THREE_VISIBLE_COUNT) {
    throw new Error(
      `第三章の本文表示数が199ではありません: ${visibleRows.length}`,
    );
  }
  const counts = Object.fromEntries(
    Object.keys(CHAPTER_THREE_VISIBLE_COUNTS).map((scene) => [
      scene,
      visibleRows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
  for (const [scene, expected] of Object.entries(
    CHAPTER_THREE_VISIBLE_COUNTS,
  )) {
    if (counts[scene] !== expected) {
      throw new Error(
        `${scene}の本文表示数が${expected}ではありません: ${counts[scene]}`,
      );
    }
  }
  if (
    rows.some(
      (row) => !Object.hasOwn(CHAPTER_THREE_VISIBLE_COUNTS, row.シーン番号),
    )
  ) {
    throw new Error("第三章CSVに対象外シーンが混入しています。");
  }
  if (rows.some((row) => row.種別 === "選択肢")) {
    throw new Error("第三章台本に選択肢が含まれています。");
  }
  const directives = rows
    .map((row, index) => (row.種別 === "演出" ? index + 1 : null))
    .filter(Boolean);
  if (
    directives.length !== CHAPTER_THREE_DIRECTIVE_ROWS.size ||
    directives.some(
      (rowNumber) => !CHAPTER_THREE_DIRECTIVE_ROWS.has(rowNumber),
    )
  ) {
    throw new Error("第三章の演出行位置が確定台本と一致しません。");
  }
  if (
    !rows.some(
      (row) =>
        row.シーン番号 === "SC3002" &&
        row.種別 === "演出" &&
        row.本文.includes(CHAPTER_THREE_RECORDED_PAGER_CODE) &&
        row.本文.includes(CHAPTER_THREE_RECORDED_PAGER_DISPLAY),
    ) ||
    !rows.some(
      (row) =>
        row.シーン番号 === "SC3003" &&
        row.種別 === "演出" &&
        row.本文.includes(CHAPTER_THREE_RECORDED_PAGER_CODE) &&
        row.本文.includes(CHAPTER_THREE_RECORDED_PAGER_DISPLAY),
    )
  ) {
    throw new Error("SC3002／SC3003の受信記録コード注記が見つかりません。");
  }
  if (
    !rows.some(
      (row) =>
        row.シーン番号 === "SC3008" &&
        row.種別 === "演出" &&
        row.本文.includes(CHAPTER_THREE_FINAL_PAGER_CODE) &&
        row.本文.includes(CHAPTER_THREE_FINAL_PAGER_DISPLAY),
    ) ||
    !rows.some(
      (row) =>
        row.シーン番号 === "SC3008" &&
        row.種別 === "ポケベル表示" &&
        row.本文 === CHAPTER_THREE_FINAL_SUBTITLE,
    )
  ) {
    throw new Error("SC3008の固定意味コードまたは最終字幕が一致しません。");
  }
  validateMaterials(rows);
  return counts;
}

function validateChapterFourRows(rows) {
  if (rows.length !== 212) {
    throw new Error(`第四章CSVのデータ行が212ではありません: ${rows.length}`);
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  if (visibleRows.length !== CHAPTER_FOUR_VISIBLE_COUNT) {
    throw new Error(
      `第四章の本文表示数が184ではありません: ${visibleRows.length}`,
    );
  }
  const counts = Object.fromEntries(
    Object.keys(CHAPTER_FOUR_VISIBLE_COUNTS).map((scene) => [
      scene,
      visibleRows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
  for (const [scene, expected] of Object.entries(CHAPTER_FOUR_VISIBLE_COUNTS)) {
    if (counts[scene] !== expected) {
      throw new Error(
        `${scene}の本文表示数が${expected}ではありません: ${counts[scene]}`,
      );
    }
  }
  if (
    rows.some(
      (row) => !Object.hasOwn(CHAPTER_FOUR_VISIBLE_COUNTS, row.シーン番号),
    )
  ) {
    throw new Error("第四章CSVに対象外シーンが混入しています。");
  }
  if (rows.some((row) => row.種別 === "選択肢")) {
    throw new Error("第四章台本に選択肢が含まれています。");
  }
  const directives = rows
    .map((row, index) => (row.種別 === "演出" ? index + 1 : null))
    .filter(Boolean);
  if (
    directives.length !== CHAPTER_FOUR_DIRECTIVE_ROWS.size ||
    directives.some(
      (rowNumber) => !CHAPTER_FOUR_DIRECTIVE_ROWS.has(rowNumber),
    )
  ) {
    throw new Error("第四章の演出行位置が確定台本と一致しません。");
  }
  const pagerDisplays = rows
    .filter(
      (row) => row.シーン番号 === "SC4002" && row.種別 === "ポケベル表示",
    )
    .map((row) => row.本文);
  if (pagerDisplays.join("|") !== "22:17|02:17") {
    throw new Error("SC4002の時刻表示順が一致しません。");
  }
  if (
    rows.some(
      (row) =>
        row.シーン番号 === "SC4002" &&
        row.種別 !== "演出" &&
        /四人で、本当のことを話して|ヨニンメ/.test(row.本文),
    )
  ) {
    throw new Error("SC4002に未指定の正式解読文が表示されています。");
  }
  validateMaterials(rows);
  return counts;
}

function validateChapterFiveRows(rows) {
  if (rows.length !== 298) {
    throw new Error(`第五章CSVのデータ行が298ではありません: ${rows.length}`);
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  if (visibleRows.length !== CHAPTER_FIVE_VISIBLE_COUNT) {
    throw new Error(
      `第五章の本文表示数が255ではありません: ${visibleRows.length}`,
    );
  }
  const counts = Object.fromEntries(
    Object.keys(CHAPTER_FIVE_VISIBLE_COUNTS).map((scene) => [
      scene,
      visibleRows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
  for (const [scene, expected] of Object.entries(CHAPTER_FIVE_VISIBLE_COUNTS)) {
    if (counts[scene] !== expected) {
      throw new Error(
        `${scene}の本文表示数が${expected}ではありません: ${counts[scene]}`,
      );
    }
  }
  if (
    rows.some(
      (row) => !Object.hasOwn(CHAPTER_FIVE_VISIBLE_COUNTS, row.シーン番号),
    )
  ) {
    throw new Error("第五章CSVに対象外シーンが混入しています。");
  }
  if (rows.some((row) => row.種別 === "選択肢")) {
    throw new Error("第五章台本に選択肢が含まれています。");
  }
  const directives = rows
    .map((row, index) => (row.種別 === "演出" ? index + 1 : null))
    .filter(Boolean);
  if (
    directives.length !== CHAPTER_FIVE_DIRECTIVE_ROWS.size ||
    directives.some(
      (rowNumber) => !CHAPTER_FIVE_DIRECTIVE_ROWS.has(rowNumber),
    )
  ) {
    throw new Error("第五章の演出行位置が確定台本と一致しません。");
  }
  const sc5003Displays = visibleRows
    .filter(
      (row) => row.シーン番号 === "SC5003" && row.種別 === "ポケベル表示",
    )
    .map((row) => row.本文);
  if (sc5003Displays.join("|") !== "22:17") {
    throw new Error("SC5003の画面表示が受信時刻「22:17」だけではありません。");
  }
  const sc5006Displays = visibleRows
    .filter(
      (row) => row.シーン番号 === "SC5006" && row.種別 === "ポケベル表示",
    )
    .map((row) => row.本文);
  if (sc5006Displays.join("|") !== "02:17") {
    throw new Error("SC5006の画面表示が時刻「02:17」だけではありません。");
  }
  if (
    rows.some(
      (row) =>
        ["SC5003", "SC5006"].includes(row.シーン番号) &&
        row.種別 !== "演出" &&
        /\b\d{12}\b/.test(row.本文),
    )
  ) {
    throw new Error("第五章に未登録の12桁ポケベル数字列があります。");
  }
  const chapterFiveCanonText = visibleRows
    .filter((row) =>
      ["SC5006", "SC5008", "SC5009"].includes(row.シーン番号),
    )
    .map((row) => row.本文)
    .join("\n");
  const retiredChapterFivePatterns = [
    /観測小屋から遠ざかる.+懐中電灯を見た/,
    /香織にも.+灯りが見えていた/,
    /小屋の明かりを見た.+香織が中にいる/,
    /香織本人.+事件のあとに発見/,
  ];
  if (
    retiredChapterFivePatterns.some((pattern) =>
      pattern.test(chapterFiveCanonText),
    )
  ) {
    throw new Error("第五章CSVに廃止済みの1998年時系列が残っています。");
  }
  const requiredChapterFiveFacts = [
    "あの夜、香織とは一度も会わなかった",
    "観測小屋の中に、人の姿はなかった",
    "そのあと、香織は山荘へ戻ろうとして、小屋を出た",
    "山荘とは反対方向の川沿いで発見された",
    "翌朝、香織が戻っていないと分かっても",
  ];
  if (
    requiredChapterFiveFacts.some(
      (fact) => !chapterFiveCanonText.includes(fact),
    )
  ) {
    throw new Error("第五章CSVに確定済みの1998年時系列が不足しています。");
  }
  validateMaterials(rows);
  return counts;
}

function validateEndingRows(
  rows,
  label,
  expectedCounts,
  expectedRowCount,
  expectedDirectiveCount,
) {
  if (rows.length !== expectedRowCount) {
    throw new Error(`${label}CSVのデータ行が${expectedRowCount}ではありません: ${rows.length}`);
  }
  const visibleRows = rows.filter((row) => row.種別 !== "演出");
  const expectedVisible = Object.values(expectedCounts).reduce(
    (sum, count) => sum + count,
    0,
  );
  if (visibleRows.length !== expectedVisible) {
    throw new Error(
      `${label}の本文表示数が${expectedVisible}ではありません: ${visibleRows.length}`,
    );
  }
  for (const [scene, expected] of Object.entries(expectedCounts)) {
    const actual = visibleRows.filter((row) => row.シーン番号 === scene).length;
    if (actual !== expected) {
      throw new Error(`${scene}の本文表示数が${expected}ではありません: ${actual}`);
    }
  }
  if (rows.some((row) => !Object.hasOwn(expectedCounts, row.シーン番号))) {
    throw new Error(`${label}CSVに対象外シーンが混入しています。`);
  }
  const directives = rows.filter((row) => row.種別 === "演出");
  if (directives.length !== expectedDirectiveCount) {
    throw new Error(
      `${label}の演出行数が${expectedDirectiveCount}ではありません: ${directives.length}`,
    );
  }
  if (
    visibleRows.some(
      (row) =>
        /\b\d{12}\b/.test(row.本文) &&
        ![PAGER_CODE, CHAPTER_ONE_PAGER_CODE, CHAPTER_TWO_PAGER_CODE].includes(
          row.本文.replace(/\s/g, ""),
        ),
    )
  ) {
    throw new Error(`${label}に新しい12桁ポケベル数字列があります。`);
  }
  validateMaterials(rows);
  return Object.fromEntries(
    Object.keys(expectedCounts).map((scene) => [
      scene,
      visibleRows.filter((row) => row.シーン番号 === scene).length,
    ]),
  );
}

function validateFinalChapterRows(rows) {
  const counts = validateEndingRows(
    rows,
    "最終章",
    FINAL_CHAPTER_VISIBLE_COUNTS,
    38,
    6,
  );
  const choiceDirective = rows.find(
    (row) =>
      row.シーン番号 === "SC6003" &&
      row.種別 === "演出" &&
      row.本文.includes(FINAL_CHOICE_A) &&
      row.本文.includes(FINAL_CHOICE_B),
  );
  if (!choiceDirective) {
    throw new Error("SC6003の正式選択肢が台本にありません。");
  }
  return counts;
}

function validateTrueEndRows(rows) {
  if (
    rows.some(
      (row) =>
        row.本文.includes(FINAL_CHOICE_B) ||
        row.本文.includes("すべてを話す") ||
        row.本文.includes("ここで終わらせる"),
    )
  ) {
    throw new Error("TRUE END台本に非正式な分岐文言が含まれています。");
  }
  return validateEndingRows(
    rows,
    "TRUE END",
    TRUE_END_VISIBLE_COUNTS,
    59,
    12,
  );
}

function validateBadEndRows(rows) {
  const counts = validateEndingRows(
    rows,
    "BAD END",
    BAD_END_VISIBLE_COUNTS,
    34,
    10,
  );
  const text = rows.map((row) => row.本文).join("\n");
  for (const required of [
    "それは私の言葉じゃない",
    "また、私の気持ちを決めるの？",
    "君のために",
  ]) {
    if (!text.includes(required)) {
      throw new Error(`BAD END台本に必須文言がありません: ${required}`);
    }
  }
  return counts;
}

function addStoryNumbers(
  prologueRows,
  chapterOneRows,
  chapterTwoRows,
  chapterThreeRows,
  chapterFourRows,
  chapterFiveRows,
  finalChapterRows,
) {
  let prologueVisible = 0;
  const prologue = prologueRows.map((row, index) => {
    if (row.種別 !== "演出") prologueVisible += 1;
    return {
      ...row,
      storyNumber: prologueVisible,
      chapterId: "PROLOGUE",
      sourceRow: index + 1,
    };
  });
  let chapterVisible = 0;
  const chapter = chapterOneRows.map((row, index) => {
    if (row.種別 !== "演出") chapterVisible += 1;
    return {
      ...row,
      storyNumber: PROLOGUE_VISIBLE_COUNT + chapterVisible,
      chapterId: "CHAPTER_1",
      sourceRow: index + 1,
    };
  });
  let chapterTwoVisible = 0;
  const chapterTwo = chapterTwoRows.map((row, index) => {
    if (row.種別 !== "演出") chapterTwoVisible += 1;
    return {
      ...row,
      storyNumber:
        PROLOGUE_VISIBLE_COUNT + CHAPTER_ONE_VISIBLE_COUNT + chapterTwoVisible,
      chapterId: "CHAPTER_2",
      sourceRow: index + 1,
    };
  });
  let chapterThreeVisible = 0;
  const chapterThree = chapterThreeRows.map((row, index) => {
    if (row.種別 !== "演出") chapterThreeVisible += 1;
    return {
      ...row,
      storyNumber:
        PROLOGUE_VISIBLE_COUNT +
        CHAPTER_ONE_VISIBLE_COUNT +
        CHAPTER_TWO_VISIBLE_COUNT +
        chapterThreeVisible,
      chapterId: "CHAPTER_3",
      sourceRow: index + 1,
    };
  });
  let chapterFourVisible = 0;
  const chapterFour = chapterFourRows.map((row, index) => {
    if (row.種別 !== "演出") chapterFourVisible += 1;
    return {
      ...row,
      storyNumber:
        PROLOGUE_VISIBLE_COUNT +
        CHAPTER_ONE_VISIBLE_COUNT +
        CHAPTER_TWO_VISIBLE_COUNT +
        CHAPTER_THREE_VISIBLE_COUNT +
        chapterFourVisible,
      chapterId: "CHAPTER_4",
      sourceRow: index + 1,
    };
  });
  let chapterFiveVisible = 0;
  const chapterFive = chapterFiveRows.map((row, index) => {
    if (row.種別 !== "演出") chapterFiveVisible += 1;
    return {
      ...row,
      storyNumber:
        PROLOGUE_VISIBLE_COUNT +
        CHAPTER_ONE_VISIBLE_COUNT +
        CHAPTER_TWO_VISIBLE_COUNT +
        CHAPTER_THREE_VISIBLE_COUNT +
        CHAPTER_FOUR_VISIBLE_COUNT +
        chapterFiveVisible,
      chapterId: "CHAPTER_5",
      sourceRow: index + 1,
    };
  });
  let finalVisible = 0;
  const finalChapter = finalChapterRows.map((row, index) => {
    if (row.種別 !== "演出") finalVisible += 1;
    return {
      ...row,
      storyNumber:
        PROLOGUE_VISIBLE_COUNT +
        CHAPTER_ONE_VISIBLE_COUNT +
        CHAPTER_TWO_VISIBLE_COUNT +
        CHAPTER_THREE_VISIBLE_COUNT +
        CHAPTER_FOUR_VISIBLE_COUNT +
        CHAPTER_FIVE_VISIBLE_COUNT +
        finalVisible,
      chapterId: "FINAL_CHAPTER",
      sourceRow: index + 1,
    };
  });
  return [
    ...prologue,
    ...chapter,
    ...chapterTwo,
    ...chapterThree,
    ...chapterFour,
    ...chapterFive,
    ...finalChapter,
  ];
}

function addEndingStoryNumbers(rows, chapterId, commonVisibleCount) {
  let visible = 0;
  return rows.map((row, index) => {
    if (row.種別 !== "演出") visible += 1;
    return {
      ...row,
      storyNumber: commonVisibleCount + visible,
      chapterId,
      sourceRow: index + 1,
    };
  });
}

const AUTO_BASE_DELAY_MS = 1200;
const AUTO_DELAY_PER_CHARACTER_MS = 60;
const AUTO_MIN_DELAY_MS = 2000;
const AUTO_MAX_DELAY_MS = 7000;

function calculateAutoDelay(text) {
  const characterCount = Array.from(String(text ?? "").replace(/\s/g, "")).length;
  return Math.min(
    AUTO_MAX_DELAY_MS,
    Math.max(
      AUTO_MIN_DELAY_MS,
      AUTO_BASE_DELAY_MS + characterCount * AUTO_DELAY_PER_CHARACTER_MS,
    ),
  );
}

function cancelAutoAdvance() {
  state.autoAdvanceGeneration += 1;
  if (!state.autoAdvanceTimerId) return;
  clearTimeout(state.autoAdvanceTimerId);
  state.autoAdvanceTimerId = 0;
}

function updateAutoControls() {
  const label = state.autoEnabled ? "AUTO ON" : "AUTO OFF";
  const ariaLabel = state.autoEnabled
    ? "AUTOテキスト送りを無効にする"
    : "AUTOテキスト送りを有効にする";
  [dom.autoButton, dom.mobileAutoButton].forEach((button) => {
    button.textContent = label;
    button.setAttribute("aria-pressed", String(state.autoEnabled));
    button.setAttribute("aria-label", ariaLabel);
  });
}

function canAutoAdvance() {
  return (
    state.autoEnabled &&
    state.phase === "playing" &&
    !state.inputLocked &&
    !state.processing &&
    !state.ended &&
    !state.modalOpen &&
    !state.mobileMenuOpen &&
    !state.materialsOpen &&
    !state.informationOpen &&
    !dom.choiceOverlay.classList.contains("visible")
  );
}

function scheduleAutoAdvance(row = state.rows[state.index]) {
  cancelAutoAdvance();
  if (
    !state.autoEnabled ||
    !row ||
    row.種別 === "演出" ||
    state.phase !== "playing" ||
    state.inputLocked ||
    state.ended ||
    state.modalOpen ||
    state.mobileMenuOpen ||
    state.materialsOpen ||
    state.informationOpen ||
    dom.choiceOverlay.classList.contains("visible")
  ) {
    return;
  }
  const delayMs = calculateAutoDelay(row.本文);
  const scheduledIndex = state.index;
  const scheduledToken = state.runToken;
  const generation = state.autoAdvanceGeneration;
  state.autoAdvanceTimerId = window.setTimeout(() => {
    state.autoAdvanceTimerId = 0;
    if (
      generation !== state.autoAdvanceGeneration ||
      scheduledIndex !== state.index ||
      scheduledToken !== state.runToken ||
      !canAutoAdvance()
    ) {
      return;
    }
    record("auto-advance", {
      scene: row.シーン番号,
      storyNumber: row.storyNumber,
      delayMs,
    });
    void advance();
  }, delayMs);
  record("auto-scheduled", {
    scene: row.シーン番号,
    storyNumber: row.storyNumber,
    delayMs,
  });
}

function setAutoEnabled(enabled) {
  state.autoEnabled = Boolean(enabled);
  cancelAutoAdvance();
  updateAutoControls();
  record("auto-state-change", { enabled: state.autoEnabled });
  if (state.autoEnabled) scheduleAutoAdvance();
}

function toggleAuto() {
  setAutoEnabled(!state.autoEnabled);
}

function setInputLocked(locked) {
  if (locked) cancelAutoAdvance();
  state.inputLocked = locked;
  dom.stage.classList.toggle("input-locked", locked);
  dom.continueMark.classList.toggle("hidden", locked || state.ended);
  dom.textBox.setAttribute("aria-disabled", String(locked));
}

function hideText() {
  dom.textBox.classList.add("hidden");
  dom.speaker.textContent = "";
  dom.message.textContent = "";
}

function preloadImage(src) {
  if (!src) return Promise.resolve();
  if (imagePreloadCache.has(src)) return imagePreloadCache.get(src);
  const promise = new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.addEventListener(
      "load",
      () => {
        const decoded = typeof image.decode === "function" ? image.decode() : null;
        if (decoded && typeof decoded.then === "function") {
          decoded.catch(() => {}).finally(resolve);
        } else {
          resolve();
        }
      },
      { once: true },
    );
    image.addEventListener(
      "error",
      () => reject(new Error(`画像を読み込めませんでした: ${src}`)),
      { once: true },
    );
    image.src = src;
  }).catch((error) => {
    imagePreloadCache.delete(src);
    throw error;
  });
  imagePreloadCache.set(src, promise);
  return promise;
}

function resolveBackgroundAsset(src) {
  const mobile = MOBILE_BACKGROUND_QUERY.matches && MOBILE_BACKGROUND_ASSETS[src];
  return {
    logicalSrc: src,
    resolvedSrc: mobile || src,
    position: mobile ? MOBILE_BACKGROUND_POSITIONS[src] || "center center" : "center center",
  };
}

function applyBackgroundVisual(layer, logicalSrc, background) {
  const isNormalBackground = Boolean(MOBILE_BACKGROUND_ASSETS[logicalSrc]);
  layer.classList.toggle("mobile-layered-background", isNormalBackground);
  layer.classList.toggle(
    "group-photo-background",
    logicalSrc === SCENE_BACKGROUNDS.SC0003,
  );
  layer.style.backgroundImage = `url("${background.resolvedSrc}")`;
  layer.style.backgroundPosition = background.position;
  if (isNormalBackground) {
    layer.style.setProperty(
      "--mobile-background-image",
      `url("${background.resolvedSrc}")`,
    );
    layer.style.setProperty("--mobile-background-position", background.position);
  } else {
    layer.style.removeProperty("--mobile-background-image");
    layer.style.removeProperty("--mobile-background-position");
  }
}

async function refreshResponsiveBackground() {
  const current = dom.backgrounds[state.backgroundLayer];
  const logicalSrc = current?.dataset.src;
  if (!logicalSrc) return;
  const background = resolveBackgroundAsset(logicalSrc);
  try {
    await preloadImage(background.resolvedSrc);
    if (current.dataset.src !== logicalSrc) return;
    current.dataset.resolvedSrc = background.resolvedSrc;
    applyBackgroundVisual(current, logicalSrc, background);
    record("background-responsive-refresh", {
      src: logicalSrc,
      resolvedSrc: background.resolvedSrc,
      position: background.position,
    });
  } catch (error) {
    console.warn(`レスポンシブ背景を読み込めませんでした: ${background.resolvedSrc}`, error);
  }
}

function preloadUpcomingVisuals(index) {
  const sceneIds = [];
  const currentScene = state.rows[index]?.シーン番号;
  for (let cursor = index + 1; cursor < state.rows.length; cursor += 1) {
    const scene = state.rows[cursor].シーン番号;
    if (scene === currentScene) continue;
    if (sceneIds.includes(scene)) continue;
    sceneIds.push(scene);
    const background = SCENE_BACKGROUNDS[scene];
    if (background) {
      const resolvedBackground = resolveBackgroundAsset(background);
      void preloadImage(resolvedBackground.resolvedSrc).catch((error) => {
        if (error?.name === "AbortError") return;
        console.warn(`画像の先読みを完了できませんでした: ${background}`, error);
        record("image-preload-warning", {
          src: resolvedBackground.resolvedSrc,
          message: error instanceof Error ? error.message : String(error),
        });
      });
    }
    if (sceneIds.length >= 2) break;
  }
}

function ensurePagerImage() {
  const src = dom.pagerImage?.dataset.src;
  if (!src) return Promise.resolve();
  return preloadImage(src).then(() => {
    if (!dom.pagerImage.hasAttribute("src")) dom.pagerImage.src = src;
  });
}

function showText(row) {
  dom.textBox.classList.remove("hidden");
  dom.speaker.textContent =
    row.種別 === "地の文" || row.種別 === "ポケベル表示" ? "" : row.話者;
  dom.message.textContent = row.本文;
  record("display-visible", {
    scene: row.シーン番号,
    storyNumber: row.storyNumber,
    text: row.本文,
  });
  preloadUpcomingVisuals(state.index);
}

function updateHud(row, index) {
  dom.sceneNumber.textContent = row.シーン番号;
  dom.sceneName.textContent = SCENE_NAMES[row.シーン番号] ?? "";
  dom.progress.textContent = `${row.storyNumber} / ${state.totalStoryCount}`;
}

async function setBackground(src, durationMs = 0, token = state.runToken) {
  const current = dom.backgrounds[state.backgroundLayer];
  const nextIndex = state.backgroundLayer === 0 ? 1 : 0;
  const next = dom.backgrounds[nextIndex];
  if (current.dataset.src === src && Number.parseFloat(getComputedStyle(current).opacity) > 0) {
    return;
  }
  const background = resolveBackgroundAsset(src);
  await preloadImage(background.resolvedSrc);
  if (token !== state.runToken) throw abortError();
  next.dataset.src = src;
  next.dataset.resolvedSrc = background.resolvedSrc;
  applyBackgroundVisual(next, src, background);
  next.style.transitionDuration = `${durationMs}ms`;
  current.style.transitionDuration = `${durationMs}ms`;
  next.style.opacity = "1";
  current.style.opacity = "0";
  state.backgroundLayer = nextIndex;
  record("background-change", {
    src,
    resolvedSrc: background.resolvedSrc,
    position: background.position,
    durationMs,
  });
  if (durationMs > 0) await wait(durationMs, token);
}

function hidePager() {
  dom.pager.classList.remove("visible");
  dom.pager.setAttribute("aria-hidden", "true");
  dom.pagerCode.textContent = "";
  dom.pagerCaption.textContent = "";
  dom.pagerCaption.classList.remove("visible");
}

function showPager() {
  void ensurePagerImage().catch(handleAsyncError);
  dom.pager.classList.add("visible");
  dom.pager.setAttribute("aria-hidden", "false");
}

function setPagerCode(value) {
  dom.pagerCode.textContent = value;
  record("pager-code-stage", { value });
}

function showPagerCaption(value) {
  dom.pagerCaption.textContent = value;
  dom.pagerCaption.classList.add("visible");
  record("pager-caption-visible", { value });
}

function hideStoryImage() {
  dom.storyImageUi.classList.remove("visible", "bad-approach");
  dom.storyImageUi.setAttribute("aria-hidden", "true");
  dom.storyImage.removeAttribute("src");
  dom.storyImage.alt = "";
}

async function showStoryImage(src, alt = "", mode = "") {
  await preloadImage(src);
  dom.storyImageUi.classList.toggle("bad-approach", mode === "bad-approach");
  dom.storyImage.src = src;
  dom.storyImage.alt = alt;
  if (mode === "bad-approach") {
    void dom.storyImageUi.offsetWidth;
  }
  dom.storyImageUi.classList.add("visible");
  dom.storyImageUi.setAttribute("aria-hidden", "false");
  record("story-image-visible", { src, mode });
}

function hideFinalChoice() {
  dom.choiceOverlay.classList.remove("visible");
  dom.choiceOverlay.setAttribute("aria-hidden", "true");
  dom.choiceList.replaceChildren();
  state.choiceDecisionPending = false;
}

function hideEndingOverlay() {
  dom.endingOverlay.classList.remove(
    "visible",
    "true",
    "bad",
    "credits-mode",
    "credits-fading-out",
    "skip-enabled",
  );
  dom.endingOverlay.setAttribute("aria-hidden", "true");
  dom.endingOverlay.tabIndex = -1;
  dom.endingKicker.textContent = "";
  dom.endingTitle.textContent = "";
  dom.endingCredits.textContent = "";
  dom.endingCreditCard.classList.remove("visible");
  dom.endingCreditHeading.textContent = "";
  dom.endingCreditBody.textContent = "";
  dom.endingCreditGroups.replaceChildren();
  dom.endingCreditGroups.hidden = true;
  dom.endingThemeLabel.textContent = "";
  dom.endingThemeTitle.textContent = "";
  dom.endingThemeSource.textContent = "";
  dom.endingThemeCredit.hidden = true;
  dom.endingCreditHeading.hidden = false;
  dom.endingCreditBody.hidden = false;
  dom.endingCreditCard.classList.remove(
    "credit-layout-roles",
    "credit-layout-theme",
    "credit-layout-notice",
    "credit-layout-thanks",
  );
  dom.endingSkipInstruction.textContent = "";
}

function showEndingOverlay(kind) {
  recordEndingClear(kind);
  hideText();
  hidePager();
  hideStoryImage();
  hideFinalChoice();
  dom.endingOverlay.classList.remove("true", "bad");
  dom.endingOverlay.classList.add("visible", kind);
  dom.endingOverlay.setAttribute("aria-hidden", "false");
  if (kind === "true") {
    dom.endingKicker.textContent = "TRUE END";
    dom.endingTitle.textContent = "届いたメッセージ";
    dom.endingCredits.textContent = [
      "呪いのポケベル",
      "",
      "BGM",
      "Google Gemini 生成音源",
      "",
      "効果音",
      "効果音ラボ（一部）",
      "",
      "END",
    ].join("\n");
  } else {
    dom.endingKicker.textContent = "BAD END";
    dom.endingTitle.textContent = "君のために";
  }
  record("ending-visible", { kind });
}

function getTrueEndCreditCardIndex(elapsedMs) {
  return TRUE_END_CREDIT_CARDS.findIndex(
    (card) => elapsedMs >= card.startMs && elapsedMs < card.endMs,
  );
}

function renderTrueEndCreditCard(card) {
  dom.endingCreditHeading.textContent = "";
  dom.endingCreditBody.textContent = "";
  dom.endingCreditGroups.replaceChildren();
  dom.endingCreditGroups.hidden = true;
  dom.endingThemeLabel.textContent = "";
  dom.endingThemeTitle.textContent = "";
  dom.endingThemeSource.textContent = "";
  dom.endingThemeCredit.hidden = true;
  dom.endingCreditHeading.hidden = false;
  dom.endingCreditBody.hidden = false;
  dom.endingCreditCard.classList.remove(
    "credit-layout-roles",
    "credit-layout-theme",
    "credit-layout-notice",
    "credit-layout-thanks",
  );

  if (card.kind === "roles") {
    dom.endingCreditCard.classList.add("credit-layout-roles");
    dom.endingCreditHeading.hidden = true;
    dom.endingCreditBody.hidden = true;
    dom.endingCreditGroups.hidden = false;
    for (const group of card.groups) {
      const container = document.createElement("div");
      container.className = "ending-credit-group";
      const role = document.createElement("p");
      role.className = "ending-credit-role";
      role.textContent = group.role;
      const names = document.createElement("p");
      names.className = "ending-credit-names";
      names.textContent = group.names;
      container.append(role, names);
      dom.endingCreditGroups.append(container);
    }
    return;
  }

  if (card.kind === "theme") {
    dom.endingCreditCard.classList.add("credit-layout-theme");
    dom.endingCreditHeading.hidden = true;
    dom.endingCreditBody.hidden = true;
    dom.endingThemeCredit.hidden = false;
    dom.endingThemeLabel.textContent = card.label;
    dom.endingThemeTitle.textContent = card.title;
    dom.endingThemeSource.textContent = card.source;
    return;
  }

  if (card.kind) {
    dom.endingCreditCard.classList.add(`credit-layout-${card.kind}`);
  }
  dom.endingCreditHeading.textContent = card.heading ?? "";
  dom.endingCreditBody.textContent = card.body ?? "";
}

function renderTrueEndCreditFrame(elapsedMs) {
  if (!state.trueEndingCreditsActive) return;

  if (
    !state.trueEndingCreditsSkipEnabled &&
    elapsedMs >= TRUE_END_CREDITS_SKIP_UNLOCK_MS
  ) {
    state.trueEndingCreditsSkipEnabled = true;
    dom.endingOverlay.classList.add("skip-enabled");
    dom.endingSkipInstruction.textContent =
      "クリック／Enterでエンドロールをスキップ";
    record("true-ending-skip-enabled", { elapsedMs });
  }

  const cardIndex = getTrueEndCreditCardIndex(elapsedMs);
  if (cardIndex !== state.trueEndingCreditsCurrentCard) {
    state.trueEndingCreditsCurrentCard = cardIndex;
    dom.endingCreditCard.classList.remove("visible");
    if (cardIndex >= 0) {
      const card = TRUE_END_CREDIT_CARDS[cardIndex];
      renderTrueEndCreditCard(card);
      void dom.endingCreditCard.offsetWidth;
      dom.endingCreditCard.classList.add("visible");
      record("true-ending-credit-card", {
        cardIndex,
        kind: card.kind ?? "standard",
        heading: card.heading ?? "",
        body: card.body ?? "",
        groups: card.groups?.map((group) => ({ ...group })) ?? [],
        label: card.label ?? "",
        title: card.title ?? "",
        source: card.source ?? "",
        elapsedMs,
      });
    } else {
      dom.endingCreditHeading.textContent = "";
      dom.endingCreditBody.textContent = "";
      dom.endingCreditGroups.replaceChildren();
      dom.endingCreditGroups.hidden = true;
      dom.endingThemeCredit.hidden = true;
      record("true-ending-credit-black", { elapsedMs });
    }
  }

  if (cardIndex >= 0) {
    const card = TRUE_END_CREDIT_CARDS[cardIndex];
    if (card.endMs - elapsedMs <= TRUE_END_CREDITS_FADE_MS) {
      dom.endingCreditCard.classList.remove("visible");
    }
  }
}

function teardownTrueEndCredits({ resolve = true } = {}) {
  if (state.trueEndingCreditsRaf) {
    cancelAnimationFrame(state.trueEndingCreditsRaf);
  }
  if (state.trueEndingCreditsFallbackId) {
    clearTimeout(state.trueEndingCreditsFallbackId);
  }
  if (state.trueEndingCreditsAudio && state.trueEndingCreditsAudioEndedHandler) {
    state.trueEndingCreditsAudio.removeEventListener(
      "ended",
      state.trueEndingCreditsAudioEndedHandler,
    );
  }
  const completion = state.trueEndingCreditsResolve;
  state.trueEndingCreditsActive = false;
  state.trueEndingCreditsFinishing = false;
  state.trueEndingCreditsSkipEnabled = false;
  state.trueEndingCreditsStartedAt = 0;
  state.trueEndingCreditsRaf = 0;
  state.trueEndingCreditsFallbackId = 0;
  state.trueEndingCreditsAudio = null;
  state.trueEndingCreditsAudioEndedHandler = null;
  state.trueEndingCreditsResolve = null;
  state.trueEndingCreditsCurrentCard = -2;
  if (resolve && completion) completion();
}

function cancelTrueEndCredits() {
  if (!state.trueEndingCreditsActive && !state.trueEndingCreditsResolve) return;
  audio.stop("ending");
  teardownTrueEndCredits();
  record("true-ending-credits-cancelled");
}

function showTitleAfterTrueEnd(reason) {
  resetVisualState();
  applyTitleBackgroundFromEndingProgress();
  dom.startOverlay.classList.remove("dismissed");
  dom.startOverlay.setAttribute("aria-hidden", "false");
  dom.startOverlay.inert = false;
  state.phase = "ready";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  requestAnimationFrame(() => dom.startButton.focus());
  record("title-return-after-true-ending", { reason });
}

async function finishTrueEndCredits(reason) {
  if (
    !state.trueEndingCreditsActive ||
    state.trueEndingCreditsFinishing
  ) {
    return false;
  }
  state.trueEndingCreditsFinishing = true;
  const elapsedMs = performance.now() - state.trueEndingCreditsStartedAt;

  if (reason === "skip") {
    dom.endingCreditCard.classList.remove("visible");
    dom.endingOverlay.classList.add("credits-fading-out");
    await Promise.allSettled([
      audio.fadeTo(
        "ending",
        0,
        TRUE_END_CREDITS_FADE_MS,
        state.runToken,
      ),
      wait(TRUE_END_CREDITS_FADE_MS, state.runToken),
    ]);
  }

  audio.stopAll();
  record("true-ending-credits-complete", { reason, elapsedMs });
  recordEndingClear("true");
  const completion = state.trueEndingCreditsResolve;
  teardownTrueEndCredits({ resolve: false });
  showTitleAfterTrueEnd(reason);
  if (completion) completion();
  return true;
}

function requestTrueEndCreditsSkip() {
  if (
    !state.trueEndingCreditsActive ||
    !state.trueEndingCreditsSkipEnabled ||
    state.trueEndingCreditsFinishing
  ) {
    return false;
  }
  void finishTrueEndCredits("skip").catch(handleAsyncError);
  return true;
}

async function runTrueEndCredits(token = state.runToken) {
  if (state.trueEndingCreditsActive) return;
  audio.stopAll();
  hideText();
  hidePager();
  hideStoryImage();
  hideFinalChoice();
  hideEndingOverlay();
  dom.endingOverlay.classList.add("visible", "true", "credits-mode");
  dom.endingOverlay.setAttribute("aria-hidden", "false");
  dom.endingOverlay.tabIndex = 0;
  dom.endingSkipInstruction.textContent =
    "開始から5秒間はスキップできません";
  state.phase = "true-ending-credits";
  state.ended = true;
  state.trueEndingCreditsActive = true;
  state.trueEndingCreditsFinishing = false;
  state.trueEndingCreditsSkipEnabled = false;
  state.trueEndingCreditsCurrentCard = -2;
  setInputLocked(true);
  requestAnimationFrame(() => dom.endingOverlay.focus());

  const endingAudio = await audio.play("ending", SOUND.endingTheme, {
    loop: false,
    volume: 0,
    restart: true,
  });
  if (token !== state.runToken || !state.trueEndingCreditsActive) return;
  state.trueEndingCreditsAudio = endingAudio;
  state.trueEndingCreditsStartedAt = performance.now();
  record("true-ending-credits-start", {
    durationMs: TRUE_END_CREDITS_DURATION_MS,
    audioSrc: SOUND.endingTheme,
  });
  void audio
    .fadeTo(
      "ending",
      TRUE_END_CREDITS_VOLUME,
      TRUE_END_CREDITS_AUDIO_FADE_IN_MS,
      token,
    )
    .catch(handleAsyncError);

  const tick = () => {
    if (!state.trueEndingCreditsActive || token !== state.runToken) return;
    const elapsedMs = performance.now() - state.trueEndingCreditsStartedAt;
    renderTrueEndCreditFrame(elapsedMs);
    if (elapsedMs >= TRUE_END_CREDITS_DURATION_MS) {
      void finishTrueEndCredits("timeline-complete").catch(handleAsyncError);
      return;
    }
    state.trueEndingCreditsRaf = requestAnimationFrame(tick);
  };

  state.trueEndingCreditsAudioEndedHandler = () => {
    const elapsedMs = performance.now() - state.trueEndingCreditsStartedAt;
    record("true-ending-audio-ended", { elapsedMs });
    if (elapsedMs >= TRUE_END_CREDITS_DURATION_MS - 250) {
      void finishTrueEndCredits("audio-ended").catch(handleAsyncError);
    }
  };
  endingAudio.addEventListener("ended", state.trueEndingCreditsAudioEndedHandler, {
    once: true,
  });
  state.trueEndingCreditsFallbackId = window.setTimeout(() => {
    void finishTrueEndCredits("safety-timeout").catch(handleAsyncError);
  }, TRUE_END_CREDITS_DURATION_MS + 1500);
  renderTrueEndCreditFrame(0);
  state.trueEndingCreditsRaf = requestAnimationFrame(tick);

  await new Promise((resolve) => {
    state.trueEndingCreditsResolve = resolve;
  });
}

async function typePagerCode(token, value = PAGER_DISPLAY) {
  dom.pagerCode.textContent = "";
  for (const character of value) {
    dom.pagerCode.textContent += character;
    await wait(150, token);
  }
}

async function typePagerCaption(token, value) {
  dom.pagerCaption.textContent = "";
  dom.pagerCaption.classList.add("visible");
  record("pager-caption-typing-start", { value, timerCount: 1 });
  for (const character of value) {
    dom.pagerCaption.textContent += character;
    await wait(150, token);
  }
  record("pager-caption-typing-end", { value, timerCount: 1 });
}

async function flashOnce(token) {
  dom.flash.classList.remove("active");
  void dom.flash.offsetWidth;
  dom.flash.classList.add("active");
  await wait(75, token);
  dom.flash.classList.remove("active");
  await wait(75, token);
}

async function briefDarkPulse(token, durationMs = 100) {
  dom.dark.style.transitionDuration = "50ms";
  dom.dark.classList.add("opaque");
  await wait(durationMs, token);
  dom.dark.classList.remove("opaque");
  await wait(50, token);
}

async function enterBlackout(token) {
  dom.dark.style.transitionDuration = "150ms";
  dom.dark.classList.add("opaque");
  await waitForTransition(dom.dark, "opacity", 240, token);
  record("sc0005-blackout-complete");
}

function leaveBlackout() {
  dom.dark.classList.remove("opaque");
}

function handleAsyncError(error) {
  if (error?.name === "AbortError") return;
  showFatalError(error);
}

async function runSc0004Sequence(startIndex, token) {
  setInputLocked(true);
  try {
    audio.stopAll();
    hidePager();
    hideText();
    await setBackground(SCENE_BACKGROUNDS.SC0004, 0, token);
    state.index = startIndex;
    updateHud(state.rows[startIndex], startIndex);
    record("sc0004-silence-1-start");

    const narrationIndex = startIndex + 1;
    state.index = narrationIndex;
    updateHud(state.rows[narrationIndex], narrationIndex);
    showText(state.rows[narrationIndex]);
    await wait(1200, token);
    record("sc0004-silence-1-end");

    const ringIndex = startIndex + 2;
    state.index = ringIndex;
    updateHud(state.rows[ringIndex], ringIndex);
    record("sc0004-ring-start");
    await audio.playAndWait(
      "anomaly",
      SOUND.pagerAnomaly,
      { volume: 0.72 },
      token,
    );
    record("sc0004-ring-end");

    const silenceIndex = startIndex + 3;
    state.index = silenceIndex;
    updateHud(state.rows[silenceIndex], silenceIndex);
    hideText();
    hidePager();
    audio.stopAll();
    record("sc0004-silence-2-start");
    await wait(600, token);
    record("sc0004-silence-2-end");

    showPager();
    record("sc0004-ui-visible");
    const pagerIndex = startIndex + 4;
    state.index = pagerIndex;
    updateHud(state.rows[pagerIndex], pagerIndex);
    await typePagerCode(token);
    record("sc0004-code-complete", {
      internalValue: PAGER_CODE,
      displayValue: PAGER_DISPLAY,
    });
    setInputLocked(false);
  } catch (error) {
    if (token === state.runToken) setInputLocked(false);
    throw error;
  }
}

async function runSc0005SecondBlackout(startIndex, token) {
  setInputLocked(true);
  try {
    hideText();
    await audio.waitForEnd("loop", 5000, token);
    audio.stopAll();
    await enterBlackout(token);

    state.index = startIndex;
    updateHud(state.rows[startIndex], startIndex);
    record("sc0005-silence-start");
    await wait(800, token);
    record("sc0005-silence-end");

    const bgmIndex = startIndex + 1;
    state.index = bgmIndex;
    updateHud(state.rows[bgmIndex], bgmIndex);
    await audio.startBgm(SOUND.unfinished, 0.48, 800, token);
    const bgmStarted = performance.now();
    record("sc0005-bgm-start");
    leaveBlackout();

    await wait(120, token);
    await audio.play("floor", SOUND.floor, { loop: false, volume: 0.48 });
    const floorStarted = performance.now();
    record("sc0005-floor-start", { deltaFromBgm: floorStarted - bgmStarted });

    const floorIndex = startIndex + 2;
    state.index = floorIndex;
    updateHud(state.rows[floorIndex], floorIndex);
    showText(state.rows[floorIndex]);
    setInputLocked(false);
  } catch (error) {
    if (token === state.runToken) setInputLocked(false);
    throw error;
  }
}

async function handleChapterOneDirective(sourceRow, index, token) {
  switch (sourceRow) {
    case 1:
      await setBackground(SCENE_BACKGROUNDS.SC1001, 0, token);
      await audio.ensureBgm(SOUND.longWalk, 0.5, 300, token);
      dom.memoryVignette.classList.add("visible");
      await wait(800, token);
      return false;
    case 13:
      await wait(1000, token);
      return false;
    case 22:
      await Promise.all([
        setBackground(SCENE_BACKGROUNDS.SC1002, 1200, token),
        audio.crossfadeBgm(SOUND.summer, 0.5, 1200, token),
      ]);
      return false;
    case 23:
      await setBackground(SCENE_BACKGROUNDS.SC1002, 0, token);
      await audio.ensureBgm(SOUND.summer, 0.5, 0, token);
      await wait(800, token);
      return false;
    case 47:
      await setBackground(SCENE_BACKGROUNDS.SC1003, 600, token);
      return false;
    case 48:
      await setBackground(SCENE_BACKGROUNDS.SC1003, 0, token);
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      return false;
    case 61:
      await audio.fadeTo("bgm", 0.2, 120, token);
      await wait(600, token);
      return false;
    case 71:
      await audio.fadeTo("bgm", 0.5, 120, token);
      await setBackground(SCENE_BACKGROUNDS.SC1004, 600, token);
      return false;
    case 72:
      await setBackground(SCENE_BACKGROUNDS.SC1004, 0, token);
      await wait(400, token);
      await audio.ensureBgm(SOUND.longWalk, 0.5, 280, token);
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      return false;
    case 88:
      await audio.fadeTo("bgm", 0.158, 500, token);
      return false;
    case 93:
      await audio.fadeTo("bgm", 0.5, 220, token);
      return false;
    case 94:
      await audio.fadeTo("bgm", 0, 500, token);
      audio.stopAll();
      record("sc1005-silence-start");
      await wait(700, token);
      record("sc1005-silence-end");
      return false;
    case 100:
      await audio.playAndWait(
        "pager-normal",
        SOUND.pagerNormal,
        { volume: 0.6 },
        token,
      );
      return false;
    case 111:
      await audio.play("floor", SOUND.floor, { volume: 0.4 });
      await audio.ensureBgm(SOUND.longWalk, 0.5, 220, token);
      return false;
    case 117:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stop("bgm");
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC1006, 600, token);
      return false;
    case 118:
      await setBackground(SCENE_BACKGROUNDS.SC1006, 0, token);
      dom.memoryVignette.classList.remove("visible");
      await audio.ensureBgm(SOUND.longWalk, 0.5, 800, token);
      return false;
    case 143:
      dom.dark.classList.add("dim-five");
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stopAll();
      record("sc1007-silence-before-ring-start");
      await wait(1000, token);
      record("sc1007-silence-before-ring-end");
      return false;
    case 144:
      hideText();
      hidePager();
      record("sc1007-ring-start");
      await audio.playAndWait(
        "anomaly",
        SOUND.pagerAnomaly,
        { volume: 0.72 },
        token,
      );
      record("sc1007-ring-end");
      audio.stopAll();
      record("sc1007-silence-after-ring-start");
      await wait(800, token);
      record("sc1007-silence-after-ring-end");
      return false;
    case 148:
      showPager();
      await wait(300, token);
      setPagerCode(CHAPTER_ONE_PAGER_STAGES[0]);
      return false;
    case 170:
      setInputLocked(true);
      state.phase = "chapter-one-boundary";
      state.pendingCheckpoint = "CHAPTER_2_START";
      record("chapter-one-complete");
      showBoundarySavePrompt("CHAPTER_2_START");
      return true;
    default:
      throw new Error(`未実装の第一章演出行です: ${sourceRow}`);
  }
}

async function handleChapterTwoDirective(sourceRow, index, token) {
  switch (sourceRow) {
    case 1:
      await setBackground(SCENE_BACKGROUNDS.SC2001, 0, token);
      await wait(800, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 14:
      await wait(800, token);
      return false;
    case 25:
      await setBackground(SCENE_BACKGROUNDS.SC2002, 900, token);
      return false;
    case 26:
      await setBackground(SCENE_BACKGROUNDS.SC2002, 0, token);
      await wait(500, token);
      await audio.crossfadeBgm(SOUND.unfinished, 0.5, 500, token);
      dom.memoryVignette.classList.add("visible");
      return false;
    case 32:
      await audio.playAndWait(
        "telephone",
        SOUND.telephoneRing,
        { volume: 0.55 },
        token,
      );
      await audio.playAndWait(
        "telephone",
        SOUND.telephoneRing,
        { volume: 0.55 },
        token,
      );
      return false;
    case 40:
      audio.stop("telephone");
      audio.stop("bgm");
      record("sc2002-silence-start");
      await wait(900, token);
      record("sc2002-silence-end");
      return false;
    case 52:
      await audio.ensureBgm(SOUND.unfinished, 0.5, 300, token);
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      await setBackground(SCENE_BACKGROUNDS.SC2003, 500, token);
      return false;
    case 53:
      await setBackground(SCENE_BACKGROUNDS.SC2003, 0, token);
      await audio.ensureBgm(SOUND.unfinished, 0.5, 0, token);
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      return false;
    case 62:
      await audio.fadeTo("bgm", 0.158, 500, token);
      return false;
    case 77:
      await audio.fadeTo("bgm", 0.5, 300, token);
      return false;
    case 78:
      await setBackground(SCENE_BACKGROUNDS.SC2004, 800, token);
      await audio.play("environment", SOUND.heavyRain, {
        loop: true,
        volume: 0.38,
      });
      await wait(700, token);
      await audio.crossfadeBgm(SOUND.longWalk, 0.5, 500, token);
      return false;
    case 84:
      audio.stop("bgm");
      record("sc2004-bgm-pause-start");
      await wait(500, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 0, token);
      record("sc2004-bgm-pause-end");
      return false;
    case 104:
      await setBackground(SCENE_BACKGROUNDS.SC2005, 600, token);
      return false;
    case 105:
      await setBackground(SCENE_BACKGROUNDS.SC2005, 0, token);
      audio.stop("environment");
      await audio.play("wind", SOUND.wind, { loop: true, volume: 0.34 });
      await audio.play("footsteps-loop", SOUND.wetFootsteps, {
        loop: true,
        volume: 0.4,
      });
      return false;
    case 120: {
      audio.stop("bgm");
      const started = performance.now();
      record("sc2005-bgm-pause-start", {
        windPlaying: Boolean(audio.channels.get("wind")),
        footstepsPlaying: Boolean(audio.channels.get("footsteps-loop")),
      });
      await wait(600, token);
      const elapsedMs = performance.now() - started;
      record("sc2005-bgm-pause-end", {
        elapsedMs,
        windPlaying: Boolean(audio.channels.get("wind")),
        footstepsPlaying: Boolean(audio.channels.get("footsteps-loop")),
      });
      await audio.startBgm(SOUND.longWalk, 0.5, 0, token);
      return false;
    }
    case 130:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stop("bgm");
      audio.stop("wind");
      audio.stop("footsteps-loop");
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC2006, 600, token);
      return false;
    case 131:
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC2006, 0, token);
      await wait(800, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 500, token);
      return false;
    case 159:
      dom.dark.classList.add("dim-five");
      await audio.fadeTo("bgm", 0, 900, token);
      audio.stopAll();
      return false;
    case 160:
      audio.stopAll();
      state.chapterTwoPreRingSilenceStarted = performance.now();
      record("sc2007-silence-before-ring-start");
      await wait(1000, token);
      return false;
    case 161: {
      audio.stopAll();
      const elapsed = state.chapterTwoPreRingSilenceStarted
        ? performance.now() - state.chapterTwoPreRingSilenceStarted
        : 0;
      await wait(Math.max(0, 1100 - elapsed), token);
      record("sc2007-silence-before-ring-end", {
        elapsedMs: state.chapterTwoPreRingSilenceStarted
          ? performance.now() - state.chapterTwoPreRingSilenceStarted
          : 1100,
      });
      hideText();
      hidePager();
      record("sc2007-ring-start");
      await audio.playAndWait(
        "anomaly",
        SOUND.pagerAnomaly,
        { volume: 0.72 },
        token,
      );
      record("sc2007-ring-end");
      audio.stopAll();
      record("sc2007-silence-after-ring-start");
      const postRingStarted = performance.now();
      await wait(800, token);
      record("sc2007-silence-after-ring-end", {
        elapsedMs: performance.now() - postRingStarted,
      });
      return false;
    }
    case 165:
      showPager();
      await wait(300, token);
      setPagerCode(CHAPTER_TWO_PAGER_STAGES[0]);
      record("sc2007-ui-visible", {
        internalValue: CHAPTER_TWO_PAGER_CODE,
        displayValue: CHAPTER_TWO_PAGER_DISPLAY,
      });
      return false;
    case 170:
      setPagerCode(CHAPTER_TWO_PAGER_STAGES[1]);
      return false;
    case 173:
      setPagerCode(CHAPTER_TWO_PAGER_STAGES[2]);
      return false;
    case 175:
      await typePagerCaption(token, CHAPTER_TWO_FINAL_SUBTITLE);
      return false;
    case 187:
      setInputLocked(true);
      audio.stopAll();
      state.phase = "chapter-two-boundary";
      state.pendingCheckpoint = "CHAPTER_3_START";
      record("chapter-two-complete");
      showBoundarySavePrompt("CHAPTER_3_START");
      return true;
    default:
      throw new Error(`未実装の第二章演出行です: ${sourceRow}`);
  }
}

async function resumeChapterThreeBgm(
  token,
  fallbackSrc = SOUND.longWalk,
  fallbackVolume = 0.5,
) {
  if (!(await audio.resume("bgm"))) {
    await audio.startBgm(fallbackSrc, fallbackVolume, 0, token);
  }
}

async function handleChapterThreeDirective(sourceRow, index, token) {
  switch (sourceRow) {
    case 1:
      audio.stopAll();
      hidePager();
      await setBackground(SCENE_BACKGROUNDS.SC3001, 0, token);
      await wait(800, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 24:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stop("bgm");
      await wait(800, token);
      return false;
    case 26:
      await setBackground(SCENE_BACKGROUNDS.SC3002, 700, token);
      return false;
    case 27:
      audio.stopAll();
      hidePager();
      dom.memoryVignette.classList.add("visible");
      await setBackground(SCENE_BACKGROUNDS.SC3002, 0, token);
      await audio.startBgm(SOUND.seventhAndBroadway, 0.32, 400, token);
      return false;
    case 34:
      await audio.fadeTo("bgm", 0.2, 180, token);
      record("sc3002-normal-ring-start");
      await audio.playAndWait(
        "pager-normal",
        SOUND.pagerNormal,
        { volume: 0.6 },
        token,
      );
      record("sc3002-normal-ring-end");
      audio.stop("pager-normal");
      await audio.fadeTo("bgm", 0.32, 180, token);
      return false;
    case 37:
      showPager();
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      await wait(300, token);
      setPagerCode(CHAPTER_THREE_RECORDED_PAGER_DISPLAY);
      record("sc3002-record-visible", {
        internalValue: CHAPTER_THREE_RECORDED_PAGER_CODE,
        displayValue: CHAPTER_THREE_RECORDED_PAGER_DISPLAY,
      });
      return false;
    case 42:
      showPagerCaption(CHAPTER_THREE_RECORDED_SUBTITLE);
      return false;
    case 52:
      record("sc3002-post-record-hold-start");
      await wait(800, token);
      record("sc3002-post-record-hold-end");
      return false;
    case 54:
      await audio.fadeTo("bgm", 0, 500, token);
      audio.stop("bgm");
      await setBackground(SCENE_BACKGROUNDS.SC3003, 700, token);
      return false;
    case 55:
      audio.stopAll();
      hidePager();
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC3003, 0, token);
      await audio.startBgm(SOUND.stillnessAtThreshold, 0.36, 500, token);
      return false;
    case 60:
      showPager();
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      setPagerCode(CHAPTER_THREE_RECORDED_PAGER_DISPLAY);
      await wait(400, token);
      record("sc3003-record-visible", {
        internalValue: CHAPTER_THREE_RECORDED_PAGER_CODE,
        displayValue: CHAPTER_THREE_RECORDED_PAGER_DISPLAY,
      });
      return false;
    case 77:
      showPagerCaption(CHAPTER_THREE_RECORDED_SUBTITLE);
      return false;
    case 83:
      await audio.fadeTo("bgm", 0, 500, token);
      audio.stop("bgm");
      return false;
    case 84:
      audio.stopAll();
      hidePager();
      dom.memoryVignette.classList.add("visible");
      await Promise.all([
        setBackground(SCENE_BACKGROUNDS.SC3004, 700, token),
        audio.startBgm(SOUND.lightsOnWetPavement, 0.4, 500, token),
      ]);
      return false;
    case 96:
      audio.pause("bgm");
      record("sc3004-short-silence-start");
      await wait(700, token);
      record("sc3004-short-silence-end");
      await resumeChapterThreeBgm(token, SOUND.lightsOnWetPavement, 0.4);
      return false;
    case 109:
      await audio.fadeTo("bgm", 0, 500, token);
      audio.stop("bgm");
      await setBackground(SCENE_BACKGROUNDS.SC3005, 500, token);
      return false;
    case 110:
      await audio.startBgm(SOUND.longWalk, 0.5, 400, token);
      await setBackground(SCENE_BACKGROUNDS.SC3005, 500, token);
      showPager();
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      setPagerCode(CHAPTER_THREE_RECORDED_PAGER_DISPLAY);
      return false;
    case 116:
      audio.pause("bgm");
      await wait(600, token);
      await resumeChapterThreeBgm(token);
      return false;
    case 134:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stop("bgm");
      hidePager();
      dom.memoryVignette.classList.remove("visible");
      return false;
    case 135:
      await setBackground(SCENE_BACKGROUNDS.SC3006, 600, token);
      await wait(800, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 157:
      audio.pause("bgm");
      await wait(800, token);
      return false;
    case 166:
      await resumeChapterThreeBgm(token);
      return false;
    case 167:
      await audio.ensureBgm(SOUND.longWalk, 0.5, 0, token);
      return false;
    case 173:
      audio.pause("bgm");
      record("sc3007-time-silence-start");
      await wait(600, token);
      record("sc3007-time-silence-end");
      await resumeChapterThreeBgm(token);
      return false;
    case 199:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stopAll();
      return false;
    case 200:
      audio.stopAll();
      hidePager();
      state.chapterThreeSilentScene = true;
      await setBackground(SCENE_BACKGROUNDS.SC3008, 0, token);
      record("sc3008-complete-silence-start");
      return false;
    case 202:
      audio.stopAll();
      showPager();
      await wait(300, token);
      record("sc3008-ui-visible", {
        internalValue: CHAPTER_THREE_FINAL_PAGER_CODE,
        displayValue: CHAPTER_THREE_FINAL_PAGER_DISPLAY,
      });
      return false;
    case 204:
      audio.stopAll();
      setPagerCode(CHAPTER_THREE_FINAL_PAGER_STAGES[0]);
      return false;
    case 209:
      audio.stopAll();
      setPagerCode(CHAPTER_THREE_FINAL_PAGER_STAGES[1]);
      return false;
    case 214:
      audio.stopAll();
      setPagerCode(CHAPTER_THREE_FINAL_PAGER_STAGES[2]);
      return false;
    case 219:
      audio.stopAll();
      await typePagerCaption(token, CHAPTER_THREE_FINAL_SUBTITLE);
      record("sc3008-subtitle-complete");
      record("sc3008-complete-silence-end", {
        activeAudioChannels: audio.channels.size,
      });
      const subtitleCompletedAt = performance.now();
      await audio.startBgm(SOUND.whereMountainsBend, 0.46, 300, token);
      state.chapterThreeSilentScene = false;
      record("sc3008-bgm-after-subtitle", {
        src: SOUND.whereMountainsBend,
        deltaMs: performance.now() - subtitleCompletedAt,
      });
      return false;
    case 231:
      setInputLocked(true);
      state.phase = "chapter-three-boundary";
      state.pendingCheckpoint = "CHAPTER_4_START";
      record("sc3008-boundary-bgm-state", {
        activeBgmChannels: [...audio.channels.keys()].filter((channel) =>
          channel.startsWith("bgm"),
        ).length,
      });
      record("chapter-three-complete");
      showBoundarySavePrompt("CHAPTER_4_START");
      return true;
    default:
      throw new Error(`未実装の第三章演出行です: ${sourceRow}`);
  }
}

async function handleChapterFourDirective(sourceRow, index, token) {
  switch (sourceRow) {
    case 1:
      audio.stopAll();
      hidePager();
      await setBackground(SCENE_BACKGROUNDS.SC4001, 0, token);
      await wait(800, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 8:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stop("bgm");
      return false;
    case 25:
      hidePager();
      return false;
    case 26:
      audio.stopAll();
      hidePager();
      record("sc4002-pre-ring-silence-start");
      await wait(1200, token);
      record("sc4002-pre-ring-silence-end");
      await audio.playAndWait(
        "pager-anomaly",
        SOUND.pagerAnomaly,
        { volume: 0.62 },
        token,
      );
      audio.stop("pager-anomaly");
      record("sc4002-ring-complete");
      showPager();
      await wait(300, token);
      return false;
    case 34:
      await wait(600, token);
      setPagerCode("02:17");
      return false;
    case 36:
      audio.stopAll();
      record("sc4002-post-time-silence-start");
      await wait(800, token);
      record("sc4002-post-time-silence-end");
      return false;
    case 49:
      hidePager();
      audio.stopAll();
      await setBackground(SCENE_BACKGROUNDS.SC4003, 700, token);
      return false;
    case 50:
      await setBackground(SCENE_BACKGROUNDS.SC4003, 0, token);
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      await wait(600, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 57:
      audio.pause("bgm");
      record("sc4003-memo-silence-start");
      await wait(700, token);
      record("sc4003-memo-silence-end");
      await resumeChapterThreeBgm(token);
      await audio.fadeTo("bgm", 0.5, 400, token);
      return false;
    case 68:
      await audio.fadeTo("bgm", 0.3, 200, token);
      await audio.playAndWait(
        "telephone-ring",
        SOUND.telephoneRing,
        { volume: 0.5 },
        token,
      );
      audio.stop("telephone-ring");
      await audio.fadeTo("bgm", 0.5, 200, token);
      return false;
    case 78:
      await audio.ensureBgm(SOUND.longWalk, 0.5, 0, token);
      return false;
    case 79:
      await audio.play("electric-noise", SOUND.electricNoise, {
        loop: true,
        volume: 0.24,
      });
      return false;
    case 82:
      audio.pause("bgm");
      audio.pause("electric-noise");
      record("sc4004-route-silence-start");
      await wait(1000, token);
      record("sc4004-route-silence-end");
      await resumeChapterThreeBgm(token);
      await audio.resume("electric-noise");
      return false;
    case 100:
      audio.stop("electric-noise");
      return false;
    case 105:
      audio.stop("electric-noise");
      await audio.fadeTo("bgm", 0, 1000, token);
      audio.stop("bgm");
      await setBackground(SCENE_BACKGROUNDS.SC4005, 800, token);
      await audio.play("environment", SOUND.heavyRain, {
        loop: true,
        volume: 0.38,
      });
      await audio.play("thunder", SOUND.thunder, { volume: 0.3 });
      return false;
    case 106:
      await setBackground(SCENE_BACKGROUNDS.SC4005, 0, token);
      await wait(500, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 108:
      audio.pause("bgm");
      record("sc4005-rain-only-start");
      await wait(500, token);
      record("sc4005-rain-only-end");
      await resumeChapterThreeBgm(token);
      return false;
    case 128:
      await setBackground(SCENE_BACKGROUNDS.SC4006, 700, token);
      await audio.play("wet-footsteps", SOUND.wetFootsteps, {
        loop: false,
        volume: 0.4,
      });
      return false;
    case 129:
      await setBackground(SCENE_BACKGROUNDS.SC4006, 0, token);
      return false;
    case 137:
      audio.pause("bgm");
      record("sc4006-bgm-pause-start");
      await wait(600, token);
      record("sc4006-bgm-pause-end");
      await resumeChapterThreeBgm(token);
      return false;
    case 146:
      await audio.play("thunder", SOUND.thunder, { volume: 0.3 });
      return false;
    case 157:
      audio.stop("wet-footsteps");
      audio.stop("environment");
      await setBackground(SCENE_BACKGROUNDS.SC4007, 800, token);
      await audio.play("wind", SOUND.wind, { loop: true, volume: 0.32 });
      return false;
    case 158:
      await setBackground(SCENE_BACKGROUNDS.SC4007, 0, token);
      return false;
    case 167:
      audio.pause("bgm");
      record("sc4007-bgm-pause-start");
      await wait(800, token);
      record("sc4007-bgm-pause-end");
      await resumeChapterThreeBgm(token);
      return false;
    case 172:
      await audio.play("thunder", SOUND.thunder, { volume: 0.3 });
      return false;
    case 184:
      await audio.fadeTo("bgm", 0, 1200, token);
      audio.stop("bgm");
      audio.stop("wind");
      await setBackground(SCENE_BACKGROUNDS.SC4008, 1000, token);
      await audio.play("environment", SOUND.heavyRain, {
        loop: true,
        volume: 0.38,
      });
      await audio.play("wind", SOUND.wind, { loop: true, volume: 0.32 });
      return false;
    case 185:
      await setBackground(SCENE_BACKGROUNDS.SC4008, 0, token);
      await wait(2000, token);
      await audio.fadeTo("environment", 0.095, 1500, token);
      return false;
    case 212:
      stopNonBgmAudio();
      setInputLocked(true);
      state.phase = "chapter-four-boundary";
      state.pendingCheckpoint = "AFTER_CHAPTER_4";
      record("chapter-four-complete");
      showBoundarySavePrompt("AFTER_CHAPTER_4");
      return true;
    default:
      throw new Error(`未実装の第四章演出行です: ${sourceRow}`);
  }
}

async function handleChapterFiveDirective(sourceRow, index, token) {
  switch (sourceRow) {
    case 1:
      stopNonBgmAudio();
      hidePager();
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC5001, 700, token);
      audio.stop("bgm");
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      await wait(500, token);
      await audio.startBgm(SOUND.unfinished, 0.4, 500, token);
      await audio.play("electric-noise", SOUND.electricNoise, {
        loop: true,
        volume: 0.16,
      });
      return false;
    case 26:
      dom.vignette.classList.add("visible");
      record("sc5001-relics-highlight-start");
      await wait(500, token);
      audio.stop("bgm");
      audio.stop("electric-noise");
      record("sc5001-relics-silence-start");
      await wait(800, token);
      record("sc5001-relics-silence-end");
      await audio.startBgm(SOUND.longWalk, 0.34, 400, token);
      return false;
    case 33:
      hideText();
      dom.dark.classList.add("opaque");
      await wait(500, token);
      return false;
    case 34:
      dom.vignette.classList.remove("visible");
      dom.memoryVignette.classList.add("visible");
      await setBackground(SCENE_BACKGROUNDS.SC5001A, 800, token);
      dom.dark.classList.remove("opaque");
      await audio.ensureBgm(SOUND.longWalk, 0.34, 300, token);
      return false;
    case 37:
      await setBackground(CHAPTER_FIVE_CUTINS.workJackets, 500, token);
      return false;
    case 41:
      await setBackground(CHAPTER_FIVE_CUTINS.contractNonrenewal, 500, token);
      return false;
    case 49:
      await setBackground(CHAPTER_FIVE_CUTINS.overdueMail, 500, token);
      return false;
    case 52:
      await setBackground(SCENE_BACKGROUNDS.SC5001A, 500, token);
      return false;
    case 58:
      await setBackground(CHAPTER_FIVE_CUTINS.wallMemos, 500, token);
      return false;
    case 61:
      await setBackground(SCENE_BACKGROUNDS.SC5001A, 500, token);
      return false;
    case 64:
      await audio.play("wet-footsteps", SOUND.wetFootsteps, {
        loop: false,
        volume: 0.36,
      });
      await setBackground(SCENE_BACKGROUNDS.SC5001B, 800, token);
      return false;
    case 65:
      audio.stop("bgm");
      await audio.startBgm(SOUND.summer, 0.34, 500, token);
      await audio.play("wind", SOUND.wind, { loop: true, volume: 0.22 });
      return false;
    case 91:
      audio.stop("bgm");
      audio.stop("wet-footsteps");
      audio.stop("wind");
      record("sc5001b-reflection-silence-start");
      await wait(500, token);
      record("sc5001b-reflection-silence-end");
      return false;
    case 94:
      await audio.startBgm(SOUND.longWalk, 0.34, 400, token);
      return false;
    case 96:
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC5001, 800, token);
      return false;
    case 110:
      await audio.play("electric-noise", SOUND.electricNoise, {
        loop: true,
        volume: 0.14,
      });
      return false;
    case 114:
      audio.stop("bgm");
      audio.stop("electric-noise");
      hideText();
      dom.dark.classList.add("opaque");
      await wait(400, token);
      await setBackground(SCENE_BACKGROUNDS.SC5002, 600, token);
      dom.dark.classList.remove("opaque");
      return false;
    case 115:
      await setBackground(SCENE_BACKGROUNDS.SC5002, 0, token);
      await wait(400, token);
      await audio.startBgm(SOUND.unfinished, 0.4, 400, token);
      dom.memoryVignette.classList.add("visible");
      return false;
    case 128:
      await audio.playAndWait(
        "telephone-ring",
        SOUND.telephoneRing,
        { volume: 0.5 },
        token,
      );
      audio.stop("telephone-ring");
      await briefDarkPulse(token, 100);
      return false;
    case 144:
      await audio.fadeTo("bgm", 0, 500, token);
      audio.stop("bgm");
      await flashOnce(token);
      return false;
    case 151:
      audio.stopAll();
      record("sc5002-post-send-silence-start");
      await wait(1000, token);
      record("sc5002-post-send-silence-end");
      await setBackground(SCENE_BACKGROUNDS.SC5003, 500, token);
      return false;
    case 156:
      audio.stopAll();
      hidePager();
      record("sc5003-pre-ring-silence-start");
      await wait(800, token);
      record("sc5003-pre-ring-silence-end");
      await audio.playAndWait(
        "pager-normal",
        SOUND.pagerNormal,
        { volume: 0.6 },
        token,
      );
      audio.stop("pager-normal");
      return false;
    case 159:
      hideText();
      hidePager();
      audio.stopAll();
      record("sc5003-post-ring-silence-start");
      await wait(700, token);
      record("sc5003-post-ring-silence-end");
      showPager();
      await wait(300, token);
      setPagerCode("22:17");
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      record("sc5003-time-visible", { value: "22:17" });
      return false;
    case 170:
      hidePager();
      dom.memoryVignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC5004, 800, token);
      return false;
    case 171:
      await setBackground(SCENE_BACKGROUNDS.SC5004, 0, token);
      await audio.play("environment", SOUND.heavyRain, {
        loop: true,
        volume: 0.38,
      });
      await audio.play("wet-footsteps", SOUND.wetFootsteps, {
        loop: false,
        volume: 0.4,
      });
      await wait(500, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 182:
      audio.pause("bgm");
      record("sc5004-bgm-only-silence-start");
      await wait(500, token);
      record("sc5004-bgm-only-silence-end");
      await audio.resume("bgm");
      await audio.fadeTo("bgm", 0.34, 300, token);
      return false;
    case 190:
      audio.stop("wet-footsteps");
      await audio.fadeTo("environment", 0.12, 500, token);
      await setBackground(SCENE_BACKGROUNDS.SC5005, 700, token);
      return false;
    case 191:
      await setBackground(SCENE_BACKGROUNDS.SC5005, 0, token);
      await wait(600, token);
      await audio.ensureBgm(SOUND.longWalk, 0.5, 400, token);
      dom.vignette.classList.add("visible");
      return false;
    case 197:
      await audio.playAndWait(
        "telephone-ring",
        SOUND.telephoneRing,
        { volume: 0.48 },
        token,
      );
      audio.stop("telephone-ring");
      return false;
    case 211:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stopAll();
      record("sc5005-send-silence-start");
      await wait(800, token);
      record("sc5005-send-silence-end");
      dom.vignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC5006, 700, token);
      return false;
    case 212:
      await setBackground(SCENE_BACKGROUNDS.SC5006, 0, token);
      await audio.play("environment", SOUND.heavyRain, {
        loop: true,
        volume: 0.38,
      });
      await audio.play("wet-footsteps", SOUND.wetFootsteps, {
        loop: false,
        volume: 0.4,
      });
      await audio.startBgm(SOUND.unfinished, 0.4, 500, token);
      dom.memoryVignette.classList.add("visible");
      record("sc5006-following-start");
      return false;
    case 220:
      audio.pause("bgm");
      await audio.fadeTo("wet-footsteps", 0.14, 100, token);
      record("sc5006-bgm-pause-start");
      await wait(800, token);
      record("sc5006-bgm-pause-end");
      await audio.resume("bgm");
      await audio.fadeTo("wet-footsteps", 0.4, 100, token);
      return false;
    case 231:
      await audio.fadeTo("bgm", 0, 800, token);
      audio.stop("bgm");
      await audio.play("wet-footsteps", SOUND.wetFootsteps, {
        loop: false,
        volume: 0.4,
      });
      record("sc5006-flashlight-turns-back");
      return false;
    case 236:
      audio.stopAll();
      await setBackground(SCENE_BACKGROUNDS.SC5008, 700, token);
      dom.memoryVignette.classList.remove("visible");
      dom.vignette.classList.add("visible");
      record("sc5006-empty-hut-visible");
      return false;
    case 238:
      audio.stopAll();
      await setBackground(SCENE_BACKGROUNDS.SC5008, 0, token);
      await audio.play("electric-noise", SOUND.electricNoise, {
        loop: true,
        volume: 0.16,
      });
      showPager();
      setPagerCode("");
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      return false;
    case 241:
      hidePager();
      dom.vignette.classList.add("visible");
      record("sc5006-pager-hidden-for-emergency-phone");
      return false;
    case 248:
      record("sc5006-emergency-phone-input-incomplete");
      return false;
    case 251:
      hidePager();
      audio.stop("electric-noise");
      audio.stopAll();
      record("sc5006-post-noise-silence-start");
      await wait(1500, token);
      record("sc5006-post-noise-silence-end");
      dom.dark.style.transitionDuration = "150ms";
      dom.dark.classList.add("opaque");
      await waitForTransition(dom.dark, "opacity", 240, token);
      record("sc5008-search-blackout-complete");
      return false;
    case 256:
      audio.stopAll();
      await setBackground(SCENE_BACKGROUNDS.SC5008_RIVERSIDE, 0, token);
      dom.dark.style.transitionDuration = "1200ms";
      dom.dark.classList.remove("opaque");
      await waitForTransition(dom.dark, "opacity", 1300, token);
      dom.dark.style.transitionDuration = "";
      record("sc5008-riverside-reveal-complete");
      dom.vignette.classList.remove("visible");
      return false;
    case 258:
      audio.stopAll();
      record("sc5008-riverside-hold-start");
      await wait(2500, token);
      record("sc5008-riverside-hold-end");
      dom.dark.style.transitionDuration = "700ms";
      dom.dark.classList.add("opaque");
      await waitForTransition(dom.dark, "opacity", 800, token);
      await setBackground(SCENE_BACKGROUNDS.SC5009, 0, token);
      dom.dark.style.transitionDuration = "900ms";
      dom.dark.classList.remove("opaque");
      await waitForTransition(dom.dark, "opacity", 1000, token);
      dom.dark.style.transitionDuration = "";
      record("sc5009-opening-silence-start");
      await wait(1000, token);
      record("sc5009-opening-silence-end");
      await audio.startBgm(SOUND.longWalk, 0.5, 1200, token);
      return false;
    case 279:
      record("sc5009-motive-pause-start");
      await wait(800, token);
      record("sc5009-motive-pause-end");
      return false;
    case 284:
      audio.stop("bgm");
      record("sc5009-confession-silence-start");
      await wait(1200, token);
      record("sc5009-confession-silence-end");
      await audio.startBgm(SOUND.longWalk, 0.34, 400, token);
      return false;
    case 298:
      await audio.fadeTo("bgm", 0, 1000, token);
      audio.stopAll();
      hidePager();
      setInputLocked(true);
      state.phase = "chapter-five-boundary";
      state.pendingCheckpoint = "CHAPTER_6_START";
      record("chapter-five-complete");
      showBoundarySavePrompt("CHAPTER_6_START");
      return true;
    default:
      throw new Error(`未実装の第五章演出行です: ${sourceRow}`);
  }
}

function showFinalChoice() {
  hideText();
  hidePager();
  audio.stopAll();
  state.phase = "final-choice";
  state.choiceDecisionPending = false;
  setInputLocked(true);
  dom.choiceList.replaceChildren();
  const choices = [
    { label: FINAL_CHOICE_A, branch: "true" },
    { label: FINAL_CHOICE_B, branch: "bad" },
  ];
  choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = choice.label;
    button.dataset.branch = choice.branch;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      void chooseFinalBranch(choice.branch);
    });
    button.addEventListener("focus", () => {
      dom.choiceList
        .querySelectorAll(".choice-button")
        .forEach((item) => item.classList.toggle("selected", item === button));
    });
    dom.choiceList.append(button);
    if (index === 0) button.classList.add("selected");
  });
  dom.choiceOverlay.classList.add("visible");
  dom.choiceOverlay.setAttribute("aria-hidden", "false");
  dom.choiceList.querySelector(".choice-button")?.focus({ preventScroll: true });
  record("final-choice-visible", {
    choiceA: FINAL_CHOICE_A,
    choiceB: FINAL_CHOICE_B,
  });
}

async function chooseFinalBranch(branch) {
  if (
    state.phase !== "final-choice" ||
    state.choiceDecisionPending ||
    !["true", "bad"].includes(branch)
  ) {
    return;
  }
  state.choiceDecisionPending = true;
  state.processing = true;
  dom.choiceList
    .querySelectorAll("button")
    .forEach((button) => (button.disabled = true));
  const token = state.runToken;
  const branchRows = branch === "true" ? state.trueEndRows : state.badEndRows;
  state.selectedEnding = branch;
  state.rows = [...state.baseRows, ...branchRows];
  state.totalStoryCount =
    COMMON_VISIBLE_COUNT +
    (branch === "true" ? TRUE_END_VISIBLE_COUNT : BAD_END_VISIBLE_COUNT);
  record("final-choice-decided", { branch });
  try {
    hideFinalChoice();
    dom.dark.style.transitionDuration = "600ms";
    dom.dark.classList.add("opaque");
    await wait(600, token);
    state.phase = "playing";
    state.ended = false;
    await processIndex(state.index + 1, token);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

async function handleFinalChapterDirective(row, index, token) {
  const text = row.本文;
  if (text.startsWith("最終章開始：")) {
    audio.stopAll();
    hidePager();
    hideStoryImage();
    await setBackground(SCENE_BACKGROUNDS.SC6001, 0, token);
    dom.dark.classList.remove("opaque");
    return false;
  }
  if (text.startsWith("SC6001着信：")) {
    audio.stopAll();
    hideText();
    hidePager();
    await wait(1300, token);
    await audio.playAndWait(
      "anomaly",
      SOUND.pagerAnomaly,
      { volume: 0.72 },
      token,
    );
    audio.stopAll();
    await wait(1000, token);
    showPager();
    return false;
  }
  if (text.startsWith("SC6001終了：")) {
    await wait(800, token);
    hidePager();
    audio.stopAll();
    return false;
  }
  if (text.startsWith("SC6002開始：")) {
    await audio.startBgm(SOUND.longWalk, 0.34, 1000, token);
    return false;
  }
  if (text.startsWith("SC6002終了：")) {
    await audio.fadeTo("bgm", 0, 1000, token);
    audio.stopAll();
    await wait(800, token);
    return false;
  }
  if (text.startsWith("SC6003選択：")) {
    showFinalChoice();
    return true;
  }
  throw new Error(`未実装の最終章演出です: ${text}`);
}

async function handleTrueEndDirective(row, index, token) {
  const text = row.本文;
  if (text.startsWith("SC7001開始：")) {
    hideFinalChoice();
    dom.dark.classList.remove("opaque");
    await setBackground(SCENE_BACKGROUNDS.SC7001, 0, token);
    await showStoryImage(
      "assets/images/cg/kaori_letter_1998_v101.webp",
      "香織の手紙",
    );
    await wait(1000, token);
    await audio.startBgm(SOUND.longWalk, 0.34, 1200, token);
    return false;
  }
  if (text.startsWith("SC7001終了：")) {
    await wait(800, token);
    return false;
  }
  if (text.startsWith("SC7002開始：")) {
    hideStoryImage();
    return false;
  }
  if (text.startsWith("直人の告白後、")) {
    audio.stop("bgm");
    await wait(1000, token);
    await audio.startBgm(SOUND.longWalk, 0.3, 500, token);
    return false;
  }
  if (text.startsWith("SC7002終了：")) {
    await wait(800, token);
    return false;
  }
  if (text.startsWith("SC7003開始：")) {
    await showStoryImage(
      "assets/images/cg/kaori_letter_1998_v101.webp",
      "香織の手紙",
    );
    return false;
  }
  if (text.startsWith("署名『香織より』")) {
    audio.stop("bgm");
    await wait(1200, token);
    return false;
  }
  if (text.startsWith("SC7003終了：")) {
    hideStoryImage();
    await audio.startBgm(SOUND.longWalk, 0.3, 500, token);
    return false;
  }
  if (text.startsWith("SC7004開始：")) {
    await setBackground(SCENE_BACKGROUNDS.SC7004, 1000, token);
    await audio.play("environment", SOUND.wind, {
      loop: true,
      volume: 0.22,
    });
    return false;
  }
  if (text.startsWith("SC7004終了：")) {
    audio.stopAll();
    await wait(800, token);
    dom.dark.classList.add("opaque");
    return false;
  }
  if (text.startsWith("SC7005開始：")) {
    audio.stopAll();
    await setBackground(SCENE_BACKGROUNDS.SC7005, 0, token);
    dom.dark.style.transitionDuration = "1200ms";
    dom.dark.classList.remove("opaque");
    await wait(1200, token);
    return false;
  }
  if (text.startsWith("TRUE END表示：")) {
    await wait(1500, token);
    await runTrueEndCredits(token);
    return true;
  }
  throw new Error(`未実装のTRUE END演出です: ${text}`);
}

async function handleBadEndDirective(row, index, token) {
  const text = row.本文;
  if (text.startsWith("SC8001開始：")) {
    hideFinalChoice();
    dom.dark.classList.remove("opaque");
    await setBackground(SCENE_BACKGROUNDS.SC8001, 0, token);
    await wait(800, token);
    await audio.startBgm(SOUND.unfinished, 0.32, 600, token);
    return false;
  }
  if (text.startsWith("SC8001終了：")) {
    await audio.fadeTo("bgm", 0, 1000, token);
    audio.stopAll();
    await wait(800, token);
    return false;
  }
  if (text.startsWith("SC8002着信：")) {
    audio.stopAll();
    hidePager();
    await audio.playAndWait(
      "anomaly",
      SOUND.pagerAnomaly,
      { volume: 0.72 },
      token,
    );
    audio.stopAll();
    await wait(1000, token);
    showPager();
    return false;
  }
  if (text.startsWith("香織の拒絶前：")) {
    audio.stopAll();
    await wait(1000, token);
    return false;
  }
  if (text.startsWith("SC8002終了：")) {
    await wait(1500, token);
    hidePager();
    return false;
  }
  if (text.startsWith("SC8003開始：")) {
    hidePager();
    hideStoryImage();
    audio.stopAll();
    await wait(3000, token);
    return false;
  }
  if (text.startsWith("香織接近：")) {
    await showStoryImage(
      "assets/images/cg/bad_end_kaori_approach_v101.webp",
      "近づく香織",
      "bad-approach",
    );
    await wait(3700, token);
    await audio.play("sfx", SOUND.dissonance, { volume: 0.62 });
    await wait(300, token);
    return false;
  }
  if (text.startsWith("SC8003終了：")) {
    await wait(500, token);
    return false;
  }
  if (text.startsWith("SC8004開始：")) {
    await audio.play("noise", SOUND.electricNoise, {
      loop: false,
      volume: 0.48,
    });
    return false;
  }
  if (text.startsWith("BAD END表示：")) {
    audio.stopAll();
    showEndingOverlay("bad");
    state.phase = "bad-ending";
    state.ended = true;
    setInputLocked(true);
    record("bad-ending-safe-stop");
    return true;
  }
  throw new Error(`未実装のBAD END演出です: ${text}`);
}

async function handleDirective(oneBasedRow, index, token) {
  switch (oneBasedRow) {
    case 1:
      setInputLocked(true);
      hideText();
      dom.dark.classList.add("opaque");
      await audio.play("environment", SOUND.heavyRain, {
        loop: true,
        volume: 0.38,
      });
      await wait(800, token);
      dom.dark.style.transitionDuration = "1000ms";
      dom.dark.classList.remove("opaque");
      void setBackground(SCENE_BACKGROUNDS.SC0001, 1000, token).catch(
        handleAsyncError,
      );
      await audio.startBgm(SOUND.longWalk, 0.52, 800, token);
      await wait(500, token);
      return false;
    case 7:
      await audio.play("sfx", SOUND.thunder, { volume: 0.28 });
      return false;
    case 17:
      await setBackground(SCENE_BACKGROUNDS.SC0002, 700, token);
      return false;
    case 18:
      await setBackground(SCENE_BACKGROUNDS.SC0002, 0, token);
      await audio.play("floor", SOUND.floor, { volume: 0.38 });
      return false;
    case 24:
      dom.smartphoneLabel.textContent = "着信";
      dom.smartphone.classList.add("visible");
      await audio.play("sfx", SOUND.phone, { volume: 0.5 });
      return false;
    case 26:
      audio.stop("sfx");
      dom.smartphoneLabel.textContent = "圏外";
      dom.smartphone.classList.add("visible");
      return false;
    case 46:
      await audio.fadeTo("bgm", 0.21, 500, token);
      return false;
    case 50:
      await audio.fadeTo("bgm", 0.52, 220, token);
      return false;
    case 51:
      dom.smartphone.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC0003, 500, token);
      dom.vignette.classList.add("visible");
      await wait(1500, token);
      return false;
    case 67:
      await audio.fadeTo("bgm", 0, 1000, token);
      audio.stop("bgm");
      dom.vignette.classList.remove("visible");
      await setBackground(SCENE_BACKGROUNDS.SC0004, 0, token);
      return false;
    case 68:
      await runSc0004Sequence(index, token);
      return true;
    case 70:
    case 71:
      throw new Error("SC0004の固定演出が個別実行されました。");
    case 88:
      return false;
    case 89:
      setInputLocked(true);
      hidePager();
      audio.stopAll();
      record("sc0005-entry-audio-clear");
      await audio.play("sfx", SOUND.thunder, { volume: 0.42 });
      await audio.play("loop", SOUND.electricNoise, {
        loop: false,
        volume: 0.52,
      });
      await flashOnce(token);
      return false;
    case 92:
      await runSc0005SecondBlackout(index, token);
      return true;
    case 93:
      throw new Error("SC0005のBGM工程が個別実行されました。");
    case 111:
      await audio.fadeTo("bgm", 0, 1200, token);
      audio.stop("bgm");
      await wait(500, token);
      await audio.startBgm(SOUND.longWalk, 0.5, 1000, token);
      return false;
    case 129:
      await wait(700, token);
      return false;
    case 132:
      setInputLocked(true);
      hideText();
      state.phase = "prologue-boundary";
      state.pendingCheckpoint = "CHAPTER_1_START";
      record("prologue-complete");
      showBoundarySavePrompt("CHAPTER_1_START");
      return true;
    default:
      throw new Error(`未実装の演出行です: ${oneBasedRow}`);
  }
}

async function processIndex(index, token = state.runToken) {
  if (token !== state.runToken) throw abortError();
  if (index >= state.rows.length && !state.allStoryDataLoaded) {
    await ensureAllStoryDataLoaded();
  }
  if (index >= state.rows.length) {
    state.ended = true;
    setInputLocked(true);
    return;
  }
  const row = state.rows[index];
  if (
    !Object.hasOwn(PROLOGUE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(CHAPTER_ONE_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(CHAPTER_TWO_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(CHAPTER_THREE_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(CHAPTER_FOUR_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(CHAPTER_FIVE_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(FINAL_CHAPTER_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(TRUE_END_VISIBLE_COUNTS, row.シーン番号) &&
    !Object.hasOwn(BAD_END_VISIBLE_COUNTS, row.シーン番号)
  ) {
    throw new Error(`未実装シーンへ進もうとしました: ${row.シーン番号}`);
  }
  if (state.currentScene !== row.シーン番号) {
    state.currentScene = row.シーン番号;
    record("scene-enter", { scene: row.シーン番号 });
  }
  state.index = index;
  updateHud(row, index);

  if (row.種別 === "演出") {
    setInputLocked(true);
    let sequenceHandled;
    if (row.chapterId === "CHAPTER_1") {
      sequenceHandled = await handleChapterOneDirective(
        row.sourceRow,
        index,
        token,
      );
    } else if (row.chapterId === "CHAPTER_2") {
      sequenceHandled = await handleChapterTwoDirective(
        row.sourceRow,
        index,
        token,
      );
    } else if (row.chapterId === "CHAPTER_3") {
      sequenceHandled = await handleChapterThreeDirective(
        row.sourceRow,
        index,
        token,
      );
    } else if (row.chapterId === "CHAPTER_4") {
      sequenceHandled = await handleChapterFourDirective(
        row.sourceRow,
        index,
        token,
      );
    } else if (row.chapterId === "CHAPTER_5") {
      sequenceHandled = await handleChapterFiveDirective(
        row.sourceRow,
        index,
        token,
      );
    } else if (row.chapterId === "FINAL_CHAPTER") {
      sequenceHandled = await handleFinalChapterDirective(row, index, token);
    } else if (row.chapterId === "TRUE_END") {
      sequenceHandled = await handleTrueEndDirective(row, index, token);
    } else if (row.chapterId === "BAD_END") {
      sequenceHandled = await handleBadEndDirective(row, index, token);
    } else if (["SC6001", "SC8002"].includes(row.シーン番号)) {
      showPager();
      dom.pagerCode.textContent = "";
      showPagerCaption(row.本文);
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else {
      sequenceHandled = await handleDirective(row.sourceRow, index, token);
    }
    if (sequenceHandled) return;
    await processIndex(index + 1, token);
    return;
  }

  if (row.種別 === "ポケベル表示") {
    setInputLocked(true);
    showPager();
    if (row.シーン番号 === "SC1007") {
      if (dom.pagerCode.textContent !== CHAPTER_ONE_PAGER_STAGES[2]) {
        setPagerCode(CHAPTER_ONE_PAGER_STAGES[2]);
      }
      showPagerCaption(row.本文);
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else if (row.シーン番号 === "SC2007") {
      if (dom.pagerCode.textContent !== CHAPTER_TWO_PAGER_STAGES[2]) {
        setPagerCode(CHAPTER_TWO_PAGER_STAGES[2]);
      }
      if (dom.pagerCaption.textContent !== row.本文) {
        showPagerCaption(row.本文);
      }
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else if (
      ["SC3002", "SC3003", "SC3005"].includes(row.シーン番号)
    ) {
      showPager();
      if (row.本文 === CHAPTER_THREE_RECORDED_PAGER_DISPLAY) {
        if (
          dom.pagerCode.textContent !== CHAPTER_THREE_RECORDED_PAGER_DISPLAY
        ) {
          setPagerCode(CHAPTER_THREE_RECORDED_PAGER_DISPLAY);
        }
      } else if (row.本文 === CHAPTER_THREE_RECORDED_SUBTITLE) {
        if (dom.pagerCaption.textContent !== row.本文) {
          showPagerCaption(row.本文);
        }
      }
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else if (row.シーン番号 === "SC3007") {
      hidePager();
      showText(row);
    } else if (row.シーン番号 === "SC3008") {
      if (state.chapterThreeSilentScene) {
        audio.stopAll();
      }
      showPager();
      if (
        row.本文 !== dom.pagerCode.textContent &&
        row.本文 !== dom.pagerCaption.textContent
      ) {
        throw new Error(`SC3008の段階表示順が一致しません: ${row.本文}`);
      }
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else if (row.シーン番号 === "SC4002") {
      showPager();
      setPagerCode(row.本文);
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else if (["SC5003", "SC5006"].includes(row.シーン番号)) {
      showPager();
      setPagerCode(row.本文);
      dom.pagerCaption.textContent = "";
      dom.pagerCaption.classList.remove("visible");
      record("display-visible", {
        scene: row.シーン番号,
        storyNumber: row.storyNumber,
        text: row.本文,
      });
    } else {
      await typePagerCode(token);
    }
    setInputLocked(false);
    scheduleAutoAdvance(row);
    return;
  }

  if (
    row.シーン番号 === "SC1007" &&
    row.本文 === "「次は、ダレモに見える」"
  ) {
    setPagerCode(CHAPTER_ONE_PAGER_STAGES[1]);
  }
  if (
    row.シーン番号 === "SC1007" &&
    row.本文 === "「最後は、キカナカッタ」"
  ) {
    setPagerCode(CHAPTER_ONE_PAGER_STAGES[2]);
  }
  showText(row);
  if (
    row.シーン番号 === "SC4008" &&
    row.本文 === "「明かりがついてる」"
  ) {
    record("sc4008-light-display-complete", {
      storyNumber: row.storyNumber,
      sourceRow: row.sourceRow,
    });
    void startWaitingByWindowBgm({
      reason: "sc4008-light-visible",
      token,
    }).catch(handleAsyncError);
  }
  setInputLocked(false);
  scheduleAutoAdvance(row);
}

async function advance() {
  if (
    state.inputLocked ||
    state.processing ||
    state.ended ||
    !state.rows.length
  ) {
    return false;
  }
  cancelAutoAdvance();
  state.processing = true;
  try {
    await processIndex(state.index + 1, state.runToken);
    return true;
  } catch (error) {
    handleAsyncError(error);
    return false;
  } finally {
    state.processing = false;
  }
}

function resetVisualState() {
  cancelAutoAdvance();
  cancelTrueEndCredits();
  hideText();
  hidePager();
  hideStoryImage();
  hideFinalChoice();
  hideEndingOverlay();
  dom.vignette.classList.remove("visible");
  dom.memoryVignette.classList.remove("visible");
  dom.dark.classList.remove("opaque", "dim-five");
  dom.flash.classList.remove("active");
  dom.smartphone.classList.remove("visible");
  dom.chapterTitle.classList.remove("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "true");
  dom.chapterTitle.tabIndex = -1;
  dom.chapterTitleText.textContent = "";
  dom.chapterTitleInstruction.textContent = "";
  dom.backgrounds.forEach((layer) => {
    layer.style.opacity = "0";
    layer.style.backgroundImage = "";
    layer.style.removeProperty("--mobile-background-image");
    layer.style.removeProperty("--mobile-background-position");
    layer.classList.remove("mobile-layered-background", "group-photo-background");
    delete layer.dataset.src;
    delete layer.dataset.resolvedSrc;
  });
  state.backgroundLayer = 0;
}

function hideChapterScreen() {
  dom.chapterTitle.classList.remove("visible", "static");
  dom.chapterTitle.setAttribute("aria-hidden", "true");
  dom.chapterTitle.tabIndex = -1;
  dom.chapterTitleText.textContent = "";
  dom.chapterTitleInstruction.textContent = "";
}

function showChapterOneTitle() {
  hideText();
  hidePager();
  dom.dark.classList.remove("opaque", "dim-five");
  dom.chapterTitle.classList.remove("static");
  dom.chapterTitleText.textContent = "第一章　美咲の証言";
  dom.chapterTitleInstruction.textContent =
    "クリック／Enter／Spaceで第一章を開始";
  dom.chapterTitle.classList.add("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "false");
  dom.chapterTitle.tabIndex = 0;
  state.phase = "chapter-one-title";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  dom.chapterTitle.focus({ preventScroll: true });
  record("chapter-one-title-visible");
}

function showChapterTwoTitle() {
  hideText();
  hidePager();
  audio.stopAll();
  dom.dark.classList.remove("opaque", "dim-five");
  dom.chapterTitle.classList.remove("static");
  dom.chapterTitleText.textContent = "第二章　健吾の証言";
  dom.chapterTitleInstruction.textContent =
    "クリック／Enter／Spaceで第二章を開始";
  dom.chapterTitle.classList.add("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "false");
  dom.chapterTitle.tabIndex = 0;
  state.phase = "chapter-two-title";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  dom.chapterTitle.focus({ preventScroll: true });
  record("chapter-two-title-visible");
}

function showChapterThreeTitle() {
  hideText();
  hidePager();
  audio.stopAll();
  state.chapterThreeSilentScene = false;
  dom.dark.classList.remove("opaque", "dim-five");
  dom.chapterTitle.classList.remove("static");
  dom.chapterTitleText.textContent = "第三章　絵里の証言";
  dom.chapterTitleInstruction.textContent =
    "クリック／Enter／Spaceで第三章を開始";
  dom.chapterTitle.classList.add("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "false");
  dom.chapterTitle.tabIndex = 0;
  state.phase = "chapter-three-title";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  dom.chapterTitle.focus({ preventScroll: true });
  record("chapter-three-title-visible");
}

async function startChapterOneFromTitle() {
  if (state.phase !== "chapter-one-title" || state.processing) return;
  const firstIndex = state.rows.findIndex(
    (row) => row.シーン番号 === "SC1001",
  );
  if (firstIndex < 0) throw new Error("SC1001が読み込まれていません。");
  hideChapterScreen();
  state.phase = "playing";
  state.index = firstIndex - 1;
  state.currentScene = null;
  state.processing = true;
  state.ended = false;
  setInputLocked(true);
  record("chapter-one-start");
  try {
    await processIndex(firstIndex, state.runToken);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

async function startChapterTwoFromTitle() {
  if (state.phase !== "chapter-two-title" || state.processing) return;
  const firstIndex = state.rows.findIndex(
    (row) => row.シーン番号 === "SC2001",
  );
  if (firstIndex < 0) throw new Error("SC2001が読み込まれていません。");
  hideChapterScreen();
  state.phase = "playing";
  state.index = firstIndex - 1;
  state.currentScene = null;
  state.processing = true;
  state.ended = false;
  setInputLocked(true);
  record("chapter-two-start");
  try {
    await processIndex(firstIndex, state.runToken);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

async function startChapterThreeFromTitle() {
  if (state.phase !== "chapter-three-title" || state.processing) return;
  const firstIndex = state.rows.findIndex(
    (row) => row.シーン番号 === "SC3001",
  );
  if (firstIndex < 0) throw new Error("SC3001が読み込まれていません。");
  hideChapterScreen();
  state.phase = "playing";
  state.index = firstIndex - 1;
  state.currentScene = null;
  state.processing = true;
  state.ended = false;
  setInputLocked(true);
  record("chapter-three-start");
  try {
    await processIndex(firstIndex, state.runToken);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

function showChapterFourTitle({ restartBgm = false } = {}) {
  cancelPendingWaits();
  if (restartBgm) {
    audio.stopAll();
    void audio
      .startBgm(SOUND.whereMountainsBend, 0.46, 300, state.runToken)
      .catch(handleAsyncError);
  } else {
    void audio
      .ensureBgm(SOUND.whereMountainsBend, 0.46, 0, state.runToken)
      .catch(handleAsyncError);
  }
  hideText();
  hidePager();
  state.chapterThreeSilentScene = false;
  dom.memoryVignette.classList.remove("visible");
  dom.dark.classList.remove("opaque", "dim-five");
  dom.chapterTitleText.textContent =
    "第四章　直人への疑惑と観測小屋への移動";
  dom.chapterTitleInstruction.textContent =
    "クリック／Enter／Spaceで第四章を開始";
  dom.chapterTitle.classList.remove("static");
  dom.chapterTitle.classList.add("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "false");
  dom.chapterTitle.tabIndex = 0;
  state.phase = "chapter-four-title";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  dom.chapterTitle.focus({ preventScroll: true });
  record("chapter-four-title-visible");
}

async function startChapterFourFromTitle() {
  if (state.phase !== "chapter-four-title" || state.processing) return;
  const firstIndex = state.rows.findIndex(
    (row) => row.シーン番号 === "SC4001",
  );
  if (firstIndex < 0) throw new Error("SC4001が読み込まれていません。");
  hideChapterScreen();
  dom.textBox.focus({ preventScroll: true });
  state.phase = "playing";
  state.index = firstIndex - 1;
  state.currentScene = null;
  state.processing = true;
  state.ended = false;
  setInputLocked(true);
  record("chapter-four-start");
  try {
    await processIndex(firstIndex, state.runToken);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

function showChapterFiveTitle({ restartBgm = false } = {}) {
  cancelPendingWaits();
  stopNonBgmAudio();
  void startWaitingByWindowBgm({
    restart: restartBgm,
    reason: restartBgm
      ? "after-chapter-4-load"
      : "chapter-five-title",
    token: state.runToken,
  }).catch(handleAsyncError);
  hideText();
  hidePager();
  state.chapterThreeSilentScene = false;
  dom.memoryVignette.classList.remove("visible");
  dom.dark.classList.remove("opaque", "dim-five");
  dom.chapterTitleText.textContent = "第五章　香織の真相";
  dom.chapterTitleInstruction.textContent =
    "クリック／Enter／Spaceで第五章を開始";
  dom.chapterTitle.classList.remove("static");
  dom.chapterTitle.classList.add("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "false");
  dom.chapterTitle.tabIndex = 0;
  state.phase = "chapter-five-title";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  dom.chapterTitle.focus({ preventScroll: true });
  record("chapter-five-title-visible");
}

async function startChapterFiveFromTitle() {
  if (state.phase !== "chapter-five-title" || state.processing) return;
  const firstIndex = state.rows.findIndex(
    (row) => row.シーン番号 === "SC5001",
  );
  if (firstIndex < 0) throw new Error("SC5001が読み込まれていません。");
  hideChapterScreen();
  dom.textBox.focus({ preventScroll: true });
  state.phase = "playing";
  state.index = firstIndex - 1;
  state.currentScene = null;
  state.processing = true;
  state.ended = false;
  setInputLocked(true);
  record("chapter-five-start");
  try {
    await processIndex(firstIndex, state.runToken);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

function showFinalChapterTitle() {
  cancelPendingWaits();
  audio.stopAll();
  hideText();
  hidePager();
  hideStoryImage();
  hideFinalChoice();
  hideEndingOverlay();
  dom.vignette.classList.remove("visible");
  dom.memoryVignette.classList.remove("visible");
  dom.dark.classList.remove("opaque", "dim-five");
  dom.chapterTitleText.textContent = "最終章　最後の選択";
  dom.chapterTitleInstruction.textContent =
    "クリック／Enter／Spaceで最終章を開始";
  dom.chapterTitle.classList.remove("static");
  dom.chapterTitle.classList.add("visible");
  dom.chapterTitle.setAttribute("aria-hidden", "false");
  dom.chapterTitle.tabIndex = 0;
  state.phase = "final-chapter-title";
  state.ended = false;
  state.processing = false;
  setInputLocked(true);
  dom.chapterTitle.focus({ preventScroll: true });
  record("final-chapter-title-visible");
}

async function startFinalChapterFromTitle() {
  if (state.phase !== "final-chapter-title" || state.processing) return;
  state.processing = true;
  const token = state.runToken;
  try {
    hideChapterScreen();
    state.phase = "playing";
    state.ended = false;
    setInputLocked(true);
    const firstIndex = state.rows.findIndex(
      (row) => row.シーン番号 === "SC6001",
    );
    if (firstIndex < 0) throw new Error("SC6001が読み込まれていません。");
    state.index = firstIndex - 1;
    state.currentScene = null;
    record("final-chapter-start");
    await processIndex(firstIndex, token);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

function createEmptySaveStore() {
  return {
    version: SAVE_VERSION,
    slots: {
      "1": null,
      "2": null,
      "3": null,
    },
  };
}

function isValidSaveData(value) {
  if (!value || typeof value !== "object" || value.version !== SAVE_VERSION) {
    return false;
  }
  if (
    ![
      "CHAPTER_1_START",
      "AFTER_CHAPTER_1",
      "CHAPTER_2_START",
      "AFTER_CHAPTER_2",
      "CHAPTER_3_START",
      "AFTER_CHAPTER_3",
      "CHAPTER_4_START",
      "AFTER_CHAPTER_4",
      "CHAPTER_6_START",
    ].includes(value.checkpointId) ||
    typeof value.savedAt !== "string" ||
    Number.isNaN(Date.parse(value.savedAt))
  ) {
    return false;
  }
  const expectedScenes = {
    CHAPTER_1_START: "SC1001",
    AFTER_CHAPTER_1: "SC2001",
    CHAPTER_2_START: "SC2001",
    AFTER_CHAPTER_2: [null, "SC3001"],
    CHAPTER_3_START: "SC3001",
    AFTER_CHAPTER_3: [null, "SC4001"],
    CHAPTER_4_START: "SC4001",
    AFTER_CHAPTER_4: null,
    CHAPTER_6_START: "SC6001",
  };
  const expectedScene = expectedScenes[value.checkpointId];
  const sceneMatches = Array.isArray(expectedScene)
    ? expectedScene.includes(value.resumeSceneId)
    : value.resumeSceneId === expectedScene;
  return (
    typeof value.clearedChapterId === "string" &&
    typeof value.clearedChapterTitle === "string" &&
    typeof value.resumeChapterId === "string" &&
    typeof value.resumeChapterTitle === "string" &&
    sceneMatches &&
    value.resumeDisplayIndex === 0 &&
    value.storyFlags &&
    typeof value.storyFlags === "object" &&
    !Array.isArray(value.storyFlags)
  );
}

function readSaveStore() {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (raw === null || raw.trim() === "") {
      return { store: createEmptySaveStore(), warning: "" };
    }
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      parsed.version !== SAVE_VERSION ||
      !parsed.slots ||
      typeof parsed.slots !== "object" ||
      Array.isArray(parsed.slots)
    ) {
      return {
        store: createEmptySaveStore(),
        warning: "未対応または破損したセーブデータは読み込みません。",
      };
    }
    const store = createEmptySaveStore();
    for (const slotId of SLOT_IDS) {
      const value = parsed.slots[slotId];
      store.slots[slotId] =
        value === null || value === undefined
          ? null
          : isValidSaveData(value)
            ? value
            : { invalid: true };
    }
    return { store, warning: "" };
  } catch {
    return {
      store: createEmptySaveStore(),
      warning: "セーブデータを読み取れませんでした。ゲームは続行できます。",
    };
  }
}

function createCheckpointData(checkpointId) {
  if (checkpointId === "CHAPTER_1_START") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "PROLOGUE",
      clearedChapterTitle: "序章",
      resumeChapterId: "CHAPTER_1",
      resumeChapterTitle: "第一章　美咲の証言",
      resumeSceneId: "SC1001",
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "CHAPTER_2_START") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_1",
      clearedChapterTitle: "第一章",
      resumeChapterId: "CHAPTER_2",
      resumeChapterTitle: "第二章　健吾の証言",
      resumeSceneId: "SC2001",
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "AFTER_CHAPTER_2") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_2",
      clearedChapterTitle: "第二章",
      resumeChapterId: "CHAPTER_3",
      resumeChapterTitle: "第三章　絵里の証言",
      resumeSceneId: null,
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "CHAPTER_3_START") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_2",
      clearedChapterTitle: "第二章",
      resumeChapterId: "CHAPTER_3",
      resumeChapterTitle: "第三章　絵里の証言",
      resumeSceneId: "SC3001",
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "AFTER_CHAPTER_3") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_3",
      clearedChapterTitle: "第三章",
      resumeChapterId: "CHAPTER_4",
      resumeChapterTitle: "第四章　直人への疑惑と観測小屋への移動",
      resumeSceneId: null,
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "CHAPTER_4_START") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_3",
      clearedChapterTitle: "第三章",
      resumeChapterId: "CHAPTER_4",
      resumeChapterTitle: "第四章　直人への疑惑と観測小屋への移動",
      resumeSceneId: "SC4001",
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "AFTER_CHAPTER_4") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_4",
      clearedChapterTitle: "第四章",
      resumeChapterId: "CHAPTER_5",
      resumeChapterTitle: "第五章　香織の真相",
      resumeSceneId: null,
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  if (checkpointId === "CHAPTER_6_START") {
    return {
      version: SAVE_VERSION,
      checkpointId,
      clearedChapterId: "CHAPTER_5",
      clearedChapterTitle: "第五章",
      resumeChapterId: "FINAL_CHAPTER",
      resumeChapterTitle: "最終章　最後の選択",
      resumeSceneId: "SC6001",
      resumeDisplayIndex: 0,
      savedAt: new Date().toISOString(),
      storyFlags: {},
    };
  }
  throw new Error(`未対応のチェックポイントです: ${checkpointId}`);
}

function formatSavedAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "日時不明";
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function slotDescription(value) {
  if (value === null) return ["セーブデータなし"];
  if (value?.invalid) return ["破損データ（使用不可）"];
  const nextByCheckpoint = {
    CHAPTER_1_START: "次回：第一章「美咲の証言」",
    AFTER_CHAPTER_1: "次回：第二章「健吾の証言」",
    CHAPTER_2_START: "次回：第二章「健吾の証言」",
    AFTER_CHAPTER_2: "次回：第三章「絵里の証言」",
    CHAPTER_3_START: "次回：第三章「絵里の証言」",
    AFTER_CHAPTER_3: "次回：第四章「直人への疑惑と観測小屋への移動」",
    CHAPTER_4_START: "次回：第四章「直人への疑惑と観測小屋への移動」",
    AFTER_CHAPTER_4: "次回：第五章「香織の真相」",
    CHAPTER_6_START: "次回：最終章「最後の選択」",
  };
  return [
    `${value.clearedChapterTitle}クリア`,
    nextByCheckpoint[value.checkpointId],
    formatSavedAt(value.savedAt),
  ];
}

function makeDialogButton(label, onClick, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  if (className) button.className = className;
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    onClick();
  });
  return button;
}

function clearDialogStatus() {
  dom.dialogStatus.textContent = "";
  dom.dialogStatus.classList.remove("error");
}

function setDialogStatus(message, error = false) {
  dom.dialogStatus.textContent = message;
  dom.dialogStatus.classList.toggle("error", error);
}

function openDialog(title, mode) {
  if (!state.modalOpen) {
    state.modalReturnFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : dom.textBox;
    state.inputLockedBeforeModal = state.inputLocked;
  }
  state.modalOpen = true;
  state.modalMode = mode;
  dom.dialogTitle.textContent = title;
  dom.modalBackdrop.hidden = false;
  dom.dialogContent.replaceChildren();
  clearDialogStatus();
  setInputLocked(true);
  queueMicrotask(() => {
    const first = dom.dialogContent.querySelector("button:not([disabled])");
    (first ?? dom.dialog).focus({ preventScroll: true });
  });
  record("dialog-open", { mode });
}

function closeDialog({ restoreFocus = true, restoreInput = true } = {}) {
  if (!state.modalOpen) return;
  dom.modalBackdrop.hidden = true;
  dom.dialogContent.replaceChildren();
  clearDialogStatus();
  state.modalOpen = false;
  state.modalMode = null;
  if (restoreInput && state.phase === "playing" && !state.ended) {
    setInputLocked(state.inputLockedBeforeModal);
  }
  const returnFocus = state.modalReturnFocus;
  state.modalReturnFocus = null;
  if (restoreFocus && returnFocus?.isConnected) {
    returnFocus.focus({ preventScroll: true });
  }
  record("dialog-close");
  scheduleAutoAdvance();
}

function continueAfterBoundary(checkpointId) {
  state.pendingCheckpoint = null;
  if (checkpointId === "CHAPTER_1_START") {
    showChapterOneTitle();
  } else if (
    checkpointId === "CHAPTER_2_START" ||
    checkpointId === "AFTER_CHAPTER_1"
  ) {
    showChapterTwoTitle();
  } else if (
    checkpointId === "CHAPTER_3_START" ||
    checkpointId === "AFTER_CHAPTER_2"
  ) {
    showChapterThreeTitle();
  } else if (
    checkpointId === "CHAPTER_4_START" ||
    checkpointId === "AFTER_CHAPTER_3"
  ) {
    showChapterFourTitle();
  } else if (checkpointId === "AFTER_CHAPTER_4") {
    showChapterFiveTitle();
  } else if (checkpointId === "CHAPTER_6_START") {
    showFinalChapterTitle();
  }
}

async function saveToSlot(slotId, checkpointId) {
  if (state.saveBusy) return;
  state.saveBusy = true;
  clearDialogStatus();
  try {
    const { store } = readSaveStore();
    store.slots[slotId] = createCheckpointData(checkpointId);
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(store));
    const verify = JSON.parse(localStorage.getItem(SAVE_STORAGE_KEY) ?? "");
    if (!isValidSaveData(verify.slots?.[slotId])) {
      throw new Error("保存後の検証に失敗しました。");
    }
    setDialogStatus(`SLOT ${slotId}へ保存しました。`);
    record("save-complete", { slotId, checkpointId });
    await wait(350, state.runToken);
    closeDialog({ restoreFocus: false, restoreInput: false });
    continueAfterBoundary(checkpointId);
  } catch (error) {
    setDialogStatus(
      `保存できませんでした：${error instanceof Error ? error.message : String(error)}`,
      true,
    );
    record("save-failed", { slotId, checkpointId });
  } finally {
    state.saveBusy = false;
  }
}

function showOverwriteConfirmation(slotId, checkpointId) {
  openDialog(`SLOT ${slotId}の上書き確認`, "overwrite-confirm");
  const message = document.createElement("p");
  message.className = "dialog-message";
  message.textContent = `SLOT ${slotId}のデータを上書きしますか？`;
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  actions.append(
    makeDialogButton("上書きする", () => {
      void saveToSlot(slotId, checkpointId);
    }),
    makeDialogButton("戻る", () => showSaveSlots(checkpointId)),
  );
  dom.dialogContent.append(message, actions);
}

function showSaveSlots(checkpointId) {
  openDialog("セーブスロットを選択", "save-slots");
  const { store, warning } = readSaveStore();
  const list = document.createElement("div");
  list.className = "slot-list";
  for (const slotId of SLOT_IDS) {
    const value = store.slots[slotId];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slot-button";
    const title = document.createElement("strong");
    title.textContent = `SLOT ${slotId}`;
    button.append(title);
    for (const line of slotDescription(value)) {
      const text = document.createElement("span");
      text.textContent = line;
      button.append(text);
    }
    if (value?.invalid) {
      button.disabled = true;
    } else {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        if (value) showOverwriteConfirmation(slotId, checkpointId);
        else void saveToSlot(slotId, checkpointId);
      });
    }
    list.append(button);
  }
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  actions.append(
    makeDialogButton("戻る", () => showBoundarySavePrompt(checkpointId)),
  );
  dom.dialogContent.append(list, actions);
  if (warning) setDialogStatus(warning, true);
}

function showBoundarySavePrompt(checkpointId) {
  openDialog("章の区切り", "boundary-save");
  state.pendingCheckpoint = checkpointId;
  const message = document.createElement("p");
  message.className = "dialog-message";
  message.textContent =
    "章の区切りです。\n現在の進行状況をセーブしますか？";
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  actions.append(
    makeDialogButton("セーブする", () => showSaveSlots(checkpointId)),
    makeDialogButton("セーブせず進む", () => {
      closeDialog({ restoreFocus: false, restoreInput: false });
      continueAfterBoundary(checkpointId);
    }),
  );
  dom.dialogContent.append(message, actions);
}

function showLoadConfirmation(slotId, data) {
  openDialog(`SLOT ${slotId}をロード`, "load-confirm");
  const message = document.createElement("p");
  message.className = "dialog-message";
  message.textContent =
    "現在の進行状況は失われます。\nこのデータをロードしますか？";
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  actions.append(
    makeDialogButton("ロードする", () => {
      applyLoadedSave(slotId, data);
    }),
    makeDialogButton("戻る", showLoadSlots),
  );
  dom.dialogContent.append(message, actions);
}

function showLoadSlots() {
  openDialog("ロードするデータを選択", "load-slots");
  const { store, warning } = readSaveStore();
  const list = document.createElement("div");
  list.className = "slot-list";
  for (const slotId of SLOT_IDS) {
    const value = store.slots[slotId];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slot-button";
    const title = document.createElement("strong");
    title.textContent = `SLOT ${slotId}`;
    button.append(title);
    for (const line of slotDescription(value)) {
      const text = document.createElement("span");
      text.textContent = line;
      button.append(text);
    }
    if (!value || value.invalid) {
      button.disabled = true;
    } else {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        showLoadConfirmation(slotId, value);
      });
    }
    list.append(button);
  }
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  actions.append(
    makeDialogButton("戻る", () => {
      closeDialog();
    }),
  );
  dom.dialogContent.append(list, actions);
  if (warning) setDialogStatus(warning, true);
}

function applyLoadedSave(slotId, data) {
  if (!isValidSaveData(data)) {
    setDialogStatus("このスロットは読み込めません。", true);
    return;
  }
  closeDialog({ restoreFocus: false, restoreInput: false });
  state.runToken += 1;
  cancelPendingWaits();
  audio.stopAll();
  resetVisualState();
  dom.startOverlay.classList.add("dismissed");
  state.rows = [...state.baseRows];
  state.totalStoryCount = COMMON_VISIBLE_COUNT;
  state.index = -1;
  state.currentScene = null;
  state.processing = false;
  state.ended = false;
  state.events = [];
  state.startTimestamp = performance.now();
  state.pendingCheckpoint = null;
  state.chapterTwoPreRingSilenceStarted = 0;
  state.chapterThreeSilentScene = false;
  state.waitingByWindowBgmStarted = false;
  state.selectedEnding = null;
  state.choiceDecisionPending = false;
  record("load-complete", {
    slotId,
    checkpointId: data.checkpointId,
    normalizedCheckpointId:
      data.checkpointId === "AFTER_CHAPTER_1"
        ? "CHAPTER_2_START"
        : data.checkpointId === "AFTER_CHAPTER_2"
          ? "CHAPTER_3_START"
          : data.checkpointId === "AFTER_CHAPTER_3"
            ? "CHAPTER_4_START"
            : data.checkpointId,
  });
  if (data.checkpointId === "CHAPTER_1_START") {
    void setBackground(SCENE_BACKGROUNDS.SC1001, 0, state.runToken);
    dom.sceneNumber.textContent = "SC1001";
    dom.sceneName.textContent = SCENE_NAMES.SC1001;
    dom.progress.textContent = `${PROLOGUE_VISIBLE_COUNT} / ${state.totalStoryCount}`;
    showChapterOneTitle();
  } else if (
    data.checkpointId === "AFTER_CHAPTER_1" ||
    data.checkpointId === "CHAPTER_2_START"
  ) {
    void setBackground(SCENE_BACKGROUNDS.SC2001, 0, state.runToken);
    dom.sceneNumber.textContent = "SC2001";
    dom.sceneName.textContent = SCENE_NAMES.SC2001;
    dom.progress.textContent =
      `${PROLOGUE_VISIBLE_COUNT + CHAPTER_ONE_VISIBLE_COUNT} / ` +
      `${state.totalStoryCount}`;
    showChapterTwoTitle();
  } else if (
    data.checkpointId === "AFTER_CHAPTER_2" ||
    data.checkpointId === "CHAPTER_3_START"
  ) {
    void setBackground(SCENE_BACKGROUNDS.SC3001, 0, state.runToken);
    dom.sceneNumber.textContent = "SC3001";
    dom.sceneName.textContent = SCENE_NAMES.SC3001;
    dom.progress.textContent =
      `${PROLOGUE_VISIBLE_COUNT + CHAPTER_ONE_VISIBLE_COUNT + CHAPTER_TWO_VISIBLE_COUNT} / ` +
      `${state.totalStoryCount}`;
    showChapterThreeTitle();
  } else if (
    data.checkpointId === "AFTER_CHAPTER_3" ||
    data.checkpointId === "CHAPTER_4_START"
  ) {
    void setBackground(SCENE_BACKGROUNDS.SC4001, 0, state.runToken);
    dom.sceneNumber.textContent = "SC4001";
    dom.sceneName.textContent = SCENE_NAMES.SC4001;
    dom.progress.textContent =
      `${PROLOGUE_VISIBLE_COUNT + CHAPTER_ONE_VISIBLE_COUNT + CHAPTER_TWO_VISIBLE_COUNT + CHAPTER_THREE_VISIBLE_COUNT} / ` +
      `${state.totalStoryCount}`;
    showChapterFourTitle({ restartBgm: true });
  } else if (data.checkpointId === "AFTER_CHAPTER_4") {
    void setBackground(SCENE_BACKGROUNDS.SC4008, 0, state.runToken);
    dom.sceneNumber.textContent = "SC5001";
    dom.sceneName.textContent = SCENE_NAMES.SC5001;
    dom.progress.textContent =
      `${
        PROLOGUE_VISIBLE_COUNT +
        CHAPTER_ONE_VISIBLE_COUNT +
        CHAPTER_TWO_VISIBLE_COUNT +
        CHAPTER_THREE_VISIBLE_COUNT +
        CHAPTER_FOUR_VISIBLE_COUNT
      } / ${state.totalStoryCount}`;
    showChapterFiveTitle({ restartBgm: true });
  } else if (data.checkpointId === "CHAPTER_6_START") {
    void setBackground(SCENE_BACKGROUNDS.SC6001, 0, state.runToken);
    dom.sceneNumber.textContent = "SC6001";
    dom.sceneName.textContent = SCENE_NAMES.SC6001;
    dom.progress.textContent =
      `${COMMON_VISIBLE_COUNT - FINAL_CHAPTER_VISIBLE_COUNT} / ` +
      `${state.totalStoryCount}`;
    showFinalChapterTitle();
  }
}

async function startGame(scene = "SC0001") {
  if (scene !== "SC0001" && !state.allStoryDataLoaded) {
    await ensureAllStoryDataLoaded();
  }
  state.rows = [...state.baseRows];
  state.totalStoryCount = COMMON_VISIBLE_COUNT;
  const firstIndex = state.rows.findIndex((row) => row.シーン番号 === scene);
  if (firstIndex < 0) throw new Error(`開始シーンがありません: ${scene}`);

  state.runToken += 1;
  const token = state.runToken;
  cancelPendingWaits();
  audio.stopAll();
  state.index = firstIndex - 1;
  state.currentScene = null;
  state.ended = false;
  state.processing = true;
  state.phase = "playing";
  state.pendingCheckpoint = null;
  state.chapterTwoPreRingSilenceStarted = 0;
  state.chapterThreeSilentScene = false;
  state.waitingByWindowBgmStarted = false;
  state.selectedEnding = null;
  state.choiceDecisionPending = false;
  state.events = [];
  state.startTimestamp = performance.now();
  resetVisualState();
  setInputLocked(true);
  dom.startOverlay.classList.add("dismissed");

  try {
    await setBackground(SCENE_BACKGROUNDS[scene], 0, token);
    await processIndex(firstIndex, token);
  } catch (error) {
    handleAsyncError(error);
  } finally {
    state.processing = false;
  }
}

function showFatalError(error) {
  if (error?.name === "AbortError") return;
  const message = error instanceof Error ? error.message : String(error);
  dom.fatalError.textContent = `実行エラー: ${message}`;
  dom.fatalError.hidden = false;
  setInputLocked(false);
  record("unhandled-error", { message });
}

async function fetchScriptRows(src, label) {
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`${label}を読み込めませんでした: HTTP ${response.status}`);
  }
  return loadRows(await response.text(), label);
}

function rebuildStoryData() {
  state.baseRows = addStoryNumbers(
    state.prologueRows,
    state.chapterOneRows,
    state.chapterTwoRows,
    state.chapterThreeRows,
    state.chapterFourRows,
    state.chapterFiveRows,
    state.finalChapterRows,
  );
  const branchRows =
    state.selectedEnding === "true"
      ? state.trueEndRows
      : state.selectedEnding === "bad"
        ? state.badEndRows
        : [];
  state.rows = [...state.baseRows, ...branchRows];
  state.totalStoryCount =
    COMMON_VISIBLE_COUNT +
    (state.selectedEnding === "true"
      ? TRUE_END_VISIBLE_COUNT
      : state.selectedEnding === "bad"
        ? BAD_END_VISIBLE_COUNT
        : 0);
}

async function ensureAllStoryDataLoaded() {
  if (state.allStoryDataLoaded) return;
  if (allStoryDataPromise) return allStoryDataPromise;
  allStoryDataPromise = (async () => {
    const [
      chapterOneRows,
      chapterTwoRows,
      chapterThreeRows,
      chapterFourRows,
      chapterFiveRows,
      finalChapterRows,
      trueEndRows,
      badEndRows,
    ] = await Promise.all([
      fetchScriptRows(CHAPTER_ONE_CSV, "第一章台本"),
      fetchScriptRows(CHAPTER_TWO_CSV, "第二章台本"),
      fetchScriptRows(CHAPTER_THREE_CSV, "第三章台本"),
      fetchScriptRows(CHAPTER_FOUR_CSV, "第四章台本"),
      fetchScriptRows(CHAPTER_FIVE_CSV, "第五章台本"),
      fetchScriptRows(FINAL_CHAPTER_CSV, "最終章台本"),
      fetchScriptRows(TRUE_END_CSV, "TRUE END台本"),
      fetchScriptRows(BAD_END_CSV, "BAD END台本"),
    ]);
    const chapterOneCounts = validateChapterOneRows(chapterOneRows);
    const chapterTwoCounts = validateChapterTwoRows(chapterTwoRows);
    const chapterThreeCounts = validateChapterThreeRows(chapterThreeRows);
    const chapterFourCounts = validateChapterFourRows(chapterFourRows);
    const chapterFiveCounts = validateChapterFiveRows(chapterFiveRows);
    const finalChapterCounts = validateFinalChapterRows(finalChapterRows);
    const trueEndCounts = validateTrueEndRows(trueEndRows);
    const badEndCounts = validateBadEndRows(badEndRows);
    state.chapterOneRows = chapterOneRows;
    state.chapterTwoRows = chapterTwoRows;
    state.chapterThreeRows = chapterThreeRows;
    state.chapterFourRows = chapterFourRows;
    state.chapterFiveRows = chapterFiveRows;
    state.finalChapterRows = finalChapterRows;
    state.trueEndRows = addEndingStoryNumbers(
      trueEndRows,
      "TRUE_END",
      COMMON_VISIBLE_COUNT,
    );
    state.badEndRows = addEndingStoryNumbers(
      badEndRows,
      "BAD_END",
      COMMON_VISIBLE_COUNT,
    );
    state.allStoryDataLoaded = true;
    rebuildStoryData();
    record("all-story-data-ready", {
      chapterOneCounts,
      chapterTwoCounts,
      chapterThreeCounts,
      chapterFourCounts,
      chapterFiveCounts,
      finalChapterCounts,
      trueEndCounts,
      badEndCounts,
      totalStoryCount: COMMON_VISIBLE_COUNT,
    });
  })().catch((error) => {
    allStoryDataPromise = null;
    throw error;
  });
  return allStoryDataPromise;
}

async function loadGame() {
  const prologueRows = await fetchScriptRows(PROLOGUE_CSV, "序章台本");
  const prologueCounts = validatePrologueRows(prologueRows);
  state.prologueRows = prologueRows;
  rebuildStoryData();
  dom.app.setAttribute("aria-busy", "false");
  dom.startButton.disabled = false;
  dom.startLoadButton.disabled = false;
  dom.loadingStatus.textContent = "";
  dom.loadingStatus.hidden = true;
  state.phase = "ready";
  record("initial-data-ready", {
    prologueCounts,
    totalStoryCount: state.totalStoryCount,
  });
}

dom.startButton.addEventListener("click", () => {
  void ensureAllStoryDataLoaded().catch(showFatalError);
  void startGame("SC0001");
});

dom.restartButton.addEventListener("click", (event) => {
  event.stopPropagation();
  closeMobileControls({ restoreFocus: false });
  closeDialog({ restoreFocus: false, restoreInput: false });
  void startGame("SC0001");
});

dom.controls.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
});

dom.controls.addEventListener("click", (event) => {
  event.stopPropagation();
});

dom.volumeSlider.addEventListener("input", (event) => {
  setMasterVolume(Number(event.currentTarget.value) / 100);
});

dom.muteButton.addEventListener("click", () => {
  toggleMuted();
});

dom.mobileMuteButton.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMuted();
});

dom.autoButton.addEventListener("click", () => {
  toggleAuto();
});

dom.mobileAutoButton.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleAuto();
});

dom.mobileMenuButton.addEventListener("click", (event) => {
  event.stopPropagation();
  openMobileControls();
});

dom.mobileControlsClose.addEventListener("click", (event) => {
  event.stopPropagation();
  closeMobileControls();
});

dom.mobileControlsBackdrop.addEventListener("click", (event) => {
  event.stopPropagation();
  closeMobileControls();
});

mobilePortraitQuery.addEventListener("change", syncMobileControlsLayout);
syncMobileControlsLayout();

async function openLoadSlotsWhenReady(button) {
  if (!state.rows.length || state.modalOpen || button.disabled) return;
  button.disabled = true;
  const previousStatus = dom.loadingStatus.textContent;
  dom.loadingStatus.textContent = "ロードデータを準備しています…";
  dom.loadingStatus.hidden = false;
  try {
    await ensureAllStoryDataLoaded();
    showLoadSlots();
  } catch (error) {
    showFatalError(error);
  } finally {
    button.disabled = false;
    dom.loadingStatus.textContent = previousStatus;
    dom.loadingStatus.hidden = true;
  }
}

dom.loadButton.addEventListener("click", () => {
  closeMobileControls({ restoreFocus: false });
  void openLoadSlotsWhenReady(dom.loadButton);
});

dom.startLoadButton.addEventListener("click", () => {
  void openLoadSlotsWhenReady(dom.startLoadButton);
});

dom.materialsButton.addEventListener("click", () => {
  openMaterials();
});

dom.materialsBackButton.addEventListener("click", () => {
  closeMaterials();
});

dom.updateHistoryButton.addEventListener("click", () => {
  openInformation("updates");
});

dom.developerInfoButton.addEventListener("click", () => {
  openInformation("developer");
});

dom.informationCloseButton.addEventListener("click", () => {
  closeInformation();
});

dom.informationOverlay.addEventListener("click", (event) => {
  event.stopPropagation();
  if (event.target === dom.informationOverlay) closeInformation();
});

dom.informationDialog.addEventListener("click", (event) => {
  event.stopPropagation();
});

dom.informationDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    closeInformation();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [
    ...dom.informationDialog.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    ),
  ].filter(
    (element) =>
      element instanceof HTMLElement && element.getClientRects().length > 0,
  );
  if (!focusable.length) {
    event.preventDefault();
    dom.informationDialog.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

dom.materialsOverlay.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
});

dom.materialsOverlay.addEventListener("click", (event) => {
  event.stopPropagation();
});

dom.materialsDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    closeMaterials();
    return;
  }
  if (
    ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(
      event.key,
    ) &&
    event.target instanceof HTMLButtonElement &&
    event.target.classList.contains("character-button")
  ) {
    const buttons = [...dom.characterList.querySelectorAll(".character-button")];
    if (!buttons.length) return;
    event.preventDefault();
    event.stopPropagation();
    const current = Math.max(0, buttons.indexOf(event.target));
    let next = current;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (current - 1 + buttons.length) % buttons.length;
    } else {
      next = (current + 1) % buttons.length;
    }
    buttons[next].focus();
    buttons[next].click();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [
    ...dom.materialsDialog.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((element) => element instanceof HTMLElement);
  if (!focusable.length) {
    event.preventDefault();
    dom.materialsDialog.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

dom.textBox.addEventListener("click", (event) => {
  event.stopPropagation();
  if (state.mobileMenuOpen) return;
  void advance();
});

dom.chapterTitle.addEventListener("click", (event) => {
  event.stopPropagation();
  if (state.phase === "chapter-one-title") {
    void startChapterOneFromTitle();
  } else if (state.phase === "chapter-two-title") {
    void startChapterTwoFromTitle();
  } else if (state.phase === "chapter-three-title") {
    void startChapterThreeFromTitle();
  } else if (state.phase === "chapter-four-title") {
    void startChapterFourFromTitle();
  } else if (state.phase === "chapter-five-title") {
    void startChapterFiveFromTitle();
  } else if (state.phase === "final-chapter-title") {
    void startFinalChapterFromTitle();
  }
});

dom.chapterTitle.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.stopPropagation();
    if (state.phase === "chapter-one-title") {
      void startChapterOneFromTitle();
    } else if (state.phase === "chapter-two-title") {
      void startChapterTwoFromTitle();
    } else if (state.phase === "chapter-three-title") {
      void startChapterThreeFromTitle();
    } else if (state.phase === "chapter-four-title") {
      void startChapterFourFromTitle();
    } else if (state.phase === "chapter-five-title") {
      void startChapterFiveFromTitle();
    } else if (state.phase === "final-chapter-title") {
      void startFinalChapterFromTitle();
    }
  }
});

dom.stage.addEventListener("click", () => {
  if (state.modalOpen || state.mobileMenuOpen || state.phase !== "playing") return;
  void advance();
});

dom.choiceOverlay.addEventListener("click", (event) => {
  event.stopPropagation();
});

dom.choiceOverlay.addEventListener("keydown", (event) => {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  event.stopPropagation();
  const buttons = [...dom.choiceList.querySelectorAll(".choice-button")];
  if (!buttons.length) return;
  const current = Math.max(0, buttons.indexOf(document.activeElement));
  const direction = event.key === "ArrowDown" ? 1 : -1;
  const next = (current + direction + buttons.length) % buttons.length;
  buttons[next].focus();
});

dom.endingOverlay.addEventListener("click", (event) => {
  event.stopPropagation();
  if (state.phase === "true-ending-credits") {
    requestTrueEndCreditsSkip();
  }
});

dom.textBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.stopPropagation();
    if (state.mobileMenuOpen) return;
    void advance();
  }
});

dom.modalBackdrop.addEventListener("pointerdown", (event) => {
  event.stopPropagation();
});

dom.modalBackdrop.addEventListener("click", (event) => {
  event.stopPropagation();
});

dom.dialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (["load-slots", "load-confirm"].includes(state.modalMode)) {
      event.preventDefault();
      closeDialog();
    }
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [
    ...dom.dialog.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((element) => element instanceof HTMLElement);
  if (!focusable.length) {
    event.preventDefault();
    dom.dialog.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener("keydown", (event) => {
  if (state.mobileMenuOpen) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMobileControls();
    }
    return;
  }
  if (state.phase === "true-ending-credits") {
    if (
      event.key === "Enter" &&
      !(event.target instanceof HTMLButtonElement) &&
      !(event.target instanceof HTMLInputElement)
    ) {
      event.preventDefault();
      requestTrueEndCreditsSkip();
    }
    return;
  }
  if (state.materialsOpen) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMaterials();
    }
    return;
  }
  if (state.informationOpen) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeInformation();
    }
    return;
  }
  if (event.key === "Enter" || event.key === " ") {
    if (state.modalOpen) return;
    if (
      event.target instanceof HTMLButtonElement ||
      event.target instanceof HTMLInputElement
    ) {
      return;
    }
    event.preventDefault();
    if (state.phase === "chapter-one-title") {
      void startChapterOneFromTitle();
    } else if (state.phase === "chapter-two-title") {
      void startChapterTwoFromTitle();
    } else if (state.phase === "chapter-three-title") {
      void startChapterThreeFromTitle();
    } else if (state.phase === "chapter-four-title") {
      void startChapterFourFromTitle();
    } else if (state.phase === "chapter-five-title") {
      void startChapterFiveFromTitle();
    } else if (state.phase === "final-chapter-title") {
      void startFinalChapterFromTitle();
    } else if (state.phase === "playing") {
      void advance();
    }
  }
});

window.addEventListener("beforeunload", () => {
  cancelAutoAdvance();
  cancelTrueEndCredits();
  cancelPendingWaits();
  audio.stopAll();
});

window.cursedPagerDebug = Object.freeze({
  setEnding: setDebugEndingState,
  resetEndingProgress: resetDebugEndingProgress,
  getEndingProgress,
});

window.__cursedPagerTest = Object.freeze({
  startAt: (scene) => startGame(scene),
  startTrueEndCredits: () => {
    state.runToken += 1;
    cancelPendingWaits();
    resetVisualState();
    dom.startOverlay.classList.add("dismissed");
    dom.startOverlay.setAttribute("aria-hidden", "true");
    dom.startOverlay.inert = true;
    void runTrueEndCredits(state.runToken).catch(handleAsyncError);
    return true;
  },
  skipTrueEndCredits: requestTrueEndCreditsSkip,
  trueEndCreditAt: (elapsedMs) => {
    const index = getTrueEndCreditCardIndex(Number(elapsedMs));
    return index >= 0
      ? { index, ...TRUE_END_CREDIT_CARDS[index] }
      : null;
  },
  advance,
  setAuto: setAutoEnabled,
  calculateAutoDelay,
  snapshot: () => ({
    loaded: state.prologueRows.length === PROLOGUE_TOTAL_ROW_COUNT,
    allStoryDataLoaded:
      state.allStoryDataLoaded &&
      state.chapterOneRows.filter((row) => row.種別 !== "演出").length ===
        CHAPTER_ONE_VISIBLE_COUNT &&
      state.chapterTwoRows.filter((row) => row.種別 !== "演出").length ===
        CHAPTER_TWO_VISIBLE_COUNT &&
      state.chapterThreeRows.filter((row) => row.種別 !== "演出").length ===
        CHAPTER_THREE_VISIBLE_COUNT &&
      state.chapterFourRows.filter((row) => row.種別 !== "演出").length ===
        CHAPTER_FOUR_VISIBLE_COUNT &&
      state.chapterFiveRows.filter((row) => row.種別 !== "演出").length ===
        CHAPTER_FIVE_VISIBLE_COUNT &&
      state.finalChapterRows.filter((row) => row.種別 !== "演出").length ===
        FINAL_CHAPTER_VISIBLE_COUNT &&
      state.trueEndRows.filter((row) => row.種別 !== "演出").length ===
        TRUE_END_VISIBLE_COUNT &&
      state.badEndRows.filter((row) => row.種別 !== "演出").length ===
        BAD_END_VISIBLE_COUNT,
    index: state.index,
    rowNumber: state.index + 1,
    scene: state.currentScene,
    phase: state.phase,
    inputLocked: state.inputLocked,
    processing: state.processing,
    auto: {
      enabled: state.autoEnabled,
      timerPending: Boolean(state.autoAdvanceTimerId),
      desktopLabel: dom.autoButton.textContent,
      mobileLabel: dom.mobileAutoButton.textContent,
    },
    ended: state.ended,
    modalOpen: state.modalOpen,
    modalMode: state.modalMode,
    materialsOpen: state.materialsOpen,
    informationOpen: state.informationOpen,
    informationMode: state.informationMode,
    selectedProfileId: state.selectedProfileId,
    endingProgress: getEndingProgress(),
    titleEnding: resolveTitleEnding(state.endingProgress),
    titleBackground: dom.startOverlay.classList.contains("title-ending-true")
      ? TITLE_ENDING_BACKGROUNDS.true
      : dom.startOverlay.classList.contains("title-ending-bad")
        ? TITLE_ENDING_BACKGROUNDS.bad
        : null,
    pagerVisible: dom.pager.classList.contains("visible"),
    pagerCode: dom.pagerCode.textContent,
    pagerCaption: dom.pagerCaption.textContent,
    chapterTitle: dom.chapterTitleText.textContent,
    chapterInstruction: dom.chapterTitleInstruction.textContent,
    dark:
      dom.dark.classList.contains("opaque") ||
      dom.dark.classList.contains("dim-five"),
    message: dom.message.textContent,
    speaker: dom.speaker.textContent,
    choiceVisible: dom.choiceOverlay.classList.contains("visible"),
    choices: [...dom.choiceList.querySelectorAll(".choice-button")].map(
      (button) => button.textContent,
    ),
    endingVisible: dom.endingOverlay.classList.contains("visible"),
    endingTitle: dom.endingTitle.textContent,
    trueEndingCredits: {
      active: state.trueEndingCreditsActive,
      finishing: state.trueEndingCreditsFinishing,
      skipEnabled: state.trueEndingCreditsSkipEnabled,
      elapsedMs: state.trueEndingCreditsStartedAt
        ? performance.now() - state.trueEndingCreditsStartedAt
        : 0,
      heading: dom.endingCreditHeading.textContent,
      body: dom.endingCreditBody.textContent,
      cardText: dom.endingCreditCard.innerText,
      cardLayout: [...dom.endingCreditCard.classList].find((className) =>
        className.startsWith("credit-layout-"),
      ) ?? "standard",
      cardVisible: dom.endingCreditCard.classList.contains("visible"),
      overlayFading: dom.endingOverlay.classList.contains(
        "credits-fading-out",
      ),
      skipInstruction: dom.endingSkipInstruction.textContent,
    },
    selectedEnding: state.selectedEnding,
    storyImageVisible: dom.storyImageUi.classList.contains("visible"),
    storyImage: dom.storyImage.getAttribute("src") || "",
    masterVolume: state.masterVolume,
    muted: state.muted,
    volumeSliderValue: dom.volumeSlider.value,
    volumeLabel: dom.volumeValue.textContent,
    audio: audio.snapshot(),
    counts: {
      prologue: Object.fromEntries(
        Object.keys(PROLOGUE_COUNTS).map((scene) => [
          scene,
          state.prologueRows.filter((row) => row.シーン番号 === scene).length,
        ]),
      ),
      chapterOne: Object.fromEntries(
        Object.keys(CHAPTER_ONE_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.chapterOneRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      chapterTwo: Object.fromEntries(
        Object.keys(CHAPTER_TWO_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.chapterTwoRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      chapterThree: Object.fromEntries(
        Object.keys(CHAPTER_THREE_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.chapterThreeRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      chapterFour: Object.fromEntries(
        Object.keys(CHAPTER_FOUR_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.chapterFourRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      chapterFive: Object.fromEntries(
        Object.keys(CHAPTER_FIVE_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.chapterFiveRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      finalChapter: Object.fromEntries(
        Object.keys(FINAL_CHAPTER_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.finalChapterRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      trueEnd: Object.fromEntries(
        Object.keys(TRUE_END_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.trueEndRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
      badEnd: Object.fromEntries(
        Object.keys(BAD_END_VISIBLE_COUNTS).map((scene) => [
          scene,
          state.badEndRows.filter(
            (row) => row.シーン番号 === scene && row.種別 !== "演出",
          ).length,
        ]),
      ),
    },
  }),
  events: () => structuredClone(state.events),
  constants: () => ({
    pagerCode: PAGER_CODE,
    pagerDisplay: PAGER_DISPLAY,
    chapterOnePagerCode: CHAPTER_ONE_PAGER_CODE,
    chapterOnePagerDisplay: CHAPTER_ONE_PAGER_DISPLAY,
    chapterOnePagerStages: [...CHAPTER_ONE_PAGER_STAGES],
    chapterOneFinalSubtitle: CHAPTER_ONE_FINAL_SUBTITLE,
    chapterTwoPagerCode: CHAPTER_TWO_PAGER_CODE,
    chapterTwoPagerDisplay: CHAPTER_TWO_PAGER_DISPLAY,
    chapterTwoPagerStages: [...CHAPTER_TWO_PAGER_STAGES],
    chapterTwoFinalSubtitle: CHAPTER_TWO_FINAL_SUBTITLE,
    chapterThreeRecordedPagerCode: CHAPTER_THREE_RECORDED_PAGER_CODE,
    chapterThreeRecordedPagerDisplay: CHAPTER_THREE_RECORDED_PAGER_DISPLAY,
    chapterThreeRecordedSubtitle: CHAPTER_THREE_RECORDED_SUBTITLE,
    chapterThreeFinalPagerCode: CHAPTER_THREE_FINAL_PAGER_CODE,
    chapterThreeFinalPagerDisplay: CHAPTER_THREE_FINAL_PAGER_DISPLAY,
    chapterThreeFinalPagerStages: [...CHAPTER_THREE_FINAL_PAGER_STAGES],
    chapterThreeFinalSubtitle: CHAPTER_THREE_FINAL_SUBTITLE,
    defaultMasterVolume: DEFAULT_MASTER_VOLUME,
    masterVolumeStorageKey: MASTER_VOLUME_STORAGE_KEY,
    saveStorageKey: SAVE_STORAGE_KEY,
    endingProgressStorageKey: ENDING_PROGRESS_STORAGE_KEY,
    titleEndingBackgrounds: { ...TITLE_ENDING_BACKGROUNDS },
    trueEndCreditsDurationMs: TRUE_END_CREDITS_DURATION_MS,
    trueEndCreditsFadeMs: TRUE_END_CREDITS_FADE_MS,
    trueEndCreditsAudioFadeInMs: TRUE_END_CREDITS_AUDIO_FADE_IN_MS,
    trueEndCreditsSkipUnlockMs: TRUE_END_CREDITS_SKIP_UNLOCK_MS,
    trueEndCreditCards: TRUE_END_CREDIT_CARDS.map((card) => ({
      ...card,
      groups: card.groups?.map((group) => ({ ...group })),
    })),
    characterProfileIds: CHARACTER_PROFILES.map((profile) => profile.id),
    slotCount: SLOT_IDS.length,
    storyCount: state.totalStoryCount,
    commonStoryCount: COMMON_VISIBLE_COUNT,
    trueStoryCount: COMMON_VISIBLE_COUNT + TRUE_END_VISIBLE_COUNT,
    badStoryCount: COMMON_VISIBLE_COUNT + BAD_END_VISIBLE_COUNT,
    finalChoiceA: FINAL_CHOICE_A,
    finalChoiceB: FINAL_CHOICE_B,
    formalDecodeDisplayed: state.rows
      .filter((row) => row.種別 !== "演出")
      .some((row) => row.本文.includes(FORMAL_DECODE)),
  }),
});

MOBILE_BACKGROUND_QUERY.addEventListener("change", () => {
  void refreshResponsiveBackground();
});

loadGame().catch(showFatalError);

// ---------- 素材の簡易的な持ち出し防止(右クリック保存・コピー・ドラッグ保存の抑止) ----------
document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("dragstart", (e) => e.preventDefault());
document.addEventListener("copy", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA") return; // 音量設定などの入力欄は除外
  e.preventDefault();
});
document.addEventListener("selectstart", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return; // 入力欄は除外
  e.preventDefault();
});
