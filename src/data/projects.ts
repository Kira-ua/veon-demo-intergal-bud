// Facts: veon/client.json (C-001…C-014, C-028, C-029), checked 29.12.2026. Unknown fields stay undefined and are never guessed.
export type City = "kyiv" | "lviv";
export type Klass = "comfort" | "comfort-plus" | "business" | "premium";
export type Ready = "done" | "2027" | "2028";

export interface Picture { file: string; w: number; h: number; position?: string; }
export interface Project {
  id: string;
  name: string;
  address: string;
  city: City;
  price?: number;
  klass?: Klass;
  area?: string;
  term?: string;
  ready?: Ready;
  progress?: number;
  phone: string;
  phoneOwner: string;
  viz: Picture;
  photo?: Picture & { caption: string };
}

export const KLASS: Record<Klass, string> = {
  comfort: "Комфорт",
  "comfort-plus": "Комфорт плюс",
  business: "Бізнес",
  premium: "Преміум",
};

const KYIV = "+38 (044) 344-71-87";
const LVIV = "+38 (098) 788-11-88";
const OWN = "Відділ продажу комплексу";
const KYIV_MAIN = "Центральний відділ, Київ";
const LVIV_MAIN = "Центральний відділ, Львів";

export const projects: Project[] = [
  { id: "hatne", name: "Озерний гай Гатне", address: "с. Гатне, вул. Свободи, 1", city: "kyiv", price: 42176, phone: "+38 (044) 392-30-59", phoneOwner: OWN,
    viz: { file: "hatne-viz", w: 1400, h: 768, position: "38% 50%" } },
  { id: "sky-avenue", name: "Sky Avenue", address: "Київ, вул. Святослава Хороброго, 11Б", city: "kyiv", price: 49432, klass: "comfort-plus", area: "39–108 м²", term: "III квартал 2027", ready: "2027", progress: 59, phone: "+38 (044) 232-94-28", phoneOwner: OWN,
    viz: { file: "sky-viz", w: 1400, h: 768, position: "36% 50%" }, photo: { file: "sky-photo", w: 1400, h: 1090, position: "60% 50%", caption: "Фото: листопад 2026" } },
  { id: "novi-syretski-sady", name: "Нові Сирецькі Сади", address: "Київ, вул. Івана Виговського, 10Д", city: "kyiv", price: 51699, klass: "comfort", area: "34–84 м²", term: "IV квартал 2028", ready: "2028", phone: "+38 (044) 392-45-16", phoneOwner: OWN,
    viz: { file: "nss-viz", w: 1400, h: 768, position: "62% 50%" }, photo: { file: "nss-photo", w: 1400, h: 935, position: "40% 50%", caption: "Будівельний майданчик, листопад 2026" } },
  { id: "syretski-sady", name: "Сирецькі сади", address: "Київ, вул. Івана Виговського, 18Д", city: "kyiv", price: 53513, klass: "comfort", area: "47–93 м²", term: "Введено в експлуатацію", ready: "done", phone: "+38 (044) 392-45-16", phoneOwner: OWN,
    viz: { file: "syretski-viz", w: 1400, h: 768, position: "76% 50%" } },
  { id: "lukianivskyi-kaskad", name: "Лук’янівський каскад", address: "Київ", city: "kyiv", price: 53513, phone: KYIV, phoneOwner: KYIV_MAIN,
    viz: { file: "lukianivskyi-viz", w: 1400, h: 707, position: "52% 50%" } },
  { id: "kaskad-residence", name: "Kaskad Residence", address: "Київ, вул. Причальна, 5А", city: "kyiv", price: 56234, klass: "comfort-plus", area: "34–93 м²", term: "I черга, IV квартал 2028", ready: "2028", progress: 5, phone: "+38 (044) 334-64-59", phoneOwner: OWN,
    viz: { file: "kaskad-viz", w: 1400, h: 768, position: "20% 50%" }, photo: { file: "kaskad-photo", w: 1400, h: 956, position: "46% 50%", caption: "Фото: листопад 2026" } },
  { id: "polar-park", name: "Polar Park", address: "Київ, вул. Петра Калнишевського, 2", city: "kyiv", price: 58955, klass: "comfort", area: "33–70 м²", term: "IV квартал 2027", ready: "2027", progress: 40, phone: "+38 (044) 391-03-81", phoneOwner: OWN,
    viz: { file: "polar-viz", w: 1400, h: 768, position: "60% 50%" }, photo: { file: "polar-photo", w: 1400, h: 1028, position: "96% 50%", caption: "Фото: листопад 2026" } },
  { id: "parkovi-ozera", name: "Паркові Озера", address: "Київ, поблизу метро «Дарниця»", city: "kyiv", price: 61223, phone: "+38 (044) 498-98-68", phoneOwner: OWN,
    viz: { file: "parkovi-viz", w: 1400, h: 768, position: "52% 50%" } },
  { id: "teremky", name: "Теремки", address: "Київ", city: "kyiv", price: 63037, phone: KYIV, phoneOwner: KYIV_MAIN,
    viz: { file: "teremky-viz", w: 1400, h: 768 } },
  { id: "city-hub", name: "City Hub", address: "Київ, вул. Мокра, 8-10", city: "kyiv", price: 63490, klass: "business", progress: 99, phone: "+38 (044) 391-06-20", phoneOwner: OWN,
    viz: { file: "cityhub-viz", w: 1400, h: 768, position: "88% 50%" }, photo: { file: "cityhub-photo", w: 1400, h: 959, position: "36% 50%", caption: "Фото: вересень 2026" } },
  { id: "nyvky-park", name: "Нивки-Парк", address: "Київ, просп. Берестейський, 65А", city: "kyiv", price: 68479, phone: "+38 (044) 358-54-07", phoneOwner: OWN,
    viz: { file: "nyvky-viz", w: 1400, h: 768 } },
  { id: "intergal-city-row", name: "INTERGAL CITY", address: "Київ, вул. Старонаводницька, 16Б", city: "kyiv", price: 108840, klass: "premium", area: "43–226 м²", phone: "+38 (044) 232-91-59", phoneOwner: OWN,
    viz: { file: "intergal-city", w: 1640, h: 2050, position: "50% 74%" }, photo: { file: "intergal-city-photo", w: 900, h: 601, position: "62% 50%", caption: "Фото: листопад 2026" } },
  { id: "holosiivskyi", name: "Голосіївський", address: "Київ, вул. Васильківська, 37г", city: "kyiv", phone: "+38 (044) 358-54-20", phoneOwner: OWN,
    viz: { file: "holosiivskyi-viz", w: 1400, h: 788, position: "56% 50%" } },
  { id: "wings", name: "Wings", address: "с. Сокільники, вул. Героїв Крут, 6В", city: "lviv", term: "II та IV квартал 2027", ready: "2027", phone: LVIV, phoneOwner: LVIV_MAIN,
    viz: { file: "wings-viz", w: 1400, h: 980 }, photo: { file: "wings-photo", w: 1400, h: 931, position: "70% 50%", caption: "Фото: грудень 2026" } },
  { id: "zoriani", name: "Зоряні", address: "Львів, вул. Зоряна, 39", city: "lviv", klass: "business", term: "IV квартал 2027", ready: "2027", phone: LVIV, phoneOwner: LVIV_MAIN,
    viz: { file: "zoriani-viz", w: 1400, h: 768, position: "56% 50%" }, photo: { file: "zoriani-photo", w: 1400, h: 840, position: "64% 50%", caption: "Фото: грудень 2026" } },
];

export interface SkylineItem { id: string; name: string; street: string; date: string; progress: number; file: string; w: number; h: number; alt: string; }
export const skyline: SkylineItem[] = [
  { id: "kaskad-residence", name: "Kaskad Residence", street: "вул. Причальна, 5А", date: "листопад 2026", progress: 5, file: "hero-kaskad", w: 640, h: 189, alt: "Робітник ріже арматуру на будівництві Kaskad Residence" },
  { id: "polar-park", name: "Polar Park", street: "вул. Петра Калнишевського, 2", date: "листопад 2026", progress: 40, file: "hero-polar-park", w: 640, h: 508, alt: "Дві вежі Polar Park на будівництві" },
  { id: "sky-avenue", name: "Sky Avenue", street: "вул. Святослава Хороброго, 11Б", date: "листопад 2026", progress: 59, file: "hero-sky-avenue", w: 640, h: 761, alt: "Фасад Sky Avenue під час оздоблення" },
  { id: "city-hub", name: "City Hub", street: "вул. Мокра, 8-10", date: "вересень 2026", progress: 99, file: "hero-city-hub", w: 640, h: 1185, alt: "Зведений будинок City Hub" },
];

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const asset = (path: string): string => `${base}/${path}`;
export const tel = (phone: string): string => `tel:${phone.replace(/[^+\d]/g, "")}`;
/** Phone and price strings never break inside. */
export const solid = (s: string): string => s.replace(/ /g, "\u00a0").replace(/-/g, "\u2011");
export const money = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
/** srcset for a viewer picture: the two exported widths of a file. */
export const srcset = (p: Picture): string => {
  const widths = p.file === "intergal-city" ? [640, 1000] : p.file === "intergal-city-photo" ? [480, 900] : [800, 1400];
  return widths.map((w) => `${asset(`img/${p.file}-${w}.webp`)} ${w}w`).join(", ");
};
export const src = (p: Picture): string => asset(`img/${p.file}-${p.file === "intergal-city" ? 1000 : p.file === "intergal-city-photo" ? 900 : 800}.webp`);
