// Szerkeszthető tartalom. Az index.html-hez nem kell nyúlni.
// FIGYELEM: az "ideiglenes" jelzésű árak helyőrzők, cseréld őket forrással ellátott egységárra.
window.SHOP_EXTRA = [
  { id: "teacher", name: "Pedagógus éves bruttó bére", price: 840753 * 12, note: "köznevelés, KSH, 2025 (havi bér x 12)" },
  { id: "flat",    name: "Budapesti lakás",           price: 60000000,   note: "ideiglenes érték, cseréld forrásra" },
  { id: "dorm",    name: "Kollégiumi férőhely (1 év)", price: 600000,     note: "ideiglenes érték, cseréld forrásra" },
  { id: "scholar", name: "Egy éves ösztöndíj",        price: 600000,     note: "ideiglenes érték, cseréld forrásra" },
  { id: "ct",      name: "CT-készülék",               price: 300000000,  note: "ideiglenes érték, cseréld forrásra" },
  { id: "pool",    name: "Uszoda építése",            price: 2000000000, note: "ideiglenes érték, cseréld forrásra" },
  { id: "rail",    name: "1 km felújított vasút",     price: 1000000000, note: "ideiglenes érték, cseréld forrásra" }
];

window.MORE_CFG = {
  kicker: "Tovább",
  groups: [
    { title: "Kvíz", items: [
      { title: "Kvíz előtte (A)", text: "5 kérdés, kb. 2 perc", url: "" },
      { title: "Kvíz utána (B)",  text: "Ugyanazok a fogalmak, más példákkal", url: "" }
    ]},
    { title: "Tudj meg többet", items: [
      { title: "MNB oktatási füzet: Államadósság", text: "Alapfogalmak jegybanki magyarázattal", url: "https://www.mnb.hu/letoltes/mnb-oktatasi-fuzetek-2016-4szam-allamadossag-2016augusztus.pdf" },
      { title: "Pénziránytű: Iránytű a pénzügyekhez", text: "Állampapír, kötvény, hitel", url: "https://penziranytu.hu/sites/default/files/tananyag/tankonyv/Iranytu_a_Penzugyekhez_2019.pdf" },
      { title: "Telex: miért drága a magyar kamat", text: "Magyarázó cikk", url: "https://telex.hu/gazdasag/2023/12/29/allamadossag-nagyobb-gorogorszag-kamatok" },
      { title: "ÁKK: Államadósság, finanszírozás", text: "Hivatalos adatok", url: "https://www.akk.hu/hu/statisztika/allamadossag-finanszirozas" }
    ]}
  ]
};
