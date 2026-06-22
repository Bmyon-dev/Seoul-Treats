// How-to-prepare guides for cookable items only (ramen/noodles).
// Based on standard Samyang Buldak and Indomie Cup prep methods.

export const COOKING_GUIDES = {
  "buldak-fried-noodles": {
    title: "How to Make Buldak Fried Noodles",
    subtitle: "The classic stir-fried fire noodle method",
    time: "6–8 minutes",
    serves: "1 person",
    spiceNote:
      "This is one of the spicier options in the buldak range. If you're new to it, use a little less of the sauce sachet the first time.",
    steps: [
      {
        title: "Boil the noodles",
        text: "Boil 500ml of water in a pot. Add the noodle block and cook for 4–5 minutes, separating the strands with chopsticks as they soften.",
      },
      {
        title: "Drain almost all the water",
        text: "Pour off the water, leaving only about 2–3 tablespoons in the pot. Buldak noodles are a stir-fried style, not a soup — too much leftover water will make the sauce watery.",
      },
      {
        title: "Add the sauce sachet",
        text: "Tear open the sauce packet and squeeze it all into the pot with the noodles. Return to low heat.",
      },
      {
        title: "Stir-fry until coated",
        text: "Stir continuously for 1–2 minutes until every strand is evenly coated in the thick red sauce and slightly glossy.",
      },
      {
        title: "Sprinkle and serve",
        text: "Top with the sesame seed and seaweed flakes from the small sachet included in the pack. Serve immediately while hot.",
      },
    ],
    tips: [
      "Cheese fans: stir in a slice of cheese or a handful of grated mozzarella right after the sauce — it melts in and tones down the heat.",
      "A fried egg on top adds richness and helps balance the spice.",
      "Keep a cold drink (not water) nearby — dairy works better against capsaicin heat than water does.",
    ],
  },

  "buldak-cheese-ramen": {
    title: "How to Make Buldak Cheese Ramen",
    subtitle: "A milder, cheesier take on the fire noodle",
    time: "6–8 minutes",
    serves: "1 person",
    spiceNote:
      "Noticeably gentler than the original — the cheese powder sachet softens the heat while keeping the savory buldak flavor.",
    steps: [
      {
        title: "Boil the noodles",
        text: "Boil 500ml of water and cook the noodle block for 4–5 minutes until soft but still a little firm.",
      },
      {
        title: "Drain most of the water",
        text: "Pour off the water, keeping just a couple of tablespoons in the pot for the sauce to cling to.",
      },
      {
        title: "Add both sachets",
        text: "Empty in the sauce sachet and the cheese powder sachet. Return to low heat.",
      },
      {
        title: "Stir until creamy",
        text: "Mix continuously for about a minute until the cheese powder fully dissolves into the sauce and coats the noodles evenly.",
      },
      {
        title: "Finish and serve",
        text: "Sprinkle over the sesame and seaweed garnish from the pack, then serve right away.",
      },
    ],
    tips: [
      "Add a slice of real cheese while the noodles are still hot for an even creamier finish.",
      "Great starter pick if you want the buldak flavor without the full heat of the original.",
    ],
  },

  "indomie-cup": {
    title: "How to Make Indomie Cup Noodles",
    subtitle: "The quickest option on the menu",
    time: "3–4 minutes",
    serves: "1 person",
    spiceNote: "Not spicy — a comfort-food, anytime option.",
    steps: [
      {
        title: "Open and prep",
        text: "Peel back the lid halfway. Empty the seasoning sachet directly into the cup over the dry noodles.",
      },
      {
        title: "Add hot water",
        text: "Pour boiling water into the cup up to the fill line marked on the inside.",
      },
      {
        title: "Cover and wait",
        text: "Close the lid and let it sit for 3 minutes to let the noodles soften fully.",
      },
      {
        title: "Stir and enjoy",
        text: "Stir well to mix the seasoning through, then eat straight from the cup.",
      },
    ],
    tips: [
      "Keep the lid closed while it steeps — it cooks the noodles faster and keeps the heat in.",
      "A boiled egg on the side turns this into a quick, more filling meal.",
    ],
  },
};

export const getCookingGuide = (slug) => COOKING_GUIDES[slug];
