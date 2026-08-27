export type DietaryTag = "VEG" | "SPICY" | "CHEF'S PICK";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  tags?: DietaryTag[];
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    items: [
      {
        name: "Smoked Paneer Tikka",
        description: "House paneer, dhungar smoke, roasted chilli oil, crushed peanut, lime.",
        price: "₹580",
        tags: ["VEG", "CHEF'S PICK"],
      },
      {
        name: "Kori Rava Fry",
        description: "Coastal-spiced chicken, semolina crust, curry leaf, coconut oil.",
        price: "₹560",
        tags: ["SPICY"],
      },
      {
        name: "Beetroot & Chukandar Chaat",
        description: "Roasted beetroot, tamarind, whipped curd, pomegranate, sev.",
        price: "₹420",
        tags: ["VEG"],
      },
      {
        name: "Guntur Chilli Prawns",
        description: "Andhra chilli glaze, curry leaf oil, toasted garlic.",
        price: "₹690",
        tags: ["SPICY"],
      },
      {
        name: "Ember Papdi Chaat",
        description: "Crisp papdi, black chana, mint water, date-tamarind reduction.",
        price: "₹390",
        tags: ["VEG"],
      },
      {
        name: "Malai Broccoli Tikka",
        description: "Cream-marinated broccoli, cashew, cardamom, char.",
        price: "₹520",
        tags: ["VEG"],
      },
    ],
  },
  {
    id: "tandoor",
    label: "Tandoor",
    items: [
      {
        name: "Charred Tandoori Cauliflower",
        description: "Whole cauliflower, smoked yoghurt marinade, kasuri methi, mint-coriander chutney.",
        price: "₹620",
        tags: ["VEG", "CHEF'S PICK"],
      },
      {
        name: "Saffron Lamb Chops",
        description: "Kashmiri saffron marinade, ember-grilled, burnt onion jus, pickled shallot.",
        price: "₹1,150",
        tags: ["CHEF'S PICK"],
      },
      {
        name: "Tandoori Prawns",
        description: "Carom-scented marinade, mustard oil, coal smoke, lime.",
        price: "₹880",
        tags: ["SPICY"],
      },
      {
        name: "Ajwaini Fish Tikka",
        description: "River sole, carom seed, gram flour crust, green chutney.",
        price: "₹720",
      },
      {
        name: "Reshmi Seekh Kebab",
        description: "Minced chicken, cashew, garam masala, silk-soft finish.",
        price: "₹640",
      },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    items: [
      {
        name: "Black Garlic Butter Chicken",
        description: "Slow-charred chicken, black garlic makhani, cultured butter, charcoal naan crumb.",
        price: "₹780",
        tags: ["CHEF'S PICK"],
      },
      {
        name: "Old Delhi Kadai Gosht",
        description: "Slow-braised mutton, kadai masala, bell pepper, ginger julienne.",
        price: "₹920",
        tags: ["SPICY"],
      },
      {
        name: "Malabar Fish Curry",
        description: "Kingfish, coconut, kokum, curry leaf, coastal spice.",
        price: "₹840",
        tags: ["SPICY"],
      },
      {
        name: "Truffle Dal Ember",
        description: "Overnight black lentils, smoked butter, cream, black truffle oil.",
        price: "₹560",
        tags: ["VEG", "CHEF'S PICK"],
      },
      {
        name: "Paneer Lababdar",
        description: "House paneer, tomato-cashew gravy, fenugreek, garlic tempering.",
        price: "₹620",
        tags: ["VEG"],
      },
      {
        name: "Hyderabadi Mirchi Ka Salan",
        description: "Banana chilli, peanut-sesame gravy, tamarind.",
        price: "₹540",
        tags: ["VEG", "SPICY"],
      },
    ],
  },
  {
    id: "biryani",
    label: "Biryani",
    items: [
      {
        name: "Ember Biryani",
        description: "Dum-sealed basmati, slow-cooked mutton, fried onions, saffron steam.",
        price: "₹890",
        tags: ["CHEF'S PICK"],
      },
      {
        name: "Charred Chicken Biryani",
        description: "Smoked chicken, aged basmati, rose water, birista.",
        price: "₹720",
      },
      {
        name: "Vegetable Dum Biryani",
        description: "Seasonal vegetables, saffron rice, fried cashew, mint raita.",
        price: "₹580",
        tags: ["VEG"],
      },
      {
        name: "Prawn Malabar Biryani",
        description: "Coastal masala, tiger prawns, coconut, curry leaf tadka.",
        price: "₹850",
        tags: ["SPICY"],
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        name: "Cardamom Tres Leches",
        description: "Cardamom-soaked sponge, saffron cream, toasted pistachio, rose dust.",
        price: "₹450",
        tags: ["VEG", "CHEF'S PICK"],
      },
      {
        name: "Gulab Jamun Cheesecake",
        description: "Baked cheesecake, rose-saffron syrup, rabri crumble.",
        price: "₹480",
        tags: ["VEG"],
      },
      {
        name: "Kulfi Falooda Trifle",
        description: "Pistachio kulfi, vermicelli, basil seed, rose syrup.",
        price: "₹420",
        tags: ["VEG"],
      },
      {
        name: "Jaggery Chocolate Fondant",
        description: "Molten dark chocolate, jaggery caramel, sea salt.",
        price: "₹460",
        tags: ["VEG"],
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        name: "Ember Old Fashioned",
        description: "Smoked jaggery, rye whiskey, orange bitters, charred cinnamon.",
        price: "₹650",
      },
      {
        name: "Saffron Sour",
        description: "Gin, saffron syrup, lemon, egg white foam.",
        price: "₹620",
      },
      {
        name: "Masala Chai Negroni",
        description: "Chai-infused vermouth, gin, campari, orange oil.",
        price: "₹680",
      },
      {
        name: "Jaljeera Fizz",
        description: "Cumin, mint, tamarind, soda — a non-alcoholic classic.",
        price: "₹320",
        tags: ["VEG"],
      },
      {
        name: "Rose Lassi",
        description: "Whipped yoghurt, rose water, cardamom, pistachio.",
        price: "₹280",
        tags: ["VEG"],
      },
    ],
  },
];
