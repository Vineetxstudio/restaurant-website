// Curated, verified Unsplash sources. Helper builds responsive crop URLs.
export function img(id: string, w = 1600, q = 80): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const IMG = {
  heroFire: "1599487488170-d11ec9c172f0",
  introInterior: "1550966871-3ed3cdb5ed0c",
  dishCauliflower: "1598511726623-d2e9996892f0",
  dishButterChicken: "1596797038530-2c107229654b",
  dishLambChops: "1626074353765-517a681e40be",
  dishPaneerTikka: "1567188040759-fb8a883dc6d8",
  dishBiryani: "1631515242808-497c3fbd3972",
  dishDessert: "1488477304112-4944851de03d",
  chefPortrait: "1583394293214-28ded15ee548",
  chefPlating: "1577219491135-ce391730fb2c",
  expFire: "1599487488170-d11ec9c172f0",
  expCraft: "1577219491135-ce391730fb2c",
  expTable: "1414235077428-338989a2e8c0",
  expSeason: "1466637574441-749b8f19452f",
  galleryFood1: "1546833999-b9f581a1996d",
  galleryInterior1: "1517248135467-4c7edcad34c4",
  galleryChef1: "1583394293214-28ded15ee548",
  galleryFire1: "1599487488170-d11ec9c172f0",
  galleryIngredients1: "1512621776951-a57141f2eefd",
  galleryInterior2: "1590846406792-0adc7f938f1d",
  galleryFood2: "1567337710282-00832b415979",
  galleryInterior3: "1552566626-52f8b828add9",
  galleryFood3: "1631452180519-c014fe946bc7",
  galleryInterior4: "1414235077428-338989a2e8c0",
  galleryFood4: "1631515242808-497c3fbd3972",
  galleryDining1: "1592861956120-e524fc739696",
} as const;
