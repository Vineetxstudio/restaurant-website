import { IMG, img } from "./images";

export interface SignatureDish {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    name: "Charred Tandoori Cauliflower",
    description:
      "Whole cauliflower, smoked yoghurt marinade, kasuri methi, mint-coriander chutney.",
    price: "₹620",
    category: "Tandoor",
    image: img(IMG.dishCauliflower),
  },
  {
    name: "Black Garlic Butter Chicken",
    description:
      "Slow-charred chicken, black garlic makhani, cultured butter, charcoal naan crumb.",
    price: "₹780",
    category: "Mains",
    image: img(IMG.dishButterChicken),
  },
  {
    name: "Saffron Lamb Chops",
    description:
      "Kashmiri saffron marinade, ember-grilled, burnt onion jus, pickled shallot.",
    price: "₹1,150",
    category: "Tandoor",
    image: img(IMG.dishLambChops),
  },
  {
    name: "Smoked Paneer Tikka",
    description:
      "House paneer, dhungar smoke, roasted chilli oil, crushed peanut, lime.",
    price: "₹580",
    category: "Starters",
    image: img(IMG.dishPaneerTikka),
  },
  {
    name: "Ember Biryani",
    description:
      "Dum-sealed basmati, slow-cooked mutton, fried onions, saffron steam.",
    price: "₹890",
    category: "Biryani",
    image: img(IMG.dishBiryani),
  },
  {
    name: "Cardamom Tres Leches",
    description:
      "Cardamom-soaked sponge, saffron cream, toasted pistachio, rose dust.",
    price: "₹450",
    category: "Desserts",
    image: img(IMG.dishDessert),
  },
];
