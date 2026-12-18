// Everything the pitch says. Facts about HMB come from hmbgroup.co.in; facts about
// Bright come from brightadvt.com. Opinions and jokes are ours.

export const nav = [
  { href: "#front-page", label: "Front page" },
  { href: "#road", label: "Billboards" },
  { href: "#film", label: "Television" },
  { href: "#match", label: "The match" },
];

export type AdId = "chhat-hand" | "chhat-giant" | "grillguard" | "stainless";

export type Ad = {
  id: AdId;
  brand: string;
  line: string;
  thinking: string;
  alt: string;
};

export const ads: Ad[] = [
  {
    id: "chhat-hand",
    brand: "HMB Chhat",
    line: "Jab chhat ho HMB ki, to tension kis baat ki?",
    thinking:
      "Nobody wants to think about their roof, so the ad promises exactly that. The house is black and white and the roof is red. Your eye has nowhere else to go.",
    alt: "HMB Chhat press ad: the brand ambassador balances a black and white house with a bright red roof on one palm",
  },
  {
    id: "chhat-giant",
    brand: "HMB Chhat",
    line: "Same line, bigger swagger.",
    thinking:
      "Your ambassador stands behind the house like an elder brother. The sheet itself walks into the foreground, so a dealer sees the product and a family sees the promise.",
    alt: "HMB Chhat press ad: the brand ambassador gives two thumbs up behind a house with a red roof, with a roofing sheet in front",
  },
  {
    id: "grillguard",
    brand: "HMB GrillGuard",
    line: "Jahan khidki, wahan GrillGuard.",
    thinking:
      "Five words, short enough to say across a shop counter. The grill gets as much room as the star, because a family looks at it every single day.",
    alt: "HMB GrillGuard press ad: the brand ambassador in sunglasses, arms folded, in front of a steel window grill",
  },
  {
    id: "stainless",
    brand: "HMB Stainless",
    line: "Ghar ki shaan, HMB ke saath.",
    thinking:
      "Pipes are hard to love. Offer them in an open hand, the way you would offer a bouquet, and they turn into something you would show a guest.",
    alt: "HMB Stainless press ad: the brand ambassador holds out a bundle of stainless steel pipes on a yellow background",
  },
];

// Kolkata to Burdwan: HMB's head office to HMB's plant.
export const route: { place: string; km: number; ad: AdId; note: string; peeps: string[] }[] = [
  { place: "Dankuni", km: 85, ad: "chhat-giant", note: "Trucks slow down here. So do eyes.", peeps: ["standing-12", "standing-20"] },
  { place: "Singur", km: 65, ad: "grillguard", note: "Flat fields, big sky, nothing else to look at.", peeps: ["standing-07"] },
  { place: "Gurap", km: 45, ad: "stainless", note: "Golden hour. Stainless was made for it.", peeps: ["standing-26", "standing-00"] },
  { place: "Saktigarh", km: 12, ad: "chhat-hand", note: "Everyone stops for langcha. Nobody misses your ad.", peeps: ["standing-14", "standing-23", "standing-10"] },
];

// A script idea for HMB Chhat, drawn with the same crowd as the hero.
export const film: { title: string; caption: string }[] = [
  { title: "Baarish", caption: "Midnight, peak monsoon. Every light in the lane is on. Except one." },
  { title: "Tup, tup, tup", caption: "Inside, whole families are running relay races with buckets." },
  { title: "Kharaate", caption: "Under the red roof, the only sound is snoring." },
  { title: "Ding dong", caption: "The neighbours have had enough. “Bhai, aapko tension nahi hoti?”" },
  { title: "Packshot", caption: "Jab chhat ho HMB ki, to tension kis baat ki?" },
];

export const biodata: { label: string; hmb: string; bright: string }[] = [
  { label: "Native place", hmb: "Kolkata. Office in Sector V, plant in Burdwan.", bright: "Kolkata. We can be in your office before the chai is." },
  { label: "Experience", hmb: "Founded in 2000, on 70 years of steelmaking know-how.", bright: "45+ years in advertising. 1,500+ campaigns." },
  { label: "Family", hmb: "1,000+ dealers and 50,000+ fabricators.", bright: "210+ active clients, from ITC to LIC." },
  { label: "Reach", hmb: "12+ states.", bright: "Every newspaper, through our INS accreditation. Our own billboards across Eastern India." },
  { label: "Talent", hmb: "Four brands under one roof: Chhat, GrillGuard, Stainless and iGrill.", bright: "Creative team, media buying and TV production house under one roof." },
  { label: "Known for", hmb: "Things that last.", bright: "Clients that last. Sobisco has been with us for over 35 years." },
];

export const clients = [
  { name: "Life Insurance Corporation of India", src: "logos/lic.webp", w: 480, h: 238 },
  { name: "SBI", src: "logos/sbi.webp", w: 480, h: 165 },
  { name: "ITC Limited", src: "logos/itc.webp", w: 230, h: 240 },
  { name: "Keventer", src: "logos/keventer.webp", w: 480, h: 173 },
  { name: "Sobisco", src: "logos/sobisco.webp", w: 163, h: 200 },
  { name: "Jindal Panther TMT Rebars", src: "logos/panther.webp", w: 480, h: 182 },
  { name: "Patanjali", src: "logos/patanjali.webp", w: 480, h: 116 },
];
