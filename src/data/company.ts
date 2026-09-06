import heroFarm from "@/assets/hero-farm.jpg";
import cropPomegranate from "@/assets/crop-pomegranate.jpg";
import cropGrapes from "@/assets/crop-grapes.jpg";
import cropBanana from "@/assets/crop-banana.jpg";
import cropVegetables from "@/assets/crop-vegetables.jpg";
import farmersImg from "@/assets/farmers.jpg";
import packhouseImg from "@/assets/packhouse.jpg";
import landImg from "@/assets/land.jpg";
import cropTomato from "@/assets/crop-tomato.jpg";
import cropOkra from "@/assets/crop-okra.jpg";
import cropChilli from "@/assets/crop-chilli.jpg";
import cropWatermelon from "@/assets/crop-watermelon.jpg";
import cropRidgeGourd from "@/assets/crop-ridgegourd.jpg";
import stepReceive from "@/assets/step-receive.jpg";
import stepWash from "@/assets/step-wash.jpg";
import stepSort from "@/assets/step-sort.jpg";
import stepGrade from "@/assets/step-grade.jpg";
import stepPack from "@/assets/step-pack.jpg";
import stepStore from "@/assets/step-store.jpg";
import stepDispatch from "@/assets/step-dispatch.jpg";

export const images = {
  hero: heroFarm,
  pomegranate: cropPomegranate,
  grapes: cropGrapes,
  banana: cropBanana,
  vegetables: cropVegetables,
  farmers: farmersImg,
  packhouse: packhouseImg,
  land: landImg,
  tomato: cropTomato,
  okra: cropOkra,
  chilli: cropChilli,
  watermelon: cropWatermelon,
  ridgeGourd: cropRidgeGourd,
};

export const company = {
  name: "Farm Heritage Producer Company Limited",
  short: "Farm Heritage",
  tagline: "Together we grow · Together we prosper",
  location: "Pandharpur · Solapur · Maharashtra",
  phone: "+91 99231 69931",
  phoneHref: "tel:+919923169931",
  email: "gmgarad@gmail.com",
  contactPerson: "Mr. Gunwant Manik Garad — Chairman & Promoter",
  registeredOffice:
    "28/1, Plot No. 39, Near Patel Marble, Isbavi, Pandharpur, Dist. Solapur, Maharashtra 413304",
  projectSite:
    "Babhulgaon, Taluka Pandharpur, Dist. Solapur — 17.7646° N, 75.3769° E",
  licences: "Shop Act · Udyam MH-32-0056660 · Food licence",
  cin: "U01100PN2022PTC207789",
  pan: "AAECF8912D",
  udyam: "MH-32-0056660",
  incorporated: "Registered under ROC, 19 January 2022",
};

export const stats = [
  { value: 266, suffix: "", label: "Farmer shareholders" },
  { value: 15, suffix: "", label: "Villages covered" },
  { value: 8600, suffix: " MT", label: "Produce marketed annually" },
  { value: 2022, suffix: "", label: "Incorporated under ROC", plain: true },
];

export const turnover = [
  { year: "2021–22", value: "₹5.48 L" },
  { year: "2022–23", value: "₹111.98 L" },
  { year: "2023–24", value: "₹97.67 L" },
];

export type Crop = {
  name: string;
  area: string;
  productivity: string;
  image?: string;
  note: string;
};

export const crops: Crop[] = [
  {
    name: "Pomegranate",
    area: "68.64 ha",
    productivity: "40 t/ha",
    image: images.pomegranate,
    note: "The flagship crop of the Bhima valley — deep-coloured, thick-rind fruit graded for terminal markets and processors.",
  },
  {
    name: "Banana",
    area: "114.4 ha",
    productivity: "22 t/ha",
    image: images.banana,
    note: "Our largest cropped area. Bunches are cut to buyer specification and moved with minimum handling.",
  },
  {
    name: "Grapes",
    area: "50.05 ha",
    productivity: "10 t/ha",
    image: images.grapes,
    note: "Trellised vineyards across member farms, harvested and packed for wholesale and retail chains.",
  },
  {
    name: "Capsicum",
    area: "57.2 ha",
    productivity: "30 t/ha",
    image: images.vegetables,
    note: "High-value vegetable production, aggregated daily during season for direct despatch.",
  },
  { name: "Tomato", area: "57.2 ha", productivity: "16 t/ha", image: images.tomato, note: "Graded and crated at aggregation points to reduce field-to-truck losses." },
  { name: "Okra", area: "57.2 ha", productivity: "6.8 t/ha", image: images.okra, note: "Picked young, sorted for uniform length and moved same-day." },
  { name: "Green Chilli", area: "57.2 ha", productivity: "6 t/ha", image: images.chilli, note: "Sorted by colour and length for wholesale buyers across western India." },
  { name: "Watermelon", area: "57.2 ha", productivity: "20 t/ha", image: images.watermelon, note: "Seasonal volume crop, aggregated for bulk terminal market despatch." },
  { name: "Ridge Gourd", area: "171.6 ha", productivity: "16 t/ha", image: images.ridgeGourd, note: "The widest cropped area among our vegetables across the 15 villages." },
];

export const services = [
  {
    n: "01",
    title: "Aggregation & bulk marketing",
    body: "We pool produce from member farms across 15 villages and sell in volume, cutting out the layers of commission agents that erode farm-gate price.",
  },
  {
    n: "02",
    title: "Grading, sorting & packing",
    body: "Consistent grades, uniform packing and clean handling so buyers receive the same specification consignment after consignment.",
  },
  {
    n: "03",
    title: "Short-duration storage",
    body: "Cold and ambient holding at the pack house lets us time despatch to the market rather than to the harvest.",
  },
  {
    n: "04",
    title: "Own transport & direct despatch",
    body: "Company-owned pick-up and hired fleet deliver directly to APMC yards, processors and retail chains in Vashi, Pune, Surat, Hyderabad and Bengaluru.",
  },
  {
    n: "05",
    title: "Traceability",
    body: "Every lot is traceable to the member farm, which is what processors, exporters and organised retail now demand.",
  },
  {
    n: "06",
    title: "Input & advisory support",
    body: "Members get technical guidance on integrated pest management, quality production and export-compliant practice.",
  },
];

export type Market = {
  city: string;
  role: string;
  x: number;
  y: number;
  origin?: boolean;
  planned?: boolean;
  /** indicative share of annual despatch volume, % */
  share?: number;
  distance?: string;
  transit?: string;
  crops?: string;
  detail?: string;
};

export const markets: Market[] = [
  {
    city: "Pandharpur",
    role: "Origin · aggregation & pack house",
    x: 26,
    y: 52,
    origin: true,
    detail:
      "Every consignment starts here: member lots from 15 villages, graded and packed at Babhulgaon.",
  },
  {
    city: "Vashi, Navi Mumbai",
    role: "APMC terminal market",
    x: 12,
    y: 34,
    share: 30,
    distance: "≈ 360 km",
    transit: "Overnight",
    crops: "Pomegranate · Banana · Grapes",
    detail:
      "Our largest outlet. Bulk consignments enter the regulated yard timed to the morning auction.",
  },
  {
    city: "Pune",
    role: "Wholesale & organised retail",
    x: 21,
    y: 40,
    share: 22,
    distance: "≈ 200 km",
    transit: "Same day",
    crops: "Vegetables · Grapes",
    detail:
      "Short haul, so we send delicate vegetables and retail-spec packs that need to arrive fresh.",
  },
  {
    city: "Surat",
    role: "Wholesale market",
    x: 20,
    y: 16,
    share: 14,
    distance: "≈ 620 km",
    transit: "24 hours",
    crops: "Pomegranate · Watermelon",
    detail: "A strong seasonal market for volume fruit during the pomegranate and melon flush.",
  },
  {
    city: "Hyderabad",
    role: "Wholesale market",
    x: 56,
    y: 60,
    share: 18,
    distance: "≈ 480 km",
    transit: "Overnight",
    crops: "Banana · Chilli",
    detail: "Steady year-round demand for banana and green chilli from wholesale buyers.",
  },
  {
    city: "Bengaluru",
    role: "Wholesale & retail chains",
    x: 40,
    y: 82,
    share: 16,
    distance: "≈ 640 km",
    transit: "24–30 hours",
    crops: "Pomegranate · Capsicum",
    detail: "Retail chains here contract uniform packs, so lots are graded tighter before despatch.",
  },
  {
    city: "Europe & Gulf",
    role: "Export — in development",
    x: 76,
    y: 22,
    planned: true,
    crops: "Pomegranate · Grapes",
    detail:
      "Compliance, packing and cold-chain capability are being built for export buyers.",
  },
];


export const packHouseSteps = [
  { image: stepReceive, n: "01", title: "Receive", body: "Member lots arrive from 15 villages, weighed and recorded against the farm they came from." },
  { image: stepWash, n: "02", title: "Wash", body: "Produce is cleaned to remove field heat, dust and residue before it enters the grading line." },
  { image: stepSort, n: "03", title: "Sort", body: "Damaged, undersized and off-spec fruit is separated so only saleable produce moves forward." },
  { image: stepGrade, n: "04", title: "Grade", body: "Uniform size, colour and quality grades, matched to what each buyer contracts for." },
  { image: stepPack, n: "05", title: "Pack", body: "Crates and cartons packed to buyer specification, labelled with lot identity." },
  { image: stepStore, n: "06", title: "Store", body: "Short-duration cold and ambient holding so despatch is timed to the market, not the harvest." },
  { image: stepDispatch, n: "07", title: "Dispatch", body: "Direct movement to APMC yards, processors and retail chains by own and hired fleet." },
];

export const board = [
  { name: "Mr. Gunwant Manik Garad", role: "Chairman & CEO", detail: "M.Sc. Agriculture" },
  { name: "Mr. Sajjan Shivaji Dubal", role: "Director", detail: "B.A." },
  { name: "Mr. Vilas Balaso Dubal", role: "Director", detail: "Grower, Pandharpur" },
  { name: "Mr. Swapnil Subrao Kambale", role: "Director", detail: "Grower, Pandharpur" },
  { name: "Mrs. Suman Shankar Kadam", role: "Director", detail: "Grower, Pandharpur" },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/produce", label: "Produce" },
  { to: "/pack-house", label: "Pack House" },
  { to: "/farmers", label: "Farmers" },
  { to: "/markets", label: "Markets" },
  { to: "/contact", label: "Contact" },
] as const;
