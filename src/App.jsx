import { useState } from "react";
import React from "react";

// Wikimedia Commons image URLs. Special:FilePath 302-redirects to a resized thumbnail.
// Sourced from Commons search; not HTTP-verified — every consumer must handle load failure.
const botanicalImages = {
  basil: "https://commons.wikimedia.org/wiki/Special:FilePath/Basil-Basilico-Ocimum_basilicum-albahaca.jpg?width=800",
  rosemary: "https://commons.wikimedia.org/wiki/Special:FilePath/Rosmarinus_officinalis_0001.JPG?width=800",
  mint: "https://commons.wikimedia.org/wiki/Special:FilePath/Mentha_spicata_var._viridis_001.JPG?width=800",
  thyme: "https://commons.wikimedia.org/wiki/Special:FilePath/Thymus_vulgaris_001.JPG?width=800",
  lavender: "https://commons.wikimedia.org/wiki/Special:FilePath/Lavandula_angustifolia_002.JPG?width=800",
  cilantro: "https://commons.wikimedia.org/wiki/Special:FilePath/Coriandrum_sativum_003.JPG?width=800",
  oregano: "https://commons.wikimedia.org/wiki/Special:FilePath/Origanum_vulgare_-_harilik_pune.jpg?width=800",
  sage: "https://commons.wikimedia.org/wiki/Special:FilePath/Salvia_officinalis_003.JPG?width=800",
  dill: "https://commons.wikimedia.org/wiki/Special:FilePath/Anethum_graveolens_001.JPG?width=800",
  parsley: "https://commons.wikimedia.org/wiki/Special:FilePath/Petroselinum_crispum_003.JPG?width=800",
  chives: "https://commons.wikimedia.org/wiki/Special:FilePath/Allium_schoenoprasum_001.JPG?width=800",
  tarragon: "https://commons.wikimedia.org/wiki/Special:FilePath/Deutscher_Estragon_Artemisia_dracunculus_01.jpg?width=800",
  lemongrass: "https://commons.wikimedia.org/wiki/Special:FilePath/Lemongrass_%28Cymbopogon_citratus%29_1.jpg?width=800",
  elderberry: "https://commons.wikimedia.org/wiki/Special:FilePath/Elderberries2007-08-12.JPG?width=800",
  burdock: "https://commons.wikimedia.org/wiki/Special:FilePath/Arctium_lappa%2C_burdock.JPG?width=800",
  blue_vervain: "https://commons.wikimedia.org/wiki/Special:FilePath/Verbena_hastata_0003.JPG?width=800",
  dandelion: "https://commons.wikimedia.org/wiki/Special:FilePath/Dandelion_flower_macro_taraxacum_officinale.jpg?width=800",
  nettle: "https://commons.wikimedia.org/wiki/Special:FilePath/Urtica_dioica_-_common_nettle.jpg?width=800",
  irish_moss: "https://commons.wikimedia.org/wiki/Special:FilePath/Chondrus_crispus.jpg?width=800",
  turmeric: "https://commons.wikimedia.org/wiki/Special:FilePath/Curcuma_longa_roots.jpg?width=800",
  cumin: "https://commons.wikimedia.org/wiki/Special:FilePath/Cumin_Seeds.jpg?width=800",
  cinnamon: "https://commons.wikimedia.org/wiki/Special:FilePath/Cinnamomum_verum_spices.jpg?width=800",
  paprika: "https://commons.wikimedia.org/wiki/Special:FilePath/Sppon_of_Paprika.jpg?width=800",
  cardamom: "https://commons.wikimedia.org/wiki/Special:FilePath/Green_Cardamom.JPG?width=800",
  saffron: "https://commons.wikimedia.org/wiki/Special:FilePath/Crocus_sativus_-_Saffron_crocus_-_Safran_02.JPG?width=800",
  coriander: "https://commons.wikimedia.org/wiki/Special:FilePath/Coriander_Seeds.jpg?width=800",
  cloves: "https://commons.wikimedia.org/wiki/Special:FilePath/Cloves.JPG?width=800",
  ginger: "https://commons.wikimedia.org/wiki/Special:FilePath/Ginger_Root.jpg?width=800",
  black_pepper: "https://commons.wikimedia.org/wiki/Special:FilePath/BlackPeppercorns.JPG?width=800",
  star_anise: "https://commons.wikimedia.org/wiki/Special:FilePath/Illicium_verum_001.JPG?width=800",
  mustard: "https://commons.wikimedia.org/wiki/Special:FilePath/Mustard_Seeds.JPG?width=800",
  fennel_seed: "https://commons.wikimedia.org/wiki/Special:FilePath/Fennel-seeds.jpg?width=800",
  fenugreek: "https://commons.wikimedia.org/wiki/Special:FilePath/Fenugreek_seeds.jpg?width=800",
  cassia: "https://commons.wikimedia.org/wiki/Special:FilePath/Cassia_bark.jpg?width=800",
  anise: "https://commons.wikimedia.org/wiki/Special:FilePath/Anisi_fructus_223018.jpg?width=800",
  licorice_root: "https://commons.wikimedia.org/wiki/Special:FilePath/Glycyrrhiza_glabra_%28Zoethout%29.jpg?width=800",
  mahleb: "https://commons.wikimedia.org/wiki/Special:FilePath/Prunus_mahaleb2.jpg?width=800",
  mace: "https://commons.wikimedia.org/wiki/Special:FilePath/Nutmeg_mace.JPG?width=800",
  caraway: "https://commons.wikimedia.org/wiki/Special:FilePath/Carum_carvi_001.JPG?width=800",
  nigella: "https://commons.wikimedia.org/wiki/Special:FilePath/Nigella_Sativa_Seed.jpg?width=800",
  black_cardamom: "https://commons.wikimedia.org/wiki/Special:FilePath/Cardamomi_nigr.1.JPG?width=800",
  amchoor: "https://commons.wikimedia.org/wiki/Special:FilePath/Dried_Mango_Slices.JPG?width=800",
  tamarind: "https://commons.wikimedia.org/wiki/Special:FilePath/Tamarindus_indica_pods.JPG?width=800",
  sesame: "https://commons.wikimedia.org/wiki/Special:FilePath/Sesame_seeds.JPG?width=800",
  garlic: "https://commons.wikimedia.org/wiki/Special:FilePath/Allium_sativum_-_Garlic_-_01.jpg?width=800",
  asafoetida: "https://commons.wikimedia.org/wiki/Special:FilePath/Ferula_assa-foetida_Zapaliczka_cuchn%C4%85ca_2020-07-31_04.jpg?width=800",
  curry_leaf: "https://commons.wikimedia.org/wiki/Special:FilePath/Murraya_koenigii_leaves_-_curry_leaves.jpg?width=800",
  grains_of_paradise: "https://commons.wikimedia.org/wiki/Special:FilePath/Grains_of_paradise_%28Aframomum_melegueta%29.jpg?width=800",
  poppy_seed: "https://commons.wikimedia.org/wiki/Special:FilePath/Papaver_somniferum_%27Opium_poppy%27_%28Papaveraceae%29_seed_pod.JPG?width=800",
  bay: "https://commons.wikimedia.org/wiki/Special:FilePath/Laurier-spice.jpg?width=800",
  galangal: "https://commons.wikimedia.org/wiki/Special:FilePath/Thai_ginger_%28Alpinia_galanga%29.jpg?width=800",
  lemon_myrtle: "https://commons.wikimedia.org/wiki/Special:FilePath/CSIRO_ScienceImage_3845_Fresh_Lemon_Myrtle_Leaves_Backhousia_citriodora.jpg?width=800",
  sichuan_pepper: "https://commons.wikimedia.org/wiki/Special:FilePath/Sichuan_pepper.jpg?width=800",
  ajwain: "https://commons.wikimedia.org/wiki/Special:FilePath/Vamu_chettu_%28%E0%B0%B5%E0%B0%BE%E0%B0%AE%E0%B1%81%29.jpg?width=800",
  celery_seed: "https://commons.wikimedia.org/wiki/Special:FilePath/Celery_seed.jpg?width=800",
  mastic: "https://commons.wikimedia.org/wiki/Special:FilePath/Chioska_masticha.jpg?width=800",
  juniper: "https://commons.wikimedia.org/wiki/Special:FilePath/Juniperus_communis_fruits_-_Keila.jpg?width=800",
  grains_of_selim: "https://commons.wikimedia.org/wiki/Special:FilePath/Xylopiaaethiopica.jpg?width=800",
  chamomile: "https://commons.wikimedia.org/wiki/Special:FilePath/Matricaria_chamomilla_flowers.jpg?width=800",
  mullein: "https://commons.wikimedia.org/wiki/Special:FilePath/Common_Mullein_%28Verbascum_thapsus%29_-_Kitchener%2C_Ontario.jpg?width=800",
  valerian: "https://commons.wikimedia.org/wiki/Special:FilePath/Valeriana_officinalis_001.JPG?width=800",
  red_clover: "https://commons.wikimedia.org/wiki/Special:FilePath/Trifolium_pratense_-_red_clover_-_48188625636.jpg?width=800",
  hops: "https://commons.wikimedia.org/wiki/Special:FilePath/Humulus_lupulus_001.JPG?width=800",
  damiana: "https://commons.wikimedia.org/wiki/Special:FilePath/Turnera_diffusa_var._aphrodisiaca_001.JPG?width=800",
  black_walnut: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_walnuts.jpg?width=800",
  bladderwrack: "https://commons.wikimedia.org/wiki/Special:FilePath/Fucus_vesiculosus_%28bladder_wrack%2C_blaaswier%29.JPG?width=800",
  yellow_dock: "https://commons.wikimedia.org/wiki/Special:FilePath/Rumex_crispus15052006rosette.JPG?width=800",
  blessed_thistle: "https://commons.wikimedia.org/wiki/Special:FilePath/Cnicus_benedictus_002.JPG?width=800",
  nopal_cactus: "https://commons.wikimedia.org/wiki/Special:FilePath/Nopal_de_Castilla_%28Opuntia_ficus-indica%29%2C_cladodios.jpg?width=800",
  soursop_leaf: "https://commons.wikimedia.org/wiki/Special:FilePath/Starr-110330-3834-Annona_muricata-fruit_and_leaves-Garden_of_Eden_Keanae-Maui_%2824785199720%29.jpg?width=800",
  cascara_sagrada: "https://commons.wikimedia.org/wiki/Special:FilePath/Cascara_%28Rhamnus_purshiana%29_bark.JPG?width=800",
};

// Awin affiliate config — Starwest Botanicals (awinmid 87941).
// TODO(Malik): replace with your Awin publisher ID after signup at
// https://ui.awin.com/publisher-signup/us/awin?advertiser=87941
const AWIN_PUBLISHER_ID = "YOUR_AWIN_ID";
const AWIN_MERCHANT_ID = "87941";
const STARWEST_SEARCH = "https://www.starwest-botanicals.com/category/";

function affiliateLink(item) {
  const dest = `https://www.starwest-botanicals.com/search/?q=${encodeURIComponent(item.name)}`;
  return `https://www.awin1.com/cread.php?awinmid=${AWIN_MERCHANT_ID}&awinaffid=${AWIN_PUBLISHER_ID}&clickref=${encodeURIComponent(item.id)}&ued=${encodeURIComponent(dest)}`;
}

const herbsData = [
  {
    id: "basil", name: "Basil", type: "herb", tagline: "The King of Herbs",
    color: "#2D5016", accent: "#7BC47F",
    gradient: "linear-gradient(160deg, #1a4a0a 0%, #2D5016 40%, #4a8a28 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Anti-inflammatory", desc: "Contains eugenol, linalool, and citronellol which fight inflammation at the cellular level." },
        { label: "Antioxidant Power", desc: "Rich in beta-carotene and vitamin A, protecting cells from free radical damage." },
        { label: "Antibacterial", desc: "Essential oils inhibit growth of harmful bacteria including E. coli and Staphylococcus." },
        { label: "Cardiovascular", desc: "Magnesium content relaxes heart muscles and blood vessels, improving blood flow." },
        { label: "Immune Support", desc: "High vitamin C content strengthens immune defenses and collagen synthesis." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Fresh", desc: "Tear rather than cut to preserve volatile oils. Add at the very end of cooking to retain flavor." },
        { label: "Chiffonade", desc: "Stack leaves, roll tightly, slice into thin ribbons — ideal for garnishing and salads." },
        { label: "Pesto", desc: "Blend 2 cups leaves with pine nuts, garlic, parmesan and olive oil. Blanch briefly for vibrant color." },
        { label: "Oil Infusion", desc: "Blanch, blend with neutral oil, strain — produces brilliant emerald green flavored oil." },
        { label: "Dried Ratio", desc: "Use 1 tsp dried for every 1 tbsp fresh. Crush before adding to release trapped aroma." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Counter Method", desc: "Stand stems in water at room temperature, cover loosely with a bag. Lasts 1–2 weeks." },
        { label: "Refrigeration", desc: "Wrap in barely damp paper towel, place in a sealed bag. Avoid coldest parts of fridge." },
        { label: "Freezing", desc: "Blanch briefly, dry, freeze on a flat sheet, then transfer to bags. Keeps 6 months." },
        { label: "Drying", desc: "Hang bunches upside down in a warm, dry, dark place for 2 weeks. Store in airtight glass jars." },
        { label: "Oil Preservation", desc: "Pack fresh leaves in olive oil and freeze in ice cube trays for ready-to-use portions." },
      ]}
    ]
  },
  {
    id: "rosemary", name: "Rosemary", type: "herb", tagline: "Herb of Remembrance",
    color: "#1B4332", accent: "#52B788",
    gradient: "linear-gradient(160deg, #0d2b1e 0%, #1B4332 40%, #2d6a4f 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Memory & Focus", desc: "Carnosic acid neutralizes free radicals in the brain; even the scent improves cognitive performance by 75%." },
        { label: "Hair Growth", desc: "Topical rosemary oil shown to be as effective as minoxidil for androgenetic alopecia in clinical trials." },
        { label: "Digestive Aid", desc: "Stimulates bile flow, relieves bloating, and supports healthy gut motility." },
        { label: "Anti-cancer", desc: "Rosmarinic acid and carnosol have demonstrated anti-tumor activity in multiple studies." },
        { label: "Pain Relief", desc: "Natural analgesic properties; rosemary essential oil used topically for muscle and joint pain." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Stripping", desc: "Hold the tip, run fingers backwards down the stem. The needles strip off cleanly." },
        { label: "Chopping", desc: "Mince finely — the needle-like leaves are tough and need fine chopping to blend into dishes." },
        { label: "Whole Sprigs", desc: "Add whole to soups, stews, and roasts. Remove before serving — stems are inedible." },
        { label: "Infused Oil", desc: "Heat gently in olive oil for 30 min below simmering point. Ideal for bread dipping." },
        { label: "Skewers", desc: "Use sturdy branches as skewers for grilled meats — they add flavor while cooking." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Wrap in barely damp paper towel, place in a zip-lock bag. Keeps 2–3 weeks in the crisper." },
        { label: "Drying", desc: "Hang upside down or lay on screens. Dry needles in 1–2 weeks. Strip into airtight jars." },
        { label: "Freezing", desc: "Freeze whole sprigs on a tray then bag. Needles fall off when frozen — use directly from frozen." },
        { label: "Growing", desc: "Thrives in a pot on a sunny windowsill year-round — best way to always have it fresh." },
        { label: "Shelf Life", desc: "Dried rosemary retains flavor for 1–3 years if kept away from light, heat, and moisture." },
      ]}
    ]
  },
  {
    id: "mint", name: "Mint", type: "herb", tagline: "Cool & Invigorating",
    color: "#14532D", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #052e16 0%, #14532D 40%, #166534 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Digestive Relief", desc: "Menthol relaxes intestinal smooth muscle, relieving IBS symptoms and bloating in numerous clinical trials." },
        { label: "Headache Relief", desc: "Diluted peppermint oil applied to temples is as effective as acetaminophen for tension headaches." },
        { label: "Respiratory", desc: "Natural decongestant; menthol loosens phlegm and reduces nasal congestion when inhaled." },
        { label: "Oral Health", desc: "Antibacterial properties fight plaque, freshen breath, and inhibit bacterial growth in the mouth." },
        { label: "Energy Boost", desc: "Invigorating scent improves alertness and reduces mental fatigue; inhale for an instant lift." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Muddling", desc: "Gently press with a muddler or spoon — do not shred, just bruise to release oils without bitterness." },
        { label: "Tea", desc: "Pour just-below-boiling water (90°C) over fresh leaves. Steep 5 minutes for a clean, bright brew." },
        { label: "Sauces", desc: "Blitz with yogurt, garlic, and lemon for raita or tzatziki — classic cooling accompaniments." },
        { label: "Mint Sugar", desc: "Blend fresh mint with sugar, let dry on a sheet — creates a fragrant finishing sugar for desserts." },
        { label: "Chiffonade", desc: "Stack leaves, roll, slice into ribbons. Perfect for salads, grain bowls, and dessert garnishes." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Water Glass", desc: "Stand stems in a glass of water, cover loosely with a bag, refrigerate. Lasts up to 3 weeks." },
        { label: "Paper Wrap", desc: "Wrap slightly damp in paper towels, seal in a bag in the crisper. Change towels every few days." },
        { label: "Freezing", desc: "Freeze in ice cube trays filled with water or olive oil for smoothies, cocktails, and cooking." },
        { label: "Mint Extract", desc: "Pack leaves into a jar, cover with vodka, seal for 4–6 weeks. Homemade extract keeps for years." },
        { label: "Drying", desc: "Air-dry or use a dehydrator at 35°C. Dried mint loses menthol intensity — use 3x the amount." },
      ]}
    ]
  },
  {
    id: "thyme", name: "Thyme", type: "herb", tagline: "The Everyman's Herb",
    color: "#3D5A2C", accent: "#A7C957",
    gradient: "linear-gradient(160deg, #1e2d14 0%, #3D5A2C 40%, #4a6b36 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cough Remedy", desc: "Thymol relaxes tracheal muscles; thyme extract is as effective as ivy leaf syrup for bronchitis." },
        { label: "Antimicrobial", desc: "Thymol is a key ingredient in Listerine — potent against bacteria, fungi, and some viruses." },
        { label: "Nutrient Dense", desc: "Fresh thyme has more vitamin C than oranges by weight; also rich in vitamin A and iron." },
        { label: "Blood Pressure", desc: "Regular consumption shown to lower blood pressure; diuretic effect reduces fluid retention." },
        { label: "Mood Support", desc: "Carvacrol in thyme increases serotonin and dopamine levels, supporting mood regulation." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Stripping", desc: "Pinch the stem tip and run downwards — leaves strip off quickly. Young stems are tender to eat." },
        { label: "Bouquet Garni", desc: "Bundle thyme with bay leaf and parsley stems, tie with twine. Classic French cooking essential." },
        { label: "Compound Butter", desc: "Mix softened butter with chopped thyme, lemon zest, and garlic. Roll in cling film, refrigerate." },
        { label: "Roasting", desc: "Lay sprigs under meat and vegetables before roasting — heat releases aromatic oils slowly." },
        { label: "Finishing", desc: "Add fresh sprigs to warm dishes just before serving for a bright, herbaceous lift." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Wrap in a damp paper towel, seal in a plastic bag. Keeps 1–2 weeks in the crisper drawer." },
        { label: "Air Drying", desc: "Thyme dries beautifully — hang bundles or lay flat. Retains flavor well for 2–3 years." },
        { label: "Freezing", desc: "Lay sprigs on a tray, freeze solid, then store in bags. Use directly from frozen." },
        { label: "Salt Preservation", desc: "Layer thyme in sea salt in a jar. The salt draws out moisture, infusing flavor over 2 weeks." },
        { label: "Vinegar", desc: "Pack sprigs into white wine vinegar. After 2 weeks, strain for an aromatic cooking vinegar." },
      ]}
    ]
  },
  {
    id: "lavender", name: "Lavender", type: "herb", tagline: "The Tranquil Herb",
    color: "#4C1D95", accent: "#C4B5FD",
    gradient: "linear-gradient(160deg, #2d0e6e 0%, #4C1D95 40%, #5b21b6 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Anxiety Relief", desc: "Linalool activates GABA receptors; oral lavender supplements rival lorazepam for generalized anxiety." },
        { label: "Sleep Quality", desc: "Inhaling lavender increases slow-wave sleep and reduces nighttime waking." },
        { label: "Wound Healing", desc: "Antimicrobial and anti-inflammatory; speeds healing and reduces scar formation when applied topically." },
        { label: "Pain Management", desc: "Aromatherapy significantly reduces pain and anxiety in cancer patients and post-operative recovery." },
        { label: "Skin Health", desc: "Antifungal against Candida and antimicrobial against Staph — effective for acne and minor skin infections." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation & Application", content: [
        { label: "Culinary Use", desc: "Use sparingly — 1 tsp where you'd use 1 tbsp of other herbs. Use culinary varieties only." },
        { label: "Herbes de Provence", desc: "Classic blend with thyme, rosemary, oregano, and marjoram — essential for Provençal cuisine." },
        { label: "Infused Honey", desc: "Warm honey with fresh lavender buds, let cool and strain. Extraordinary on cheese boards." },
        { label: "Simple Syrup", desc: "Simmer 1:1 sugar and water with lavender heads for 10 min. Strain for cocktails and desserts." },
        { label: "Aromatherapy", desc: "Add 5–6 drops essential oil to a diffuser, or 2 drops to a pillow for sleep support." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Drying", desc: "Cut stems before full bloom for maximum oil content. Hang upside down in small bundles 2–4 weeks." },
        { label: "Storing Dried", desc: "Strip flowers from stems once fully dry. Store in dark glass jars; potency lasts 1–2 years." },
        { label: "Sachets", desc: "Dried lavender in small muslin bags placed in drawers repels moths and freshens linen naturally." },
        { label: "Fresh Refrigeration", desc: "Wrap fresh stems in damp paper towel, bag them. Use within a week for culinary applications." },
        { label: "Freezing", desc: "Freeze fresh flowers on a tray, then bag. Use directly in baking without thawing." },
      ]}
    ]
  },
  {
    id: "cilantro", name: "Cilantro", type: "herb", tagline: "The Polarizing Fresh Herb",
    color: "#166534", accent: "#4ADE80",
    gradient: "linear-gradient(160deg, #052e16 0%, #166534 40%, #15803d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Heavy Metal Detox", desc: "Studies show cilantro binds to heavy metals like mercury and lead, facilitating their removal from tissue." },
        { label: "Blood Sugar", desc: "Activates enzymes that lower blood sugar; used in traditional medicine for diabetes management." },
        { label: "Heart Health", desc: "Reduces LDL cholesterol and triglycerides while increasing beneficial HDL cholesterol." },
        { label: "Anti-anxiety", desc: "Extract shown to reduce anxiety by activating the same brain receptors as anti-anxiety medications." },
        { label: "Gut Health", desc: "Stimulates digestive enzymes, relieves gas and bloating; used for centuries as a digestive aid." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Washing", desc: "Dunk in a large bowl of cold water, swish, and lift out — grit sinks while herb floats." },
        { label: "Using Stems", desc: "The stems are flavorful — only remove the very thick lower portions." },
        { label: "Finishing Herb", desc: "Always add at the very end or as a raw garnish. Heat destroys delicate aromatic compounds quickly." },
        { label: "Chutney", desc: "Blend with mint, green chile, ginger, garlic, lime, and cumin for a brilliant green Indian chutney." },
        { label: "Chopping", desc: "Gather into a loose bunch, use a rocking motion with a large chef's knife. Do not over-chop." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Water Glass", desc: "Trim ends, stand in an inch of water, cover loosely with a plastic bag. Refrigerate — lasts 2 weeks." },
        { label: "Paper Wrap", desc: "Loosely wrap in paper towels, seal in a bag in the crisper drawer." },
        { label: "Freezing", desc: "Blend with water or oil and freeze in ice cube trays. Retains flavor for cooked dishes." },
        { label: "Avoid Ethylene", desc: "Keep away from apples, bananas, and avocados which produce ethylene gas and accelerate wilting." },
        { label: "Drying", desc: "Not ideal — dried cilantro loses most of its flavor. Freeze instead for preservation." },
      ]}
    ]
  },
  {
    id: "oregano", name: "Oregano", type: "herb", tagline: "Mediterranean Soul",
    color: "#3B5323", accent: "#8DB561",
    gradient: "linear-gradient(160deg, #1e2d12 0%, #3B5323 40%, #4a6b2c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Antioxidant Champion", desc: "Contains 42 times more antioxidants than apples by weight. Rosmarinic acid is the primary contributor." },
        { label: "Antimicrobial", desc: "Oregano oil kills drug-resistant bacteria, including MRSA, in laboratory and clinical settings." },
        { label: "Antifungal", desc: "Carvacrol and thymol are effective against Candida albicans; used for gut yeast overgrowth." },
        { label: "Anti-viral", desc: "Research shows oregano compounds inhibit replication of norovirus and other common viruses." },
        { label: "Bone Health", desc: "High in vitamin K, essential for calcium absorption and bone matrix formation." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Dried vs Fresh", desc: "Dried is often superior — drying concentrates its volatile oils significantly." },
        { label: "Crumbling", desc: "Rub dried oregano between your palms before adding to a dish to awaken the essential oils." },
        { label: "Pizza & Pasta", desc: "Add dried oregano to tomato sauce early in cooking for deep, integrated flavor development." },
        { label: "Greek Salad", desc: "Use generously over salad with olive oil and lemon — the only herb in authentic Greek salad." },
        { label: "Marinades", desc: "Combine with olive oil, lemon, and garlic for a classic Mediterranean marinade for meats." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Dried Storage", desc: "Store in airtight glass jars away from heat and light. Retains peak flavor for up to 3 years." },
        { label: "Fresh Refrigeration", desc: "Wrap loosely in a damp paper towel, seal in a bag. Keeps 1–2 weeks in the crisper." },
        { label: "Air Drying", desc: "Hang small bunches in a warm, well-ventilated spot. Dry completely before stripping and jarring." },
        { label: "Growing", desc: "Grows vigorously in pots. Harvest regularly to prevent bolting and maintain leaf oil concentration." },
        { label: "Freezing", desc: "Strip leaves, freeze flat on a tray, then bag. Texture changes but flavor remains excellent." },
      ]}
    ]
  },
  {
    id: "sage", name: "Sage", type: "herb", tagline: "The Wise Herb",
    color: "#4A5568", accent: "#9FB5A0",
    gradient: "linear-gradient(160deg, #2a3540 0%, #4A5568 40%, #5a6678 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cognitive Function", desc: "Inhibits acetylcholinesterase enzyme, the same mechanism as Alzheimer's drugs. Proven memory booster." },
        { label: "Menopause Relief", desc: "Sage extract reduces hot flash frequency by 64% in multiple placebo-controlled trials." },
        { label: "Blood Sugar", desc: "Mimics insulin action; used in traditional European medicine for diabetes management for centuries." },
        { label: "Oral Antimicrobial", desc: "Sage mouthwash as effective as chlorhexidine for killing Strep mutans causing tooth decay." },
        { label: "Antioxidant", desc: "Contains carnosol, camphor, and quercetin — a potent trio of antioxidant compounds." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Crispy Sage", desc: "Fry whole leaves in brown butter for 30–60 seconds until crisp. Use as garnish over pasta or risotto." },
        { label: "Rubbed Sage", desc: "Dried rubbed sage is velvety and fluffy — used in stuffing and holiday preparations." },
        { label: "Fresh vs Dried", desc: "Fresh sage is piney and camphorous. Dried is more mellow and rounded. Both have distinct uses." },
        { label: "Brown Butter", desc: "Brown butter with sage leaves is transformative. Use on gnocchi, squash, and grilled fish." },
        { label: "Salt Rub", desc: "Blend with coarse salt, olive oil, and garlic for a fragrant rub on lamb, pork, and chicken." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Wrap loosely in a paper towel, place in a bag. Keeps well for 1–2 weeks — more robust than soft herbs." },
        { label: "Drying", desc: "Hangs and dries beautifully in 1–2 weeks. One of the best herbs to dry at home." },
        { label: "Salt Method", desc: "Layer with coarse sea salt in a jar to create herb salt that preserves for up to 3 months." },
        { label: "Freezing", desc: "Freeze whole leaves flat. Use directly from frozen in cooked dishes — texture will be soft." },
        { label: "Growing", desc: "Perennial plant — grow in a pot or garden bed for continuous fresh supply year-round." },
      ]}
    ]
  },
  {
    id: "dill", name: "Dill", type: "herb", tagline: "Feathery & Fragrant",
    color: "#2F5130", accent: "#88C98A",
    gradient: "linear-gradient(160deg, #162918 0%, #2F5130 40%, #3a6640 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Antimicrobial", desc: "Inhibits growth of bacteria and fungi; traditionally used to treat infections and food spoilage." },
        { label: "Bone Health", desc: "Excellent source of calcium; one cup of fresh dill provides 20% of daily calcium needs." },
        { label: "Insomnia", desc: "Flavonoids and B vitamins in dill have sedative properties; dill tea traditionally used for sleep." },
        { label: "Menstrual Relief", desc: "Compounds in dill relax smooth muscle, reducing menstrual cramping effectively." },
        { label: "Infant Colic", desc: "Dill water (gripe water) has been used for centuries to calm infant colic and digestive upset." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Handling", desc: "Hold the stem, run fingers upward — the feathery fronds brush off easily. Use fronds and thin stems." },
        { label: "Raw Applications", desc: "Scatter generously over smoked fish, cucumber salads, potato salads, and egg dishes." },
        { label: "Heat Sensitivity", desc: "Extremely heat sensitive — add in the final 30 seconds of cooking to preserve flavor." },
        { label: "Gravlax", desc: "Cure salmon with dill, salt, sugar, and lemon zest for 48 hours — the classic Scandinavian cure." },
        { label: "Pickling", desc: "Seed heads and fronds are essential for dill pickles; add whole to brine with garlic and peppercorns." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Stand upright in a glass of water, tent with a plastic bag. Lasts 5–7 days — it wilts quickly." },
        { label: "Freezing", desc: "Freeze fronds flat on a tray, then transfer to bags. Best preservation method for fresh dill." },
        { label: "Drying", desc: "Tie in small bundles and air dry. Loses significant flavor compared to freezing." },
        { label: "Dill Oil", desc: "Blanch briefly, blend with neutral oil, strain. Store refrigerated for up to 2 weeks." },
        { label: "Seed Harvest", desc: "Allow plants to flower and seed. Harvest seed heads when golden-brown for use in pickling." },
      ]}
    ]
  },
  {
    id: "parsley", name: "Parsley", type: "herb", tagline: "The Essential Garnish",
    color: "#1A5C2A", accent: "#5BD175",
    gradient: "linear-gradient(160deg, #0a3016 0%, #1A5C2A 40%, #206830 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Nutrient Density", desc: "One of the most nutrient-dense plants on earth. Two tablespoons exceed daily vitamin K needs." },
        { label: "Bone Protection", desc: "High vitamin K content is critical for osteocalcin synthesis, the key bone matrix protein." },
        { label: "Kidney Support", desc: "Natural diuretic that increases urine output and helps prevent kidney stone formation." },
        { label: "Immune Booster", desc: "More vitamin C than citrus by weight, plus zinc and folate for comprehensive immune support." },
        { label: "Eye Health", desc: "Rich in lutein, zeaxanthin, and beta-carotene; protects against macular degeneration." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Flat vs Curly", desc: "Flat-leaf (Italian) has more flavor and is preferred for cooking. Curly is milder and used as garnish." },
        { label: "Stems", desc: "Flat-leaf stems are flavorful — use in stocks and sauces. Curly stems are too tough to use." },
        { label: "Gremolata", desc: "Combine minced parsley with lemon zest and garlic for a classic Italian finishing condiment for braises." },
        { label: "Tabbouleh", desc: "Very finely mince large quantities of fresh parsley. It should be the star, not the bulghur." },
        { label: "Salsa Verde", desc: "Blend with capers, anchovies, garlic, lemon, and olive oil for Italy's most versatile green sauce." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Water Glass", desc: "Trim stems, place upright in water, cover with a bag. Refrigerate — lasts up to 2 weeks." },
        { label: "Paper Wrap", desc: "Wrap in barely damp paper towels, place in a bag. Works well for flat-leaf varieties." },
        { label: "Freezing", desc: "Chop and freeze in ice cube trays with water or oil. Excellent for soups, stews, and sauces." },
        { label: "Drying", desc: "Loses significant flavor when dried. Freeze-drying is far superior if dried form is needed." },
        { label: "Growing", desc: "A biennial that grows well indoors. Sow regularly for a continuous supply of fresh leaves." },
      ]}
    ]
  },
  {
    id: "chives", name: "Chives", type: "herb", tagline: "The Mildest Allium",
    color: "#254D1E", accent: "#82C96A",
    gradient: "linear-gradient(160deg, #122810 0%, #254D1E 40%, #306028 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cancer Prevention", desc: "Allicin and quercetin have shown anti-cancer properties, especially for stomach and colon cancers." },
        { label: "Bone Density", desc: "Rich in vitamin K; regular consumption linked to decreased risk of bone fracture in older adults." },
        { label: "Heart Health", desc: "Allicin reduces cholesterol levels and blood pressure with regular dietary consumption." },
        { label: "Anti-inflammatory", desc: "Kaempferol inhibits inflammatory enzymes, protecting against chronic inflammatory conditions." },
        { label: "Eye Protection", desc: "High lutein and zeaxanthin content protects retinal cells against damage from blue light." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Snipping", desc: "Use scissors to snip directly over dishes — the cleanest, most efficient preparation method." },
        { label: "Raw Only", desc: "Always add raw or at the very end of cooking. Heat destroys delicate onion flavor instantly." },
        { label: "Garnish", desc: "The gold standard garnish for baked potatoes, soups, eggs, cream cheese, and potato salads." },
        { label: "Chive Oil", desc: "Blanch briefly, blend with neutral oil, strain for a vivid green oil. Shelf life: 1 week refrigerated." },
        { label: "Flowers", desc: "The purple flowers are edible with a mild onion flavor — beautiful garnish for salads and cheese boards." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Wrap loosely in a barely damp paper towel, place in a bag. Keeps 7–10 days." },
        { label: "Freezing", desc: "Snip into small pieces, freeze flat, then bag. Use directly from frozen in cooked dishes." },
        { label: "Drying", desc: "Air-dry or dehydrate at low temperature. Dried chives lose much flavor — freezing is preferred." },
        { label: "Growing", desc: "Extremely easy to grow in pots indoors. Cut regularly to encourage new growth — essentially endless supply." },
        { label: "Potting", desc: "Divide clumps in spring and repot. One large pot divided into several provides abundance." },
      ]}
    ]
  },
  {
    id: "tarragon", name: "Tarragon", type: "herb", tagline: "The French Classic",
    color: "#3A5C28", accent: "#96CC72",
    gradient: "linear-gradient(160deg, #1c2e14 0%, #3A5C28 40%, #487030 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Sugar Control", desc: "Tarragon extract improves insulin sensitivity and glucose uptake; studied for type 2 diabetes management." },
        { label: "Sleep Aid", desc: "Compounds in tarragon have mild sedative properties; Russian tarragon tea used for insomnia." },
        { label: "Digestive Bitter", desc: "Traditionally used to stimulate appetite and production of digestive enzymes before meals." },
        { label: "Antioxidant", desc: "Contains caffeic acid, chlorogenic acid, and quercetin — a powerful antioxidant combination." },
        { label: "Pain Relief", desc: "Eugenol in tarragon has local anesthetic properties; traditional remedy for toothache pain." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "French vs Russian", desc: "French tarragon has a strong anise flavor. Russian has almost no flavor — avoid it." },
        { label: "Béarnaise Sauce", desc: "The signature herb of béarnaise — reduce with white wine and shallots before building the emulsion." },
        { label: "Fines Herbes", desc: "Equal parts tarragon, chervil, parsley, and chives. The classic French blend for omelettes and fish." },
        { label: "Chicken Pairing", desc: "An unparalleled match for roast chicken. Tuck whole sprigs under the skin before roasting." },
        { label: "Vinegar Infusion", desc: "White wine vinegar infused with fresh tarragon is a classic French pantry staple for vinaigrettes." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Stand stems in a little water in a container, cover loosely, refrigerate. Lasts up to 2 weeks." },
        { label: "Drying", desc: "Tarragon loses significant flavor when dried. Freezing is strongly preferred over drying." },
        { label: "Freezing", desc: "Blanch briefly, pat dry, freeze flat on a tray. Use directly from frozen in sauces and marinades." },
        { label: "Vinegar Preservation", desc: "Pack fresh sprigs into white wine vinegar. Lasts months and the vinegar becomes extraordinary." },
        { label: "Oil Preservation", desc: "Blanch, blend with mild olive oil, strain. Refrigerate and use within 10 days for best flavor." },
      ]}
    ]
  },
  {
    id: "lemongrass", name: "Lemongrass", type: "herb", tagline: "Southeast Asia's Citrus Stalk",
    color: "#5C6E1A", accent: "#C8DC5A",
    gradient: "linear-gradient(160deg, #2e380c 0%, #5C6E1A 40%, #6e8422 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Antimicrobial", desc: "Citral and limonene effectively inhibit 22 species of bacteria and 12 species of fungi." },
        { label: "Anxiety Reduction", desc: "Inhalation of lemongrass oil reduces anxiety and stress markers in clinical settings." },
        { label: "Cholesterol", desc: "Compounds in lemongrass reduce LDL cholesterol and prevent arterial plaque formation." },
        { label: "Digestive Aid", desc: "Citral soothes stomach lining, reduces cramping, bloating, and nausea effectively." },
        { label: "Detoxifying", desc: "Natural diuretic; promotes kidney function and helps flush toxins from the body." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Trimming", desc: "Remove outer tough layers to reveal pale, tender inner stalk. Use the bottom 6 inches of the stalk." },
        { label: "Bruising", desc: "Smash with the flat of a knife to release aromatic oils before adding to dishes." },
        { label: "Mincing", desc: "For pastes, slice very thinly then mince or blend — the fibers make it difficult to chop finely by hand." },
        { label: "Infusing", desc: "Add whole bruised stalks to soups, curries, and teas. Remove before eating — too fibrous to chew." },
        { label: "Thai Curry Paste", desc: "Essential in green, red, and yellow Thai curry pastes — blend tender inner stalk with spices and aromatics." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Refrigerator", desc: "Wrap tightly in plastic wrap. Keeps 2–3 weeks — very hardy compared to leafy herbs." },
        { label: "Freezing", desc: "Trim and freeze whole stalks. Freeze minced lemongrass in ice cube trays. Use from frozen." },
        { label: "Drying", desc: "Slice thin and air-dry or dehydrate. Works well in teas and slow-cooked dishes." },
        { label: "Growing", desc: "Grows easily in a large pot in warm climates or sunny windowsill. Harvest outer stalks first." },
        { label: "Powder", desc: "Dried stalks can be ground into a powder (sereh) for dry rubs and spice blends." },
      ]}
    ]
  },

  {
    id: "elderberry", name: "Elderberry", type: "herb", tagline: "The Immune Elder",
    color: "#3B0764", accent: "#A78BFA",
    gradient: "linear-gradient(160deg, #1e0338 0%, #3B0764 40%, #6d28d9 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Immune Fortress", desc: "Anthocyanins and flavonoids block viral replication pathways, cutting cold and flu duration by up to 4 days in clinical trials." },
        { label: "Antioxidant Rich", desc: "Contains 5× more antioxidants than blueberries. Quercetin and rutin protect cells against oxidative stress and aging." },
        { label: "Anti-inflammatory", desc: "Sambucus nigra reduces inflammatory cytokines, offering natural relief comparable to some NSAIDs without the side effects." },
        { label: "Respiratory Relief", desc: "Dr. Sebi prescribed elderberry to clear mucus, ease bronchial congestion, and support asthma management." },
        { label: "Cardiovascular", desc: "Anthocyanins reduce LDL oxidation and improve arterial flexibility. Regular use lowers stroke risk markers." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Warning", desc: "RAW elderberries are toxic — always cook before consuming. Raw berries contain sambunigrin which converts to cyanide." },
        { label: "Elderberry Syrup", desc: "Simmer 1 cup dried berries in 3 cups water for 45 minutes. Strain, cool, add honey and cinnamon. Store refrigerated." },
        { label: "Tea Decoction", desc: "Simmer 2 tbsp dried berries in 2 cups spring water for 20 minutes. Strain and drink warm with ginger." },
        { label: "Tincture", desc: "Steep berries in 80-proof alcohol for 4–6 weeks. Strain and use 1–2 ml in water daily as an immune tonic." },
        { label: "Capsules", desc: "Standardised 500mg elderberry extract capsules provide a concentrated, convenient daily dose for immune support." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Dried Berries", desc: "Store in airtight glass jars away from light and heat. Dried elderberries stay potent for up to 2 years." },
        { label: "Elderberry Syrup", desc: "Refrigerate in a sterilised glass bottle. Homemade syrup lasts 2–3 months; add a splash of brandy to extend shelf life." },
        { label: "Fresh Berries", desc: "Use immediately or freeze. Fresh elderberries are highly perishable and should be cooked within 2 days of harvest." },
        { label: "Tincture", desc: "Store in dark amber glass dropper bottles. Alcohol-based tinctures remain potent for 5+ years if stored correctly." },
        { label: "Sourcing", desc: "Buy organic dried berries from reputable herbalists. Wild foraging is possible but requires expert identification." },
      ]}
    ]
  },
  {
    id: "burdock", name: "Burdock Root", type: "herb", tagline: "The Blood Purifier",
    color: "#713F12", accent: "#FCD34D",
    gradient: "linear-gradient(160deg, #3d1a02 0%, #713F12 40%, #92400e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Purification", desc: "Arctium lappa clears toxins from the bloodstream at the lymphatic level — Dr. Sebi's foundation herb for cellular detox." },
        { label: "Liver Support", desc: "Inulin and arctigenin regenerate liver cells, improve bile flow, and support fatty liver recovery." },
        { label: "Skin Clarity", desc: "Eliminates root causes of acne, eczema, and psoriasis by clearing blood toxins rather than just treating the surface." },
        { label: "Prebiotic Power", desc: "Contains inulin, a prebiotic fibre that feeds beneficial gut bacteria and improves digestion and nutrient absorption." },
        { label: "Anti-inflammatory", desc: "Phenolic acids and flavonoids reduce systemic inflammation. Shown to lower inflammatory markers in arthritis studies." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Root Tea", desc: "Boil 1–2 tsp dried root in 2 cups spring water for 15–20 minutes. Strain, cool slightly, drink twice daily." },
        { label: "Fresh Root", desc: "Peel and slice raw burdock root (gobo in Japanese cuisine). Sauté with sesame oil, soy, and mirin for kinpira gobo." },
        { label: "Decoction", desc: "For maximum medicinal strength, simmer 1 tbsp root in 3 cups water for 30 minutes. Reduce and drink 1 cup daily." },
        { label: "Tincture", desc: "Available as liquid extract. Use 2–4 ml in water three times daily for chronic blood and skin conditions." },
        { label: "Powder", desc: "Add 1 tsp burdock root powder to smoothies or herbal blends. Earthy, slightly bitter flavour pairs well with ginger." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Fresh Root", desc: "Refrigerate in a damp cloth inside a bag for up to 2 weeks. Fresh burdock oxidises quickly — submerge in water with lemon." },
        { label: "Dried Root", desc: "Store in an airtight jar in a cool, dark cupboard. Potency lasts 1–2 years; smell before use — should be earthy, not musty." },
        { label: "Root Powder", desc: "Keep in an airtight container away from moisture. Use within 6 months of opening for best potency." },
        { label: "Tincture", desc: "Amber glass bottles in a cool, dark location. Alcohol-based tincture retains potency for up to 5 years." },
        { label: "Harvest", desc: "Harvest first-year taproots in autumn for maximum inulin content. The root can be over a metre long — dig carefully." },
      ]}
    ]
  },
  {
    id: "blue_vervain", name: "Blue Vervain", type: "herb", tagline: "The Nerve Calmer",
    color: "#1e3a8a", accent: "#93C5FD",
    gradient: "linear-gradient(160deg, #0c1f5e 0%, #1e3a8a 40%, #1d4ed8 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Nervous System", desc: "Verbenalin and aucubin calm the central nervous system, reducing anxiety, tension headaches, and nervous exhaustion." },
        { label: "Women's Health", desc: "Dr. Sebi's primary herb for female hormone regulation, menstrual cramping, PMS, and easing menopausal transition." },
        { label: "Anti-spasmodic", desc: "Relaxes smooth muscle throughout the body — relieves muscle spasms, bronchial tightness, and gut cramping." },
        { label: "Fever Reduction", desc: "Diaphoretic properties induce healthy sweating, helping the body expel toxins and naturally reduce fevers." },
        { label: "Liver Tonic", desc: "Traditional herbalism uses blue vervain to support liver function and bile secretion, improving fat digestion." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Herbal Tea", desc: "Steep 1 tsp dried blue vervain in boiling water for 10–15 minutes. Bitter taste — add elderberry or mint to improve flavour." },
        { label: "Tincture", desc: "Standard dosage is 2–4 ml of 1:5 tincture in water, 3× daily. Most effective form for nervous system complaints." },
        { label: "Detox Bath", desc: "Add 2 handfuls of dried blue vervain to a hot bath. Soak for 20 minutes for full-body nervous system absorption." },
        { label: "Powder in Water", desc: "Mix 1 tsp powder in 8oz warm spring water. Drink in the evening to support sleep and calm nervous tension." },
        { label: "Combination", desc: "Dr. Sebi combined blue vervain with burdock root and valerian for his signature Nerve/Stress Relief formula." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Dried Herb", desc: "Store loose dried vervain in a glass jar with a tight lid, away from light and moisture. Lasts 1–2 years." },
        { label: "Tincture", desc: "Keeps 3–5 years in amber dropper bottles stored away from heat. Label with date and contents." },
        { label: "Sourcing", desc: "Choose wildcrafted or organically grown vervain. Native North American Verbena hastata is the preferred species." },
        { label: "Growing", desc: "Grows abundantly in moist meadows and streambanks. Easy to cultivate from seed; prefers full sun and wet feet." },
        { label: "Harvest Time", desc: "Harvest aerial parts in midsummer when the plant first flowers for peak alkaloid and flavonoid content." },
      ]}
    ]
  },
  {
    id: "dandelion", name: "Dandelion", type: "herb", tagline: "The Misunderstood Healer",
    color: "#854D0E", accent: "#FDE047",
    gradient: "linear-gradient(160deg, #3d2002 0%, #854D0E 40%, #a16207 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Liver Detox", desc: "Taraxacin stimulates bile production and cleanses the liver — clinical studies show reduction in liver enzymes after 12 weeks." },
        { label: "Diuretic", desc: "Natural diuretic as potent as furosemide in studies, but replenishes potassium lost through urination, unlike the drug." },
        { label: "Gut Health", desc: "Inulin from dandelion root feeds Lactobacillus and Bifidobacterium, improving digestion and bowel regularity." },
        { label: "Mineral Dense", desc: "Leaves contain more calcium than milk, more iron than spinach, plus vitamins A, C, K, and the complete B complex." },
        { label: "Blood Sugar", desc: "Chicoric acid improves insulin sensitivity and slows glucose absorption, supporting stable blood sugar levels." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Leaf Tea", desc: "Steep fresh or dried leaves in boiling water for 5–10 minutes. Mildly bitter — blend with peppermint or lemongrass." },
        { label: "Root Decoction", desc: "Roasted dandelion root tea: simmer 1 tbsp dried root in 2 cups water 20 minutes. Rich, coffee-like flavour." },
        { label: "Salad", desc: "Young spring leaves are edible raw — mildly bitter, excellent in salads with lemon, olive oil, and garlic." },
        { label: "Tincture", desc: "2–4 ml of root tincture 3× daily for liver and digestive support. Most potent medicinal delivery method." },
        { label: "Juice", desc: "Cold-press fresh dandelion greens and mix with apple or carrot juice to moderate bitterness. Drink immediately." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Fresh Leaves", desc: "Refrigerate wrapped in damp paper towel. Use within 3–5 days. Leaves wilt quickly — harvest just before use." },
        { label: "Dried Root", desc: "Slice and dry root slices at 50°C until completely dry. Store in airtight jar up to 2 years in cool darkness." },
        { label: "Fresh Root", desc: "Refrigerate for up to 2 weeks. Roast or slice and dehydrate for longer storage." },
        { label: "Flowers", desc: "Use fresh flowers immediately for wine, fritters, or honey infusions. Dry quickly at low heat and store in jars." },
        { label: "Foraging", desc: "Harvest from unsprayed lawns and fields away from roads. Spring leaves and autumn roots have peak medicinal potency." },
      ]}
    ]
  },
  {
    id: "nettle", name: "Stinging Nettle", type: "herb", tagline: "The Iron-Rich Sting",
    color: "#14532D", accent: "#4ADE80",
    gradient: "linear-gradient(160deg, #052e16 0%, #14532D 40%, #15803d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Iron & Minerals", desc: "One of the highest plant sources of bioavailable iron. Also rich in calcium, magnesium, silicon, and potassium." },
        { label: "Anti-allergic", desc: "Freeze-dried nettle leaf reduces histamine release as effectively as some antihistamines — proven in double-blind trials." },
        { label: "Joint Relief", desc: "Applied topically or taken internally, nettle significantly reduces arthritis pain and stiffness by blocking inflammatory pathways." },
        { label: "Prostate Health", desc: "Root extract reduces symptoms of benign prostatic hyperplasia (BPH) by inhibiting sex hormone binding proteins." },
        { label: "Kidney Support", desc: "Natural diuretic that flushes the kidneys and urinary tract, reducing risk of kidney stones and urinary infections." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Tea Infusion", desc: "Steep 1–2 tsp dried nettle in boiling spring water for 5–10 minutes. Mild, grassy flavour — safe for daily drinking." },
        { label: "Cooking", desc: "Blanching destroys the sting entirely. Use like spinach — in soups, pastas, risotto, pesto, and stuffing." },
        { label: "Nettle Pesto", desc: "Blanch nettles, blend with pine nuts, parmesan, garlic, and olive oil. Identical preparation to basil pesto." },
        { label: "Juice", desc: "Cold-pressed nettle juice is a concentrated tonic. Blend blanched nettles with water and strain through muslin." },
        { label: "Handling Fresh", desc: "Always handle with gloves. Wear long sleeves. The sting from Urtica dioica fades within an hour on contact." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Fresh Nettles", desc: "Refrigerate in bags for up to 1 week. Once blanched, nettles can be frozen in portions for up to 6 months." },
        { label: "Dried Leaf", desc: "Dry nettles on screens or hang in bunches in a warm, airy space. Store crumbled in airtight jars for up to 2 years." },
        { label: "Harvesting", desc: "Harvest young spring tips wearing thick gloves. Pick the top 2–4 leaf pairs before flowering for best flavour and nutrition." },
        { label: "Tincture/Capsule", desc: "Freeze-dried capsules are the most clinically tested form for allergies. Look for 300–600mg standardized extracts." },
        { label: "Growing", desc: "Nettles spread aggressively via rhizomes. Contain in pots or a dedicated patch. Thrive in nitrogen-rich, moist soil." },
      ]}
    ]
  },
  {
    id: "irish_moss", name: "Irish Sea Moss", type: "herb", tagline: "The Ocean's Superfood",
    color: "#065F46", accent: "#34D399",
    gradient: "linear-gradient(160deg, #022c22 0%, #065F46 40%, #047857 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "92 Minerals", desc: "Chondrus crispus contains 92 of the 102 minerals the human body requires — iron, iodine, calcium, magnesium, zinc, and more." },
        { label: "Thyroid Support", desc: "Rich in iodine, which regulates thyroid hormone production. Essential for metabolism, energy, and hormone balance." },
        { label: "Gut Mucilage", desc: "Carrageenan forms a soothing gel that lines and heals the gut lining, reducing IBS, gastritis, and leaky gut symptoms." },
        { label: "Immune Modulator", desc: "Fucoidan polysaccharides modulate immune response, with demonstrated antiviral and anti-tumor activity in research." },
        { label: "Skin & Collagen", desc: "High citrulline content supports collagen production. Used topically as a gel for eczema, psoriasis, and skin hydration." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Sea Moss Gel", desc: "Soak dried moss in spring water 12–24 hours. Blend with fresh spring water until smooth. Refrigerate. Add 1–2 tbsp daily." },
        { label: "Smoothies", desc: "Add 1–2 tbsp sea moss gel to smoothies. Tasteless and odourless when prepared correctly — adds silky texture." },
        { label: "Thickener", desc: "Use sea moss gel as a natural thickener in soups, stews, and desserts instead of cornstarch or gelatine." },
        { label: "Tea", desc: "Simmer cleaned dried sea moss in water for 15 minutes. Strain and drink warm with cinnamon and date syrup." },
        { label: "Topical Gel", desc: "Apply pure sea moss gel directly to the skin as a moisturising mask. Leave 20 minutes, rinse. Reduces inflammation." },
      ]},
      { type: "storage", icon: "◻", title: "Storage & Care", content: [
        { label: "Dried Sea Moss", desc: "Keep in an airtight container in a cool, dark, dry place. Dried sea moss maintains potency for 1–2 years." },
        { label: "Prepared Gel", desc: "Refrigerate sea moss gel in a sealed glass jar for up to 3–4 weeks. Freeze in ice cube trays for up to 6 months." },
        { label: "Sourcing Quality", desc: "Buy wildcrafted Atlantic sea moss, not pool-grown varieties from China. Authentic moss has natural sea salt and sand." },
        { label: "Identifying Real Moss", desc: "Authentic sea moss varies in colour (purple, brown, gold). Farm-grown is uniformly pale yellow — lower mineral content." },
        { label: "Rinsing", desc: "Always rinse dried sea moss thoroughly under cool water to remove sea salt, sand, and any debris before soaking." },
      ]}
    ]
  },
];

const spicesData = [
  {
    id: "turmeric", name: "Turmeric", type: "spice", tagline: "The Golden Healer",
    color: "#92400E", accent: "#FCD34D",
    gradient: "linear-gradient(160deg, #451a03 0%, #92400E 40%, #b45309 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Anti-inflammatory", desc: "Curcumin blocks NF-kB molecule, turning off genes linked to inflammation — more effective than many drugs." },
        { label: "Brain Health", desc: "Boosts BDNF (brain-derived neurotrophic factor), linked to improved cognition and reduced Alzheimer's risk." },
        { label: "Joint Pain", desc: "Multiple trials show curcumin as effective as ibuprofen for osteoarthritis pain with fewer side effects." },
        { label: "Antidepressant", desc: "Comparable to Prozac in one study for depression; raises serotonin and dopamine levels." },
        { label: "Cancer Prevention", desc: "Curcumin has been studied against all cancer types; most promising for colorectal cancer prevention." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Bioavailability", desc: "Combine with black pepper — piperine increases curcumin absorption by 2,000%. Always pair them." },
        { label: "Fat Soluble", desc: "Dissolve in fat for maximum absorption — cook in oil or pair with fatty foods like coconut milk." },
        { label: "Blooming", desc: "Toast dry in a pan for 60 seconds before using to develop deeper, less raw flavor." },
        { label: "Golden Milk", desc: "Whisk into warm milk with black pepper, cinnamon, ginger, and honey for a healing nightcap." },
        { label: "Staining Warning", desc: "Use gloves and stainless utensils. Stains are nearly permanent on plastic, wood, and clothing." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Classic Curry", desc: "Turmeric + cumin + coriander + chili + garam masala. The foundation of South Asian cooking." },
        { label: "Persian Rice", desc: "Turmeric + saffron + dried lime. Creates the beloved golden crust called tahdig." },
        { label: "Scrambled Eggs", desc: "A pinch with black pepper creates beautiful color and anti-inflammatory benefits." },
        { label: "Roasted Cauliflower", desc: "Turmeric + cumin + coriander + chili flakes + lemon. Spectacular vegetarian centerpiece." },
        { label: "Avoid", desc: "High-heat prolonged cooking degrades curcumin. Add towards the end of long-cooked dishes." },
      ]}
    ]
  },
  {
    id: "cumin", name: "Cumin", type: "spice", tagline: "Earth's Deepest Spice",
    color: "#78350F", accent: "#F59E0B",
    gradient: "linear-gradient(160deg, #3b1a02 0%, #78350F 40%, #92400e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Digestion", desc: "Stimulates production of pancreatic enzymes that break down fats and proteins. Reduces bloating." },
        { label: "Iron Rich", desc: "One tablespoon provides 4mg of iron — 22% of daily value. Critical for oxygen transport and energy." },
        { label: "Blood Sugar", desc: "Inhibits enzymes responsible for blood sugar spikes; beneficial for type 2 diabetes management." },
        { label: "Immune System", desc: "Rich in thymoquinone, a potent antioxidant and antimicrobial compound." },
        { label: "Weight Management", desc: "Supplementation linked to reduced BMI and waist circumference in multiple clinical studies." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Whole Seeds", desc: "Add whole seeds to hot oil first — they'll pop and sizzle, releasing fragrance before other ingredients." },
        { label: "Dry Toasting", desc: "Toast whole seeds in a dry pan until fragrant (2–3 min). Let cool completely before grinding." },
        { label: "Grinding", desc: "Freshly ground cumin is dramatically superior to pre-ground. Use a spice grinder or mortar and pestle." },
        { label: "Bloom in Fat", desc: "Add ground cumin to hot oil or ghee for 30 seconds before adding other ingredients." },
        { label: "Buying Tip", desc: "Pre-ground loses potency quickly. Buy whole, grind as needed, or buy small quantities frequently." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Tex-Mex Trinity", desc: "Cumin + chili powder + garlic. The backbone of chili, tacos, fajitas, and refried beans." },
        { label: "Moroccan Blend", desc: "Cumin + cinnamon + paprika + coriander + ginger + cayenne. The soul of tagines and chermoula." },
        { label: "Chaat Masala", desc: "Cumin + amchur + black salt + coriander + chili. India's favorite street food seasoning." },
        { label: "Yogurt Raita", desc: "Cumin seeds toasted and stirred into yogurt with cucumber and mint — perfect cooling condiment." },
        { label: "Best Pairs", desc: "Lamb, chickpeas, lentils, carrots, black beans, rice, sweet potatoes, and tomatoes all excel with cumin." },
      ]}
    ]
  },
  {
    id: "cinnamon", name: "Cinnamon", type: "spice", tagline: "Warmth in Every Form",
    color: "#7C2D12", accent: "#FB923C",
    gradient: "linear-gradient(160deg, #430e02 0%, #7C2D12 40%, #9a3412 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Sugar", desc: "Mimics insulin and increases glucose uptake by cells. Even half a teaspoon daily shows measurable effects." },
        { label: "Cholesterol", desc: "Regular consumption lowers LDL cholesterol, triglycerides, while maintaining HDL levels." },
        { label: "Antifungal", desc: "One of the most potent natural antifungals against Candida. Active even against drug-resistant strains." },
        { label: "Neuroprotective", desc: "Two compounds prevent tau protein tangles associated with Alzheimer's disease progression." },
        { label: "Anti-inflammatory", desc: "Cinnamaldehyde blocks inflammatory cytokine production — as potent as some pharmaceutical options." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Ceylon vs Cassia", desc: "Ceylon is 'true' cinnamon — lighter, sweeter, complex. Cassia is stronger, slightly bitter." },
        { label: "Sticks", desc: "Add whole sticks to simmering liquids, rice, and curries. Remove before serving. Reuse 2–3 times." },
        { label: "Grinding", desc: "Break sticks and grind fresh for superior flavor. Pre-ground loses volatile oils rapidly." },
        { label: "Toasting", desc: "Toast ground cinnamon briefly in a dry pan to develop deeper, roasted complexity." },
        { label: "Pairing Note", desc: "Adds warmth without heat. Bridges sweet and savory dishes masterfully in both applications." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Moroccan Magic", desc: "Cinnamon + cumin + ginger + turmeric + honey. Transforms lamb, chicken, and root vegetables." },
        { label: "Mexican Chocolate", desc: "Cinnamon + chili + vanilla + dark chocolate. The authentic Mexican mole and hot chocolate combo." },
        { label: "Chai Masala", desc: "Cinnamon + cardamom + ginger + black pepper + cloves. The quintessential Indian spiced tea blend." },
        { label: "Baking Classic", desc: "Cinnamon + nutmeg + allspice + cloves. The 'pumpkin spice' family for all autumnal baking." },
        { label: "Savory Uses", desc: "Add to lamb meatballs, lentil soups, and braised meats — counterintuitive but extraordinarily effective." },
      ]}
    ]
  },
  {
    id: "paprika", name: "Paprika", type: "spice", tagline: "Hungary's Red Gold",
    color: "#991B1B", accent: "#FCA5A5",
    gradient: "linear-gradient(160deg, #4c0605 0%, #991B1B 40%, #b91c1c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Eye Health", desc: "One of the richest sources of lutein and zeaxanthin, protecting against macular degeneration." },
        { label: "Vitamin C", desc: "Sweet paprika contains more vitamin C than citrus fruits by weight. The original vitamin C discovery came from Hungarian peppers." },
        { label: "Circulation", desc: "Capsaicin improves blood circulation, lowers blood pressure, and reduces platelet aggregation." },
        { label: "Immune Support", desc: "Rich in beta-carotene, which converts to vitamin A — essential for immune cell development." },
        { label: "Metabolism", desc: "Capsaicin shown to temporarily increase metabolism by 4–5% and promote fat oxidation." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Types Matter", desc: "Sweet (mild, fruity), Smoked (woody depth), Hot (heat + flavor). Each dramatically different in application." },
        { label: "Never Burn", desc: "Paprika burns and turns bitter instantly. Add to hot oil briefly, then immediately add liquid." },
        { label: "Blooming", desc: "Stir into hot fat for 30–60 seconds to release fat-soluble flavor compounds before other ingredients." },
        { label: "Finishing", desc: "Dust over finished dishes for brilliant color and mild flavor boost without any cooking." },
        { label: "Deviled Eggs", desc: "The finishing paprika on deviled eggs is non-negotiable. Use smoked for a more sophisticated take." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Spanish Romesco", desc: "Smoked paprika + roasted peppers + almonds + tomato + garlic. Classic Catalonian sauce for fish and vegetables." },
        { label: "Hungarian Goulash", desc: "Sweet paprika + caraway + marjoram + onion + beef. The soul of Hungarian national cuisine." },
        { label: "BBQ Rub", desc: "Smoked paprika + brown sugar + cumin + garlic + black pepper + cayenne. Universal dry rub for all meats." },
        { label: "Patatas Bravas", desc: "Smoked paprika + cayenne + garlic + tomato. Spain's beloved fried potato dish with bold sauce." },
        { label: "Best Pairs", desc: "Chicken, pork, potatoes, eggs, chickpeas, cauliflower, fish, and any cream-based sauce." },
      ]}
    ]
  },
  {
    id: "cardamom", name: "Cardamom", type: "spice", tagline: "Queen of Spices",
    color: "#14532D", accent: "#6EE7B7",
    gradient: "linear-gradient(160deg, #042f1a 0%, #14532D 40%, #065f46 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Pressure", desc: "Studies show significant reduction in blood pressure through diuretic effects and antioxidant activity." },
        { label: "Breath Freshener", desc: "Chewing pods neutralizes bacteria causing bad breath; used in Middle East after every meal for centuries." },
        { label: "Cancer Fighting", desc: "Compounds in cardamom shown to kill cancer cells and inhibit tumor growth in animal studies." },
        { label: "Anxiety", desc: "Aromatherapy shown to reduce cortisol and anxiety; improves feelings of wellbeing." },
        { label: "Digestive", desc: "Triggers release of digestive enzymes; relieves gas, nausea, vomiting, and stomach cramps." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Whole Pods", desc: "Crush lightly before adding to hot oil or liquid. Remove before eating — the pods are tough." },
        { label: "Seeds", desc: "Split pods and use the black seeds only. 8–10 pods yield about 1 tsp ground cardamom." },
        { label: "Grinding", desc: "Grind seeds fresh immediately before using. Pre-ground loses fragrance within weeks." },
        { label: "In Coffee", desc: "Add one cracked pod per cup to grounds. Middle Eastern tradition that transforms the experience." },
        { label: "Green vs Black", desc: "Green is floral, aromatic, sweet. Black is smokier, more camphor-like — used in savory dishes." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Scandinavian Baking", desc: "Cardamom + butter + sugar. The signature flavor of Swedish cardamom buns (kardemummabullar)." },
        { label: "Garam Masala", desc: "Cardamom + cloves + cinnamon + black pepper + cumin. The finishing spice blend of Indian cuisine." },
        { label: "Rice Pudding", desc: "Cardamom + saffron + rose water + milk + sugar. India's most beloved celebration dessert." },
        { label: "Arabic Coffee", desc: "Cardamom + lightly roasted coffee + saffron. Served ceremonially throughout the Arabian Peninsula." },
        { label: "Best Pairs", desc: "Pairs brilliantly with orange, rose, chocolate, coffee, pistachio, mango, and lamb." },
      ]}
    ]
  },
  {
    id: "saffron", name: "Saffron", type: "spice", tagline: "The World's Most Precious Spice",
    color: "#7C2D12", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #4a1505 0%, #7C2D12 40%, #c2410c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Antidepressant", desc: "Multiple studies show saffron as effective as fluoxetine (Prozac) for mild to moderate depression." },
        { label: "PMS Relief", desc: "Dramatically reduces PMS symptoms including mood swings, irritability, and physical discomfort." },
        { label: "Memory & Learning", desc: "Crocin improves memory and learning ability; studied extensively for Alzheimer's prevention." },
        { label: "Eye Health", desc: "Safranal and crocin protect photoreceptors; slows progression of age-related macular degeneration." },
        { label: "Appetite Control", desc: "Reduces snacking by increasing feelings of satiety; may help with emotional eating patterns." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Blooming", desc: "Crush threads, steep in 3–4 tbsp warm (not boiling) liquid for 20–30 minutes before use." },
        { label: "Quantity", desc: "A pinch (0.1g, about 20 threads) is usually sufficient. More does not mean better — it becomes medicinal." },
        { label: "Heat", desc: "Never add directly to high heat. Always pre-infuse in warm water, stock, milk, or wine first." },
        { label: "Authenticity Test", desc: "Real saffron slowly bleeds golden-yellow (not red) into warm water. Red immediately = fake." },
        { label: "Storage", desc: "Store in a sealed glass container away from light. Good saffron keeps potency for 2–3 years." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Paella", desc: "Saffron + smoked paprika + garlic + tomato + short-grain rice. The iconic Spanish rice dish." },
        { label: "Persian Rice", desc: "Saffron + turmeric + butter + basmati. Creates the golden crust (tahdig) revered in Iranian cuisine." },
        { label: "Risotto Milanese", desc: "Saffron + parmesan + white wine + arborio + bone marrow. Milan's most famous dish." },
        { label: "French Bouillabaisse", desc: "Saffron + fennel + tomato + garlic + seafood. Marseille's legendary fisherman's stew." },
        { label: "Restraint is Key", desc: "Saffron's beauty is its subtlety. Let it be the quiet signature, not a shout. Always under-use." },
      ]}
    ]
  },
  {
    id: "coriander", name: "Coriander", type: "spice", tagline: "The Seed of Cilantro",
    color: "#854D0E", accent: "#FDE047",
    gradient: "linear-gradient(160deg, #3d1e04 0%, #854D0E 40%, #a06010 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Sugar", desc: "Seeds activate enzymes that metabolize blood sugar; shown to lower fasting blood glucose significantly." },
        { label: "Anxiety & Sleep", desc: "Extracts shown to have anxiolytic effects comparable to diazepam in animal studies." },
        { label: "Cholesterol", desc: "Stimulates bile acid secretion, which reduces LDL cholesterol and total cholesterol levels." },
        { label: "Urinary Tract", desc: "Natural diuretic with antimicrobial properties; used in Ayurvedic medicine for UTI prevention." },
        { label: "Digestive Enzymes", desc: "Stimulates enzyme secretion from the pancreas; relieves gas, bloating, and indigestion." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Toasting", desc: "Toast whole seeds in a dry pan until fragrant and lightly golden, 2–3 minutes. Essential for depth." },
        { label: "Grinding", desc: "Use a spice grinder or mortar. Freshly ground coriander has a citrusy brightness pre-ground lacks." },
        { label: "Whole Seeds", desc: "Add whole to pickling brines, stews, and bread doughs for texture and bursts of flavor." },
        { label: "Dukkah", desc: "Toast with hazelnuts, sesame seeds, cumin, and salt. Grind coarsely. Dip bread and olive oil." },
        { label: "Citrus Substitute", desc: "Ground coriander adds a bright, citrusy note to dishes when fresh citrus is unavailable." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Baharat Blend", desc: "Coriander + cumin + cinnamon + cloves + nutmeg + cardamom. Pan-Arab all-purpose spice blend." },
        { label: "Ras el Hanout", desc: "Coriander + cumin + ginger + paprika + turmeric + rose petals. North Africa's master spice blend." },
        { label: "Indian Dal", desc: "Coriander + cumin + turmeric + mustard seed + asafoetida. The tempering blend for all lentil dishes." },
        { label: "Pickling Spice", desc: "Coriander seeds + mustard + dill + peppercorn + bay. Universal base for pickling vegetables." },
        { label: "Best Pairs", desc: "Lamb, chicken, root vegetables, citrus, chocolate, and tomatoes all shine with coriander." },
      ]}
    ]
  },
  {
    id: "cloves", name: "Cloves", type: "spice", tagline: "The Nail Spice",
    color: "#5C2B0A", accent: "#D97706",
    gradient: "linear-gradient(160deg, #2e1505 0%, #5C2B0A 40%, #703412 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Dental Analgesic", desc: "Eugenol is the gold standard dental anesthetic; one clove bud placed on a sore tooth delivers rapid relief." },
        { label: "Antimicrobial", desc: "One of the most potent antibacterial spices known; effective against E. coli, Staph, and drug-resistant strains." },
        { label: "Liver Protection", desc: "Eugenol shown to reverse fatty liver disease and protect against liver fibrosis in clinical studies." },
        { label: "Blood Sugar", desc: "Mimics insulin, improving the transport of glucose from the blood into cells significantly." },
        { label: "Antioxidant Leader", desc: "Among the highest ORAC antioxidant scores of any food — dramatically outperforms most spices." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Whole vs Ground", desc: "Whole cloves are milder; ground is intensely concentrated. Use ground sparingly — it dominates dishes." },
        { label: "Studding", desc: "Stud onions or ham with whole cloves to infuse stocks, braises, and holiday hams slowly." },
        { label: "Mulled Wine", desc: "Add whole cloves to hot red wine with cinnamon, orange, and star anise for the classic winter warmer." },
        { label: "Pickling", desc: "Add 2–3 whole cloves to pickled vegetables and fruits for a deeply aromatic background note." },
        { label: "Grinding", desc: "Grind just before using. Pre-ground loses its pungent volatile oils within a few months." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Quatre Épices", desc: "Cloves + nutmeg + ginger + white pepper. The French four-spice blend for charcuterie and terrines." },
        { label: "Garam Masala", desc: "Cloves + cardamom + cinnamon + cumin + black pepper. India's most important finishing spice blend." },
        { label: "Holiday Baking", desc: "Cloves + cinnamon + nutmeg + allspice. The canonical combination for gingerbread and holiday cookies." },
        { label: "Biryani", desc: "Whole cloves fried in ghee with bay leaves and cardamom — the aromatic base of all great biryanis." },
        { label: "Use Sparingly", desc: "Even one clove too many will overwhelm a dish. Start with less and build — this is a dominant spice." },
      ]}
    ]
  },
  {
    id: "ginger", name: "Ginger", type: "spice", tagline: "The Warming Rhizome",
    color: "#92400E", accent: "#FBBF24",
    gradient: "linear-gradient(160deg, #451a03 0%, #92400E 40%, #b05010 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Nausea Relief", desc: "The most evidence-backed natural remedy for nausea — effective for morning sickness, chemotherapy, and surgery." },
        { label: "Pain Relief", desc: "Gingerols and shogaols inhibit prostaglandin and leukotriene synthesis — natural anti-inflammatories." },
        { label: "Digestive Aid", desc: "Speeds gastric emptying by 50%; highly effective for indigestion, bloating, and slow motility." },
        { label: "Blood Sugar", desc: "Improves fasting blood sugar and HbA1c in type 2 diabetics with consistent daily use." },
        { label: "Cholesterol", desc: "Significantly reduces LDL cholesterol and triglycerides in multiple well-designed clinical trials." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Peeling", desc: "Use the back of a spoon to scrape off the thin skin — more efficient than a peeler and wastes less." },
        { label: "Grating", desc: "Freeze the whole root and grate directly from frozen — no peeling needed and it grates beautifully fine." },
        { label: "Slicing", desc: "Slice into coins for teas and broths; cut into fine matchsticks (julienne) for stir-fries and salads." },
        { label: "Juice", desc: "Grate and squeeze the pulp through a cloth or fine sieve to extract pure ginger juice for cocktails." },
        { label: "Fresh vs Dried", desc: "Completely different flavor profiles. Fresh is bright and sharp; dried is warmer and more pungent. Not interchangeable." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Asian Trinity", desc: "Ginger + garlic + scallion. The foundational aromatic base of Chinese, Japanese, and Korean cuisines." },
        { label: "Masala Chai", desc: "Ginger + cardamom + cinnamon + cloves + black tea + milk. The authentic spiced tea of India." },
        { label: "Teriyaki", desc: "Ginger + soy + mirin + sake + sugar. Japan's most beloved sweet-savory glaze for fish and chicken." },
        { label: "Gingerbread", desc: "Ground ginger + cinnamon + cloves + molasses. The quintessential holiday baking spice combination." },
        { label: "Best Pairs", desc: "Exceptional with seafood, pork, chicken, citrus, mango, chocolate, and all root vegetables." },
      ]}
    ]
  },
  {
    id: "black_pepper", name: "Black Pepper", type: "spice", tagline: "King of Spices",
    color: "#292524", accent: "#A8A29E",
    gradient: "linear-gradient(160deg, #0c0a09 0%, #292524 40%, #3d3836 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Bioavailability Booster", desc: "Piperine increases absorption of curcumin by 2,000%, beta-carotene by 60%, and selenium by 30%." },
        { label: "Cognitive Function", desc: "Piperine inhibits enzymes that break down serotonin and dopamine, supporting brain health." },
        { label: "Cancer Research", desc: "Piperine has shown anti-tumor effects in breast, prostate, and colon cancers in preliminary research." },
        { label: "Cholesterol", desc: "Piperine inhibits fat cell differentiation and may reduce cholesterol absorption in the gut." },
        { label: "Antibacterial", desc: "Effective against Staph, E. coli, and Salmonella; one reason it was historically used to preserve food." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Freshly Ground", desc: "Pre-ground pepper is flat and papery. A pepper grinder is the single most impactful kitchen upgrade." },
        { label: "Cracking", desc: "Crack coarsely under a heavy pan for steaks, cacio e pepe, and finishing. Creates entirely different texture." },
        { label: "Blooming", desc: "Cracked pepper added to hot fat for 30 seconds develops deeper, more complex flavor compounds." },
        { label: "White vs Black", desc: "White pepper (hull removed) is hotter, earthier, less aromatic. Preferred in white sauces for aesthetics." },
        { label: "Tellicherry", desc: "Larger, riper peppercorns from the Malabar Coast. Complex, fruity flavor — the finest available." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Cacio e Pepe", desc: "Freshly cracked black pepper + pecorino romano. Rome's most perfect pasta — two ingredients, infinite skill." },
        { label: "Steak au Poivre", desc: "Cracked black pepper crust + cognac + cream. The definitive French bistro preparation for beef." },
        { label: "Lemon Pepper", desc: "Black pepper + lemon zest. Extraordinary on grilled fish, chicken, and asparagus." },
        { label: "Masala Chai", desc: "Black pepper + ginger + cardamom + cinnamon. Pepper adds essential heat and depth to spiced tea." },
        { label: "Universal Pairing", desc: "Black pepper improves nearly every savory dish. The only spice that complements rather than competes." },
      ]}
    ]
  },
  {
    id: "star_anise", name: "Star Anise", type: "spice", tagline: "Eight-Pointed Aroma",
    color: "#7B2D2D", accent: "#F87171",
    gradient: "linear-gradient(160deg, #3d1616 0%, #7B2D2D 40%, #8f3535 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Antiviral", desc: "Shikimic acid, extracted from star anise, is the active ingredient in Tamiflu — the primary flu antiviral." },
        { label: "Antimicrobial", desc: "Anethole inhibits growth of bacteria, fungi, and yeasts including Candida and Staph species." },
        { label: "Digestive", desc: "Relieves gas, bloating, and indigestion; stimulates digestive enzyme secretion after meals." },
        { label: "Estrogenic", desc: "Anethole has mild estrogenic activity; used in traditional medicine to relieve menopause symptoms." },
        { label: "Antifungal", desc: "One of the most potent natural antifungals available; effective against multiple Candida strains." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Whole", desc: "Add whole stars to braising liquids, mulled wine, and soups. Remove before serving — very fibrous." },
        { label: "Grinding", desc: "Grind whole stars in a spice grinder. Use immediately — the potent volatile oils dissipate quickly." },
        { label: "Infusing", desc: "Add to warm oil or butter for 60 seconds to bloom. Remove the star before adding other ingredients." },
        { label: "Quantity Control", desc: "Use one to two stars maximum per dish. This is an extremely potent spice that easily dominates." },
        { label: "Poaching", desc: "Add 2 stars to liquid for poaching pears, figs, and stone fruits. Creates extraordinary aroma." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Chinese Five Spice", desc: "Star anise + cloves + cinnamon + Sichuan pepper + fennel seeds. The backbone of Chinese BBQ pork." },
        { label: "Pho Broth", desc: "Star anise + cinnamon + cloves + cardamom + charred ginger and onion. Vietnam's soul-warming broth." },
        { label: "Mulled Wine", desc: "Star anise + cinnamon + cloves + orange peel + red wine. The classic European winter warmer." },
        { label: "French Braising", desc: "Star anise pairs unexpectedly well with tomato-based braises for beef and lamb." },
        { label: "Best Pairs", desc: "Duck, pork, beef, root vegetables, plums, figs, chocolate, and orange are all elevated by star anise." },
      ]}
    ]
  },
  {
    id: "mustard", name: "Mustard Seed", type: "spice", tagline: "The Tiny Powerhouse",
    color: "#713F12", accent: "#EAB308",
    gradient: "linear-gradient(160deg, #382008 0%, #713F12 40%, #8a5018 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cancer Prevention", desc: "Glucosinolates convert to isothiocyanates, compounds that trigger cancer cell death in multiple cancer types." },
        { label: "Respiratory Relief", desc: "Mustard plasters used for centuries for chest congestion; compounds act as natural expectorants." },
        { label: "Joint Pain", desc: "Topical application with warm mustard oil relieves arthritic joint pain through counter-irritant action." },
        { label: "Metabolism Boost", desc: "Selenium, magnesium, and allyl isothiocyanate together raise metabolic rate measurably." },
        { label: "Cholesterol", desc: "High in omega-3 fatty acids which reduce LDL cholesterol and systemic inflammation." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Tempering", desc: "Add whole seeds to hot oil first — they'll pop and splutter, releasing nutty flavor. Essential in Indian cooking." },
        { label: "Yellow vs Brown vs Black", desc: "Yellow is mild, used in American mustard. Brown/black are sharper, used in Indian and European cuisines." },
        { label: "Grinding", desc: "Grind with a little cold water to activate myrosinase enzyme — responsible for pungency." },
        { label: "Pickling", desc: "Add whole seeds to pickling brine for cucumber pickles, chutneys, and relishes." },
        { label: "Making Mustard", desc: "Soak seeds in vinegar and wine overnight, then blend with salt, turmeric, and honey to taste." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Panch Phoron", desc: "Mustard seeds + fenugreek + nigella + cumin + fennel. Eastern India's five-spice blend for vegetables." },
        { label: "Vinaigrette", desc: "Dijon mustard emulsifies and stabilizes vinaigrettes while adding complex depth. 1 tsp per 3 tbsp oil." },
        { label: "Honey Mustard", desc: "Whole grain mustard + honey + apple cider vinegar. Outstanding glaze for salmon, pork, and chicken." },
        { label: "German Cuisine", desc: "Mustard is essential in Germany — with pretzels, sausages, pork knuckle, and potato salad." },
        { label: "Best Pairs", desc: "Pork, salmon, chicken, cheddar, pickles, beets, asparagus, and all smoked meats excel with mustard." },
      ]}
    ]
  },
  {
    id: "fennel_seed", name: "Fennel Seed", type: "spice", tagline: "The Sweet & Aromatic",
    color: "#3B6E3F", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #1c3820 0%, #3B6E3F 40%, #4a8050 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Digestive Champion", desc: "Chewing fennel seeds after meals is a centuries-old practice proven to reduce gas, bloating, and indigestion." },
        { label: "Hormonal Balance", desc: "Phytoestrogens in fennel seeds help regulate menstrual cycles and reduce PMS symptoms." },
        { label: "Lactation Support", desc: "Traditionally used to increase breast milk production; preliminary clinical evidence supports this use." },
        { label: "Blood Pressure", desc: "High potassium content helps counteract sodium effects; regular consumption lowers blood pressure." },
        { label: "Antimicrobial", desc: "Anethole and fenchone are effective against a wide range of bacteria and fungi." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Toasting", desc: "Toast in a dry pan for 2 minutes before using — transforms the anise flavor, adding warmth and depth." },
        { label: "Grinding", desc: "Grind toasted seeds for the freshest, most aromatic fennel spice. Use immediately." },
        { label: "Whole Seeds", desc: "Add whole to Italian sausage, bread dough, and pickling brines for texture and aroma." },
        { label: "After-Dinner", desc: "Roast seeds with a little oil and salt for mukhwas — the traditional Indian mouth freshener after meals." },
        { label: "Tea", desc: "Steep 1 tsp crushed seeds in boiling water for 10 minutes. Outstanding digestive after heavy meals." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Italian Sausage", desc: "Fennel seeds + red pepper flakes + garlic + pork. Defines the flavor of Italian-American sausage." },
        { label: "Finocchiona Salami", desc: "Fennel seeds + red wine + black pepper + pork. The beloved Tuscan fennel salami." },
        { label: "Panch Phoron", desc: "Fennel + cumin + mustard + nigella + fenugreek. The Bengali five-spice blend for fish and vegetables." },
        { label: "Bread Baking", desc: "Fennel seeds baked into rye bread, focaccia, and flatbreads add a subtly anise-scented character." },
        { label: "Best Pairs", desc: "Pork, fish, tomatoes, citrus, anise liqueurs, olives, and all brassica vegetables are natural partners." },
      ]}
    ]
  },
  {
    id: "fenugreek", name: "Fenugreek", type: "spice", tagline: "The Bitter-Sweet Seed",
    color: "#713F12", accent: "#FACC15",
    gradient: "linear-gradient(160deg, #382008 0%, #713F12 40%, #8a5018 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Sugar Control", desc: "4-Hydroxyisoleucine directly stimulates insulin secretion; one of the best studied spices for diabetes." },
        { label: "Testosterone Boost", desc: "Multiple studies show fenugreek significantly increases total and free testosterone in men." },
        { label: "Lactation", desc: "The most widely used herbal galactagogue globally; increases milk supply within 24–72 hours of use." },
        { label: "Cholesterol", desc: "High soluble fiber content binds bile acids, forcing the liver to use cholesterol to make more." },
        { label: "Inflammation", desc: "Saponins and flavonoids suppress inflammatory pathways as effectively as some NSAIDs." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Soaking Seeds", desc: "Soak overnight in cold water to reduce bitterness before using. Also enhances digestibility." },
        { label: "Dry Toasting", desc: "Toast seeds in a dry pan until they turn a shade darker and smell nutty and maple-like." },
        { label: "Sprouting", desc: "Soak and sprout for 3–5 days. Sprouted seeds are milder, more nutritious, and easier to digest." },
        { label: "Leaves (Methi)", desc: "The dried leaves (kasuri methi) are a different product — fragrant, used as a finishing herb." },
        { label: "Maple Flavor", desc: "Ground fenugreek has a maple syrup-like aroma. Used in artificial maple flavoring production." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Pairing Guide", content: [
        { label: "Sambar Powder", desc: "Fenugreek + coriander + cumin + red chili + curry leaves + mustard. South India's iconic dal spice blend." },
        { label: "Ethiopian Berbere", desc: "Fenugreek + chili + coriander + ginger + garlic + black pepper. The spice blend defining Ethiopian cuisine." },
        { label: "Aloo Methi", desc: "Fenugreek leaves + potato + cumin + turmeric. One of North India's most beloved everyday vegetable dishes." },
        { label: "Pickles", desc: "Fenugreek seeds added to Indian mango and lime pickles for bitter depth and preservation." },
        { label: "Best Pairs", desc: "Lamb, lentils, spinach, potatoes, tomatoes, and yogurt-based sauces balance fenugreek's bitterness well." },
      ]}
    ]
  },
  {
    id: "cassia", name: "Cassia", type: "spice", tagline: "Cinnamon's Bold Cousin",
    color: "#7C2D12", accent: "#FCA5A5",
    gradient: "linear-gradient(160deg, #3d0f02 0%, #7C2D12 40%, #9a3412 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Coumarin Content", desc: "Contains coumarin, a compound with mild anticoagulant properties. Used in traditional Chinese medicine for centuries as a warming circulatory tonic." },
        { label: "Blood Sugar", desc: "Cinnamaldehyde in cassia shown to improve insulin sensitivity and reduce fasting blood glucose levels in multiple clinical studies." },
        { label: "Antimicrobial", desc: "Essential oils inhibit E. coli, Salmonella, and various fungi. Historically used to preserve food before modern medicine." },
        { label: "Anti-inflammatory", desc: "Tannins and phenolic compounds reduce systemic inflammation. Used in Ayurvedic and Chinese medicine for joint and digestive complaints." },
        { label: "Caution", desc: "Coumarin content is significantly higher than true cinnamon — the European Food Safety Authority advises limiting large daily intake quantities." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Cassia bark is thicker and harder than true cinnamon. Its stronger, bolder flavour makes it better suited to robust, long-cooked dishes." },
        { label: "Bark vs Ground", desc: "Whole cassia bark can be simmered in dishes for hours. Ground cassia loses potency faster — use within 6 months of opening." },
        { label: "Baking", desc: "Preferred over true cinnamon in American baking — its assertive, slightly astringent warmth stands up to strong flavours in cookies and cakes." },
        { label: "Savoury", desc: "Essential in Chinese five-spice. Add whole bark to beef rendang, slow braises, and pilafs for deep aromatic warmth." },
        { label: "Toasting", desc: "Lightly dry-toast ground cassia in a hot pan for 30 seconds before use to awaken its volatile oils and deepen the flavour." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Chinese Cuisine", desc: "Cornerstone of five-spice powder alongside star anise, cloves, fennel, and pepper. Used in red-braised pork and master stock." },
        { label: "American Baking", desc: "Most American 'cinnamon' products are actually cassia — its boldness defines apple pie, snickerdoodles, and cinnamon rolls." },
        { label: "Indian", desc: "Used in biryanis, masala chai, and garam masala. Whole bark pieces are added to hot oil at the start of cooking." },
        { label: "Middle Eastern", desc: "Featured in Moroccan ras el hanout and some Persian khoresh dishes where it adds depth without true cinnamon's sweetness." },
        { label: "Best Pairs", desc: "Star anise, cloves, ginger, black pepper, nutmeg, cardamom. Also excellent with apple, pear, and stone fruits in baking." },
      ]}
    ]
  },
  {
    id: "anise", name: "Anise", type: "spice", tagline: "The Original Licorice",
    color: "#166534", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #052e16 0%, #166534 40%, #15803d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Digestive Aid", desc: "Anethole relaxes smooth muscle in the digestive tract, reducing gas, bloating, and cramping. The original after-dinner digestif spice." },
        { label: "Expectorant", desc: "Traditional cough and cold remedy across Mediterranean cultures. Loosens mucus, soothes bronchial passages, and eases coughing." },
        { label: "Antifungal", desc: "Anethole shown to inhibit Candida and other pathogenic fungi. Used in traditional medicine for skin and nail fungal infections." },
        { label: "Hormone Modulating", desc: "Anethole has mild estrogenic activity — used traditionally to stimulate lactation, ease menstrual discomfort, and reduce menopausal symptoms." },
        { label: "Antimicrobial", desc: "Essential oil active against bacteria including H. pylori, the bacterium responsible for most stomach ulcers." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Key", desc: "Anethole is dominant — shared with fennel, star anise, and licorice. These four are interchangeable in many recipes." },
        { label: "Seed Form", desc: "Best purchased and used as whole seeds. Lightly crush before use to release oils. Add early in cooking for savoury dishes." },
        { label: "Liqueur Base", desc: "The defining flavour of anise spirits: French pastis, Greek ouzo, Turkish raki, Italian sambuca, and Middle Eastern arak." },
        { label: "Baking", desc: "Whole or ground seeds used in Italian biscotti, German pfeffernüsse, and Middle Eastern ka'ak cookies." },
        { label: "Blooming in Oil", desc: "Heat seeds in oil for 30 seconds before adding other ingredients — fat extracts and carries the anethole through the whole dish." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Mediterranean", desc: "Integral to Greek, Turkish, French, and Italian cooking. Flavours breads, sausages, pastries, and fish dishes across the region." },
        { label: "South Asian", desc: "Common in Indian spice blends and chutneys. Also used as a mouth-freshener after meals in pan masala and mukhwas." },
        { label: "Spirits", desc: "Defines an entire family of anise spirits — pastis, ouzo, raki, arak, absinthe, sambuca — all built on anethole." },
        { label: "Pork", desc: "Classic with pork: Italian sausage, French charcuterie, German bratwurst. Anise cuts through the richness of fatty pork." },
        { label: "Best Pairs", desc: "Fennel, star anise, orange, apple, pork, fish, chocolate. Any dish where clean, sweet, slightly herbal notes are wanted." },
      ]}
    ]
  },
  {
    id: "licorice_root", name: "Licorice Root", type: "spice", tagline: "50× Sweeter Than Sugar",
    color: "#1C1917", accent: "#D6D3D1",
    gradient: "linear-gradient(160deg, #0a0a08 0%, #1C1917 40%, #292524 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Glycyrrhizin", desc: "The primary compound glycyrrhizin is around 50× sweeter than sucrose with anti-inflammatory, antiviral, and hepatoprotective properties." },
        { label: "Gut Healing", desc: "Used to treat peptic ulcers for decades. Glycyrrhizin promotes stomach lining mucous secretion, protecting against acid damage." },
        { label: "Adrenal Support", desc: "Glycyrrhizinic acid mimics corticosteroids, supporting adrenal function and reducing fatigue. Used in adaptogen formulas worldwide." },
        { label: "Anti-viral", desc: "Shown to inhibit SARS, hepatitis C, and influenza viruses in laboratory studies. Used in Chinese medicine for respiratory infections." },
        { label: "Caution", desc: "Excessive consumption raises blood pressure and depletes potassium. Safe in culinary amounts; avoid medicinal doses with hypertension." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Glycyrrhizin is water-soluble — licorice root releases its sweetness and flavour most effectively in water-based applications." },
        { label: "Root Tea", desc: "Simmer 1 tsp dried chopped root in 2 cups water for 10–15 minutes. Naturally sweet — no need for added sweetener." },
        { label: "Culinary Use", desc: "Ground root powder used in Scandinavian candy, Finnish salmiakki, Chinese master stock, and some European charcuterie." },
        { label: "Citrus Pairing", desc: "Licorice's sweetness cuts and complements citrus — use in citrus curd, lemon tart, or orange-glazed duck and salmon." },
        { label: "Moderation", desc: "Extremely potent flavour. A pinch of powder or small piece of root goes much further than expected — use sparingly." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Nordic", desc: "Defining flavour of Scandinavian confectionery. Finnish and Dutch salty licorice (salmiakki) is one of the most distinctive regional candies." },
        { label: "Chinese Cuisine", desc: "Used in master stock alongside star anise, cassia, and soy for braised meats. Also in traditional herbal soups and tonics." },
        { label: "Spirits & Liqueurs", desc: "Gives depth to sambuca, Galliano, and some absinthe recipes. Used alongside anise for richer, more complex flavour." },
        { label: "Fish & Seafood", desc: "Farrimond notes licorice pairs surprisingly well with fish — a classic pairing in some French and Nordic preparations." },
        { label: "Best Pairs", desc: "Citrus (especially lemon), anise, fennel, star anise, chocolate, vanilla, salmon, duck. Deep sweet earthiness." },
      ]}
    ]
  },
  {
    id: "mahleb", name: "Mahleb", type: "spice", tagline: "The Cherry Stone Spice",
    color: "#831843", accent: "#F9A8D4",
    gradient: "linear-gradient(160deg, #4a0624 0%, #831843 40%, #9d174d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Prunasin", desc: "Contains prunasin, a cyanogenic glycoside that at culinary doses has antioxidant properties. Used in traditional medicine as an analgesic." },
        { label: "Antimicrobial", desc: "Essential oil components shown to inhibit various bacteria and fungi. Used in Eastern Mediterranean folk medicine for oral health." },
        { label: "Antioxidant", desc: "Rich in flavonoids and phenolic compounds that scavenge free radicals and protect against oxidative cellular damage." },
        { label: "Anti-inflammatory", desc: "Coumarin derivatives in mahleb reduce inflammatory markers. Used in traditional Levantine medicine for headaches and joint pain." },
        { label: "Digestive", desc: "Traditional use as a carminative — relieves gas and bloating. Added to bread and pastries partly for its digestive benefit." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "What It Is", desc: "The kernel inside the stone (pit) of the St. Lucie cherry. Tiny almond-shaped seeds with a bitter-sweet cherry-almond flavour." },
        { label: "Grinding", desc: "Always buy whole and grind fresh before use. Freeze seeds briefly to make grinding easier and prevent clumping from the oils." },
        { label: "Mix with Flour", desc: "Farrimond advises grinding with a little flour or sugar before using — this distributes the powder evenly through the dough." },
        { label: "Baking Role", desc: "Used at 1–2 tsp per batch. Its almond-cherry flavour is subtle but distinctive — not easily replaced by other spices." },
        { label: "Storage", desc: "Whole kernels stay fresh up to 1 year in an airtight container. Ground mahleb deteriorates within weeks — always grind fresh." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Greek Easter Bread", desc: "Essential in tsoureki, the sweet braided Greek Easter bread. Provides the characteristic mild cherry-almond note alongside mastic." },
        { label: "Turkish", desc: "Used in çörek (sweet rolls) and various festive breads across Turkey and the Levant. A signature festive spice." },
        { label: "Lebanese & Syrian", desc: "Found in ka'ak cookies, maamoul date-filled pastries, and other festive baked goods throughout the Eastern Mediterranean." },
        { label: "Cheese", desc: "Occasionally used to flavour some Middle Eastern soft cheeses and yogurt-based desserts for a subtle floral-almond note." },
        { label: "Best Pairs", desc: "Mastic, sesame, orange blossom, rose water, vanilla, almond, cherry. Almost exclusively used in sweet baking contexts." },
      ]}
    ]
  },
  {
    id: "mace", name: "Mace", type: "spice", tagline: "Nutmeg's Floral Twin",
    color: "#B45309", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #5c2700 0%, #B45309 40%, #d97706 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Same Origin as Nutmeg", desc: "Mace is the lacy red aril (seed covering) of the nutmeg tree — shares nutmeg's bioactive compounds including myristicin and elemicin." },
        { label: "Digestive Support", desc: "Traditionally used across South and Southeast Asia as a digestive aid. Stimulates enzyme secretion and relieves nausea, bloating, and gas." },
        { label: "Antimicrobial", desc: "Essential oil shown effective against E. coli and Staphylococcus. Historical use as a food preservative in medieval European cooking." },
        { label: "Anti-inflammatory", desc: "Myristicin and eugenol from mace both reduce inflammatory pathways. Traditional use in East Asian medicine for joint and muscle complaints." },
        { label: "More Delicate", desc: "Contains similar compounds to nutmeg but in different proportions — the flavour is more floral and gentle, better for light sauces." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Key", desc: "Mace has a more delicate, floral flavour than nutmeg. Use where nutmeg's assertiveness would overwhelm — creamy sauces, fish, desserts." },
        { label: "Whole vs Ground", desc: "Whole dried mace (blades) are preferred — ground mace loses its subtle floral notes quickly. Use within 6 months of opening." },
        { label: "Oil Infusion", desc: "Add whole mace blades to hot cream or butter early in cooking. Remove before serving — the infusion captures the floral warmth." },
        { label: "Timing", desc: "For ground mace, add towards the end of cooking to preserve its more delicate volatile compounds." },
        { label: "Substitution", desc: "Can substitute for nutmeg at 1:1 ratio, but expect a lighter, more perfumed result. In delicate fish sauces, mace is superior." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "British Classics", desc: "Traditional in British potted shrimp, pork pies, Cumberland sausages, and Christmas pudding. A signature British spice." },
        { label: "Creamy Sauces", desc: "Preferred over nutmeg in béchamel, velouté, and cream sauces where a more delicate aromatic warmth is wanted." },
        { label: "Seafood", desc: "Farrimond notes mace's particular affinity for seafood — used in fish chowders, crab dishes, and prawn preparations." },
        { label: "Indian", desc: "Part of garam masala and some biryani spice blends. Also used in korma and creamy Mughlai preparations." },
        { label: "Best Pairs", desc: "Cream, butter, fish, pork, spinach, cardamom, nutmeg, cloves. More versatile in delicate contexts than its sibling nutmeg." },
      ]}
    ]
  },
  {
    id: "caraway", name: "Caraway", type: "spice", tagline: "Northern Europe's Seed",
    color: "#365314", accent: "#BEF264",
    gradient: "linear-gradient(160deg, #142508 0%, #365314 40%, #3f6212 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "S-Carvone", desc: "The dominant compound S-carvone is a powerful carminative — relieves gas, bloating, and intestinal spasms. Used as a digestive remedy since ancient Egypt." },
        { label: "Antispasmodic", desc: "Reduces smooth muscle spasm in the gut — clinically shown to relieve IBS symptoms. One of the most studied seeds for functional gut disorders." },
        { label: "Antimicrobial", desc: "Carvone inhibits pathogenic bacteria including H. pylori and Candida. Traditional use for gut infections in European herbal medicine." },
        { label: "Expectorant", desc: "Used in traditional Northern European medicine to loosen mucus and ease coughs. Found in some European herbal cough preparations." },
        { label: "Appetite Stimulant", desc: "Historically added to heavy Germanic and Eastern European meals to aid digestion of rich, fatty food like pork and cabbage." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "S-carvone gives caraway its distinctive warming, peppery, slightly anise-minty character — the defining spice of Northern European cuisine." },
        { label: "Dry Toasting", desc: "Toast in a dry pan 1–2 minutes until fragrant. This deepens the flavour and unlocks the full spectrum of aromatic oils." },
        { label: "With Cabbage", desc: "The classic pairing — caraway and cabbage (sauerkraut, braised red cabbage, coleslaw). The spice aids digestion of the sulphurous vegetable." },
        { label: "Bread", desc: "Essential in rye bread, German Roggenbrot, and seeded crackers. Add whole seeds to the dough or scatter on top before baking." },
        { label: "Schnapps", desc: "Kümmel is the caraway-flavoured spirit of Northern Europe — a tradition in Denmark, Germany, and the Netherlands." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "German & Austrian", desc: "Indispensable in German cuisine — sauerkraut, sauerbraten, pork roasts, potato dishes, rye bread, and sausages all rely on caraway." },
        { label: "Eastern European", desc: "Used extensively in Hungarian goulash, Polish bigos, Czech roast pork, and across the region's pork and cabbage traditions." },
        { label: "Scandinavian", desc: "Found in Danish pastries, Finnish bread, Swedish schnapps, and traditional aquavit-cured fish preparations." },
        { label: "Cheese", desc: "The distinctive spice in German Tilsit and some Dutch cheeses. Seeds are pressed into the cheese during formation." },
        { label: "Best Pairs", desc: "Cabbage, pork, rye, potato, apple, fennel, dill, cheese, cream. Any rich Northern European preparation benefits from caraway." },
      ]}
    ]
  },
  {
    id: "nigella", name: "Nigella", type: "spice", tagline: "The Seed of Blessing",
    color: "#1C1917", accent: "#A8A29E",
    gradient: "linear-gradient(160deg, #0c0a09 0%, #1C1917 45%, #44403c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Thymoquinone", desc: "The key bioactive compound thymoquinone has documented anti-cancer, anti-inflammatory, and antioxidant properties in peer-reviewed research." },
        { label: "Immune Boost", desc: "Described in hadith as a cure for everything except death — modern science confirms significant immune-modulating and anti-infective properties." },
        { label: "Respiratory", desc: "Traditional remedy for asthma and bronchitis. Nigella oil shown to reduce asthma frequency and severity in clinical trials." },
        { label: "Anti-diabetic", desc: "Thymoquinone improves insulin sensitivity and reduces blood glucose. Studies show clinically significant reductions in type 2 diabetics." },
        { label: "Ancient Medicine", desc: "Found in Tutankhamun's tomb. Avicenna wrote that nigella stimulates metabolic activity and helps recover from fatigue." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Key", desc: "Nigellone is the primary flavour compound — mild peppery heat, slightly bitter, onion-charred notes. Toast seeds to unlock full flavour." },
        { label: "Dry Toast First", desc: "Toast whole seeds in a dry pan until they pop and release their aroma. Grinding toasted seeds intensifies the flavour further." },
        { label: "Naan Bread", desc: "Scatter nigella seeds on naan, flatbreads, and bagels before baking. The slight bitterness counterpoints the dough's sweetness beautifully." },
        { label: "Tempering", desc: "In Indian cooking, bloom seeds in hot ghee or oil (chaunk/tadka) before adding other ingredients to build flavour base." },
        { label: "Panch Phoron", desc: "Essential in Bengali five-spice: nigella, fenugreek, fennel, cumin, and mustard. Used in dals, vegetables, and pickles." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "South Asian", desc: "Essential in Bengali cooking — dals, fish curries, aloo posto, and the panch phoron five-spice blend." },
        { label: "Middle Eastern", desc: "Scattered over Egyptian aish baladi bread, Turkish çörek, and various flatbreads. Used in some za'atar-style blends." },
        { label: "North African", desc: "Found in Algerian and Moroccan spice mixes and scattered over cheese and bread. Important in some harissa preparations." },
        { label: "Cheese", desc: "Traditional in some Eastern European and Middle Eastern soft cheeses — the peppery bitterness complements dairy beautifully." },
        { label: "Best Pairs", desc: "Cumin, coriander, fenugreek, fennel (panch phoron family), lamb, fish, flatbreads, cheese, yogurt." },
      ]}
    ]
  },
  {
    id: "black_cardamom", name: "Black Cardamom", type: "spice", tagline: "The Smoky Mountain Spice",
    color: "#292524", accent: "#A8A29E",
    gradient: "linear-gradient(160deg, #0c0a09 0%, #292524 40%, #44403c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cineole", desc: "Major flavour compound cineole (eucalyptol) has bronchodilator properties — opens airways and eases respiratory conditions." },
        { label: "Anti-nausea", desc: "Traditional Himalayan remedy for nausea, vomiting, and motion sickness. Chewing a pod or drinking the tea settles the stomach." },
        { label: "Antimicrobial", desc: "Cineole and other essential oils inhibit a range of bacterial and fungal pathogens. Used in traditional medicine for throat infections." },
        { label: "Blood Pressure", desc: "Compounds in black cardamom shown to cause vasodilation and lower blood pressure in animal studies. Traditional cardiac tonic use." },
        { label: "Digestive", desc: "Stimulates digestive enzyme secretion. Traditional Lepcha and Sikkimese medicine uses it for stomach aches and constipation." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Its smoky, camphor-like character comes from drying over fire. Not a substitute for green cardamom — a completely different flavour profile." },
        { label: "Whole Pods", desc: "Always buy whole pods. The dark papery pod contains 15–20 small seeds. Crush pods to release the smoky, resinous flavour." },
        { label: "Early in Cooking", desc: "Add crushed pods at the start of cooking in hot oil or ghee. Long, slow cooking is where black cardamom excels." },
        { label: "Remove Before Serving", desc: "Pods are not eaten — remove before serving. The seeds inside can be kept if ground into the dish." },
        { label: "Storage", desc: "Store whole pods in airtight container — keeps up to 2 years without significant flavour loss. Ground loses intensity within weeks." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Biryani", desc: "Essential in most Indian biryani recipes. Added to the initial oil with other whole spices — gives rice its characteristic smoky depth." },
        { label: "Slow Braises", desc: "Ideal for slow-cooked meat dishes: rogan josh, nihari, dum pukht. The smokiness deepens with hours of cooking." },
        { label: "Dal", desc: "A few crushed pods added to lentil dishes (dal makhani, rajma) during cooking gives a grounding, smoky undertone." },
        { label: "Nepali & Tibetan", desc: "Used extensively in Himalayan cuisines — in thukpa noodle soups, momos (dumplings), and meat stews." },
        { label: "Best Pairs", desc: "Lamb, chicken, lentils, rice, cloves, cinnamon, bay, green cardamom. Any slow-cooked hearty preparation where smoke and spice work together." },
      ]}
    ]
  },
  {
    id: "dried_lime", name: "Dried Lime", type: "spice", tagline: "The Persian Souring Agent",
    color: "#713F12", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #3d1a02 0%, #713F12 40%, #92400e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Citral & Limonene", desc: "Major flavour compounds citral and limonene have antioxidant, antimicrobial, and anti-tumour properties documented in research." },
        { label: "Vitamin C", desc: "Despite drying, retains significant vitamin C. Historically used on Persian and Arab trade routes as a scurvy preventative." },
        { label: "Digestive", desc: "Acidic compounds stimulate digestive juices and bile secretion. Traditional Middle Eastern remedy for indigestion and nausea." },
        { label: "Fermented Notes", desc: "The drying process creates unique fermented flavour compounds — vinegary, earthy, slightly smoky — with probiotic-adjacent properties." },
        { label: "Traditional Medicine", desc: "Used in Omani and Gulf traditional medicine as a digestive tonic and remedy for urinary complaints." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Drying develops vinegary, earthy, slightly fermented flavour alongside citral. Completely unlike fresh lime — more complex and mysterious." },
        { label: "Pierce or Crack", desc: "Pierce whole dried limes several times with a skewer before adding to stews. This allows slow flavour release during cooking." },
        { label: "Ground Powder", desc: "Grind whole dried limes to powder. Add at end of cooking to preserve bright citrus notes — early addition gives deeper, earthier flavour." },
        { label: "Layering Acid", desc: "A pinch of ground dried lime in rice dishes, salads, or over grilled fish gives a tangy complexity fresh citrus cannot replicate." },
        { label: "Tea", desc: "Crack a dried lime and steep in boiling water for 5–10 minutes. Refreshing, slightly tangy tea traditional in Iran and the Gulf." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Persian Cuisine", desc: "Essential in ghormeh sabzi (herb stew), ghalieh mahi (fish curry), and many rice dishes. Gives Persian cooking its distinctive sour depth." },
        { label: "Gulf States", desc: "Used throughout Omani, Kuwaiti, and Emirati cooking — in harees, machboos (spiced rice), and slow-cooked meat stews." },
        { label: "Iraqi", desc: "Key souring agent in Iraqi cuisine — found in qouzi (stuffed lamb), white bean soups, and various rice preparations." },
        { label: "Grilled Food", desc: "Ground powder sprinkled over grilled seafood, chicken, and lamb just before serving. Adds brightness without moisture." },
        { label: "Best Pairs", desc: "Lamb, fish, chickpeas, lentils, fresh herbs, turmeric, saffron, black pepper. The souring backbone of Gulf cuisine." },
      ]}
    ]
  },
  {
    id: "amchoor", name: "Amchoor", type: "spice", tagline: "The Mango Powder",
    color: "#B45309", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #5c2700 0%, #B45309 40%, #ca8a04 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Ayurvedic Tradition", desc: "Used for over 4,000 years in Ayurvedic medicine. Mangoes are sacred to the Hindu god Ganesh — amchoor carries this medicinal legacy." },
        { label: "Digestive Health", desc: "High in organic acids that stimulate digestive enzymes and improve gut motility. Traditional remedy for indigestion and constipation." },
        { label: "Vitamin C", desc: "Unripe mangoes have significantly higher vitamin C than ripe. Drying concentrates this — amchoor is a potent antioxidant source." },
        { label: "Respiratory", desc: "Farrimond notes Ayurvedic use of amchoor for respiratory diseases. Tartaric acid and malic acid have mucus-thinning properties." },
        { label: "Iron Absorption", desc: "Vitamin C in amchoor significantly improves iron absorption from plant-based foods when consumed together — important in vegetarian diets." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "What It Is", desc: "Unripe green mangoes are sliced and sun-dried, then ground to a fine cream-coloured powder. Drying concentrates all acids and sugars." },
        { label: "Dry Souring Agent", desc: "The key advantage over fresh citrus — adds bright, fruity-sour tartness without adding liquid. Essential in dry spice rubs." },
        { label: "Marinades", desc: "Add 1–2 tsp to lamb, chicken, or paneer marinades. The acids tenderise meat while adding mango's sweet-sour flavour." },
        { label: "Chutneys & Dips", desc: "Stir into yogurt-based raitas and chutneys for instant tangy mango flavour without using fresh fruit." },
        { label: "Finishing", desc: "Sprinkle over chaat (street food), roasted vegetables, or salads as a finishing sour agent. Adds brightness without liquid." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "North Indian", desc: "Indispensable in chaat masala — the tangy spice blend sprinkled over chaat, fruit, and snacks across North India." },
        { label: "Stuffed Breads", desc: "Added to aloo paratha filling and potato-stuffed samosa filling for fruity tartness that balances the starchy potato." },
        { label: "Dry Curries", desc: "Used in dry vegetable dishes and lentil preparations where adding tamarind paste would make the dish too wet." },
        { label: "Meat Marinades", desc: "Tenderises and flavours lamb and chicken before grilling. Found in tandoori spice blends and seekh kebab mixtures." },
        { label: "Best Pairs", desc: "Cumin, coriander, ginger, chili, fennel, potato, cauliflower, paneer, yogurt. The Indian souring spice for dry preparations." },
      ]}
    ]
  },
  {
    id: "tamarind", name: "Tamarind", type: "spice", tagline: "The Indian Date",
    color: "#7C2D12", accent: "#FED7AA",
    gradient: "linear-gradient(160deg, #3d0f02 0%, #7C2D12 40%, #9a3412 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Tartaric Acid", desc: "Rich in tartaric acid — an antioxidant found in few other plants. Inhibits free radicals and has prebiotic effects on gut microbiome." },
        { label: "Blood Sugar", desc: "Tamarind seed extract inhibits the enzyme alpha-amylase, slowing starch digestion and reducing blood sugar spikes after meals." },
        { label: "Liver Protection", desc: "Procyanidins shown to protect liver cells against toxicity and support regeneration. Used in traditional Ayurvedic liver formulas." },
        { label: "Laxative", desc: "High fibre content and tartaric acid stimulate peristalsis. Traditional remedy for constipation across Asia, Africa, and Latin America." },
        { label: "Anti-inflammatory", desc: "Lupeol compound from tamarind seeds has potent anti-inflammatory and anti-arthritic properties shown in multiple animal studies." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Major compounds furfural and 2-phenylacetaldehyde give tamarind its fruity, caramel-like sourness. Complex and irreplaceable." },
        { label: "Block Tamarind", desc: "Compressed block is the most flavourful form. Soak a piece in hot water for 15–20 minutes, then strain out fibres and seeds." },
        { label: "Concentrate/Paste", desc: "Tamarind paste is convenient — good paste is deep brown (not black) with a fruity aroma, not just acidic." },
        { label: "Balancing Acid", desc: "Add to heavily spiced dishes to balance heat and fat. The acidity lifts the entire flavour profile and prevents heaviness." },
        { label: "Candy & Drinks", desc: "Tamarind water (agua de tamarindo) is beloved in Latin America — block dissolved in water with sugar and chili." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Indian", desc: "Essential in sambar, rasam, tamarind rice, and virtually all South Indian cuisine. Also the key ingredient in classic pad thai." },
        { label: "South East Asian", desc: "Key in pad thai, Thai tamarind fish, and various Indonesian sambals. The sweet-sour backbone of the region." },
        { label: "Mexican", desc: "Agua de tamarindo, tamarind candy (pulparindo), and chamoy sauce all built on tamarind. Defines Mexican street food." },
        { label: "West African", desc: "Native to Eastern Africa, integral in Nigerian groundnut stew, Senegalese thieboudienne, and regional sauces." },
        { label: "Best Pairs", desc: "Chili, ginger, fish sauce, sugar, peanut, coconut, lamb, chicken, lentils. The universal fruity souring agent of tropical cuisines." },
      ]}
    ]
  },
  {
    id: "sesame", name: "Sesame", type: "spice", tagline: "Open Sesame — the Ancient Seed",
    color: "#A16207", accent: "#FEF08A",
    gradient: "linear-gradient(160deg, #522300 0%, #A16207 40%, #ca8a04 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Lignans", desc: "Sesamin and sesamolin are unique lignans found almost nowhere else. They are potent antioxidants that boost vitamin E activity in the body." },
        { label: "Cholesterol", desc: "Multiple trials show sesame oil and seeds reduce LDL cholesterol and increase HDL. One of the most clinically-documented seeds for heart health." },
        { label: "Bone Density", desc: "Exceptionally rich in calcium — 100g contains more calcium than the same amount of whole milk. Also high in zinc for bone formation." },
        { label: "Blood Pressure", desc: "Sesamin reduces blood pressure through multiple mechanisms. A 2009 trial showed significant reduction in hypertensive patients after 4 weeks." },
        { label: "Anti-cancer", desc: "Sesaminol, formed when roasting sesame, has shown significant anti-cancer activity against colon and prostate cancer cells in research." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Key", desc: "The Maillard reaction during roasting creates nutty aromatic pyrazines. Toasted sesame has a completely different profile to raw seeds." },
        { label: "Dry Toast", desc: "Toast raw seeds in a dry pan, shaking constantly, for 3–4 minutes until golden and fragrant. Watch carefully — they burn in seconds." },
        { label: "Sesame Oil", desc: "Cold-pressed (light) oil for cooking. Toasted sesame oil has too intense a flavour for frying — use as a finishing condiment only." },
        { label: "Tahini", desc: "Raw or roasted seeds blended into paste. The base of hummus, baba ghanoush, halva, and many Middle Eastern and East Asian sauces." },
        { label: "Gomashio", desc: "Japanese sesame salt: toast sesame seeds and grind roughly with sea salt. Sprinkle over rice, noodles, and vegetables." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Middle Eastern", desc: "Tahini is the foundation of hummus, baba ghanoush, and halva. Sesame coats falafel and za'atar bread. Halva is essentially sesame candy." },
        { label: "East Asian", desc: "Toasted sesame oil finishes Chinese, Korean, and Japanese dishes. Sesame paste in Chinese dan dan noodles and Korean bibimbap." },
        { label: "South Asian", desc: "Til (sesame) is sacred in Hindu ritual. Used in tilgul sweets and gingelly oil for South Indian cooking." },
        { label: "African Origins", desc: "Traces back to sub-Saharan Africa — still integral in West African groundnut and sesame soups and Nigerian beniseed candy." },
        { label: "Best Pairs", desc: "Ginger, soy, honey, miso, eggplant, spinach, cucumber, chicken, tuna. Works in virtually any cuisine as both ingredient and finish." },
      ]}
    ]
  },
  {
    id: "garlic", name: "Garlic", type: "spice", tagline: "The Most Used Ingredient on Earth",
    color: "#713F12", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #292524 0%, #713F12 35%, #a3692a 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Allicin", desc: "Formed when garlic is crushed or chopped, allicin is one of the most studied plant compounds — antimicrobial, antifungal, antiviral, antioxidant." },
        { label: "Cardiovascular", desc: "Consistent evidence shows garlic lowers blood pressure, reduces LDL cholesterol, and inhibits platelet aggregation. Natural cardioprotective." },
        { label: "Immune System", desc: "Allicin and other thiosulfinates stimulate immune cells. A Cochrane review found garlic supplements significantly reduced cold frequency." },
        { label: "Anti-cancer", desc: "Large epidemiological studies associate regular garlic consumption with reduced risk of stomach and colorectal cancer. Organosulfur compounds are the active agents." },
        { label: "Bioavailability Tip", desc: "Farrimond: Let chopped garlic rest 60 seconds before cooking — the alliinase enzyme needs time to convert alliin into allicin after cell damage." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "The 60-Second Rule", desc: "Chop or crush garlic, then wait 60 seconds before applying heat. This maximises allicin formation — cooking immediately reduces it by 90%." },
        { label: "Fresh vs Dried", desc: "Fresh garlic has subtle floral notes alongside the pungency. Dried lacks this complexity. For raw applications, always use fresh." },
        { label: "Temperature Caution", desc: "Farrimond: Never cook garlic above 180°C (350°F) — the sugars burn and turn acrid and bitter rather than sweet and golden." },
        { label: "Roasting Whole", desc: "Roasting whole bulbs at 180°C for 45 minutes transforms allicin into sweet, caramelised compounds — a completely different, gentle flavour." },
        { label: "Cutting Method", desc: "Slicing gives gentler flavour; crushing/mincing produces progressively more allicin and pungency. Choose method to match intended intensity." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Mediterranean", desc: "The foundation of virtually all Mediterranean cooking. French, Spanish, and Italian cooking all start with garlic in oil." },
        { label: "South & East Asian", desc: "With ginger, forms the aromatic base of Indian, Chinese, Thai, and most Southeast Asian cuisines. Inseparable from these traditions." },
        { label: "Latin American", desc: "Central to Mexican, Brazilian, and Caribbean cooking — in sofrito, marinades, mojo sauces, and as a fundamental flavour base." },
        { label: "Raw Applications", desc: "Aioli, tzatziki, hummus, raw salsas, and dressings where raw garlic's sharp pungency is the desired flavour." },
        { label: "Best Pairs", desc: "Ginger, lemon, olive oil, chili, onion, tomato, rosemary, thyme. Amplifies and unites other flavours more than any other single ingredient." },
      ]}
    ]
  },
  {
    id: "asafoetida", name: "Asafoetida", type: "spice", tagline: "Devil's Dung, Angel's Flavour",
    color: "#854D0E", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #3d2000 0%, #854D0E 40%, #a16207 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Antispasmodic", desc: "The classic remedy for gut cramps, bloating, and flatulence across Persian, Indian, and Ayurvedic medicine. A highly effective carminative." },
        { label: "Anti-epileptic", desc: "Umbelliferone and other coumarins have demonstrated anticonvulsant properties in research. Traditional use in Iranian medicine for epilepsy." },
        { label: "Blood Pressure", desc: "Coumarins act as calcium channel blockers, causing blood vessel dilation. Traditional use in Persian medicine as a hypotensive agent." },
        { label: "Antimicrobial", desc: "Shown effective against H. pylori, E. coli, Salmonella, and influenza viruses. Traditional use across Central Asia for gut infections." },
        { label: "Anti-flatulent", desc: "Primary traditional use: added to lentil and bean dishes specifically to neutralise their gas-producing compounds during cooking." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Key", desc: "Raw asafoetida smells like sulphur and rotten onions — but cooked in oil for 30 seconds it transforms into rich, fried onion flavour." },
        { label: "Always Cook First", desc: "Never add raw asafoetida to a dish. Always bloom in hot oil or ghee for 20–30 seconds before any other ingredient. It transforms completely." },
        { label: "Tiny Amounts", desc: "A pinch (1/8 tsp) is usually enough for a dish serving 4. One of the strongest-flavoured spices by weight in the kitchen." },
        { label: "Lentil Dishes", desc: "Add with the first tadka (tempering) when making dal — it reduces the flatulence-causing oligosaccharides in lentils and beans." },
        { label: "Garlic Substitute", desc: "Used by Jain and Brahmin communities who avoid alliums. A pinch in oil provides garlic-onion depth without using either vegetable." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "South Indian", desc: "Essential in South Indian dal, sambar, rasam, and vegetable curries. Key to Brahmin and Jain vegetarian cooking tradition." },
        { label: "Persian", desc: "Used in ancient Persian cooking — still found in some traditional Persian herb dishes, pickles, and dried legume preparations." },
        { label: "Afghan & Central Asian", desc: "Primary region of cultivation (Afghanistan). Used in local cooking and as a medicinal spice across the region." },
        { label: "Roman History", desc: "Romans used asafoetida (as silphium) so extensively it contributed to the near-extinction of the original silphium plant." },
        { label: "Best Pairs", desc: "Lentils, chickpeas, potato, turmeric, mustard seed, curry leaf, cumin. Any South Indian preparation benefits from a whisper of asafoetida." },
      ]}
    ]
  },
  {
    id: "curry_leaf", name: "Curry Leaf", type: "spice", tagline: "South India's Fragrant Secret",
    color: "#166534", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #052e16 0%, #166534 40%, #15803d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Unique Compound", desc: "Major flavour compound 1-phenylethanethiol is found in almost no other plant — gives curry leaf its unique musky, floral, citrus aroma." },
        { label: "Anti-diabetic", desc: "Carbazole alkaloids improve insulin function and reduce blood glucose. Clinically studied in type 2 diabetes management in South India." },
        { label: "Cholesterol", desc: "Mahanimbine, a carbazole alkaloid, shown to reduce LDL cholesterol and reduce fat accumulation in the liver in animal studies." },
        { label: "Neuroprotective", desc: "Compounds in curry leaf shown to reduce acetylcholinesterase activity — potentially protective against Alzheimer's-type neurodegeneration." },
        { label: "Hair Growth", desc: "Traditional remedy for hair loss and premature greying. Applied as curry leaf-infused coconut oil across South India and Southeast Asia." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Key", desc: "Always cook in oil or ghee to release the sulphur-containing flavour compounds. Fresh leaves are essential — dried barely retain any flavour." },
        { label: "Tadka (Tempering)", desc: "Add fresh leaves to hot ghee or oil at start of cooking. They will spit and sizzle violently — this is correct and signals flavour release." },
        { label: "Fresh Only", desc: "Dried curry leaves have lost 90% of their flavour compounds. Fresh or frozen are the only acceptable forms for serious cooking." },
        { label: "Remove or Eat", desc: "Unlike bay leaves, curry leaves can be eaten. Fried crisp they add a pleasant flavour and texture — or remove before serving." },
        { label: "For Lighter Dishes", desc: "Farrimond: Remove leaves after frying for dishes where subtle flavour is wanted — extended cooking evaporates the delicate lighter notes." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "South Indian", desc: "Used in virtually every South Indian dish — sambar, rasam, chutneys, rice dishes, fish curries, and all vegetable preparations." },
        { label: "Sri Lankan", desc: "Defines Sri Lankan curry — used in coconut milk curries, black curry (roasted spice curry), and as a garnish for devilled dishes." },
        { label: "Malaysian", desc: "Essential in Malaysian Indian cooking — curry mee, fish head curry, and various mamak street food preparations." },
        { label: "Chutneys", desc: "Ground with coconut, green chili, and tamarind as South India's most fundamental condiment — served with idli and dosa." },
        { label: "Best Pairs", desc: "Mustard seed, asafoetida, coconut, tamarind, turmeric, chili, ginger, garlic. The South Indian holy trinity is mustard + asafoetida + curry leaf." },
      ]}
    ]
  },
  {
    id: "grains_of_paradise", name: "Grains of Paradise", type: "spice", tagline: "Africa's Forgotten Pepper",
    color: "#7F1D1D", accent: "#FCA5A5",
    gradient: "linear-gradient(160deg, #450a0a 0%, #7F1D1D 40%, #991b1b 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Paradol & 6-Gingerol", desc: "Major compound paradol activates brown adipose tissue — the calorie-burning fat. Shows thermogenic and weight-management potential in research." },
        { label: "Anti-inflammatory", desc: "Multiple compounds inhibit COX-2 and NF-κB inflammatory pathways. Used in traditional West African medicine for joint pain and fever." },
        { label: "Digestive Aid", desc: "Traditionally used across West Africa to relieve flatulence, indigestion, and stomach complaints. Also used as an antimicrobial gut treatment." },
        { label: "Cardiovascular", desc: "Shown to reduce platelet aggregation (reducing clotting risk) and lower blood pressure in animal studies. Traditional cardiac tonic." },
        { label: "Ritual Significance", desc: "Still used in West African spiritual ceremonies, Santeria, Hoodoo, and New Orleans Voodoo tradition. Chewed to bring good fortune." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Paradol compounds dissolve best in oil and alcohol — not water. Use in oil-based cooking or spirits rather than water-based preparations." },
        { label: "Grinding", desc: "Grind in a pepper mill — it looks and behaves like black pepper. Buy whole seeds and grind as needed for best flavour." },
        { label: "Substitute for Pepper", desc: "Originally used as a cheaper pepper substitute in medieval Europe. Can replace black pepper 1:1 with more floral, warm complexity." },
        { label: "Add at End", desc: "Best added towards the end of cooking to preserve its complex aromatic character. Long cooking reduces it to simple heat." },
        { label: "Ras el Hanout", desc: "Featured in some versions of Moroccan ras el hanout. Also important in West African seasoning blends and spiced beer brewing." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "West African", desc: "Used in Ghanaian, Nigerian, and Senegalese cooking. Suya spice (West African street meat seasoning) often contains grains of paradise." },
        { label: "North African", desc: "Found in some ras el hanout blends and Moroccan preparations for lamb, tagines, and preserved lemons." },
        { label: "Craft Beer", desc: "Increasingly popular in craft brewing for its complex, peppery-floral character. Samuel Adams uses it in some seasonal beers." },
        { label: "Medieval Revival", desc: "Was the black pepper of 14th-15th century Europe. Modern chefs are rediscovering it for its more complex, layered heat." },
        { label: "Best Pairs", desc: "Lamb, oily fish, root vegetables, rice, fruits. Works anywhere black pepper works but with more warmth and aromatic complexity." },
      ]}
    ]
  },
  {
    id: "poppy_seed", name: "Poppy Seed", type: "spice", tagline: "The Ancient Baker's Seed",
    color: "#1C1917", accent: "#C8C3BD",
    gradient: "linear-gradient(160deg, #0a0908 0%, #1C1917 40%, #292524 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Linoleic Acid", desc: "Exceptionally high in linoleic acid (omega-6) — over 60% of total fat. Important for skin barrier function and inflammatory regulation." },
        { label: "Minerals", desc: "Rich in calcium, phosphorus, zinc, and manganese. The calcium content is comparable to dairy — valuable in plant-based diets." },
        { label: "Opioid Alkaloids", desc: "Trace amounts of morphine and codeine remain after processing. At culinary doses these are harmless and below any pharmacological effect." },
        { label: "Antioxidant", desc: "Tocopherols (vitamin E) in poppy seed oil act as powerful antioxidants. Poppy seed oil is a traditional skin treatment in Central Europe." },
        { label: "Pyrazine Formation", desc: "Farrimond: Heating poppy seeds creates nutty aromatic pyrazines — toasting or baking dramatically improves flavour over using raw seeds." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Nutty, mild, with malty and slightly herbal notes. The flavour is subtle raw — toasting at 150°C for 10 minutes dramatically improves complexity." },
        { label: "Toasting", desc: "Toast in a dry pan or oven until they begin to pop and turn golden. The Maillard reaction creates the characteristic nutty depth." },
        { label: "Grinding", desc: "Eastern European tradition grinds poppy seeds into a paste with sugar and vanilla for pastry fillings. A wet grinder or blender works best." },
        { label: "Blue vs White", desc: "Blue/grey seeds are the European variety — nuttier, more flavourful. White/cream seeds are common in Indian and South Asian cooking." },
        { label: "Poppy Paste", desc: "For Central European pastries (kolache, mohnkuchen), grind with milk, sugar, butter, and lemon. The quintessential Mitteleuropean filling." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Central European", desc: "Essential in Polish, Czech, Hungarian, and German baking. Mohnstrrudel, kolache, and makowiec (poppy seed roll) are festive staples." },
        { label: "Israeli & Jewish", desc: "Hamantaschen (three-cornered Purim pastries) filled with poppy paste are among the most beloved Jewish festive foods." },
        { label: "South Asian", desc: "White poppy seeds (khus khus) are ground into Indian korma and kofta curries to provide body, richness, and subtle nutty flavour." },
        { label: "Breads & Bagels", desc: "Scattered over bagels, rolls, and flatbreads across cultures — from New York bagels to Turkish simit to German laugenbrötchen." },
        { label: "Best Pairs", desc: "Lemon, honey, vanilla, almond, butter, cream cheese. The classic lemon-poppy combination is a perfect flavour pairing in muffins and cakes." },
      ]}
    ]
  },

  {
    id: "bay", name: "Bay Leaf", type: "spice", tagline: "The Mediterranean Perfume",
    color: "#1a4a0a", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #0a2a04 0%, #1a4a0a 40%, #2d6b14 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cineole", desc: "Major compound cineole (eucalyptol) has bronchodilator properties — opens airways and reduces inflammation in respiratory passages." },
        { label: "Antiseptic", desc: "Essential oils inhibit a wide range of bacteria and fungi. Farrimond notes bay was used as a food preservative before refrigeration." },
        { label: "Blood Sugar", desc: "Compounds shown to improve insulin function and reduce blood glucose levels in type 2 diabetes clinical trials." },
        { label: "Digestive", desc: "Stimulates digestive enzyme secretion and bile flow. Traditional remedy for bloating, indigestion, and sluggish digestion." },
        { label: "Anti-inflammatory", desc: "Catechins, linalool, and parthenolide work together to reduce systemic inflammation — traditional arthritis remedy." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Arthritis Relief", desc: "Bay leaf oil applied topically reduces joint swelling. Drink bay leaf tea (2-3 leaves steeped 10 min) daily for systemic anti-inflammatory effect." },
        { label: "Respiratory Infections", desc: "Steam inhalation with crushed bay leaves clears congestion. Cineole content makes it effective for bronchitis, sinus infections, and colds." },
        { label: "Digestive Complaints", desc: "Bay leaf tea before meals stimulates enzyme production — use for chronic indigestion, bloating, gas, and sluggish gut motility." },
        { label: "Diabetes Support", desc: "1-3g ground bay leaf daily shown in clinical trials to reduce blood sugar. Add to cooking or take as capsule under medical supervision." },
        { label: "Anxiety & Stress", desc: "Linalool has documented anxiolytic properties. Bay leaf tea or aromatherapy with bay essential oil reduces acute stress responses." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Whole Leaf", desc: "Always use whole, dried leaves — they release flavour slowly during long cooking. Remove before serving as leaves are not eaten." },
        { label: "Fresh vs Dried", desc: "Fresh bay is more intense and bitter. Dried has mellower, more complex flavour. Both are valid — adjust quantity accordingly." },
        { label: "Early Addition", desc: "Add at the very start of cooking. Bay's flavour compounds need time to dissolve into liquid — short cooking barely extracts any flavour." },
        { label: "Bouquet Garni", desc: "Combine with thyme and parsley sprigs tied in a bundle (or muslin). The classic French aromatic base for stocks and braises." },
        { label: "Milk Infusion", desc: "Infuse 2-3 leaves in warm milk for 15 minutes for béchamel and rice pudding — transforms these dishes with a subtle aromatic depth." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Stocks & Braises", desc: "Indispensable in stocks, braises, and stews. French pot-au-feu, Italian osso buco, Spanish cocido all depend on bay." },
        { label: "Indian", desc: "Tej patta (Indian bay) is slightly different — featured in biryani, korma, and dal preparations added to oil at the start." },
        { label: "Pickling", desc: "Essential in pickling brine for vegetables, herring, and spiced vinegar. Provides aromatic depth and mild preservative effect." },
        { label: "Béchamel", desc: "The classic bay-infused béchamel for lasagne, moussaka, and croquettes. One of the great spice-sauce pairings in cuisine." },
        { label: "Best Pairs", desc: "Thyme, parsley, peppercorns, clove, allspice, lamb, veal, fish, tomato. The quiet foundation of Western savoury cooking." },
      ]}
    ]
  },
  {
    id: "galangal", name: "Galangal", type: "spice", tagline: "The Ginger of Southeast Asia",
    color: "#78350F", accent: "#FED7AA",
    gradient: "linear-gradient(160deg, #3d1a02 0%, #78350F 40%, #92400e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Galangin", desc: "Key compound galangin has potent antioxidant, anti-cancer, anti-inflammatory, and antimicrobial activity documented in multiple studies." },
        { label: "Anti-nausea", desc: "Shares anti-nausea compounds with ginger — 1-acetoxychavicol acetate particularly effective for motion sickness and morning sickness." },
        { label: "Anti-cancer", desc: "Multiple studies show galangin inhibits cancer cell proliferation and induces apoptosis in breast, colon, and liver cancer cell lines." },
        { label: "Antimicrobial", desc: "Essential oil active against E. coli, Salmonella, Staphylococcus, and various fungi. Traditional use for gut infections across Southeast Asia." },
        { label: "Anti-inflammatory", desc: "Unique to galangal — 1-acetoxychavicol acetate inhibits the inflammatory enzyme COX-2 more potently than aspirin in some studies." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Nausea & Vomiting", desc: "Chew a small piece of fresh galangal or make tea (1 tsp grated in hot water). Effective for morning sickness, seasickness, and post-surgery nausea." },
        { label: "Gut Infections", desc: "Galangal tea or tincture used across Southeast Asia for diarrhea, bacterial gut infections, and intestinal parasites." },
        { label: "Respiratory Support", desc: "Traditional Thai and Indonesian medicine uses galangal steam inhalation for colds, sinus congestion, and respiratory infections." },
        { label: "Joint & Muscle Pain", desc: "Galangal oil applied topically reduces arthritis pain. Strong anti-inflammatory action makes it effective for rheumatic conditions." },
        { label: "Digestive Stimulant", desc: "Galangal bitters stimulate digestive secretions — use as a pre-meal tonic for poor appetite, bloating, and sluggish digestion." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Vs Ginger", desc: "Farrimond: Galangal combines aspects of cardamom, ginger, and citrus. Sharper, more piney, less sweet than ginger — not interchangeable." },
        { label: "Fresh Root", desc: "Slice thinly — the fibrous flesh is tougher than ginger. For Thai curries, bruise whole slices to release oils, remove before eating." },
        { label: "Galangal Paste", desc: "Blend with lemongrass, shallots, and chilies for Thai curry paste. Forms the aromatic backbone of most Thai curry preparations." },
        { label: "Dried & Ground", desc: "Dried galangal powder (laos powder) used in Dutch and Indonesian cuisine. 1 tsp powder = roughly 1 inch fresh galangal." },
        { label: "Storage", desc: "Fresh galangal keeps 2-3 weeks refrigerated. Freeze whole rhizome and grate from frozen — best way to preserve fresh flavour." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Thai Curries", desc: "Indispensable in Thai tom kha gai (coconut galangal soup) and most curry pastes. The piney, citrus quality defines Thai flavour." },
        { label: "Indonesian", desc: "Core ingredient in Indonesian bumbu (spice paste) for rendang, soto, and rijsttafel. Cannot be substituted with ginger." },
        { label: "Vietnamese", desc: "Used in some Vietnamese pho variations and in the aromatic base for braised dishes." },
        { label: "Malay", desc: "Essential in Malaysian laksa paste and various Nyonya (Peranakan) preparations." },
        { label: "Best Pairs", desc: "Lemongrass, kaffir lime leaf, chili, coconut milk, shrimp paste, turmeric. The aromatic backbone of Southeast Asian cuisine." },
      ]}
    ]
  },
  {
    id: "lemon_myrtle", name: "Lemon Myrtle", type: "spice", tagline: "Australia's Lemon of the Forest",
    color: "#365314", accent: "#BEF264",
    gradient: "linear-gradient(160deg, #142508 0%, #365314 40%, #4d7c0f 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Citral Content", desc: "Contains 90-98% citral — the highest of any plant. Citral has powerful antimicrobial, antifungal, and antioxidant properties." },
        { label: "Antimicrobial", desc: "Studies show lemon myrtle oil is more effective than tea tree oil against Staphylococcus aureus and many pathogenic bacteria." },
        { label: "Immune Boosting", desc: "High in folate, zinc, calcium, and magnesium. Antioxidant compounds support immune function and cellular repair." },
        { label: "Antifungal", desc: "Highly effective against Candida species — lemon myrtle oil used for oral thrush, skin fungal infections, and gut candida overgrowth." },
        { label: "Anti-inflammatory", desc: "Citral reduces inflammatory markers. Traditional Aboriginal medicine uses leaf tea for pain, fever, and inflammatory conditions." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Colds & Flu", desc: "Lemon myrtle tea (1 tsp dried leaf in hot water) at first sign of illness. The citral content kills viruses and bacteria simultaneously." },
        { label: "Fungal Infections", desc: "Diluted lemon myrtle oil (2% in carrier oil) applied topically for ringworm, athlete's foot, and nail fungus. Do not use undiluted — highly concentrated." },
        { label: "Oral Health", desc: "Lemon myrtle mouth rinse (few drops oil in water) kills oral bacteria more effectively than many commercial mouthwashes." },
        { label: "Skin Infections", desc: "Antibacterial properties make it effective for acne, infected cuts, and impetigo. Dilute before applying to skin." },
        { label: "Digestive Calm", desc: "Lemon myrtle leaf tea settles upset stomach, reduces nausea, and relieves bloating. Safe and pleasant-tasting for regular use." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Dried Leaves", desc: "Most available form outside Australia. Grind to powder for cooking. Flavour is more intense than lemon — use sparingly at first." },
        { label: "Fresh Leaves", desc: "Found in Australia and specialty stores. Chiffonade or bruise to use in salads, fish wraps, and tea." },
        { label: "Tea", desc: "Steep 1-2 tsp dried leaf in hot (not boiling) water for 5 minutes. Boiling water can make it bitter. Naturally sweet, no sweetener needed." },
        { label: "Spice Rub", desc: "Ground lemon myrtle with salt and pepper as a crust for salmon, chicken, and lamb. The citral blooms beautifully with heat." },
        { label: "Baking", desc: "Substitute for lemon zest in shortbread, ice cream, and tarts. Use about half the quantity — it's significantly more intense." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Australian Cuisine", desc: "The signature Australian native spice — used in bush tucker, modern Australian fine dining, and increasingly in commercial food products." },
        { label: "Seafood", desc: "Outstanding with fish and prawns. Lemon myrtle-crusted barramundi is a signature Australian restaurant dish." },
        { label: "Dairy", desc: "Infused into cream, ice cream, and yogurt. Lemon myrtle panna cotta is a classic modern Australian dessert." },
        { label: "Beverages", desc: "Used in gin production, herbal teas, and cocktails. Australian craft distillers use lemon myrtle as a botanical." },
        { label: "Best Pairs", desc: "Macadamia, wattleseed, barramundi, coconut, cream, honey. Best used as a direct lemon replacement with more complexity." },
      ]}
    ]
  },
  {
    id: "sichuan_pepper", name: "Sichuan Pepper", type: "spice", tagline: "The Numbing Spice",
    color: "#7C2D12", accent: "#FCA5A5",
    gradient: "linear-gradient(160deg, #3d0f02 0%, #7C2D12 40%, #b91c1c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Hydroxy-alpha-sanshool", desc: "Unique compound that causes tingling numbness by activating specific nerve receptors. Has documented analgesic and anti-inflammatory effects." },
        { label: "Digestive Aid", desc: "Stimulates digestive juices and gastric acid secretion. Traditional Chinese medicine uses it for chronic diarrhea, dyspepsia, and poor appetite." },
        { label: "Antimicrobial", desc: "Essential oil active against a wide range of bacteria, fungi, and even some antibiotic-resistant strains." },
        { label: "Pain Relief", desc: "Sanshool compounds numb pain receptors — used topically in Chinese medicine for toothache, joint pain, and neuropathic conditions." },
        { label: "Antioxidant", desc: "Rich in limonene, linalool, and terpinen-4-ol — antioxidants that protect cells from oxidative damage and support liver function." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Toothache Relief", desc: "Place a few ground Sichuan pepper in the cavity or rub oil on the gum — the sanshool numbness provides immediate pain relief. Traditional Chinese dental remedy." },
        { label: "Nausea", desc: "1/2 tsp ground in warm water or tea settles nausea. Traditional Chinese medicine uses it for stomach cold, vomiting, and morning sickness." },
        { label: "Digestive Issues", desc: "Sichuan pepper tea relieves diarrhea, abdominal cramping, and nausea. The numbing effect calms intestinal spasms." },
        { label: "Joint Pain (Topical)", desc: "Infuse in carrier oil for 2 weeks and apply to arthritic joints. The sanshool provides localised numbing and anti-inflammatory effect." },
        { label: "Appetite Stimulant", desc: "Small amounts before meals stimulate gastric acid and digestive enzyme production — helpful for poor appetite and sluggish digestion." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Toast Before Use", desc: "Always dry-toast in a pan for 1-2 minutes before grinding. This drives off the lemony volatile oils and deepens the warm, spicy complexity." },
        { label: "Grind Fresh", desc: "Grind only what you need — ground Sichuan pepper loses its tingling effect within days. Buy whole and use a dedicated pepper mill." },
        { label: "Ma La", desc: "The famous Sichuan 'ma la' (numbing-hot) is created by combining Sichuan pepper with fresh chilies. The numbness amplifies chili heat perception." },
        { label: "Oil", desc: "Infuse toasted, cracked Sichuan pepper in hot neutral oil — the resulting Sichuan chili oil is a fundamental condiment in Chinese cooking." },
        { label: "Five Spice", desc: "One of the five components of Chinese five-spice powder. Provides the unique tingling note alongside cassia, star anise, clove, and fennel." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Sichuan Cuisine", desc: "Inseparable from Sichuan cooking — in mapo tofu, dan dan noodles, hot pot, and all ma la preparations." },
        { label: "Five Spice", desc: "One of five components in Chinese five-spice powder. Used in red-braised pork, Peking duck, and char siu." },
        { label: "Japanese Sansho", desc: "Japanese sansho is the same species — used to season grilled eel (unagi), as a table condiment, and in yakitori preparations." },
        { label: "Tibetan & Nepalese", desc: "Used extensively in Tibet and Nepal as the primary peppery spice, often with yak meat and thukpa noodle soup." },
        { label: "Best Pairs", desc: "Chili, ginger, soy, pork, chicken, tofu, cucumber. Any Sichuan preparation benefits from its unique numbing complexity." },
      ]}
    ]
  },
  {
    id: "ajwain", name: "Ajwain", type: "spice", tagline: "The Digestive Seed",
    color: "#713F12", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #3d2000 0%, #713F12 40%, #92400e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Thymol", desc: "Dominant compound thymol is a powerful antiseptic, antifungal, and antispasmodic. More concentrated than thyme — a potent natural medicine." },
        { label: "Digestive Power", desc: "Stimulates gastric acid production and digestive enzyme secretion. The most powerful carminative in the Indian spice cabinet." },
        { label: "Antispasmodic", desc: "Thymol relaxes smooth muscle in the gut — clinically shown to relieve intestinal colic, cramps, and irritable bowel symptoms." },
        { label: "Antimicrobial", desc: "Effective against E. coli, Salmonella, Staphylococcus, and Aspergillus fungi. Traditional use for food poisoning and gut infections." },
        { label: "Respiratory", desc: "Inhaling ajwain vapour (or seeds wrapped in cloth) relieves nasal congestion, bronchitis, and asthma. Classic Indian home remedy." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Indigestion & Gas", desc: "Chew 1/2 tsp ajwain seeds with a pinch of salt and wash down with warm water after meals — instantly relieves gas, bloating, and indigestion." },
        { label: "Colic in Infants", desc: "Ajwain water (boil 1 tsp in 2 cups water, cool, strain) given to infants traditionally relieves colic and gas. Traditional across India and Pakistan." },
        { label: "Respiratory Congestion", desc: "Crush seeds, wrap in cloth, heat briefly, and inhale vapour. Alternatively drink ajwain tea to clear bronchial mucus and ease asthma." },
        { label: "Toothache", desc: "Oil of thymol is a dental anesthetic — crush seeds and hold in mouth or apply directly to affected tooth for immediate pain relief." },
        { label: "Acidity & Ulcers", desc: "Ajwain water reduces excess stomach acid. 1 tsp seeds boiled in water, cooled, and drunk before meals helps prevent reflux and ulcer flares." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Thymol makes ajwain smell intensely like thyme but with added bitterness. Taste raw first — it's much stronger than expected." },
        { label: "Toast Lightly", desc: "Toast in a dry pan for 30-60 seconds only. Over-toasting destroys the thymol and makes it bitter. You want to just awaken the oils." },
        { label: "Tadka", desc: "Add to hot ghee for tadka — the seeds pop and bloom in seconds. Use in lentils, flatbreads, and vegetable dishes." },
        { label: "Paratha", desc: "Classic use in ajwain paratha — mix directly into the dough. The thymol infuses the entire bread and aids digestion of wheat." },
        { label: "Small Quantities", desc: "Use sparingly — 1/4 tsp is usually enough for a dish. Its intensity can overpower if used too generously." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Indian Breads", desc: "Ajwain paratha, mathri (fried crackers), puri, and pakoras all use ajwain for flavour and digestive benefit." },
        { label: "Dal", desc: "Added to tadka for dal — the classic North Indian finish. Also used in sambar powder blends in South Indian cooking." },
        { label: "Snacks", desc: "Used in namkeen (savoury snacks), chakli, and Indian mixture. Its intensity makes snacks more complex and interesting." },
        { label: "Fish", desc: "Popular in North Indian and Bengali fish preparations — pan-fried fish with ajwain is a classic quick dish." },
        { label: "Best Pairs", desc: "Cumin, coriander, ginger, garlic, potato, lentils, wheat dough, fish. An assertive spice that needs balancing partners." },
      ]}
    ]
  },
  {
    id: "celery_seed", name: "Celery Seed", type: "spice", tagline: "The Concentrated Celery",
    color: "#365314", accent: "#BEF264",
    gradient: "linear-gradient(160deg, #1a3a06 0%, #365314 40%, #4a7a1c 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Phthalides", desc: "Unique compounds 3nB (3-n-butylphthalide) and sedanolide relax blood vessel walls, reducing blood pressure and improving circulation." },
        { label: "Anti-gout", desc: "Promotes uric acid excretion through kidneys — clinically shown to reduce gout attacks. Traditional remedy for gout across Europe and Asia." },
        { label: "Anti-inflammatory", desc: "Luteolin and apigenin are potent anti-inflammatory flavonoids — reduce inflammatory markers associated with arthritis and metabolic disease." },
        { label: "Diuretic", desc: "Natural diuretic that reduces water retention and edema. Used in traditional medicine for urinary tract health and kidney stones." },
        { label: "Liver Support", desc: "Sedanolide supports liver detoxification pathways and has been shown to reduce liver damage markers in animal studies." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "High Blood Pressure", desc: "4-8 celery seed capsules (or 1/2 tsp seeds daily in food) shown in small trials to reduce systolic blood pressure. Traditional Chinese hypertension remedy." },
        { label: "Gout Attacks", desc: "Celery seed extract (capsule or tea) taken daily reduces frequency and severity of gout attacks by promoting uric acid clearance." },
        { label: "Arthritis Pain", desc: "Anti-inflammatory luteolin content makes celery seed effective for osteoarthritis and rheumatoid arthritis — use as tea or supplement." },
        { label: "Urinary Tract Infections", desc: "Natural diuretic and antimicrobial properties help flush bacteria from the urinary tract. Celery seed tea used preventively for recurrent UTIs." },
        { label: "Water Retention", desc: "Celery seed tea relieves bloating from water retention during menstruation and in conditions like mild edema." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Whole Seeds", desc: "Tiny, brown seeds with very concentrated celery flavour. Add directly to brines, salad dressings, and spice rubs without grinding." },
        { label: "Ground", desc: "Ground celery seed intensifies the flavour significantly. Use sparingly in seasoning blends — a little goes a long way." },
        { label: "Celery Salt", desc: "Mix 2 parts fine sea salt with 1 part ground celery seed. The classic condiment for Bloody Mary, hot dogs, and coleslaw." },
        { label: "Pickling", desc: "Add whole seeds to cucumber pickles, coleslaw, and brined vegetables. Seeds add concentrated celery flavour without the water content." },
        { label: "Cold Salads", desc: "Ground celery seed in potato salad, coleslaw, and pasta salad is a traditional American technique for background depth." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "American", desc: "Classic in American BBQ spice rubs, Buffalo wing sauce, coleslaw, and potato salad. Essential ingredient in Old Bay seasoning." },
        { label: "Bloody Mary", desc: "Celery salt (ground celery seed and salt) is the rim seasoning for Bloody Mary. Complements the tomato and vodka perfectly." },
        { label: "Chicago Hot Dog", desc: "Celery salt is one of the seven official Chicago-style hot dog toppings — a beloved city tradition." },
        { label: "Old Bay", desc: "Old Bay seasoning (crab boil and seafood spice blend) relies heavily on celery seed for its characteristic savoury depth." },
        { label: "Best Pairs", desc: "Tomato, mustard, vinegar, crab, shrimp, potato, egg. Any dish where celery flavour is wanted without celery's water content." },
      ]}
    ]
  },
  {
    id: "mastic", name: "Mastic", type: "spice", tagline: "The Tears of Chios",
    color: "#4a5240", accent: "#BEF264",
    gradient: "linear-gradient(160deg, #252b20 0%, #4a5240 40%, #606b54 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "H. Pylori", desc: "Clinical trials show mastic gum eliminates H. pylori bacteria from the gut. More effective than antibiotics in some studies for this stomach ulcer cause." },
        { label: "Ulcer Healing", desc: "Chewing mastic daily reduces gastric ulcer symptoms and promotes healing of the stomach lining. Traditional Greek remedy for millennia." },
        { label: "Antifungal", desc: "Mastic oil is highly effective against Candida albicans. Used to treat oral thrush and gut candida overgrowth." },
        { label: "Cholesterol", desc: "Two weeks of mastic supplementation shown to significantly reduce total cholesterol, LDL, and liver enzymes in clinical trials." },
        { label: "Anti-cancer", desc: "Farnesol and linalool in mastic shown to inhibit cancer cell growth and induce apoptosis in various cancer cell lines." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Stomach Ulcers", desc: "Chew 1g mastic gum (resin tears) daily on empty stomach for 2 weeks. Clinical evidence supports significant improvement in ulcer symptoms and H. pylori clearance." },
        { label: "Oral Health", desc: "Chew mastic gum 20 minutes daily — it kills oral bacteria, reduces plaque, and strengthens gums. Natural predecessor to modern chewing gum." },
        { label: "Digestive Healing", desc: "Mastic tea or capsules for IBS, Crohn's disease, and inflammatory bowel conditions. Anti-inflammatory action soothes the gut lining." },
        { label: "Cholesterol Reduction", desc: "5g mastic powder daily for 8 weeks shown to significantly reduce total and LDL cholesterol without side effects." },
        { label: "Candida Overgrowth", desc: "Mastic oil capsules or strong mastic tea used as a natural antifungal for gut candida and recurrent oral thrush." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "What It Is", desc: "Crystallised resin from the mastic tree (Pistacia lentiscus) grown on the Greek island of Chios for over 2,500 years." },
        { label: "Culinary Form", desc: "Small translucent tears of resin. Freeze before grinding — mastic is sticky and will gum up a grinder at room temperature." },
        { label: "Bread & Pastry", desc: "Ground mastic added to tsoureki (Greek Easter bread), baklava, and ice cream. Its piney, slightly sweet flavour is distinctive." },
        { label: "Liqueur", desc: "The base of Mastika and Chios Mastiha liqueur. Added to some ouzo variations and Turkish raki." },
        { label: "Storage", desc: "Store resin tears at room temperature in a sealed jar indefinitely. Freeze if you need to grind them." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Greek", desc: "Used in traditional Greek ice cream (kaimaki), Turkish delight (loukoum), tsoureki Easter bread, and as chewing gum." },
        { label: "Turkish", desc: "Used in Turkish dondurma (stretchy ice cream), some börek pastries, and as a gum chewed after meals for digestion and freshness." },
        { label: "Middle Eastern", desc: "Found in some Palestinian muhallabia (milk pudding), Lebanese mahlabiyya, and Iraqi sweets." },
        { label: "Liqueurs", desc: "The defining ingredient of Mastiha liqueur from Chios — crystal clear with distinctive piney, slightly sweet resinous character." },
        { label: "Best Pairs", desc: "Mahleb, rose water, orange blossom, almond, cream, honey. Almost exclusively used in sweet and dessert contexts." },
      ]}
    ]
  },
  {
    id: "juniper", name: "Juniper Berry", type: "spice", tagline: "The Gin Berry",
    color: "#1e3a5f", accent: "#93C5FD",
    gradient: "linear-gradient(160deg, #0f1f38 0%, #1e3a5f 40%, #2d5488 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Alpha-Pinene", desc: "Major compound alpha-pinene is a bronchodilator, anti-inflammatory, and antimicrobial terpene with documented clinical benefits." },
        { label: "Diuretic", desc: "One of the strongest natural diuretics — increases urine flow and kidney filtration rate. Traditional remedy for water retention and urinary tract health." },
        { label: "Antimicrobial", desc: "Essential oil effective against a wide range of bacteria, fungi, and viruses. Traditional use for gut infections, skin conditions, and wound treatment." },
        { label: "Blood Sugar", desc: "Studies show juniper compounds improve insulin sensitivity and reduce blood glucose levels — traditional European diabetes remedy." },
        { label: "Antioxidant", desc: "Very high in polyphenol antioxidants — among the highest of any commonly used spice. Protective against oxidative cellular damage." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Urinary Tract Health", desc: "Juniper berry tea (1 tsp crushed berries steeped 15 min) as a diuretic for UTI prevention, kidney stones, and urinary retention. Do not use with kidney disease." },
        { label: "Joint Pain", desc: "Juniper berry oil diluted and applied topically to arthritic joints — anti-inflammatory alpha-pinene reduces swelling and pain." },
        { label: "Digestive Bitters", desc: "Chew a few berries before meals as a digestive bitter to stimulate gastric acid and enzyme production. Traditional European pre-meal tonic." },
        { label: "Respiratory", desc: "Steam inhalation with juniper oil relieves bronchitis, sinus congestion, and respiratory infections. Alpha-pinene is a natural bronchodilator." },
        { label: "Blood Sugar Management", desc: "Regular use of juniper berry tea (within safe limits) may support blood sugar management alongside conventional treatment." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Crushing", desc: "Always crush or bruise berries before use — the woody outer shell locks in the flavour compounds. Use a mortar and pestle or heavy knife." },
        { label: "Game Meats", desc: "The classic culinary use — crushed juniper in marinades and rubs for venison, wild boar, duck, and other game. Cuts through strong gamey flavours." },
        { label: "Sauerkraut", desc: "A few crushed berries added to sauerkraut or braised cabbage add a piney, gin-like aromatic complexity." },
        { label: "Gin Botanicals", desc: "The defining botanical of gin — legally required in most gin definitions. Provides the characteristic piney, citrus-resinous flavour." },
        { label: "Quantity", desc: "Use sparingly — 3-5 berries per dish is usually sufficient. Too many makes the dish piney and medicinal in an unpleasant way." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Game Meats", desc: "The essential pairing for venison, wild boar, rabbit, and duck. Juniper-marinated game is a Northern European hunting tradition." },
        { label: "Gin", desc: "The defining botanical of gin. The entire gin cocktail tradition — from G&T to Negroni to Martini — exists because of juniper." },
        { label: "Scandinavian", desc: "Used in Scandinavian cooking with reindeer, salmon, and in aquavit. Traditional Nordic spice for preserved and cured foods." },
        { label: "German", desc: "Featured in German sauerkraut, sauerbraten, and some venison preparations alongside caraway." },
        { label: "Best Pairs", desc: "Venison, duck, lamb, caraway, thyme, bay, orange, gin. Any preparation where piney, resinous, slightly citrus notes work." },
      ]}
    ]
  },
  {
    id: "grains_of_selim", name: "Grains of Selim", type: "spice", tagline: "Ethiopian Pepper of Africa",
    color: "#1C1917", accent: "#A8A29E",
    gradient: "linear-gradient(160deg, #0c0a09 0%, #1C1917 40%, #292524 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Linalool", desc: "Major compound linalool has sedative, anxiolytic, and antimicrobial properties. The same compound that makes lavender calming." },
        { label: "Traditional Medicine", desc: "Used extensively in West African traditional medicine for chest infections, rheumatism, dysentery, skin conditions, and as a postpartum tonic." },
        { label: "Antimicrobial", desc: "Essential oil active against bacteria, fungi, and parasites. Traditional use for gut infections and as a food preservative in West Africa." },
        { label: "Anti-inflammatory", desc: "Compounds reduce prostaglandin production — anti-inflammatory effect used in traditional medicine for arthritis and chest inflammation." },
        { label: "Bronchial", desc: "Smoke from the pods used in traditional West African medicine for bronchitis and respiratory infections — the linalool opens airways." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Chest Infections", desc: "Grains of Selim bark decoction (boil pod husks in water 20 min) used across West Africa for bronchitis, chest colds, and respiratory inflammation." },
        { label: "Postpartum Recovery", desc: "Traditional use across sub-Saharan Africa in soups and tonics for postpartum recovery, galactagogue (milk production), and uterine health." },
        { label: "Rheumatism", desc: "Bark and seed decoction applied topically and taken internally for joint pain and rheumatic conditions in West African traditional medicine." },
        { label: "Dysentery & Diarrhea", desc: "Strong decoction of grains and bark taken for diarrhea and dysentery — antimicrobial and astringent compounds stop gut infections." },
        { label: "Skin Conditions", desc: "Grains of Selim used topically in West African medicine for skin inflammation, rashes, and as a wound antiseptic." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Farrimond's Note", desc: "Musky, resinous, lightly bitter flavour with camphor undertones. Unlike any other spice — not easily substituted." },
        { label: "Whole Pods", desc: "Available as whole dried pods. Extract the seeds from inside — both pod husk and seeds are used in West African cooking." },
        { label: "Smoked Application", desc: "Traditional use involves smoking the pods to flavour soups and stews. The smoke carries resinous compounds into the food." },
        { label: "Suya", desc: "Can be ground and added to West African suya spice rub alongside grains of paradise, ginger, and paprika." },
        { label: "Soup Base", desc: "Drop whole pods into West African soups and stews at the beginning of cooking. Remove before serving — the flavour infuses over hours." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "West Africa", desc: "Used across Ghana, Nigeria, Senegal, Cameroon, and the broader West African region in soups, stews, and rice dishes." },
        { label: "Ethiopian Coffee", desc: "Added to Ethiopian coffee ceremony — pods are roasted with the coffee beans or added to the pot during brewing." },
        { label: "Cameroon", desc: "In Cameroonian cooking (kankan) it is a foundational spice in peppersoup and various traditional preparations." },
        { label: "Spice Blends", desc: "Included in some West African spice blends alongside selim pepper, ginger, and other indigenous spices." },
        { label: "Best Pairs", desc: "Grains of paradise, ginger, fish, chicken, goat, plantain. Belongs to the West African aromatic tradition." },
      ]}
    ]
  },

  {
    id: "chamomile", name: "Chamomile", type: "herb", tagline: "The Calm Flower",
    color: "#854d0e", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #5c2700 0%, #854d0e 40%, #b45309 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Apigenin", desc: "Key compound apigenin binds to GABA receptors in the brain — the same pathway as benzodiazepines, producing calm without dependency." },
        { label: "Sleep Support", desc: "Clinical trials show chamomile extract significantly improves sleep quality, reduces time to fall asleep, and decreases nighttime waking." },
        { label: "Anti-inflammatory", desc: "Alpha-bisabolol and chamazulene have powerful anti-inflammatory and wound-healing properties — used topically and internally." },
        { label: "Digestive Soothing", desc: "Relaxes smooth muscle in the gut — relieves IBS, intestinal spasms, infantile colic, and inflammatory bowel conditions." },
        { label: "Immune Support", desc: "Flavonoids and terpenoids boost immune function. Clinical study showed chamomile tea drinkers had increased hippurate levels — a marker of immune activity." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Insomnia & Anxiety", desc: "Drink one strong cup (2 tsp dried flowers, steep 10 min covered) 30-45 minutes before bed. Do nightly for cumulative calming effect on the nervous system." },
        { label: "IBS & Gut Spasms", desc: "Chamomile tea after meals relieves intestinal cramping, spasms, diarrhea, and gas. Safe for daily use including during pregnancy for nausea." },
        { label: "Infant Colic", desc: "Weak chamomile tea given to colicky infants has clinical evidence for reducing crying and distress. Safe under 6 months in small amounts." },
        { label: "Wound Healing", desc: "Strong chamomile tea used as a wash or compress for slow-healing wounds, eczema, rashes, and inflammatory skin conditions." },
        { label: "Menstrual Cramps", desc: "Chamomile significantly reduces prostaglandin production — drink strong tea during the first days of menstruation for cramp relief." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Tea", desc: "2 tsp dried flowers per cup. Steep covered for 10 minutes — covering prevents the volatile oils from escaping with the steam." },
        { label: "Quality", desc: "German chamomile (Matricaria recutita) is more potent than Roman chamomile. Look for whole dried flowers, not dust." },
        { label: "Timing", desc: "For sleep, drink 30-45 minutes before bed. For digestion, drink 20 minutes after meals. For anxiety, drink 2-3 cups throughout the day." },
        { label: "Topical", desc: "Brew very strong tea, cool, and apply as a compress for skin conditions, conjunctivitis (eye wash), and wound healing." },
        { label: "Culinary", desc: "Used in chamomile-infused honey, shortbread, panna cotta, and herbal vinaigrettes. Gentle floral flavour pairs with lemon and vanilla." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Herbal Tea", desc: "The world's most consumed herbal tea — a near-universal traditional remedy from Europe to Asia and the Americas." },
        { label: "Pastry", desc: "Chamomile-infused cream, honey, and syrup used in modern pastry. Pairs beautifully with lemon, honey, and vanilla." },
        { label: "German Tradition", desc: "Kamillentee is a beloved German home remedy — drunk for everything from colds to stomach aches to sleeplessness." },
        { label: "Honey Pairing", desc: "Chamomile honey is one of the world's finest infused honeys — deeply aromatic, golden, and naturally sedative." },
        { label: "Best Pairs", desc: "Lemon, honey, vanilla, lavender, mint, apple. A universal floral herb that complements sweet and citrus flavours." },
      ]}
    ]
  },
  {
    id: "mullein", name: "Mullein", type: "herb", tagline: "The Lung Herb",
    color: "#4a5c2d", accent: "#BEF264",
    gradient: "linear-gradient(160deg, #22300f 0%, #4a5c2d 40%, #60782e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Expectorant", desc: "Saponins loosen mucus in the respiratory tract — clinically the most effective herbal expectorant for clearing bronchial congestion." },
        { label: "Antiviral", desc: "Verbascoside (acteoside) shown to inhibit influenza virus, herpes simplex, and other respiratory viruses." },
        { label: "Anti-inflammatory", desc: "Mucilage and saponins coat and soothe inflamed mucous membranes in the respiratory tract, throat, and gut." },
        { label: "Antibacterial", desc: "Compounds active against Staphylococcus aureus, Klebsiella pneumoniae, and Mycobacterium tuberculosis in laboratory studies." },
        { label: "Ear Infection", desc: "Mullein flower oil (flowers infused in olive oil) has clinical evidence for relieving ear pain from otitis media — sometimes outperforming antibiotics for pain." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Bronchitis & Chest Colds", desc: "Strong mullein tea (2 tsp dried leaf per cup, steep 15 min, strain well) 3x daily for chest infections, bronchitis, and productive coughs." },
        { label: "Asthma Support", desc: "Mullein leaf tea or tincture reduces bronchial inflammation and opens airways — used alongside conventional asthma treatment, not as replacement." },
        { label: "Ear Infections", desc: "Warm mullein flower oil (2-3 drops in ear canal) relieves ear infection pain. The anti-inflammatory and antimicrobial action soothes and heals." },
        { label: "Dry Cough & Sore Throat", desc: "Mullein tea with honey soothes dry, irritating coughs and throat inflammation. The mucilage coats and protects irritated tissue." },
        { label: "Whooping Cough", desc: "Traditional remedy for whooping cough and spasmodic coughs in children. The antispasmodic action reduces coughing fits frequency." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Strain Carefully", desc: "Always strain mullein tea through a fine cloth — the tiny leaf hairs can irritate the throat if not removed completely." },
        { label: "Leaf Tea", desc: "2 tsp dried leaves per cup. Steep 15 minutes. Strain through coffee filter or fine cloth. Add honey to enhance the soothing effect." },
        { label: "Flower Oil", desc: "Pack fresh flowers into a jar, cover with olive oil, infuse 4-6 weeks in sunlight. Strain and use for ear infections and topical inflammation." },
        { label: "Tincture", desc: "Dried leaf tincture (in alcohol) is more concentrated — 3-5 ml up to 3 times daily. More practical than repeated tea brewing." },
        { label: "Smoking", desc: "Traditional herbal smoking remedy for asthma — dried mullein leaves smoked in a pipe to deliver active compounds directly to lungs." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Medicinal Only", desc: "Mullein is used almost exclusively as a medicinal herb, not in culinary contexts. Its primary application is respiratory medicine." },
        { label: "Tea Blends", desc: "Added to respiratory herbal tea blends alongside thyme, licorice root, and ginger for comprehensive bronchial support." },
        { label: "Honey Combination", desc: "Always combine mullein tea with raw honey — the honey adds antibacterial activity and enhances the soothing effect on throat tissue." },
        { label: "Tincture Forms", desc: "Available as liquid extract or capsule in health stores. Look for products standardizing verbascoside content for reliable potency." },
        { label: "Best Pairs", desc: "Thyme, licorice root, ginger, honey, elderberry. Used in respiratory herb blends and traditional herbal apothecary traditions." },
      ]}
    ]
  },
  {
    id: "valerian", name: "Valerian", type: "herb", tagline: "Nature's Valium",
    color: "#5b21b6", accent: "#C4B5FD",
    gradient: "linear-gradient(160deg, #2e1065 0%, #5b21b6 40%, #7c3aed 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "GABA Enhancement", desc: "Valerenic acid inhibits the enzyme that breaks down GABA in the brain — increasing calming neurotransmitter activity without causing dependency." },
        { label: "Sleep Quality", desc: "Multiple meta-analyses confirm valerian root reduces time to fall asleep and improves sleep quality, particularly in menopausal women and the elderly." },
        { label: "Anxiety Reduction", desc: "Valerenic acid acts on the same receptor as anti-anxiety drugs but without the addiction risk — clinical evidence for generalised anxiety disorder." },
        { label: "Antispasmodic", desc: "Relaxes smooth muscle — effective for menstrual cramps, IBS, intestinal colic, and muscle tension headaches." },
        { label: "Blood Pressure", desc: "Actepotoside and other compounds reduce blood pressure through mild vasodilation. Traditional European remedy for hypertensive anxiety." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Insomnia", desc: "600mg valerian root extract 1 hour before bed. Results improve over 2-4 weeks of consistent use — not a quick-fix like sedatives but without addiction risk." },
        { label: "Anxiety & Nervous Tension", desc: "120-200mg standardised extract up to 3x daily for generalised anxiety. Takes 2-4 weeks for full effect. Do not combine with prescription sedatives." },
        { label: "Menstrual Cramps", desc: "Valerian tincture or capsules significantly reduce menstrual pain in clinical trials — comparable to ibuprofen in some studies, with fewer side effects." },
        { label: "ADHD Support", desc: "Some evidence that valerian + lemon balm combination reduces ADHD symptoms in children, particularly hyperactivity and impulsivity." },
        { label: "Menopausal Sleep", desc: "Most evidence for valerian comes from menopausal women — 530mg twice daily shown to significantly reduce hot flash frequency alongside improved sleep." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Smell Warning", desc: "Valerian root smells strongly of dirty socks — this is normal. The smell is from isovaleric acid produced during the drying process." },
        { label: "Tea", desc: "1 tsp dried root per cup, steep 10-15 min. Very unpleasant taste — mask with peppermint, passionflower, or honey. Capsules are more practical." },
        { label: "Capsules", desc: "Most practical form — 300-600mg standardised root extract (standardised to 0.8% valerenic acid). Take 30-60 minutes before sleep." },
        { label: "Tincture", desc: "Tincture in alcohol/water — 3-5ml of 1:5 tincture up to 3x daily. Alcohol base improves extraction of active compounds." },
        { label: "Consistency", desc: "Unlike pharmaceutical sedatives, valerian requires 2-4 weeks of daily use before maximum benefit is felt. Do not expect immediate results." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Medicinal Only", desc: "Valerian is exclusively a medicinal herb. Its strong, unpleasant smell and taste make culinary use impractical." },
        { label: "Supplement Forms", desc: "Available as capsule, tincture, standardised extract, and tea. Capsules are most practical for consistent dosing and compliance." },
        { label: "Combination Formulas", desc: "Often combined with passionflower, lemon balm, hops, and chamomile in sleep support formulas for synergistic calming effect." },
        { label: "Safety Note", desc: "Safe for up to 4-6 weeks of continuous use. Take a 2-week break before resuming. Avoid alcohol. Do not use with prescription sedatives or anti-anxiety medication." },
        { label: "Best Pairs", desc: "Passionflower, lemon balm, hops, chamomile — other nervine herbs that work synergistically for sleep and anxiety support." },
      ]}
    ]
  },
  {
    id: "red_clover", name: "Red Clover", type: "herb", tagline: "The Menopausal Herb",
    color: "#9d174d", accent: "#F9A8D4",
    gradient: "linear-gradient(160deg, #5b0729 0%, #9d174d 40%, #be185d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Isoflavones", desc: "Rich in formononetin, biochanin A, daidzein, and genistein — phytoestrogens that bind estrogen receptors and modulate hormonal activity." },
        { label: "Menopause Symptoms", desc: "Multiple clinical trials show red clover isoflavones significantly reduce hot flashes, night sweats, and other menopausal symptoms." },
        { label: "Bone Density", desc: "Phytoestrogenic action slows bone loss — clinical evidence for reducing osteoporosis risk in postmenopausal women." },
        { label: "Cardiovascular", desc: "Isoflavones improve arterial elasticity and blood flow. Studies show reduced LDL cholesterol and improved HDL in postmenopausal women." },
        { label: "Blood Thinning", desc: "Coumarin compounds thin blood and improve circulation. Traditional remedy for thrombotic conditions and poor peripheral circulation." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Menopausal Hot Flashes", desc: "40-160mg isoflavone extract daily for 8-12 weeks — clinical evidence shows significant reduction in hot flash frequency and severity." },
        { label: "Skin & Blood Purifying", desc: "Traditional use as a blood purifier and skin cleanser — red clover tea used for eczema, psoriasis, and inflammatory skin conditions." },
        { label: "Bone Protection", desc: "Post-menopausal women: isoflavone supplements alongside calcium and vitamin D for bone density maintenance and osteoporosis prevention." },
        { label: "Respiratory", desc: "Red clover tea traditionally used for whooping cough, bronchitis, and as an expectorant for thick mucus." },
        { label: "Topical Wound Healing", desc: "Strong red clover tea as a wash for slow-healing wounds, skin infections, and inflammatory skin conditions like eczema and psoriasis." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Tea", desc: "1-2 tsp dried blossoms per cup, steep 15 minutes. Mildly sweet, pleasant taste. Drink 2-3 cups daily for medicinal effect." },
        { label: "Tincture", desc: "2-4ml of 1:5 tincture 3x daily. The alcohol-based extraction concentrates the isoflavones more effectively than water tea." },
        { label: "Standardised Extract", desc: "Most clinical trials used standardised capsules — 40-160mg isoflavone content. Look for products specifying isoflavone percentage." },
        { label: "Caution", desc: "Avoid if estrogen-sensitive cancer risk (breast, uterine, ovarian) — the phytoestrogenic activity could theoretically promote growth. Consult a doctor." },
        { label: "Blood Thinners", desc: "Do not use with anticoagulant medications (warfarin) — the coumarin content may enhance blood-thinning effect dangerously." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Edible Flowers", desc: "Red clover flowers are edible — add to salads, garnish dishes, and use in salad dressings for mild floral flavour and colour." },
        { label: "Herbal Tea", desc: "The primary culinary use — as a pleasant-tasting herbal tea. Naturally slightly sweet, no added sweetener needed." },
        { label: "Sprouts", desc: "Red clover sprouts are nutritious and mild-tasting — used in salads and sandwiches as a crunchy, mineral-rich addition." },
        { label: "Traditional Medicine", desc: "Dr. Sebi approved this herb as an alkaline blood purifier. Used in traditional herbal formulas for menopause, skin, and circulation." },
        { label: "Best Pairs", desc: "Chamomile, lavender, passionflower, sage (also contains phytoestrogens). Works well in women's health herbal tea blends." },
      ]}
    ]
  },
  {
    id: "hops", name: "Hops", type: "herb", tagline: "Beer's Bitter Sedative",
    color: "#4a5c2d", accent: "#BEF264",
    gradient: "linear-gradient(160deg, #1e2d10 0%, #4a5c2d 40%, #5c7038 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "2-Methyl-3-buten-2-ol", desc: "Hops metabolite 2-methyl-3-buten-2-ol is a central nervous system sedative — the chemical explanation for beer's relaxing effect." },
        { label: "Sleep Induction", desc: "Clinical trials show hops alone and combined with valerian significantly reduce time to fall asleep and improve sleep quality." },
        { label: "Anxiety", desc: "Hops compounds reduce cortisol levels and modulate GABA receptors — producing calm without the addiction risk of pharmaceutical options." },
        { label: "Phytoestrogenic", desc: "8-Prenylnaringenin is one of the most potent phytoestrogens found in any plant — relevant for menopausal symptom management." },
        { label: "Antibacterial", desc: "Hop acids (alpha and beta acids) are potent antibacterial agents — originally used in beer because they preserved it against bacterial spoilage." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Insomnia", desc: "Hops tincture 2ml or 300-600mg extract 1 hour before bed. Most effective in combination with valerian root for a synergistic sleep-promoting effect." },
        { label: "Anxiety & Restlessness", desc: "Hops and valerian combination taken 2-3x daily significantly reduces anxiety — shown effective for generalised anxiety without sedation during the day." },
        { label: "Menopausal Symptoms", desc: "8-Prenylnaringenin (strongest phytoestrogen known) in hops reduces hot flashes and night sweats in postmenopausal women." },
        { label: "Hop Pillow", desc: "Traditional folk remedy — dried hops flowers sewn into a pillow promote sleep. The sedative volatile compounds inhaled during sleep aid relaxation." },
        { label: "Digestive Bitters", desc: "Hops bitter acids stimulate gastric acid and digestive enzyme production — used in bitters formulas for dyspepsia and poor appetite." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Herbal Tea", desc: "1-2 tsp dried hop flowers (strobiles) per cup, steep 10 minutes. Very bitter — always blend with valerian, chamomile, or mint." },
        { label: "Tincture", desc: "Most practical form for medicinal use. 2-4ml in water 1-3x daily. Adjust timing — evening for sleep, morning/afternoon for anxiety." },
        { label: "Combination Formulas", desc: "Hops work best in combination — with valerian for sleep, with passionflower for anxiety, with chamomile for gut-related tension." },
        { label: "Pillow Stuffing", desc: "Traditional: sew dried hop flowers into a small pillow. The volatile compounds evaporate during the night, promoting sleep through inhalation." },
        { label: "Brewing", desc: "Used in beer brewing where different varieties (IPA hops vs noble hops) provide different bitterness, aroma, and flavour profiles." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Beer Brewing", desc: "The primary culinary use — hops provide bitterness to balance malt sweetness and preserve beer. Every style of beer uses hops." },
        { label: "Young Shoots", desc: "Hop shoots (first spring growth) are a delicacy in Belgium and Italy — sautéed like asparagus. Expensive and seasonal." },
        { label: "Bitters", desc: "Hop-based digestive bitters used as aperitif and digestif. Also the basis of Angostura-style cocktail bitters." },
        { label: "Herbal Tea Blends", desc: "Added to sleep tea blends — always blend with other herbs to balance the strong bitterness." },
        { label: "Best Pairs", desc: "Valerian, chamomile, passionflower, lemon balm — nervine herbs. In brewing: malt, yeast, water." },
      ]}
    ]
  },
  {
    id: "damiana", name: "Damiana", type: "herb", tagline: "The Passion Herb",
    color: "#854d0e", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #5c2700 0%, #854d0e 40%, #a16207 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Aphrodisiac", desc: "Arbutin and compounds in damiana shown to inhibit the enzyme aromatase, increasing free testosterone. Traditional aphrodisiac with some mechanistic support." },
        { label: "Nervous System", desc: "Flavonoids including apigenin bind to GABA receptors — anxiolytic and mild antidepressant effects documented in traditional use." },
        { label: "Blood Sugar", desc: "Damiana delays gastric emptying and slows glucose absorption — shown to reduce blood sugar spikes after meals in clinical research." },
        { label: "Mood Enhancement", desc: "Traditional use for depression and anxiety — the combination of mild stimulant alkaloids and anxiolytic flavonoids produces mood elevation." },
        { label: "Antimicrobial", desc: "Essential oil active against bacteria, Candida, and some parasites. Traditional use across Mexico and Central America for gut infections." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Libido & Sexual Function", desc: "Damiana tea or tincture (2-4ml 3x daily) traditionally used by both men and women for low libido, sexual dysfunction, and as a general tonic." },
        { label: "Anxiety & Depression", desc: "Mild anxiolytic and antidepressant properties — damiana tea 2-3x daily used for mild depression, nervous exhaustion, and emotional flatness." },
        { label: "Blood Sugar Management", desc: "Drink damiana tea before meals to delay glucose absorption and reduce blood sugar spikes. Used as adjunct support for type 2 diabetes." },
        { label: "Menstrual Support", desc: "Traditional use in Mexico for regulating menstrual cycles, reducing PMS, and as a mild hormone balancer for women." },
        { label: "Urinary Health", desc: "Mild diuretic and antimicrobial properties used for urinary tract infections, cystitis, and urinary incontinence in traditional medicine." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Tea", desc: "1-2 tsp dried leaf per cup, steep 10 minutes. Pleasant flavour — slightly bitter and aromatic with a warm, subtle sweetness." },
        { label: "Tincture", desc: "2-4ml of tincture 3x daily. The most effective form for medicinal use — alcohol extracts the active flavonoids and alkaloids more completely." },
        { label: "Damiana Liqueur", desc: "Traditional Mexican liqueur made from damiana infused in alcohol. The base spirit in some traditional Margarita recipes." },
        { label: "Smoking", desc: "Traditionally smoked in Mexico as a mild recreational herb — mild and aromatic with relaxing properties." },
        { label: "Dosage", desc: "Start with small doses and increase gradually. The caffeine-like stimulant alkaloids can cause restlessness in sensitive individuals." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Mexican Tradition", desc: "Native to Mexico, Central America, and Caribbean. Used in traditional Mexican medicine and as a flavouring for liqueurs." },
        { label: "Damiana Liqueur", desc: "The traditional Damiana liqueur in its distinctive bottle shaped like the Aztec goddess is used in original Mexican Margarita recipes." },
        { label: "Herbal Tea", desc: "Pleasant-tasting tea used in Mexican folk medicine. Good hot or cold with honey and lime." },
        { label: "Blends", desc: "Used in aphrodisiac herbal tea blends alongside maca, ashwagandha, and tribulus for comprehensive male and female tonic effects." },
        { label: "Best Pairs", desc: "Maca, ashwagandha, ginseng, nettle seed — adaptogens and tonics that work synergistically for energy and vitality support." },
      ]}
    ]
  },
  {
    id: "black_walnut", name: "Black Walnut Hull", type: "herb", tagline: "The Parasite Cleanser",
    color: "#1C1917", accent: "#A8A29E",
    gradient: "linear-gradient(160deg, #0a0908 0%, #1C1917 40%, #292524 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Juglone", desc: "Primary compound juglone is a potent antimicrobial and antiparasitic agent. Inhibits fungi, bacteria, and intestinal parasites more effectively than many pharmaceutical antiparasitics." },
        { label: "Antifungal", desc: "Highly effective against Candida albicans and many other fungal species. Used for systemic fungal overgrowth alongside other antifungals." },
        { label: "Antiparasitic", desc: "Traditional use for intestinal parasites (worms, giardia, amoeba). Juglone disrupts parasite metabolism — shown effective in laboratory studies." },
        { label: "Omega-3 Fats", desc: "Green hull is rich in essential fatty acids and ellagic acid — anti-cancer, anti-inflammatory polyphenol with documented health benefits." },
        { label: "Iodine", desc: "Naturally high in iodine — supports thyroid function. Dr. Sebi recommended for thyroid support and overall metabolism." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Intestinal Parasites", desc: "Black walnut hull tincture (1-3ml 3x daily before meals) used as part of a parasite cleanse protocol alongside wormwood and cloves. Use 2-3 weeks then break." },
        { label: "Candida Overgrowth", desc: "Potent antifungal activity — taken as tincture or capsule for gut and systemic candida overgrowth. Often combined with caprylic acid and berberine." },
        { label: "Skin Conditions", desc: "Diluted tincture applied topically for ringworm, athlete's foot, eczema, psoriasis, and warts — the juglone penetrates skin and kills pathogens." },
        { label: "Thyroid Support", desc: "Natural iodine content supports thyroid function — used in herbal protocols for hypothyroid conditions alongside sea vegetables." },
        { label: "Lyme Disease Support", desc: "Juglone shown to inhibit Borrelia burgdorferi (Lyme bacteria) in laboratory studies — used in some herbal Lyme disease protocols." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Green Hull Tincture", desc: "The green outer hull of unripe black walnuts is the medicinal part — tincture is the most potent form. The dried nut itself has much less juglone." },
        { label: "Capsules", desc: "Dried, powdered hull in capsules — convenient and standardised. Look for products specifying juglone content." },
        { label: "Short-Term Use", desc: "Black walnut hull is not for continuous long-term use — use for 2-3 week protocol then take a break. High juglone can cause digestive irritation." },
        { label: "Staining Warning", desc: "The green hull stains skin and fabric deeply black-brown — this is the juglone. Handle with gloves if working with fresh material." },
        { label: "Combination", desc: "Most effective in the classic 'parasite cleanse trio': black walnut hull + wormwood (Artemisia) + cloves. Each targets different life stages of parasites." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Medicinal Only", desc: "The hull is used exclusively medicinally — the green hull is too bitter and staining for culinary use. The walnut meat inside is the culinary part." },
        { label: "Black Walnut Meat", desc: "Black walnuts (the nut meat) have stronger, more earthy flavour than English walnuts — used in baking, ice cream, and confectionery in North America." },
        { label: "Tincture", desc: "Available as standardised tincture in health stores. The most reliable medicinal form — ensure it's made from green (not dry) hulls." },
        { label: "Traditional Use", desc: "Used by Native American peoples for centuries as a food dye, skin treatment, antiparasitic, and general tonic plant." },
        { label: "Best Pairs", desc: "Wormwood, cloves (as antiparasitic trio). Medicinally also combined with garlic, oregano oil, and caprylic acid for gut pathogen protocols." },
      ]}
    ]
  },
  {
    id: "bladderwrack", name: "Bladderwrack", type: "herb", tagline: "The Thyroid Seaweed",
    color: "#0f4c3a", accent: "#6EE7B7",
    gradient: "linear-gradient(160deg, #052819 0%, #0f4c3a 40%, #146544 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Iodine", desc: "The richest land-accessible source of bioavailable iodine. Essential for thyroid hormone synthesis — deficiency causes goitre and hypothyroidism." },
        { label: "Fucoidan", desc: "Unique sulfated polysaccharide with potent anti-cancer, antiviral, anticoagulant, and immune-modulating properties in extensive research." },
        { label: "Thyroid Support", desc: "Natural iodine content directly supports T3 and T4 thyroid hormone production — used for hypothyroid conditions globally." },
        { label: "Weight Management", desc: "Fucoxanthin in bladderwrack shown to promote fat oxidation — clinical trials show modest but significant weight reduction in obese subjects." },
        { label: "Anti-inflammatory", desc: "Fucoidan and other polysaccharides reduce systemic inflammation markers — used for arthritis, inflammatory bowel disease, and chronic inflammatory conditions." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Hypothyroidism Support", desc: "250-500mg dried bladderwrack daily provides therapeutic iodine for mild hypothyroid conditions. Always test iodine levels first — both deficiency and excess are harmful." },
        { label: "Joint & Arthritis Pain", desc: "Fucoidan has documented anti-inflammatory action — bladderwrack supplements or poultice application reduces joint swelling and arthritis symptoms." },
        { label: "Digestive Health", desc: "The soluble fibre (alginates and fucoidan) feeds beneficial gut bacteria, reduces inflammation in the gut lining, and improves bowel regularity." },
        { label: "Weight Support", desc: "Fucoxanthin promotes fat metabolism — combined with pomegranate oil in clinical trials showed significant weight reduction over 16 weeks." },
        { label: "Skin Health (Topical)", desc: "Seaweed baths and topical bladderwrack preparations reduce inflammation, improve skin hydration, and treat eczema and psoriasis." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Caution", desc: "Very high iodine — start with small amounts and do not exceed recommended doses. Can worsen both hypo and hyperthyroid conditions if used incorrectly." },
        { label: "Dried Powder", desc: "Add 1/4-1/2 tsp to smoothies, soups, or stews. Mild sea-vegetable flavour. The easiest way to incorporate for general mineral support." },
        { label: "Capsules", desc: "Most reliable for medicinal iodine dosing — standardised capsules specify iodine content. Take with food to avoid digestive irritation." },
        { label: "Seaweed Bath", desc: "Add 200g dried bladderwrack to a warm bath. The fucoidan is absorbed through skin — traditional Scottish and Irish remedy for rheumatism." },
        { label: "Source Quality", desc: "Only use bladderwrack from clean, unpolluted waters. Seaweed concentrates environmental toxins — source from certified clean suppliers." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Seaweed Cuisine", desc: "Traditional food in Scotland, Ireland, Iceland, and coastal France — added to soups, stews, and eaten as a vegetable after blanching." },
        { label: "Mineral Supplement", desc: "The primary modern use is as a mineral supplement — providing iodine, magnesium, calcium, zinc, and trace minerals." },
        { label: "Smoothies", desc: "Small amount of bladderwrack powder in green smoothies — provides iodine, fucoidan, and sea minerals without significantly affecting taste." },
        { label: "Dr. Sebi Approved", desc: "On Dr. Sebi's approved alkaline food list — considered one of the most mineralising and thyroid-supportive plants." },
        { label: "Best Pairs", desc: "Sea moss, dulse, kelp — other sea vegetables that complement bladderwrack's mineral profile for comprehensive ocean-mineral support." },
      ]}
    ]
  },
  {
    id: "yellow_dock", name: "Yellow Dock", type: "herb", tagline: "The Iron Herb",
    color: "#713F12", accent: "#FDE68A",
    gradient: "linear-gradient(160deg, #3d2000 0%, #713F12 40%, #854d0e 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Iron & Absorption", desc: "One of the most bioavailable plant sources of iron. Also contains vitamin C to enhance iron absorption — a uniquely complete iron supplement." },
        { label: "Liver Support", desc: "Anthraquinones stimulate bile secretion from the liver and gallbladder — improves fat digestion and supports liver detoxification pathways." },
        { label: "Blood Purifying", desc: "Traditional blood purifier — stimulates lymphatic function and liver processing of metabolic waste. Dr. Sebi core herb for detoxification." },
        { label: "Laxative", desc: "Anthraquinone glycosides (rumicin, chrysophanol) gently stimulate intestinal motility — effective for chronic constipation without harsh cramping." },
        { label: "Antifungal & Antibacterial", desc: "Tannins and emodin have antimicrobial activity — effective against some bacteria and Candida species." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Iron-Deficiency Anemia", desc: "Yellow dock root tincture or tea provides bioavailable iron — especially useful for women with heavy periods. More gentle than pharmaceutical iron supplements." },
        { label: "Chronic Constipation", desc: "Yellow dock root tea or tincture gently stimulates bowel motility. Effective without harsh cramping — safe for regular use unlike stronger laxatives." },
        { label: "Liver & Detox Support", desc: "Stimulates bile production and liver enzyme activity — used in detox protocols and for sluggish liver conditions causing fatigue and poor fat digestion." },
        { label: "Skin Conditions", desc: "Blood-purifying and liver-supportive action helps with skin conditions that have an internal origin — acne, eczema, and psoriasis." },
        { label: "Lymphatic Stagnation", desc: "Yellow dock stimulates lymphatic flow — used for swollen glands, lymphedema, and general lymphatic sluggishness." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Root Decoction", desc: "Simmer 1 tbsp chopped root in 3 cups water for 20 minutes. Strain and drink 1 cup 3x daily. Strong, bitter taste — add molasses or honey." },
        { label: "Tincture", desc: "2-4ml root tincture in water 3x daily. More convenient than repeated decoction. Most clinically practical form." },
        { label: "Combination", desc: "Classically combined with nettle (for added iron), dandelion root (for liver support), and burdock root (for blood purifying) in detox formulas." },
        { label: "Long-term Use", desc: "Safe for longer term use than stronger anthraquinone herbs like senna. However take breaks — ongoing high doses can deplete potassium." },
        { label: "Molasses Addition", desc: "Traditional: combine yellow dock decoction with blackstrap molasses — both are iron-rich. One of the most effective natural iron formulas." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Young Leaves", desc: "Young yellow dock leaves are edible — cooked like spinach in spring. Slightly sour from oxalic acid. Traditional spring green across Europe and North America." },
        { label: "Medicinal Primary", desc: "Primarily a medicinal plant — the root is the therapeutic part and is not eaten as food. Leaves are the edible portion." },
        { label: "Dr. Sebi Approved", desc: "Core herb in Dr. Sebi's herbal protocols for blood purification, iron deficiency, and general detoxification." },
        { label: "Iron Formula", desc: "Combined with blackstrap molasses, nettle, and spirulina for a comprehensive natural iron and mineral supplement formula." },
        { label: "Best Pairs", desc: "Nettle, dandelion root, burdock root, blackstrap molasses. The core herbs of traditional blood-building and purifying protocols." },
      ]}
    ]
  },
  {
    id: "blessed_thistle", name: "Blessed Thistle", type: "herb", tagline: "The Bitter Digestive",
    color: "#166534", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #052e16 0%, #166534 40%, #15803d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Cnicin", desc: "The bitter compound cnicin is a sesquiterpene lactone with potent anti-inflammatory, antibacterial, and antitumor properties in research." },
        { label: "Liver & Gallbladder", desc: "Stimulates bile production and secretion — clinical use for chronic liver conditions, gallbladder sluggishness, and poor fat digestion." },
        { label: "Galactagogue", desc: "Clinical evidence supports blessed thistle as a galactagogue (milk-promoting herb) for breastfeeding mothers — often combined with fenugreek." },
        { label: "Digestive Bitter", desc: "One of the most potent bitter herbs — stimulates gastric acid, digestive enzymes, and gastric motility. Used for sluggish digestion and poor appetite." },
        { label: "Antibacterial", desc: "Cnicin has documented antibacterial activity against Staphylococcus aureus, Bacillus subtilis, and E. coli." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Liver & Digestive Disorders", desc: "Blessed thistle tea or tincture (2-3ml 3x daily before meals) for chronic liver disease, gallbladder problems, poor appetite, and sluggish digestion." },
        { label: "Breastfeeding Milk Supply", desc: "Traditionally combined with fenugreek (1:1 ratio) for increasing breast milk production. Safe while breastfeeding — start slowly, increase gradually." },
        { label: "Jaundice", desc: "Traditional herbal treatment for jaundice and liver conditions — the bile-stimulating action helps process and clear bilirubin." },
        { label: "Fever Reduction", desc: "Strong blessed thistle tea used as a diaphoretic (promotes sweating) for fever — traditionally drunk to help break fevers and clear infections." },
        { label: "Topical Antibacterial", desc: "Cooled strong tea used as a wash for infected wounds, ulcers, and skin infections — the cnicin's antibacterial action fights surface pathogens." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Tea", desc: "1-2 tsp dried herb per cup, steep 10-15 minutes. Intensely bitter — this bitterness IS the medicine. Do not sweeten for digestive benefit." },
        { label: "Pre-meal Timing", desc: "Take 30 minutes before meals for maximum digestive benefit — the bitter taste stimulates gastric acid through a nerve reflex in the mouth." },
        { label: "Tincture", desc: "2-3ml before meals. The tincture must still be tasted (not masked in juice) for the bitter reflex to work on digestive secretions." },
        { label: "Combination", desc: "Combine with dandelion root, yellow dock, and artichoke leaf for a comprehensive liver and digestive support formula." },
        { label: "Caution", desc: "Not for use in pregnancy — stimulates uterine contractions. Safe in normal doses while breastfeeding." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Digestive Bitters", desc: "Part of the traditional European digestive bitters tradition — used in formulas like Swedish Bitters alongside wormwood, angelica, and gentian." },
        { label: "Medicinal Primarily", desc: "Primarily medicinal — the intense bitterness makes it unpleasant as a general culinary herb." },
        { label: "Liqueur Tradition", desc: "Present in some European herbal liqueurs and amari (bitter digestive liqueurs) — including in some artisanal amaro recipes." },
        { label: "Breastfeeding", desc: "Most commonly encountered in breastfeeding support tea blends alongside fenugreek, fennel, and nettle." },
        { label: "Best Pairs", desc: "Dandelion root, artichoke, milk thistle, fenugreek (for lactation). Core herb of the bitter/liver/digestive herbal tradition." },
      ]}
    ]
  },
  {
    id: "nopal_cactus", name: "Nopal Cactus", type: "herb", tagline: "The Mexican Blood Sugar Herb",
    color: "#166534", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #052e16 0%, #166534 40%, #15803d 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Blood Sugar Control", desc: "Clinical trials consistently show nopal (prickly pear cactus pad) reduces fasting blood glucose and postmeal spikes in type 2 diabetics — comparable to metformin in some studies." },
        { label: "Pectin & Fiber", desc: "Very high soluble fiber content slows glucose absorption, feeds beneficial bacteria, reduces cholesterol, and improves bowel regularity." },
        { label: "Anti-inflammatory", desc: "Betacyanin and flavonoids reduce inflammatory markers including C-reactive protein. Traditional remedy for gout, arthritis, and inflammatory conditions." },
        { label: "Hangover Relief", desc: "Clinical trial: nopal extract 5 hours before alcohol consumption significantly reduced hangover severity — reduces nausea, dry mouth, and anorexia." },
        { label: "Cholesterol", desc: "Pectin in nopal binds bile acids and cholesterol in the gut, reducing absorption and lowering LDL cholesterol levels." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Type 2 Diabetes", desc: "Eat 200-300g of cooked nopal pads daily or drink nopal juice with meals — clinical evidence shows significant reduction in blood glucose and HbA1c." },
        { label: "Cholesterol Reduction", desc: "Daily nopal consumption (fresh or supplement) reduces total cholesterol and LDL while increasing HDL — the soluble pectin binds cholesterol in the gut." },
        { label: "Hangover Prevention", desc: "Take nopal extract 5 hours before drinking alcohol for significantly reduced hangover severity — proven in randomized controlled trial." },
        { label: "Gout & Inflammation", desc: "Anti-inflammatory flavonoids and betacyanin reduce uric acid and inflammation — nopal juice or daily consumption traditional remedy for gout." },
        { label: "Digestive Health", desc: "High mucilage content soothes inflamed gut lining — effective for gastritis, colitis, and irritable bowel conditions." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "De-spining", desc: "Remove spines and glochids (fine hair-like spines) by singeing with flame, peeling, or scraping with a knife on all surfaces." },
        { label: "Cooking", desc: "Slice and cook like green beans — grill, sauté, or boil. They become slightly mucilaginous when cooked (like okra). Reduces the sliminess." },
        { label: "Raw in Salads", desc: "Diced raw nopal in Mexican salads (ensalada de nopales) with tomato, onion, cilantro, and lime. Crunchy and slightly tart when fresh." },
        { label: "Juice", desc: "Blend peeled nopal pads with water and strain for medicinal juice. Mild flavour — mix with apple and ginger to improve palatability." },
        { label: "Dried & Powdered", desc: "Nopal powder added to smoothies, capsules taken as supplement. 2-3g powder per day provides therapeutic benefit without fresh access." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Mexican Cuisine", desc: "A staple vegetable in Mexican cooking — used in tacos, salads, scrambled eggs (nopales con huevo), and as a side vegetable." },
        { label: "Ensalada de Nopales", desc: "The classic Mexican nopal salad — grilled or blanched cactus strips with tomato, onion, jalapeño, cilantro, and lime juice." },
        { label: "Breakfast", desc: "Nopales scrambled with eggs, chili, and cheese is a Mexican breakfast staple — filling, low-carb, and blood sugar stabilising." },
        { label: "Juice Bars", desc: "Nopal juice increasingly popular in Mexican juice bars and health food contexts for its documented blood sugar benefits." },
        { label: "Best Pairs", desc: "Tomato, onion, lime, cilantro, jalapeño, egg, cheese. Central to Mexican cuisine where it has been eaten for over 10,000 years." },
      ]}
    ]
  },
  {
    id: "soursop_leaf", name: "Soursop Leaf", type: "herb", tagline: "The Graviola Miracle",
    color: "#166534", accent: "#86EFAC",
    gradient: "linear-gradient(160deg, #052e16 0%, #166534 40%, #1a7040 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Annonaceous Acetogenins", desc: "Unique compounds found only in the Annonaceae family — shown to selectively inhibit cancer cell energy production (ATP) without harming normal cells." },
        { label: "Anti-cancer Research", desc: "Laboratory studies show soursop leaf extracts 10,000× more potent than Adriamycin (chemotherapy drug) for certain cancer cell lines — though clinical trials in humans are lacking." },
        { label: "Immune Boost", desc: "Vitamins C, B1, B2, potassium, and antioxidants support comprehensive immune function — Dr. Sebi core herb for immune-boosting protocols." },
        { label: "Blood Pressure", desc: "Vasodilatory compounds shown to reduce blood pressure — traditional Caribbean and Latin American remedy for hypertension." },
        { label: "Antimicrobial", desc: "Leaf extracts show strong activity against bacteria, viruses, fungi, and parasites — traditional use for fever, infections, and parasitic conditions." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Immune Support", desc: "Soursop leaf tea (3-5 leaves boiled 10 min) 2-3 cups daily as an immune-boosting tonic — used across the Caribbean for general health maintenance." },
        { label: "Fever & Infections", desc: "Soursop leaf tea traditionally used for fever reduction, viral infections, and bacterial illnesses across South America and the Caribbean." },
        { label: "Anxiety & Insomnia", desc: "Mild sedative alkaloids make soursop tea a traditional Caribbean sleep remedy. Drink 1-2 cups before bed for calming and sleep-promoting effects." },
        { label: "Blood Sugar", desc: "Compounds in soursop leaves shown to lower blood glucose in animal studies — used as a complementary treatment for diabetes in traditional medicine." },
        { label: "Cancer Support (Complementary)", desc: "Many cancer patients use soursop tea as a complementary therapy — important to disclose to oncologist as acetogenins may interact with some treatments." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Leaf Tea", desc: "3-5 fresh or dried leaves per 2 cups water. Simmer 10 minutes, strain. Traditional Caribbean preparation drunk 2-3x daily for general health." },
        { label: "Fresh vs Dried", desc: "Both fresh and dried leaves are used. Dried leaves store well and are more available. Slightly less potent than fresh but more practical." },
        { label: "Fruit", desc: "The actual soursop fruit (guanabana) is a delicious tropical fruit — creamy, white flesh used in juices, ice cream, and desserts." },
        { label: "No Seeds", desc: "Do not consume soursop seeds — they contain annonacin which has neurotoxic effects at high doses. Leaves are safe in culinary quantities." },
        { label: "Caution", desc: "Excessive consumption (more than 3-4 cups of very strong tea daily long-term) has been associated with atypical Parkinsonism. Use moderately." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Caribbean", desc: "The soursop fruit is a beloved Caribbean staple — used in juices, ice cream, and desserts across Jamaica, Trinidad, Cuba, and Puerto Rico." },
        { label: "Latin America", desc: "Known as guanabana in Spanish-speaking countries — widely used in agua fresca, ice cream, and traditional medicine across the region." },
        { label: "Leaf Tea", desc: "The leaf tea is the medicinal preparation — not traditionally culinary. The fruit is the delicious food." },
        { label: "Juice", desc: "Fresh soursop pulp blended with coconut milk and a little sugar makes one of the Caribbean's most beloved drinks." },
        { label: "Best Pairs", desc: "Coconut milk, lime, ginger, honey. The fruit pairs beautifully with other tropical fruits. The leaf is purely medicinal in tea form." },
      ]}
    ]
  },
  {
    id: "cascara_sagrada", name: "Cascara Sagrada", type: "herb", tagline: "The Sacred Bark",
    color: "#7C2D12", accent: "#FED7AA",
    gradient: "linear-gradient(160deg, #3d0f02 0%, #7C2D12 40%, #9a3412 100%)",
    cards: [
      { type: "benefits", icon: "✦", title: "Health Benefits", content: [
        { label: "Anthraquinones", desc: "Cascara sagrada contains hydroxyanthracene glycosides (HAGs) — the same class of compounds in senna but gentler. Directly stimulate intestinal peristalsis." },
        { label: "Bowel Regulation", desc: "One of the most effective natural laxatives — FDA previously approved as OTC laxative ingredient. Acts within 6-12 hours without harsh cramping." },
        { label: "Liver Stimulation", desc: "Anthraquinones stimulate liver and gallbladder activity — used historically for chronic liver conditions and jaundice." },
        { label: "Antimicrobial", desc: "Emodin and aloe-emodin have antimicrobial activity against bacteria including H. pylori and various pathogenic strains." },
        { label: "Anti-cancer Research", desc: "Emodin shown to inhibit cancer cell growth and induce apoptosis in multiple cancer cell lines in laboratory research." },
      ]},
      { type: "medicinal", icon: "✚", title: "Medicinal Uses", content: [
        { label: "Chronic Constipation", desc: "Cascara sagrada tea or capsules (20-70mg hydroxanthracene glycosides) before bed — produces bowel movement 6-12 hours later. Gentle and effective for stubborn constipation." },
        { label: "Liver Sluggishness", desc: "Traditional use for sluggish liver and gallbladder — drink cascara tea to stimulate bile flow and improve fat metabolism. Often combined with dandelion root." },
        { label: "Bowel Cleansing", desc: "Used in detox and bowel cleansing protocols. Gentler than senna but equally effective — appropriate for periodic cleansing use." },
        { label: "Natural Laxative", desc: "Preferred over harsh chemical laxatives for elderly patients and those with medication sensitivities — the anthraquinones act gently without dependency." },
        { label: "Pre-Colonoscopy", desc: "Sometimes used as a natural bowel preparation — always consult healthcare provider, as the dose required for full bowel prep is much higher." },
      ]},
      { type: "preparation", icon: "◈", title: "Preparation", content: [
        { label: "Aged Bark Only", desc: "Must be aged at least 1 year (or heat-treated) before use — fresh bark causes violent vomiting and diarrhea. Never use fresh cascara." },
        { label: "Tea", desc: "1 tsp dried aged bark per cup, simmer 20 minutes. Bitter and strong-tasting. Take 1 cup before bed — works overnight." },
        { label: "Capsules", desc: "Most practical form — standardised to hydroxyanthracene content. More reliable dosing and avoids the bitter taste." },
        { label: "Short-Term", desc: "Do not use continuously for more than 7-10 days — the bowel can develop dependence on the stimulation. For chronic constipation, alternate with lifestyle approaches." },
        { label: "Potassium Monitoring", desc: "Long-term use depletes potassium — ensure adequate dietary potassium intake or supplementation alongside any extended cascara use." },
      ]},
      { type: "food_guide", icon: "◆", title: "Food Guide", content: [
        { label: "Coffee Cherry", desc: "Cascara (Spanish for 'husk') is also the name for the dried coffee fruit husks used to make a traditional Yemeni drink (qishr) — unrelated to the bark." },
        { label: "Coffee Cherry Tea", desc: "Cascara coffee tea (from coffee husks, not buckthorn bark) has a pleasant fruity, tea-like flavour — now trendy in specialty coffee shops." },
        { label: "Medicinal Only", desc: "The medicinal herb (buckthorn bark) is exclusively a medicine — not a culinary ingredient. Its use is as a regulated natural laxative." },
        { label: "Traditional Use", desc: "Used by Native American peoples of the Pacific Northwest for centuries. Spanish missionaries named it cascara sagrada (sacred bark)." },
        { label: "Best Pairs", desc: "Dandelion root, licorice root, fennel (for gentle gut protocols). Often combined with soothing herbs to balance the stimulant action." },
      ]}
    ]
  },
];


// ─── Pairings database ──────────────────────────────────────────────────────
// strength: 1–10 (drives bubble size). effect: short flavor note. use: context.
const pairingsDB = {
  basil: [
    { with: "oregano",       strength: 9, effect: "Herbaceous depth",    use: "The backbone of Italian tomato sauces and pizza. Both amplify the other's savory green quality." },
    { with: "tomato",        strength: 10,effect: "Bright umami lift",   use: "A perfect botanical marriage — basil's sweetness cuts tomato's acidity beautifully." },
    { with: "garlic",        strength: 9, effect: "Pungent warmth",      use: "Pesto's core duo. Together they create an addictive savoriness that defines Mediterranean cooking." },
    { with: "lemon",         strength: 7, effect: "Citrus brightness",   use: "Lemon zest lifts basil's sweetness, perfect for pasta, fish, and summery salads." },
    { with: "mint",          strength: 6, effect: "Fresh floral",        use: "Southeast Asian salads and Vietnamese spring rolls use both for layered fresh complexity." },
    { with: "black_pepper",  strength: 7, effect: "Spiced green",        use: "Pepper's heat sharpens basil's sweetness. Essential in Neapolitan pizza seasoning." },
    { with: "parsley",       strength: 7, effect: "Bright green",        use: "Together they form the herbal base of gremolata, salsa verde, and chimichurri." },
    { with: "thyme",         strength: 6, effect: "Earthy layering",     use: "Pairs well in slow-cooked ragu and Provençal dishes where both herbs build depth over time." },
    { with: "cinnamon",      strength: 3, effect: "Warm contrast",       use: "Used in Moroccan spiced tomato sauces where sweet spice meets fresh herb unexpectedly." },
  ],
  rosemary: [
    { with: "thyme",         strength: 10,effect: "Earthy woodland",     use: "The classic Provençal pairing. Together they define roast lamb, chicken, and potato dishes." },
    { with: "garlic",        strength: 10,effect: "Savory punch",        use: "Roast together in olive oil for the most aromatic base in Mediterranean cooking." },
    { with: "sage",          strength: 8, effect: "Resinous depth",      use: "Both woody and assertive — used together in stuffing, pork roasts, and slow braises." },
    { with: "lemon",         strength: 8, effect: "Bright piney lift",   use: "Lemon softens rosemary's resin. Essential for marinades, roast chicken, and lamb chops." },
    { with: "black_pepper",  strength: 7, effect: "Warm resin",         use: "Cracked pepper amplifies rosemary's woodiness. The dry rub for prime rib." },
    { with: "oregano",       strength: 7, effect: "Mediterranean herb",  use: "Italian herb blends rely on this combination for pizza, focaccia, and roasted vegetables." },
    { with: "lavender",      strength: 6, effect: "Floral woodland",     use: "Herbes de Provence. Together they perfume roasted meats and slow-cooked vegetables." },
    { with: "cinnamon",      strength: 4, effect: "Warm aromatic",       use: "Used in Moroccan lamb tagine where warm spice meets resinous herb surprisingly well." },
    { with: "cloves",        strength: 3, effect: "Deep warmth",         use: "Medieval spiced meat recipes and some North African braises use this intense combination." },
  ],
  mint: [
    { with: "cilantro",      strength: 9, effect: "Vibrant freshness",   use: "The pairing that defines Indian chutney, Vietnamese pho garnish, and Middle Eastern tabbouleh." },
    { with: "lemon",         strength: 9, effect: "Cool citrus",         use: "Together they create the refreshing backbone of mojitos, lemonade, and cold salads." },
    { with: "black_pepper",  strength: 6, effect: "Spiced cool",         use: "Pepper's heat contrasts mint's chill. Used in Moroccan spiced salads and lamb dishes." },
    { with: "cinnamon",      strength: 5, effect: "Warm cool contrast",  use: "Middle Eastern drinks and some Persian rice dishes balance these opposing temperatures." },
    { with: "ginger",        strength: 7, effect: "Hot cool clarity",    use: "A dynamic duo in herbal teas, cocktails, and Asian-style dipping sauces." },
    { with: "cardamom",      strength: 6, effect: "Floral cool",         use: "Used in Indian lassi and Persian sorbets where both create a complex, layered refreshment." },
    { with: "parsley",       strength: 7, effect: "Herbaceous green",    use: "The two fresh herbs of tabbouleh — together they create a bright, assertive salad." },
    { with: "lavender",      strength: 5, effect: "Cool floral",         use: "Unusual but elegant in cocktails and dessert syrups where both contribute aromatic freshness." },
    { with: "cumin",         strength: 5, effect: "Earthy fresh",        use: "The raita pairing — yogurt with cumin and mint is the essential cooling condiment for spicy food." },
  ],
  thyme: [
    { with: "rosemary",      strength: 10,effect: "Earthy woodland",     use: "The classic Provençal pairing. Together they define roast lamb, chicken, and potato dishes." },
    { with: "sage",          strength: 9, effect: "Woody depth",         use: "The stuffing duo. Together they anchor rich, savory holiday and roast dishes." },
    { with: "bay",           strength: 9, effect: "Slow-cook base",      use: "Classic bouquet garni trio with parsley. The foundational flavoring of all French stocks." },
    { with: "parsley",       strength: 8, effect: "Bright balance",      use: "Parsley's freshness lifts thyme's earthiness. Together they brighten braises and soups." },
    { with: "oregano",       strength: 8, effect: "Mediterranean base",  use: "Both are aromatic and assertive. Together they season pizza, pasta sauce, and roasted veg." },
    { with: "garlic",        strength: 9, effect: "Savory foundation",   use: "Thyme and garlic together in olive oil is the base for virtually all French and Italian cooking." },
    { with: "lemon",         strength: 7, effect: "Bright herbal",       use: "Lemon thyme is a natural variety for a reason — citrus lifts the herb's earthiness perfectly." },
    { with: "black_pepper",  strength: 7, effect: "Spiced earth",        use: "Together they season everything from roast chicken to pasta with grounded, assertive flavor." },
    { with: "lavender",      strength: 6, effect: "Floral herbal",       use: "The defining combination of Herbes de Provence — they perfume roast meats and vegetables." },
  ],
  lavender: [
    { with: "rosemary",      strength: 8, effect: "Floral woodland",     use: "Herbes de Provence. Together they perfume roasted meats and slow-cooked vegetables." },
    { with: "thyme",         strength: 7, effect: "Floral herbal",       use: "The defining combination of Herbes de Provence — they perfume roast meats and vegetables." },
    { with: "lemon",         strength: 9, effect: "Floral citrus",       use: "Together they create the most elegant dessert and cocktail flavoring — light, bright, aromatic." },
    { with: "honey",         strength: 10,effect: "Sweet floral",        use: "Lavender honey is transformative. Together they're extraordinary on cheese boards and pastry." },
    { with: "mint",          strength: 5, effect: "Cool floral",         use: "Unusual but elegant in cocktails and dessert syrups where both contribute aromatic freshness." },
    { with: "vanilla",       strength: 7, effect: "Warm floral",         use: "Used together in crème brûlée, panna cotta, and shortbread for a sophisticated perfumed dessert." },
    { with: "black_pepper",  strength: 5, effect: "Spiced floral",       use: "A surprisingly powerful combination — pepper sharpens lavender for savory meat rubs." },
    { with: "cinnamon",      strength: 4, effect: "Warm floral",         use: "Used in Middle Eastern spiced pastries and some French confections for depth." },
    { with: "oregano",       strength: 6, effect: "Herbal floral",       use: "Herbes de Provence blend — both herbs together season classic Provençal grilled dishes." },
  ],
  cilantro: [
    { with: "mint",          strength: 9, effect: "Vibrant freshness",   use: "The pairing that defines Indian chutney, Vietnamese pho garnish, and Middle Eastern tabbouleh." },
    { with: "cumin",         strength: 10,effect: "Earthy green warmth", use: "The essential duo of Mexican, Indian, and Middle Eastern cuisines — inseparable in most spice blends." },
    { with: "ginger",        strength: 8, effect: "Bright warm green",   use: "The aromatics base of Thai green curry paste and Vietnamese marinades — vivid and pungent." },
    { with: "lime",          strength: 10,effect: "Citrus green",        use: "Cilantro's natural partner. The guacamole, taco, and ceviche combination that defines Mexican cuisine." },
    { with: "garlic",        strength: 9, effect: "Pungent freshness",   use: "Together they form the base of virtually every Latin American salsa verde and chimichurri." },
    { with: "coriander",     strength: 8, effect: "Seed and leaf",       use: "The same plant — using both forms together layers complexity in Indian and Middle Eastern dishes." },
    { with: "black_pepper",  strength: 6, effect: "Spiced green",        use: "Pepper's heat amplifies cilantro's citrusy brightness in marinades and dry rubs." },
    { with: "turmeric",      strength: 6, effect: "Golden green",        use: "Together in Indian dal, rice dishes, and chutneys where warm spice meets cool herb." },
    { with: "lemongrass",    strength: 7, effect: "Citrus tropical",     use: "The Southeast Asian herb duo in Thai soups, Vietnamese noodle broths, and marinades." },
  ],
  oregano: [
    { with: "basil",         strength: 9, effect: "Herbaceous depth",    use: "The backbone of Italian tomato sauces and pizza. Both amplify the other's savory green quality." },
    { with: "thyme",         strength: 8, effect: "Mediterranean base",  use: "Both are aromatic and assertive. Together they season pizza, pasta sauce, and roasted veg." },
    { with: "rosemary",      strength: 7, effect: "Mediterranean herb",  use: "Italian herb blends rely on this combination for pizza, focaccia, and roasted vegetables." },
    { with: "garlic",        strength: 10,effect: "Pungent savory",      use: "The Greek salad duo. Together in olive oil they create the marinade for souvlaki and feta." },
    { with: "black_pepper",  strength: 7, effect: "Spiced herbal",       use: "Together they form the base seasoning of virtually every Greek and Italian meat dish." },
    { with: "cumin",         strength: 7, effect: "Earthy herbal",       use: "The Mexican herb-spice pairing in chili, enchiladas, and slow-cooked pork." },
    { with: "paprika",       strength: 7, effect: "Red herbal warmth",   use: "Together in Spanish chorizo seasoning, paprikash, and Mediterranean spice rubs." },
    { with: "lavender",      strength: 6, effect: "Herbal floral",       use: "Herbes de Provence blend — both herbs together season classic Provençal grilled dishes." },
    { with: "cinnamon",      strength: 3, effect: "Warm herbal",         use: "Greek and Turkish spiced meat dishes use this unusual combination with great effect." },
  ],
  sage: [
    { with: "rosemary",      strength: 8, effect: "Resinous depth",      use: "Both woody and assertive — used together in stuffing, pork roasts, and slow braises." },
    { with: "thyme",         strength: 9, effect: "Woody depth",         use: "The stuffing duo. Together they anchor rich, savory holiday and roast dishes." },
    { with: "butter",        strength: 10,effect: "Nutty richness",      use: "Brown butter and sage is one of the great simple preparations — poured over gnocchi or pasta." },
    { with: "parsley",       strength: 7, effect: "Woody bright",        use: "Parsley's freshness lifts sage's intensity. Together in compound butters and stuffings." },
    { with: "black_pepper",  strength: 7, effect: "Spiced woody",        use: "Together they season pork, veal, and autumn squash with grounded, assertive flavor." },
    { with: "garlic",        strength: 8, effect: "Savory depth",        use: "Sage, garlic, and butter in a pan is the essential Italian pasta sauce preparation." },
    { with: "nutmeg",        strength: 6, effect: "Warm woody",          use: "Used together in Italian-style stuffings and potato gnocchi — warm and deeply savory." },
    { with: "lemon",         strength: 6, effect: "Bright woody",        use: "Lemon lifts sage's camphorous quality in fish dishes and pasta sauces." },
    { with: "cloves",        strength: 4, effect: "Deep spiced",         use: "Medieval European meat recipes and some stuffing traditions combine these intensely." },
  ],
  dill: [
    { with: "lemon",         strength: 10,effect: "Citrus feathery",     use: "The defining combination for seafood. Together they season smoked salmon, trout, and shrimp." },
    { with: "garlic",        strength: 7, effect: "Pungent feathery",    use: "Together they flavor tzatziki, dill pickles, and Eastern European potato salads." },
    { with: "parsley",       strength: 7, effect: "Double fresh",        use: "Together in tabbouleh, green salads, and Persian herb rice (sabzi polo)." },
    { with: "mustard",       strength: 8, effect: "Sharp tangy",         use: "The gravlax combination — together they cure salmon with a sharp, complex finish." },
    { with: "black_pepper",  strength: 6, effect: "Spiced feathery",     use: "Together in pickling brines, potato salads, and creamy seafood sauces." },
    { with: "coriander",     strength: 6, effect: "Seedy fresh",         use: "Together in pickling spice blends and Scandinavian-style cures for fish." },
    { with: "tarragon",      strength: 6, effect: "Anise fresh",         use: "Both have anise notes — together in French-style fish dishes and herby sauces." },
    { with: "fennel_seed",   strength: 7, effect: "Double anise",        use: "The anise pairing for pickles, cured fish, and Scandinavian-style preparations." },
    { with: "mint",          strength: 4, effect: "Cool fresh",          use: "Together in Persian herb mixtures (kuku sabzi) for a multilayered herbal profile." },
  ],
  parsley: [
    { with: "garlic",        strength: 10,effect: "Classic base",        use: "Persillade — the French preparation of parsley and garlic that finishes countless dishes." },
    { with: "lemon",         strength: 9, effect: "Bright clean",        use: "Gremolata's two key elements. Together they cut through rich braises like osso buco." },
    { with: "thyme",         strength: 8, effect: "Bright balance",      use: "Parsley's freshness lifts thyme's earthiness. Together they brighten braises and soups." },
    { with: "mint",          strength: 7, effect: "Herbaceous green",    use: "The two fresh herbs of tabbouleh — together they create a bright, assertive salad." },
    { with: "cilantro",      strength: 7, effect: "Green double",        use: "Together they form the base of chimichurri and salsa verde with vibrant herbal complexity." },
    { with: "black_pepper",  strength: 7, effect: "Spiced fresh",        use: "Together they season virtually everything — the universal finishing herb and spice combination." },
    { with: "dill",          strength: 7, effect: "Double fresh",        use: "Together in tabbouleh, green salads, and Persian herb rice (sabzi polo)." },
    { with: "oregano",       strength: 6, effect: "Herbal layering",     use: "Together in Greek and Italian herb blends for pizza, focaccia, and marinades." },
    { with: "cumin",         strength: 5, effect: "Earthy fresh",        use: "Used together in Middle Eastern herb and spice blends like chermoula and ras el hanout." },
  ],
  chives: [
    { with: "parsley",       strength: 8, effect: "Allium fresh",        use: "The classic fines herbes duo — together they finish French omelettes and cream sauces." },
    { with: "tarragon",      strength: 8, effect: "Allium anise",        use: "Two of the four fines herbes. Together they define classic French herb preparations." },
    { with: "dill",          strength: 7, effect: "Allium feathery",     use: "Together in creamy sauces, potato salads, and Scandinavian-style preparations." },
    { with: "lemon",         strength: 7, effect: "Allium citrus",       use: "Together as a finishing garnish for fish, soups, and cream-based sauces." },
    { with: "black_pepper",  strength: 6, effect: "Allium spiced",       use: "The sour cream potato topping pairing — together they make the perfect garnish." },
    { with: "garlic",        strength: 6, effect: "Double allium",       use: "Layered allium notes in compound butters, cream cheeses, and dipping sauces." },
    { with: "mint",          strength: 5, effect: "Cool allium",         use: "Together in fresh herb salads and Mediterranean-style grain bowls." },
    { with: "cumin",         strength: 4, effect: "Earthy allium",       use: "Middle Eastern spiced herb preparations use this combination in falafel and dips." },
    { with: "sage",          strength: 5, effect: "Woody allium",        use: "Together in compound butters for pasta — chives balance sage's intensity well." },
  ],
  tarragon: [
    { with: "chives",        strength: 8, effect: "Allium anise",        use: "Two of the four fines herbes. Together they define classic French herb preparations." },
    { with: "parsley",       strength: 8, effect: "Bright anise",        use: "Together in fines herbes, béarnaise, and sauce gribiche — the French herb canon." },
    { with: "lemon",         strength: 8, effect: "Citrus anise",        use: "Together they perfume chicken dishes and vinaigrettes with a distinctly French elegance." },
    { with: "dill",          strength: 6, effect: "Anise fresh",         use: "Both have anise notes — together in French-style fish dishes and herby sauces." },
    { with: "black_pepper",  strength: 6, effect: "Spiced anise",        use: "Together in béarnaise sauce — pepper sharpens tarragon's anise quality beautifully." },
    { with: "mustard",       strength: 7, effect: "Sharp anise",         use: "Together they define sauce ravigote and French-style vinaigrettes for cold meats." },
    { with: "garlic",        strength: 6, effect: "Pungent anise",       use: "Together in compound butters and marinades for chicken, fish, and veal." },
    { with: "fennel_seed",   strength: 7, effect: "Double anise",        use: "Intensified anise character in fish preparations and French-style spice rubs." },
    { with: "cinnamon",      strength: 3, effect: "Warm anise",          use: "Persian herb-spice preparations use this combination in rice dishes and stews." },
  ],
  lemongrass: [
    { with: "ginger",        strength: 10,effect: "Citrus heat",         use: "The essential Southeast Asian aromatic duo. Together in every Thai, Vietnamese, and Indonesian soup." },
    { with: "cilantro",      strength: 7, effect: "Citrus tropical",     use: "The Southeast Asian herb duo in Thai soups, Vietnamese noodle broths, and marinades." },
    { with: "lime",          strength: 10,effect: "Double citrus",       use: "Together with fish sauce they create the definitive Thai flavor profile." },
    { with: "garlic",        strength: 8, effect: "Pungent citrus",      use: "The aromatic base of Southeast Asian curry pastes and marinades — vivid and complex." },
    { with: "turmeric",      strength: 7, effect: "Golden citrus",       use: "Together in yellow curry paste and Indonesian rendang — warm and aromatic." },
    { with: "cardamom",      strength: 6, effect: "Floral citrus",       use: "Used in Southeast Asian spiced drinks and Vietnamese pho-style broths." },
    { with: "star_anise",    strength: 6, effect: "Anise citrus",        use: "Together in Vietnamese pho broth and some Thai preparations for aromatic depth." },
    { with: "cinnamon",      strength: 5, effect: "Warm citrus",         use: "Indonesian and Malaysian spice pastes use this combination in rendang and curries." },
    { with: "black_pepper",  strength: 7, effect: "Spiced citrus",       use: "Together in Southeast Asian dry rubs and marinades for grilled meats and seafood." },
  ],
  turmeric: [
    { with: "black_pepper",  strength: 10,effect: "Golden bioactive",    use: "Piperine increases curcumin absorption 2,000%. The most important health pairing in the kitchen." },
    { with: "cumin",         strength: 9, effect: "Earthy golden",       use: "The core of every Indian curry — inseparable in dal, rice, and vegetable preparations." },
    { with: "coriander",     strength: 9, effect: "Aromatic golden",     use: "Together they form the base of South Asian spice blends. Cumin + coriander + turmeric = curry base." },
    { with: "ginger",        strength: 8, effect: "Warm golden",         use: "Together in golden milk, Indian curry bases, and anti-inflammatory tonics." },
    { with: "cinnamon",      strength: 7, effect: "Warming golden",      use: "Together in golden milk and Moroccan-spiced dishes where both contribute warm depth." },
    { with: "cardamom",      strength: 6, effect: "Floral golden",       use: "Together in Indian rice dishes, biryanis, and some Moroccan preparations." },
    { with: "garlic",        strength: 7, effect: "Pungent golden",      use: "Together they build the aromatic base of virtually all Indian vegetable and lentil dishes." },
    { with: "cilantro",      strength: 6, effect: "Golden green",        use: "Together in Indian dal, rice dishes, and chutneys where warm spice meets cool herb." },
    { with: "lemongrass",    strength: 7, effect: "Golden citrus",       use: "Together in yellow curry paste and Indonesian rendang — warm and aromatic." },
  ],
  cumin: [
    { with: "coriander",     strength: 10,effect: "Earthy aromatic",     use: "The most fundamental spice pairing in the world. Together they define South Asian, Middle Eastern, and Mexican cuisines." },
    { with: "turmeric",      strength: 9, effect: "Earthy golden",       use: "The core of every Indian curry — inseparable in dal, rice, and vegetable preparations." },
    { with: "cilantro",      strength: 10,effect: "Earthy green warmth", use: "The essential duo of Mexican, Indian, and Middle Eastern cuisines — inseparable in most spice blends." },
    { with: "black_pepper",  strength: 7, effect: "Double heat",         use: "Together they build the aromatic heat base of Mexican and Indian spice blends." },
    { with: "cardamom",      strength: 7, effect: "Earthy floral",       use: "Together in garam masala and Middle Eastern baharat — warm, complex, and deeply aromatic." },
    { with: "cinnamon",      strength: 8, effect: "Warm earthy",         use: "Moroccan ras el hanout duo — together they season tagines, lamb, and slow-cooked stews." },
    { with: "garlic",        strength: 8, effect: "Savory earthy",       use: "Together they build the spiced aromatic base of Tex-Mex, Indian, and Mediterranean dishes." },
    { with: "paprika",       strength: 8, effect: "Smoky earthy",        use: "The chili and barbecue spice foundation — together in rubs, chili, and smoked meat seasoning." },
    { with: "oregano",       strength: 7, effect: "Earthy herbal",       use: "The Mexican herb-spice pairing in chili, enchiladas, and slow-cooked pork." },
  ],
  cinnamon: [
    { with: "star_anise",    strength: 10,effect: "Sweet warm anise",    use: "The two pillars of mulled wine and stewed fruits. Together they create an irresistible aromatic warmth." },
    { with: "cloves",        strength: 10,effect: "Deep warming",        use: "The classic spiced duo for mulled wine, Christmas baking, and braised meats globally." },
    { with: "cardamom",      strength: 9, effect: "Floral warmth",       use: "The chai duo. Together they create the warming aromatic base of spiced teas and baked goods." },
    { with: "ginger",        strength: 9, effect: "Warm spiced",         use: "Together they define gingerbread, spiced apple desserts, and warming winter drinks." },
    { with: "nutmeg",        strength: 8, effect: "Autumn warmth",       use: "The quintessential autumn spice pairing — together in pumpkin pie, eggnog, and spiced cakes." },
    { with: "cumin",         strength: 8, effect: "Warm earthy",         use: "Moroccan ras el hanout duo — together they season tagines, lamb, and slow-cooked stews." },
    { with: "black_pepper",  strength: 7, effect: "Warm spiced bite",    use: "Together in masala chai and Moroccan spice blends where warmth and heat combine." },
    { with: "vanilla",       strength: 8, effect: "Sweet warmth",        use: "The dessert duo. Together they perfume custards, ice cream, and classic baked goods." },
    { with: "cocoa",         strength: 8, effect: "Chocolate spice",     use: "Mexican mole and spiced chocolate traditions rely on this combination for depth." },
  ],
  paprika: [
    { with: "cumin",         strength: 8, effect: "Smoky earthy",        use: "The chili and barbecue spice foundation — together in rubs, chili, and smoked meat seasoning." },
    { with: "garlic",        strength: 9, effect: "Smoky pungent",       use: "Spanish sofrito and chorizo spicing are built on this combination." },
    { with: "oregano",       strength: 7, effect: "Red herbal warmth",   use: "Together in Spanish chorizo seasoning, paprikash, and Mediterranean spice rubs." },
    { with: "black_pepper",  strength: 7, effect: "Double heat",         use: "Together in Hungarian goulash and BBQ rubs — pepper sharpens paprika's warmth." },
    { with: "coriander",     strength: 6, effect: "Aromatic red",        use: "Together in Middle Eastern and North African spice blends like ras el hanout." },
    { with: "cinnamon",      strength: 5, effect: "Warm red",            use: "Together in Moroccan kefta and some Spanish preparations where warm spices combine." },
    { with: "thyme",         strength: 6, effect: "Herbal red",          use: "Together in Spanish-style braises and Provençal chicken with paprika." },
    { with: "lemon",         strength: 6, effect: "Bright smoky",        use: "Smoked paprika and lemon together season seafood, hummus, and roasted vegetables brilliantly." },
    { with: "caraway",       strength: 7, effect: "Earthy smoky",        use: "The Hungarian goulash combination — together they define the paprikash flavor profile." },
  ],
  cardamom: [
    { with: "cinnamon",      strength: 9, effect: "Floral warmth",       use: "The chai duo. Together they create the warming aromatic base of spiced teas and baked goods." },
    { with: "cloves",        strength: 8, effect: "Warm floral depth",   use: "Together in garam masala and mulled wine — layered warmth and floral complexity." },
    { with: "ginger",        strength: 8, effect: "Warm aromatic",       use: "Together in masala chai, gingerbread, and Middle Eastern pastries — warming and complex." },
    { with: "black_pepper",  strength: 7, effect: "Floral heat",         use: "Garam masala duo. Together pepper sharpens cardamom's sweetness in Indian spice blends." },
    { with: "saffron",       strength: 9, effect: "Golden floral",       use: "The Persian and Indian luxury pairing for rice, biryani, and celebratory desserts." },
    { with: "rose",          strength: 8, effect: "Floral perfumed",     use: "Together in Middle Eastern and Persian sweets — together they create an intoxicating aroma." },
    { with: "vanilla",       strength: 7, effect: "Sweet floral",        use: "Scandinavian baking duo — together in cardamom buns and vanilla-scented pastries." },
    { with: "cumin",         strength: 7, effect: "Earthy floral",       use: "Together in garam masala and Middle Eastern baharat — warm, complex, and deeply aromatic." },
    { with: "lemongrass",    strength: 6, effect: "Floral citrus",       use: "Used in Southeast Asian spiced drinks and Vietnamese pho-style broths." },
  ],
  saffron: [
    { with: "cardamom",      strength: 9, effect: "Golden floral",       use: "The Persian and Indian luxury pairing for rice, biryani, and celebratory desserts." },
    { with: "turmeric",      strength: 7, effect: "Double golden",       use: "Together they create the vivid golden color of Persian rice and celebratory dishes." },
    { with: "cinnamon",      strength: 6, effect: "Warm golden",         use: "Together in Persian stews and Indian biryani where warmth meets floral luxury." },
    { with: "lemon",         strength: 7, effect: "Golden bright",       use: "Together in Moroccan tagines and risotto Milanese — bright and aromatic." },
    { with: "garlic",        strength: 6, effect: "Golden pungent",      use: "Together in paella and bouillabaisse — they define the flavor of these iconic dishes." },
    { with: "fennel_seed",   strength: 6, effect: "Golden anise",        use: "Together in bouillabaisse and Provençal fish soups — a classic Mediterranean pairing." },
    { with: "rose",          strength: 7, effect: "Floral golden",       use: "Together in Persian and Indian celebration dishes for an extraordinary perfumed luxury." },
    { with: "vanilla",       strength: 5, effect: "Sweet golden",        use: "Together in saffron-scented panna cotta and some Scandinavian desserts." },
    { with: "black_pepper",  strength: 5, effect: "Golden spiced",       use: "Together in Persian and Indian preparations — pepper amplifies saffron's aroma slightly." },
  ],
  coriander: [
    { with: "cumin",         strength: 10,effect: "Earthy aromatic",     use: "The most fundamental spice pairing in the world. Together they define South Asian, Middle Eastern, and Mexican cuisines." },
    { with: "turmeric",      strength: 9, effect: "Aromatic golden",     use: "Together they form the base of South Asian spice blends. Cumin + coriander + turmeric = curry base." },
    { with: "black_pepper",  strength: 7, effect: "Aromatic heat",       use: "Together in ras el hanout and garam masala — they build aromatic complexity." },
    { with: "cinnamon",      strength: 7, effect: "Warm aromatic",       use: "Together in Middle Eastern and Moroccan spice blends for a warm, layered complexity." },
    { with: "cilantro",      strength: 8, effect: "Seed and leaf",       use: "The same plant — using both forms together layers complexity in Indian and Middle Eastern dishes." },
    { with: "cardamom",      strength: 7, effect: "Floral aromatic",     use: "Together in garam masala and baharat — both contribute to complex, warm spice blends." },
    { with: "garlic",        strength: 7, effect: "Pungent aromatic",    use: "Together in chermoula and spiced meat preparations across the Middle East and North Africa." },
    { with: "ginger",        strength: 7, effect: "Warm aromatic",       use: "Together in curry pastes and marinades — ginger's heat amplifies coriander's citrus." },
    { with: "fennel_seed",   strength: 6, effect: "Anise aromatic",      use: "Together in some Indian spice blends and Moroccan preparations for layered aromatic depth." },
  ],
  cloves: [
    { with: "cinnamon",      strength: 10,effect: "Deep warming",        use: "The classic spiced duo for mulled wine, Christmas baking, and braised meats globally." },
    { with: "star_anise",    strength: 9, effect: "Deep anise warm",     use: "Together in mulled wine, Chinese five spice, and braised meats — intense and complex." },
    { with: "cardamom",      strength: 8, effect: "Warm floral depth",   use: "Together in garam masala and mulled wine — layered warmth and floral complexity." },
    { with: "black_pepper",  strength: 8, effect: "Deep heat",           use: "Together they form the backbone of garam masala — both are intensely aromatic." },
    { with: "nutmeg",        strength: 8, effect: "Deep warming",        use: "The holiday baking duo — together in pumpkin pie, gingerbread, and spiced cakes." },
    { with: "ginger",        strength: 7, effect: "Warm deep",           use: "Together in gingerbread, spiced wines, and festive baking around the world." },
    { with: "allspice",      strength: 8, effect: "Deep complex",        use: "Together in Jamaican jerk seasoning and Caribbean spice blends — deeply aromatic." },
    { with: "orange",        strength: 8, effect: "Citrus spiced",       use: "The pomander pairing — together in mulled wine and orange-spiced desserts." },
    { with: "vanilla",       strength: 5, effect: "Sweet deep",          use: "Together in some spiced custards and Christmas pudding traditions." },
  ],
  ginger: [
    { with: "lemongrass",    strength: 10,effect: "Citrus heat",         use: "The essential Southeast Asian aromatic duo. Together in every Thai, Vietnamese, and Indonesian soup." },
    { with: "garlic",        strength: 9, effect: "Pungent warm",        use: "The foundation of Chinese, Japanese, and Korean cooking. Inseparable in stir-fries and marinades." },
    { with: "cinnamon",      strength: 9, effect: "Warm spiced",         use: "Together they define gingerbread, spiced apple desserts, and warming winter drinks." },
    { with: "cardamom",      strength: 8, effect: "Warm aromatic",       use: "Together in masala chai, gingerbread, and Middle Eastern pastries — warming and complex." },
    { with: "turmeric",      strength: 8, effect: "Warm golden",         use: "Together in golden milk, Indian curry bases, and anti-inflammatory tonics." },
    { with: "soy",           strength: 9, effect: "Umami warmth",        use: "The teriyaki and stir-fry foundation — together they create umami-rich Asian glazes." },
    { with: "cloves",        strength: 7, effect: "Warm deep",           use: "Together in gingerbread, spiced wines, and festive baking around the world." },
    { with: "black_pepper",  strength: 8, effect: "Double heat",         use: "Together in masala chai and spiced preparations where layered heat is needed." },
    { with: "lime",          strength: 8, effect: "Warm citrus",         use: "Together in Southeast Asian dipping sauces, marinades, and cocktails." },
  ],
  black_pepper: [
    { with: "turmeric",      strength: 10,effect: "Golden bioactive",    use: "Piperine increases curcumin absorption 2,000%. The most important health pairing in the kitchen." },
    { with: "cinnamon",      strength: 7, effect: "Warm spiced bite",    use: "Together in masala chai and Moroccan spice blends where warmth and heat combine." },
    { with: "garlic",        strength: 9, effect: "Pungent heat",        use: "Together they season everything — the universal two-punch flavor foundation of global cooking." },
    { with: "lemon",         strength: 8, effect: "Bright spiced",       use: "Together they create lemon pepper — the simplest and most versatile seasoning for fish and chicken." },
    { with: "coriander",     strength: 7, effect: "Aromatic heat",       use: "Together in ras el hanout and garam masala — they build aromatic complexity." },
    { with: "cardamom",      strength: 7, effect: "Floral heat",         use: "Garam masala duo. Together pepper sharpens cardamom's sweetness in Indian spice blends." },
    { with: "cloves",        strength: 8, effect: "Deep heat",           use: "Together they form the backbone of garam masala — both are intensely aromatic." },
    { with: "ginger",        strength: 8, effect: "Double heat",         use: "Together in masala chai and spiced preparations where layered heat is needed." },
    { with: "parsley",       strength: 7, effect: "Spiced fresh",        use: "Together they season virtually everything — the universal finishing herb and spice combination." },
  ],
  star_anise: [
    { with: "cinnamon",      strength: 10,effect: "Sweet warm anise",    use: "The two pillars of mulled wine and stewed fruits. Together they create irresistible aromatic warmth." },
    { with: "cloves",        strength: 9, effect: "Deep anise warm",     use: "Together in mulled wine, Chinese five spice, and braised meats — intense and complex." },
    { with: "fennel_seed",   strength: 9, effect: "Double anise",        use: "Intensified anise layering in Chinese five spice and pho broth — both contribute the same note." },
    { with: "ginger",        strength: 7, effect: "Anise warm",          use: "Together in Chinese red braised pork and Vietnamese pho — foundational pairing." },
    { with: "cardamom",      strength: 7, effect: "Anise floral",        use: "Together in pho broth and some Indian preparations — complex and aromatic." },
    { with: "black_pepper",  strength: 6, effect: "Anise heat",          use: "Together in Chinese five spice for a balanced aromatic-heat combination." },
    { with: "lemongrass",    strength: 6, effect: "Anise citrus",        use: "Together in Vietnamese pho broth and some Thai preparations for aromatic depth." },
    { with: "orange",        strength: 7, effect: "Anise citrus bright", use: "Together in mulled wine and braised duck — citrus opens up star anise's sweetness." },
    { with: "soy",           strength: 7, effect: "Umami anise",         use: "Chinese red braising liquid is built on this combination — deep, sweet, and savory." },
  ],
  mustard: [
    { with: "dill",          strength: 8, effect: "Sharp tangy",         use: "The gravlax combination — together they cure salmon with a sharp, complex finish." },
    { with: "honey",         strength: 9, effect: "Sweet sharp",         use: "Honey mustard — one of the great flavor pairings for glazing meats and dipping." },
    { with: "tarragon",      strength: 7, effect: "Sharp anise",         use: "Together they define sauce ravigote and French-style vinaigrettes for cold meats." },
    { with: "black_pepper",  strength: 7, effect: "Double bite",         use: "Together they season steak au poivre sauce and sharp meat preparations." },
    { with: "garlic",        strength: 7, effect: "Sharp pungent",       use: "Together in vinaigrettes, aioli variations, and spiced meat marinades." },
    { with: "lemon",         strength: 7, effect: "Bright sharp",        use: "Together in French vinaigrettes — mustard emulsifies, lemon brightens, together perfect." },
    { with: "coriander",     strength: 6, effect: "Aromatic sharp",      use: "Together in pickling brines and Indian spiced mustard preparations." },
    { with: "turmeric",      strength: 6, effect: "Golden sharp",        use: "Together in Indian spiced mustard pickle and American-style yellow mustard coloring." },
    { with: "fennel_seed",   strength: 5, effect: "Anise sharp",         use: "Together in some Italian sausage seasoning and pickling preparations." },
  ],
  fennel_seed: [
    { with: "star_anise",    strength: 9, effect: "Double anise",        use: "Intensified anise layering in Chinese five spice and pho broth — both contribute the same note." },
    { with: "dill",          strength: 7, effect: "Double anise",        use: "The anise pairing for pickles, cured fish, and Scandinavian-style preparations." },
    { with: "coriander",     strength: 6, effect: "Anise aromatic",      use: "Together in some Indian spice blends and Moroccan preparations for layered aromatic depth." },
    { with: "black_pepper",  strength: 7, effect: "Anise heat",          use: "Together in Italian sausage and salami for a balanced aromatic heat." },
    { with: "garlic",        strength: 7, effect: "Anise pungent",       use: "Together in Italian sausage making — the defining flavors of finocchiona salami." },
    { with: "red_pepper",    strength: 7, effect: "Anise heat",          use: "Together in Italian sausage and some Indian preparations." },
    { with: "tarragon",      strength: 7, effect: "Double anise",        use: "Intensified anise character in fish preparations and French-style spice rubs." },
    { with: "lemon",         strength: 7, effect: "Anise citrus",        use: "Together in Mediterranean fish dishes and Provençal bouillabaisse-style preparations." },
    { with: "saffron",       strength: 6, effect: "Golden anise",        use: "Together in bouillabaisse and Provençal fish soups — a classic Mediterranean pairing." },
  ],
  elderberry: [
    { with: "ginger",       strength: 9,  effect: "Immune warmth",     use: "The cold-season powerhouse duo. Together in syrups, teas, and tonics — ginger's heat activates elderberry's antiviral compounds." },
    { with: "cinnamon",     strength: 8,  effect: "Warm sweet berry",  use: "Together in elderberry syrup and mulled wine — warming spices enhance the berry's sweetness and preservation." },
    { with: "cloves",       strength: 7,  effect: "Deep berry warmth", use: "Medieval elderberry wine and modern immune syrups both use this combination for deep warming complexity." },
    { with: "mint",         strength: 6,  effect: "Cool berry",        use: "Elderberry and mint together in herbal teas and cold drinks — mint's menthol lifts the berry's depth." },
    { with: "lemon",        strength: 7,  effect: "Berry citrus",      use: "Lemon's vitamin C works synergistically with elderberry's antioxidants. Together in cold-remedy drinks." },
    { with: "black_pepper", strength: 5,  effect: "Berry spiced",      use: "A pinch of pepper in elderberry syrup increases bioavailability of polyphenols through piperine's absorption enhancement." },
    { with: "rosemary",     strength: 5,  effect: "Woodland berry",    use: "Together in artisan elderberry shrubs and drinking vinegars where herbal complexity is desired." },
    { with: "cardamom",     strength: 6,  effect: "Floral berry",      use: "Cardamom's floral warmth complements elderberry in Scandinavian-style holiday drinks and preserves." },
    { with: "star_anise",   strength: 6,  effect: "Anise berry",       use: "Together in mulled elderberry wine and spiced cordials — star anise adds a warming anise backbone." },
  ],
  burdock: [
    { with: "dandelion",    strength: 9,  effect: "Deep detox",        use: "Dr. Sebi's classic liver cleanse combination. Together they purify blood, support the liver, and clear skin conditions." },
    { with: "ginger",       strength: 8,  effect: "Warming cleanse",   use: "Ginger's warming and anti-inflammatory properties amplify burdock's detox action in teas and decoctions." },
    { with: "nettle",       strength: 8,  effect: "Iron cleanse",      use: "Both are high in iron and minerals. Together in Dr. Sebi's Bio Ferro formula for blood building and purification." },
    { with: "turmeric",     strength: 7,  effect: "Golden detox",      use: "Turmeric's curcumin and burdock's inulin work synergistically to reduce inflammation and support liver function." },
    { with: "lemongrass",   strength: 6,  effect: "Citrus purifier",   use: "Lemongrass's antimicrobial properties complement burdock's blood-cleansing action in herbal blends." },
    { with: "cinnamon",     strength: 5,  effect: "Warm root",         use: "Cinnamon masks burdock's bitter earthiness while adding blood sugar regulation benefits to the blend." },
    { with: "black_pepper", strength: 6,  effect: "Activated detox",   use: "Piperine from pepper increases bioavailability of burdock's arctigenin and other active compounds." },
    { with: "saffron",      strength: 4,  effect: "Golden root",       use: "A luxury herbal blend — saffron's anti-inflammatory compounds synergise with burdock's detox action." },
    { with: "elderberry",   strength: 7,  effect: "Berry purifier",    use: "Together in Dr. Sebi's Bio Ferro formula — both support blood building, immune function, and detoxification." },
  ],
  blue_vervain: [
    { with: "valerian",     strength: 9,  effect: "Deep calming",      use: "Dr. Sebi's Nerve/Stress Relief formula. Together they address anxiety, insomnia, and nervous system exhaustion." },
    { with: "elderberry",   strength: 6,  effect: "Calm immunity",     use: "Together in immune and stress support formulas — both are key Dr. Sebi approved herbs." },
    { with: "burdock",      strength: 7,  effect: "Cleanse calm",      use: "Together they address stress-related skin conditions by calming the nervous system and purifying the blood." },
    { with: "lavender",     strength: 8,  effect: "Floral calm",       use: "Lavender's linalool and vervain's verbenalin both modulate GABA receptors for anxiety relief." },
    { with: "mint",         strength: 7,  effect: "Cool nerves",       use: "Mint's menthol adds digestive relief to vervain's nervine action — for stress-related gut issues." },
    { with: "chamomile",    strength: 8,  effect: "Gentle calm",       use: "Both are traditional nervines. Together they make the most effective calming herbal tea combination." },
    { with: "lemongrass",   strength: 5,  effect: "Citrus calm",       use: "Lemongrass's citral compounds complement vervain in calming blends used throughout Caribbean folk medicine." },
    { with: "ginger",       strength: 5,  effect: "Warming nerves",    use: "A small amount of ginger in blue vervain tea improves the bitter taste and adds circulation benefits." },
    { with: "nettle",       strength: 6,  effect: "Nourish calm",      use: "Nettle's minerals nourish a depleted nervous system while vervain calms it — a restorative pairing." },
  ],
  dandelion: [
    { with: "burdock",      strength: 9,  effect: "Deep detox",        use: "Dr. Sebi's classic liver cleanse combination. Together they purify blood, support the liver, and clear skin." },
    { with: "nettle",       strength: 8,  effect: "Mineral cleanse",   use: "Both are mineral powerhouses. Together in spring tonic teas for cleansing and nutritive replenishment." },
    { with: "ginger",       strength: 7,  effect: "Warm liver",        use: "Ginger stimulates bile flow and reduces nausea, amplifying dandelion's liver-cleansing properties." },
    { with: "lemon",        strength: 8,  effect: "Citrus detox",      use: "Lemon's vitamin C and enzymes support dandelion's detox pathways. The classic morning liver tonic." },
    { with: "turmeric",     strength: 8,  effect: "Golden liver",      use: "Together they are the most potent plant-based liver support combination — used in herbalism globally." },
    { with: "elderberry",   strength: 6,  effect: "Detox immunity",    use: "Together in spring cleanse formulas that aim to both detoxify and boost immune resilience." },
    { with: "black_pepper", strength: 6,  effect: "Activated bitters", use: "Piperine increases absorption of dandelion's bitter sesquiterpene lactones and flavonoid compounds." },
    { with: "cinnamon",     strength: 5,  effect: "Sweet bitters",     use: "Cinnamon moderates dandelion's strong bitterness and adds blood sugar regulation to the blend." },
    { with: "mint",         strength: 6,  effect: "Cool liver",        use: "Mint's digestive properties complement dandelion's liver support in post-meal herbal teas." },
  ],
  nettle: [
    { with: "dandelion",    strength: 8,  effect: "Mineral cleanse",   use: "Both are mineral powerhouses. Together in spring tonic teas for cleansing and nutritive replenishment." },
    { with: "burdock",      strength: 8,  effect: "Iron cleanse",      use: "Both are high in iron and minerals. Together in Dr. Sebi's Bio Ferro formula for blood building." },
    { with: "mint",         strength: 7,  effect: "Iron fresh",        use: "Mint makes nettle tea palatable and adds digestive benefits. The classic nettle tea improvement." },
    { with: "lemon",        strength: 7,  effect: "Iron vitamin C",    use: "Vitamin C dramatically improves non-heme iron absorption from nettle. Always combine with citrus." },
    { with: "elderberry",   strength: 6,  effect: "Berry iron",        use: "Together in nourishing blood-building teas and Dr. Sebi's anti-anaemia herbal formulas." },
    { with: "ginger",       strength: 6,  effect: "Warm nourish",      use: "Ginger's warming action improves circulation, helping distribute nettle's iron through the body." },
    { with: "blue_vervain", strength: 6,  effect: "Nourish calm",      use: "Nettle's minerals nourish a depleted nervous system while vervain calms it — a restorative pairing." },
    { with: "fennel_seed",  strength: 5,  effect: "Anise nourish",     use: "Fennel's digestive action supports absorption of nettle's minerals in the gut." },
    { with: "rosemary",     strength: 5,  effect: "Herbal nourish",    use: "Together in mineral-rich hair and scalp rinses — both herbs support hair growth and scalp health." },
  ],
  irish_moss: [
    { with: "bladderwrack", strength: 9,  effect: "Ocean minerals",    use: "Dr. Sebi's foundational sea vegetable pairing. Together they provide the full spectrum of ocean minerals." },
    { with: "elderberry",   strength: 7,  effect: "Immune minerals",   use: "Sea moss's minerals amplify elderberry's immune compounds — a powerful antiviral and nutritive duo." },
    { with: "ginger",       strength: 7,  effect: "Warming sea",       use: "Ginger's warming action pairs with sea moss's mineral density for a powerful gut-healing tonic." },
    { with: "cinnamon",     strength: 6,  effect: "Warm ocean",        use: "Together in sea moss gel drinks — cinnamon improves taste, adds warmth, and supports blood sugar regulation." },
    { with: "vanilla",      strength: 6,  effect: "Sweet ocean",       use: "Vanilla sea moss smoothies are the most popular way to consume sea moss — flavour pairing is perfect." },
    { with: "dandelion",    strength: 6,  effect: "Ocean cleanse",     use: "Together they address both mineral deficiency and liver toxicity — a comprehensive cleanse combination." },
    { with: "nettle",       strength: 7,  effect: "Double minerals",   use: "Both are extreme mineral sources — together they address deficiency and inflammation simultaneously." },
    { with: "burdock",      strength: 6,  effect: "Sea detox",         use: "Sea moss coats and soothes the gut while burdock purifies the blood — complementary detox action." },
    { with: "cardamom",     strength: 5,  effect: "Floral ocean",      use: "Cardamom's digestive properties and pleasant flavour make sea moss gel more enjoyable and effective." },
  ],
  allspice: [
    { with: "cinnamon",     strength: 9,  effect: "Double warm",       use: "The Christmas spice duo. Together they define warm baked goods, mulled wine, and holiday confections worldwide." },
    { with: "cloves",       strength: 9,  effect: "Phenol depth",      use: "Both share eugenol — together they create an intensely warm, deep aromatic base for braises and baking." },
    { with: "ginger",       strength: 8,  effect: "Warm spiced",       use: "Jerk seasoning's heart. Together they create the Caribbean's most recognisable aromatic warmth." },
    { with: "black_pepper", strength: 7,  effect: "Warm heat",         use: "Together in Jamaican jerk and Middle Eastern baharat — warmth and heat in layered complexity." },
    { with: "nutmeg",       strength: 8,  effect: "Holiday warm",      use: "The classic mixed spice combination — together in Christmas pudding, fruit cakes, and spiced cookies." },
    { with: "star_anise",   strength: 7,  effect: "Phenol anise",      use: "Both share sweet warming phenols — together they create the base of complex spiced braises and drinks." },
    { with: "thyme",        strength: 8,  effect: "Herb-spice jerk",   use: "Jerk's defining herb-spice pairing. Together they season the Caribbean's most iconic grilled meat." },
    { with: "cumin",        strength: 6,  effect: "Earthy warm",       use: "Together in Middle Eastern baharat and some Mexican spice blends for grounding warmth." },
    { with: "cardamom",     strength: 6,  effect: "Floral warm",       use: "Together in spiced desserts and some Persian and Middle Eastern preparations." },
  ],
  nutmeg: [
    { with: "cinnamon",     strength: 8,  effect: "Autumn warmth",     use: "The quintessential autumn spice pairing — together in pumpkin pie, eggnog, and spiced cakes." },
    { with: "cloves",       strength: 8,  effect: "Deep warming",      use: "The holiday baking trio with allspice — together in Christmas pudding, gingerbread, and spiced cakes." },
    { with: "allspice",     strength: 8,  effect: "Holiday warm",      use: "The classic mixed spice combination — together in Christmas pudding, fruit cakes, and spiced cookies." },
    { with: "cardamom",     strength: 7,  effect: "Floral warm",       use: "Together in garam masala and some South Asian sweet preparations for layered aromatic warmth." },
    { with: "black_pepper", strength: 6,  effect: "Warm bite",         use: "Together in béchamel and white sauces — pepper sharpens nutmeg's warmth for savoury applications." },
    { with: "vanilla",      strength: 7,  effect: "Sweet warm",        use: "Together in custards, eggnog, and creamy desserts — both amplify the sweetness of dairy beautifully." },
    { with: "sage",         strength: 6,  effect: "Woody warm",        use: "Together in Italian stuffings and gnocchi — sage balances nutmeg's sweetness in savoury applications." },
    { with: "ginger",       strength: 7,  effect: "Warm double",       use: "Together in gingerbread and spiced cakes — both are warming terpene spices that amplify each other." },
    { with: "star_anise",   strength: 5,  effect: "Warm anise",        use: "Together in some Middle Eastern and South Asian spice blends where warm complexity is needed." },
  ],
  vanilla: [
    { with: "cinnamon",     strength: 8,  effect: "Sweet warmth",      use: "The dessert duo. Together they perfume custards, ice cream, and classic baked goods universally." },
    { with: "cardamom",     strength: 7,  effect: "Sweet floral",      use: "Scandinavian baking duo — together in cardamom buns and vanilla-scented pastries." },
    { with: "nutmeg",       strength: 7,  effect: "Sweet warm",        use: "Together in custards, eggnog, and creamy desserts — both amplify dairy's sweetness beautifully." },
    { with: "saffron",      strength: 5,  effect: "Sweet golden",      use: "Together in saffron-scented panna cotta and some Scandinavian desserts for floral luxury." },
    { with: "cloves",       strength: 5,  effect: "Sweet deep",        use: "Together in some spiced custards and Christmas pudding traditions." },
    { with: "ginger",       strength: 6,  effect: "Sweet warm bite",   use: "Vanilla ginger is a classic pairing in biscuits, ice creams, and flavoured drinks." },
    { with: "lavender",     strength: 7,  effect: "Warm floral",       use: "Used together in crème brûlée, panna cotta, and shortbread for a sophisticated perfumed dessert." },
    { with: "irish_moss",   strength: 6,  effect: "Sweet ocean",       use: "Vanilla sea moss smoothies are the most popular way to consume sea moss — flavour pairing is perfect." },
    { with: "allspice",     strength: 5,  effect: "Warm vanilla",      use: "Together in Caribbean rum-based desserts and some Creole pudding traditions." },
  ],
  sumac: [
    { with: "thyme",        strength: 9,  effect: "Za'atar essence",   use: "Together with sesame they make za'atar — the Middle East's most ubiquitous spice blend on flatbreads." },
    { with: "cumin",        strength: 7,  effect: "Earthy tart",       use: "Together in Middle Eastern spice rubs for lamb and chicken — earthiness plus acidity is a perfect balance." },
    { with: "oregano",      strength: 7,  effect: "Mediterranean tart",use: "Together in za'atar-style blends and Eastern Mediterranean herb-spice mixes for meats and flatbread." },
    { with: "black_pepper", strength: 6,  effect: "Tart heat",         use: "Together as a dry rub for grilled meats — sumac's acidity and pepper's heat create a perfect balance." },
    { with: "lemon",        strength: 8,  effect: "Double acid",       use: "Together in salad dressings and marinades where layered acidity with different profiles is desired." },
    { with: "garlic",       strength: 7,  effect: "Tart pungent",      use: "Together in Middle Eastern fattoush dressing and kebab marinades — a classic combination." },
    { with: "paprika",      strength: 6,  effect: "Red spiced tart",   use: "Together in North African-inspired spice rubs and grilling seasonings for a warm-acid combination." },
    { with: "coriander",    strength: 6,  effect: "Aromatic tart",     use: "Together in Middle Eastern spice blends like baharat where aromatic complexity meets bright acidity." },
    { with: "allspice",     strength: 5,  effect: "Warm tart",         use: "Together in some Levantine spice blends for stuffed vegetables and slow-cooked meat dishes." },
  ],
  annatto: [
    { with: "cumin",        strength: 9,  effect: "Latin base",        use: "The foundational Latin American achiote-cumin combination for rice, stews, and braised meats." },
    { with: "oregano",      strength: 8,  effect: "Red herbal",        use: "Together in recado rojo paste and Mexican adobo — the core flavour of cochinita pibil." },
    { with: "garlic",       strength: 8,  effect: "Red pungent",       use: "Together they build the flavour base of Caribbean sofrito and Yucatecan achiote pastes." },
    { with: "black_pepper", strength: 7,  effect: "Red heat",          use: "Together in achiote seasoning paste — pepper sharpens annatto's mild earthiness." },
    { with: "coriander",    strength: 7,  effect: "Red aromatic",      use: "Together in recado rojo and Caribbean spice blends for slow-roasted meats and stews." },
    { with: "cinnamon",     strength: 6,  effect: "Warm red",          use: "Together in Mexican mole colorado and some Yucatecan preparations where warmth meets colour." },
    { with: "cloves",       strength: 5,  effect: "Deep red",          use: "Together in some Caribbean and Central American spice pastes for slow-cooked pork and poultry." },
    { with: "paprika",      strength: 7,  effect: "Double red",        use: "Together for maximum golden-red colour and mild smoky-earthy flavour in rice, stews, and chicken." },
    { with: "turmeric",     strength: 6,  effect: "Double golden",     use: "Both are natural colourants — together in some Southeast Asian preparations for vivid yellow-orange colour." },
  ],
  chili: [
    { with: "garlic",       strength: 10, effect: "Pungent fire",      use: "The world's most common flavour pairing. Together they are the foundation of virtually every cuisine's heat." },
    { with: "cumin",        strength: 9,  effect: "Earthy fire",       use: "The Mexican and Indian fire-earth pairing — inseparable in chili, curries, and spice blends globally." },
    { with: "coriander",    strength: 8,  effect: "Aromatic fire",     use: "Together in curry pastes, harissa, and chili powders — coriander's citrus rounds chili's raw heat." },
    { with: "ginger",       strength: 8,  effect: "Double heat",       use: "Together they create the layered heat of Thai and Indian cooking — different receptors, complementary fire." },
    { with: "lemon",        strength: 7,  effect: "Bright fire",       use: "Citrus reduces perceived heat while amplifying chili's fruit flavour. Together in hot sauces and ceviche." },
    { with: "black_pepper", strength: 7,  effect: "Double pungent",    use: "Both activate TRPV1 pain receptors — together they create a synergistic and complex layered heat." },
    { with: "oregano",      strength: 7,  effect: "Herbal fire",       use: "Together in Mexican chili powder and Italian chili-herb blends for pizza, pasta, and braised meats." },
    { with: "cinnamon",     strength: 6,  effect: "Warm fire",         use: "Mexican mole and Middle Eastern baharat use this pairing — warmth and heat together." },
    { with: "chocolate",    strength: 8,  effect: "Chocolate fire",    use: "Mole negro and Oaxacan chocolate traditions — capsaicin extends and enriches chocolate's flavour." },
  ],
  fenugreek: [
    { with: "cumin",         strength: 8, effect: "Earthy bitter",       use: "Together in sambar powder and South Indian spice blends — bitter and earthy depth." },
    { with: "coriander",     strength: 8, effect: "Aromatic bitter",     use: "Together in Ethiopian berbere and South Indian spice blends — complex and bitter." },
    { with: "turmeric",      strength: 7, effect: "Golden bitter",       use: "Together in Indian curry powder and South Asian spice blends for characteristic depth." },
    { with: "mustard",       strength: 7, effect: "Sharp bitter",        use: "Together in panch phoron and Indian spiced pickles — a powerful flavor combination." },
    { with: "black_pepper",  strength: 6, effect: "Bitter heat",         use: "Together in Ethiopian berbere — pepper's heat works with fenugreek's bitterness." },
    { with: "garlic",        strength: 7, effect: "Pungent bitter",      use: "Together in aloo methi and Indian vegetable dishes — bitter depth with savory punch." },
    { with: "ginger",        strength: 6, effect: "Warm bitter",         use: "Together in some curry pastes where warm spice tempers fenugreek's intensity." },
    { with: "cardamom",      strength: 5, effect: "Floral bitter",       use: "Together in some Middle Eastern and Ethiopian spice blends for contrasting notes." },
    { with: "cinnamon",      strength: 5, effect: "Warm bitter",         use: "Together in Ethiopian berbere where warm spice balances fenugreek's bitterness." },
  ],
  cassia: [
    { with: "star_anise",    strength: 10, effect: "Warm anise depth",    use: "The twin pillars of Chinese five-spice. Together they define red-braised pork and master stock." },
    { with: "cloves",        strength: 9,  effect: "Deep warm spice",     use: "Classic pairing in Chinese five-spice and garam masala. Clove's eugenol mirrors cassia's cinnamaldehyde." },
    { with: "ginger",        strength: 8,  effect: "Warm heat",           use: "Together in masala chai, gingerbread, and most warm-spice baking blends worldwide." },
    { with: "black_pepper",  strength: 7,  effect: "Bold warmth",         use: "Used together in five-spice and pho broth. The pepper's piperine extends cassia's warmth." },
    { with: "cardamom",      strength: 8,  effect: "Floral warmth",       use: "The core of garam masala and chai. Cardamom's floral brightness lifts cassia's earthy warmth." },
    { with: "apple",         strength: 9,  effect: "Sweet-spice",         use: "American apple pie and apple sauce depend on this pairing. Cassia amplifies apple's fruity sweetness." },
    { with: "chocolate",     strength: 7,  effect: "Spiced cocoa",        use: "Mexican chocolate tradition (mole, champurrado) pairs cassia with cacao for deep warm complexity." },
    { with: "lamb",          strength: 7,  effect: "Spiced meat",         use: "Used in Moroccan lamb tagines and Persian khoresh. Cassia's boldness stands up to red meat." },
    { with: "cumin",         strength: 6,  effect: "Earthy warmth",       use: "Together in biryani spice blends and North African ras el hanout for earthy-warm depth." },
  ],
  anise: [
    { with: "fennel_seed",   strength: 10, effect: "Deep anise",          use: "Share the same anethole compound — using both creates layered anise depth without doubling any single note." },
    { with: "star_anise",    strength: 9,  effect: "Complex anise",       use: "Used together in some Chinese spice blends and liqueurs for full-spectrum anise complexity." },
    { with: "orange",        strength: 8,  effect: "Sweet citrus anise",  use: "Classic Mediterranean pairing — orange and anise in biscotti, liqueurs, and fish preparations." },
    { with: "pork",          strength: 8,  effect: "Herbal richness",     use: "Italian sausage uses anise to cut through pork fat. The herbal sweetness complements the richness perfectly." },
    { with: "coriander",     strength: 7,  effect: "Floral anise",        use: "Together in some Middle Eastern spice blends. Coriander's citrus-floral notes complement anise's sweetness." },
    { with: "licorice_root", strength: 9,  effect: "Deep sweet herbal",   use: "Both share anethole and glycyrrhizin. Used together in herbal teas and liqueurs for layered sweetness." },
    { with: "chocolate",     strength: 6,  effect: "Dark anise",          use: "Anise and chocolate is a classic Italian pairing — used in torrone, some biscotti, and chocolate liqueurs." },
    { with: "fish",          strength: 7,  effect: "Herbal seafood",      use: "Pastis-based fish dishes (bouillabaisse preparation) use anise to brighten and lift delicate seafood." },
    { with: "lemon",         strength: 6,  effect: "Bright anise",        use: "Anise-lemon cookies are classic across Greece and Italy. The citrus sharpens and lifts the sweet spice." },
  ],
  licorice_root: [
    { with: "anise",         strength: 10, effect: "Full anise spectrum", use: "Both built on anethole — combining creates the deepest possible anise flavour in teas and liqueurs." },
    { with: "fennel_seed",   strength: 9,  effect: "Sweet herbal",        use: "Fennel and licorice share anethole — together in digestive teas they create soothing sweet herbal depth." },
    { with: "ginger",        strength: 7,  effect: "Warming sweet",       use: "Together in digestive and immune teas. Ginger's heat perfectly counterbalances licorice's extreme sweetness." },
    { with: "lemon",         strength: 8,  effect: "Sweet-sour contrast", use: "Licorice's sweetness and lemon's acid create a fascinating balance in teas, tarts, and dessert glazes." },
    { with: "star_anise",    strength: 8,  effect: "Deep anise",          use: "In Chinese master stock and herbal braises, licorice root and star anise together create profound depth." },
    { with: "cinnamon",      strength: 7,  effect: "Warm sweet",          use: "Together in Chinese five-flavour teas and some traditional tonics. Warm-sweet complexity." },
    { with: "salmon",        strength: 6,  effect: "Anise seafood",       use: "Licorice root glaze or crust on salmon is a Nordic and French technique that creates striking contrast." },
    { with: "chocolate",     strength: 7,  effect: "Dark sweet",          use: "Dark chocolate and licorice is a classic Nordic confectionery combination — intense, bittersweet, complex." },
    { with: "mint",          strength: 5,  effect: "Fresh sweet",         use: "Together in digestive herbal teas. Mint's freshness cuts licorice's cloying sweetness effectively." },
  ],
  mahleb: [
    { with: "mastic",        strength: 10, effect: "Greek festive",       use: "The definitive pairing of Greek Easter bread (tsoureki). Together they create an unmistakable festive character." },
    { with: "vanilla",       strength: 8,  effect: "Floral cherry",       use: "Vanilla's warm floral notes amplify mahleb's cherry-almond quality in sweet enriched breads and pastries." },
    { with: "sesame",        strength: 7,  effect: "Nutty cherry",        use: "Sesame scattered over mahleb-spiced breads is a classic Middle Eastern pairing for texture and flavour." },
    { with: "cinnamon",      strength: 6,  effect: "Warm cherry",         use: "Some Greek and Turkish festive breads use both. Cinnamon's warmth grounds mahleb's lighter floral notes." },
    { with: "orange",        strength: 8,  effect: "Citrus cherry",       use: "Orange zest and mahleb together in Easter bread creates bright, floral complexity. A classic Levantine combination." },
    { with: "cardamom",      strength: 7,  effect: "Exotic floral",       use: "Cardamom and mahleb together in some Middle Eastern pastries — both floral, both subtle, mutually enhancing." },
    { with: "almond",        strength: 9,  effect: "Deep stone fruit",    use: "Mahleb is a cherry stone kernel — it has natural affinity with almond in maamoul and pastry fillings." },
    { with: "rose",          strength: 7,  effect: "Floral cherry",       use: "Rose water and mahleb together in Lebanese ka'ak and maamoul. Two of the Levant's defining pastry flavours." },
    { with: "anise",         strength: 5,  effect: "Herbal floral",       use: "Some regional recipes for ka'ak use both. The anise's herbal sweetness plays off mahleb's stone-fruit quality." },
  ],
  mace: [
    { with: "nutmeg",        strength: 10, effect: "Warm aromatic twin",  use: "They come from the same tree — used together in Christmas pudding and béchamel for doubled warm complexity." },
    { with: "cloves",        strength: 8,  effect: "Deep warm spice",     use: "Classic British spice pairing in pickling spice, mulled wine, and pork pies. Both eugenol-based and warming." },
    { with: "cardamom",      strength: 7,  effect: "Floral warmth",       use: "Together in some garam masala versions. Mace's delicacy and cardamom's floral quality are complementary." },
    { with: "cream",         strength: 9,  effect: "Perfumed richness",   use: "Mace is the ideal cream sauce spice — béchamel, velouté, fish chowder. More delicate than nutmeg in dairy." },
    { with: "cinnamon",      strength: 6,  effect: "Layered warmth",      use: "Together in some spiced baking and mulled drinks. Mace provides the delicate floral top note to cinnamon's base." },
    { with: "ginger",        strength: 6,  effect: "Warm floral",         use: "Used together in some British spice cake recipes. Ginger's heat and mace's florality create interesting contrast." },
    { with: "pork",          strength: 8,  effect: "Perfumed meat",       use: "Traditional in British pork pies, sausages, and pâtés. Mace elevates pork more subtly than nutmeg." },
    { with: "fish",          strength: 8,  effect: "Delicate warmth",     use: "Mace in fish chowder and crab dishes is a classic British technique. Its delicacy won't overpower seafood." },
    { with: "allspice",      strength: 7,  effect: "Caribbean warmth",    use: "Together in some Caribbean spice blends and Jamaican jerk preparations for layered aromatic warmth." },
  ],
  caraway: [
    { with: "dill",          strength: 8,  effect: "Northern herbal",     use: "Classic Scandinavian pairing — together in aquavit, pickled fish, and bread. Both share northern European heritage." },
    { with: "fennel_seed",   strength: 7,  effect: "Anise family depth",  use: "Both carminative, both slightly anise-adjacent. Together in some digestive spice blends and sausages." },
    { with: "coriander",     strength: 7,  effect: "Earthy-floral",       use: "Together in some European spice blends and rye bread recipes. Coriander's floral quality lifts caraway's earthiness." },
    { with: "apple",         strength: 8,  effect: "Eastern European",    use: "Caraway and apple is a classic Austrian and Hungarian pairing in cabbage dishes and Apfelstrudel." },
    { with: "pork",          strength: 9,  effect: "Northern richness",   use: "The defining pairing of German and Czech cuisine. Caraway with roast pork belly, ribs, and sausages is iconic." },
    { with: "cabbage",       strength: 10, effect: "Digestive harmony",   use: "The most essential pairing in Northern European food. Caraway in sauerkraut, red cabbage, and coleslaw." },
    { with: "rye",           strength: 9,  effect: "Northern bread",      use: "Caraway seeds in rye bread is one of the world's great bread traditions. Earthy warmth in every slice." },
    { with: "black_pepper",  strength: 5,  effect: "Warm earthy",         use: "Together in some Eastern European spice blends for cured meats and sausages." },
    { with: "mustard",       strength: 7,  effect: "Sharp earthy",        use: "Caraway and mustard together in German and Czech braised dishes and some artisanal cheese preparations." },
  ],
  nigella: [
    { with: "cumin",         strength: 9,  effect: "Earthy seeds",        use: "Two of the earthy seed spices — together in panch phoron and various South Asian spice blends." },
    { with: "coriander",     strength: 8,  effect: "Earthy-floral",       use: "Together in many South Asian tadka preparations. Coriander's brightness lifts nigella's peppery bitterness." },
    { with: "fenugreek",     strength: 8,  effect: "Bitter depth",        use: "Both bitter seeds — together in panch phoron five-spice blend with fennel, cumin, and mustard." },
    { with: "fennel_seed",   strength: 9,  effect: "Seed medley",         use: "Together with cumin, fenugreek, and mustard in Bengali panch phoron — one of the world's great spice blends." },
    { with: "mustard",       strength: 8,  effect: "Pungent seeds",       use: "Both are tempering seeds — used together in South Asian tadka for dal and vegetable dishes." },
    { with: "sesame",        strength: 7,  effect: "Nutty-peppery",       use: "Together scattered over Middle Eastern flatbreads and as a zaatar-adjacent topping for cheese and bread." },
    { with: "turmeric",      strength: 6,  effect: "Golden earthy",       use: "Nigella tempered in oil with turmeric is a classic South Asian technique for dal and potato dishes." },
    { with: "lemon",         strength: 6,  effect: "Bright peppery",      use: "Nigella seeds with lemon juice over grilled fish or vegetables — the bitterness contrasts citrus beautifully." },
    { with: "yogurt",        strength: 7,  effect: "Cool peppery",        use: "Scattered over yogurt dips and raita — the mild peppery bitterness is a perfect counterpoint to cool dairy." },
  ],
  black_cardamom: [
    { with: "cardamom",      strength: 8,  effect: "Cardamom spectrum",   use: "Green and black cardamom together in some garam masala blends give full-spectrum cardamom depth." },
    { with: "cloves",        strength: 9,  effect: "Dark smoky spice",    use: "Together in biryani and slow-cooked meat dishes. Both intense whole spices that perfume long braises." },
    { with: "cinnamon",      strength: 8,  effect: "Smoky warm",          use: "The smoky backbone of many Indian slow-cook spice combinations for lamb and dal makhani." },
    { with: "star_anise",    strength: 7,  effect: "Smoky anise",         use: "Together in some biryani and Dum Pukht preparations for layered aromatic smoke and sweetness." },
    { with: "lamb",          strength: 10, effect: "Smoky meat",          use: "Black cardamom and slow-braised lamb is one of the great South Asian pairings — rogan josh, nihari, dum gosht." },
    { with: "ginger",        strength: 7,  effect: "Smoky heat",          use: "Together in biryani masala and nihari. Ginger's fresh heat amplifies the resinous smoky depth." },
    { with: "bay",           strength: 8,  effect: "Herbal smoke",        use: "Classic biryani combination — bay leaf's eucalyptus notes work in harmony with black cardamom's camphor." },
    { with: "cumin",         strength: 7,  effect: "Earthy smoke",        use: "Together in whole-spice tempering for slow braises and biryanis across North India and Pakistan." },
    { with: "black_pepper",  strength: 6,  effect: "Pungent smoke",       use: "Used together in Indian black pepper lamb preparations and some Tibetan and Nepali meat dishes." },
  ],
  dried_lime: [
    { with: "saffron",       strength: 8,  effect: "Persian gold",        use: "Together the two most iconic Persian spices. Used in ghormeh sabzi and Persian rice dishes side by side." },
    { with: "turmeric",      strength: 8,  effect: "Golden sour",         use: "Together in Gulf machboos and Iraqi spiced rice. Turmeric's earth and dried lime's tang are complementary." },
    { with: "cumin",         strength: 7,  effect: "Earthy sour",         use: "Together in many Gulf and Persian preparations. Cumin's warmth grounds dried lime's acidic brightness." },
    { with: "lamb",          strength: 9,  effect: "Sour meat",           use: "Dried lime in slow-braised lamb is the backbone of Persian and Gulf cooking. The sourness lifts richness." },
    { with: "coriander",     strength: 7,  effect: "Citrus herb",         use: "Together in Persian herb-heavy dishes and Gulf spice blends for fish and meat preparations." },
    { with: "black_pepper",  strength: 6,  effect: "Sour heat",           use: "Together in Gulf baharat spice blend — the pepper's heat and lime's acid create balanced complexity." },
    { with: "fish",          strength: 9,  effect: "Sour seafood",        use: "Dried lime over fish is classic across the Gulf states and Iran. The acidity cuts the oiliness perfectly." },
    { with: "lemongrass",    strength: 5,  effect: "Double citrus",       use: "Both provide citrus-adjacent flavour through different compounds — used together in some fusion preparations." },
    { with: "cardamom",      strength: 7,  effect: "Floral sour",         use: "Together in some Persian and Gulf spiced rice dishes. Cardamom's floral sweetness contrasts the lime's acid." },
  ],
  amchoor: [
    { with: "cumin",         strength: 9,  effect: "Earthy-sour chaat",   use: "The defining pairing of chaat masala. Cumin's warmth and amchoor's fruity tang together define Indian street food." },
    { with: "coriander",     strength: 8,  effect: "Floral-sour",         use: "Together in chaat masala and samosa filling spice. Coriander lifts amchoor's tangy density." },
    { with: "ginger",        strength: 7,  effect: "Sharp-sour",          use: "Together in many North Indian marinades. Both acidic/sharp — the combination tenderises and flavours." },
    { with: "chili",         strength: 8,  effect: "Hot-sour",            use: "The classic chaat combination. Hot chili and sour amchoor together is the defining flavour of Indian street food." },
    { with: "tamarind",      strength: 7,  effect: "Deep-sour",           use: "Two souring agents used together in some chutneys where layered tartness is the goal." },
    { with: "fennel_seed",   strength: 6,  effect: "Anise-sour",          use: "Together in some chaat masala recipes. Fennel's sweet anise quality balances amchoor's sharp tang." },
    { with: "potato",        strength: 10, effect: "Sour starch",         use: "Amchoor and potato is one of the great Indian pairings — in aloo paratha, samosa, and aloo chaat." },
    { with: "mango",         strength: 8,  effect: "Intensified mango",   use: "Using fresh and dried mango together creates maximum mango complexity in fruit chaat and salads." },
    { with: "mint",          strength: 7,  effect: "Fresh-sour",          use: "Amchoor in mint chutney adds background tartness. Together they form the classic green chutney flavour." },
  ],
  tamarind: [
    { with: "ginger",        strength: 9,  effect: "Tangy heat",          use: "Together in pad thai, tamarind fish, and Indian chutneys. Ginger's heat lifts tamarind's fruity sourness." },
    { with: "chili",         strength: 9,  effect: "Sour fire",           use: "The essential sweet-sour-spicy balance of Thai, Indian, and Mexican cooking. A foundation trio." },
    { with: "coconut",       strength: 8,  effect: "Tropical balance",    use: "Tamarind's acid cuts coconut's richness in South Indian curries and Thai satay sauce perfectly." },
    { with: "peanut",        strength: 8,  effect: "Satay complex",       use: "Together in pad thai and satay sauce — the acid of tamarind balances peanut's oily richness." },
    { with: "cumin",         strength: 7,  effect: "Earthy-sour",         use: "Together in South Indian sambar and rasam. The combination is one of the region's defining flavour profiles." },
    { with: "mustard",       strength: 7,  effect: "Sharp-sour",          use: "Together in South Indian tempering for tamarind rice (puliyodharai) — mustard seed's punch plus acid." },
    { with: "jaggery",       strength: 9,  effect: "Sweet-sour",          use: "Tamarind and jaggery together is the foundation of most Indian chutneys — the essential sweet-sour balance." },
    { with: "fish",          strength: 8,  effect: "Sour seafood",        use: "Used across South and Southeast Asia for fish — the acidity cuts the oiliness and enhances the flavour." },
    { with: "amchoor",       strength: 6,  effect: "Layered tartness",    use: "Two souring agents with different character — tamarind is fruity and deep, amchoor is bright and dry." },
  ],
  sesame: [
    { with: "ginger",        strength: 9,  effect: "East Asian essential", use: "The foundational East Asian flavour combination — in stir-fries, marinades, dressings, and noodle dishes." },
    { with: "soy",           strength: 10, effect: "Umami-nutty",         use: "Sesame oil + soy sauce is the single most used condiment combination in Chinese and Japanese cooking." },
    { with: "honey",         strength: 8,  effect: "Sweet-nutty",         use: "Together in glazes for chicken and salmon. The sweetness amplifies sesame's toasty quality." },
    { with: "garlic",        strength: 8,  effect: "Pungent-nutty",       use: "Together in Chinese and Korean marinades. Garlic's pungency and sesame's nuttiness create depth." },
    { with: "miso",          strength: 8,  effect: "Fermented-nutty",     use: "Miso-sesame paste is a classic Japanese condiment base — used in dressings, soups, and noodle sauces." },
    { with: "lemon",         strength: 7,  effect: "Bright-nutty",        use: "Sesame tahini and lemon is the basis of hummus — one of the world's most universally loved flavour pairings." },
    { with: "eggplant",      strength: 9,  effect: "Smoky-nutty",         use: "Tahini and eggplant is one of the great Middle Eastern pairings — baba ghanoush in its simplest form." },
    { with: "chili",         strength: 7,  effect: "Nutty heat",          use: "Sesame chili oil is an essential condiment in Chinese cooking — dan dan noodles, dumplings, cold dishes." },
    { with: "nigella",       strength: 6,  effect: "Seed blend",          use: "Together scattered over Middle Eastern flatbreads and as a topping for cheese and labneh." },
  ],
  garlic: [
    { with: "ginger",        strength: 10, effect: "Universal base",      use: "The most fundamental flavour base in Asian cooking. Together they open virtually every Indian, Chinese, and Thai dish." },
    { with: "lemon",         strength: 9,  effect: "Bright pungent",      use: "Garlic and lemon together in Mediterranean dressings, aioli, and roasted vegetable preparations." },
    { with: "rosemary",      strength: 9,  effect: "Herbal Mediterranean", use: "Classic Italian pairing — garlic and rosemary with lamb, chicken, and roasted potatoes." },
    { with: "olive_oil",     strength: 10, effect: "Mediterranean base",  use: "Garlic and olive oil is the foundation of Mediterranean cooking — aglio e olio, aioli, sofrito." },
    { with: "chili",         strength: 9,  effect: "Pungent fire",        use: "Garlic and chili together form the base of countless cuisines — from arrabbiata to sambal to harissa." },
    { with: "cumin",         strength: 8,  effect: "Earthy pungent",      use: "Together in Middle Eastern and Indian cooking as a base for soups, lentils, and braised meats." },
    { with: "thyme",         strength: 8,  effect: "French herbal",       use: "Garlic and thyme together in French cuisine — in stocks, roasts, and slow-braised chicken and lamb." },
    { with: "asafoetida",    strength: 9,  effect: "Onion-garlic depth",  use: "Asafoetida is the Jain substitute for garlic — used together in South Indian cooking for doubled allium depth." },
    { with: "tomato",        strength: 9,  effect: "Italian base",        use: "Garlic and tomato is the foundation of Italian cooking — passata, arrabbiata, marinara, ragu." },
  ],
  asafoetida: [
    { with: "garlic",        strength: 9,  effect: "Allium depth",        use: "Asafoetida is used as a garlic substitute in Jain cooking. Used together in non-restrictive South Indian dishes." },
    { with: "mustard",       strength: 9,  effect: "South Indian base",   use: "The most common tadka combination in South Indian cooking — mustard seed and asafoetida bloomed in oil." },
    { with: "curry_leaf",    strength: 10, effect: "South Indian trinity", use: "Mustard + asafoetida + curry leaf is the holy trinity of South Indian tempering, used in virtually every dish." },
    { with: "cumin",         strength: 8,  effect: "Earthy pungent",      use: "Together in North Indian dal tadka — cumin seeds and asafoetida bloomed together in ghee." },
    { with: "turmeric",      strength: 8,  effect: "Golden pungent",      use: "Together in virtually every South Indian dal preparation. The classic combination for lentil dishes." },
    { with: "fenugreek",     strength: 7,  effect: "Bitter pungent",      use: "Together in sambar powder and South Indian spice blends. Both deeply savoury and slightly bitter." },
    { with: "lentils",       strength: 10, effect: "Anti-flatulent",      use: "Asafoetida was traditionally added to lentils specifically to neutralise their gas-producing compounds." },
    { with: "ginger",        strength: 7,  effect: "Pungent warmth",      use: "Together in some North Indian preparations — both digestive spices that work synergistically." },
    { with: "coriander",     strength: 7,  effect: "Pungent herbal",      use: "Together in sambar and rasam spice blends. Coriander's brightness lifts asafoetida's earthy pungency." },
  ],
  curry_leaf: [
    { with: "mustard",       strength: 10, effect: "South Indian base",   use: "Mustard seed and curry leaf bloomed together in oil is the most fundamental South Indian cooking technique." },
    { with: "asafoetida",    strength: 10, effect: "South Indian trinity", use: "The three together (mustard + asafoetida + curry leaf) form the irreplaceable base of South Indian cuisine." },
    { with: "turmeric",      strength: 8,  effect: "Golden herbal",       use: "Together in virtually every South Indian dish — the combination defines the colour and aroma of the cuisine." },
    { with: "coconut",       strength: 9,  effect: "Tropical herbal",     use: "Curry leaf and coconut together in Sri Lankan and Kerala curries — the defining flavour of coconut-based dishes." },
    { with: "tamarind",      strength: 8,  effect: "Sour herbal",         use: "Together in sambar and rasam. Tamarind's acidity and curry leaf's sulphurous aroma are deeply complementary." },
    { with: "garlic",        strength: 7,  effect: "Pungent herbal",      use: "Together in South Indian garlic rasam and various curry pastes. Curry leaf softens and complicates garlic's sharpness." },
    { with: "chili",         strength: 8,  effect: "Herbal fire",         use: "Together in South Indian preparations — the herbal quality of curry leaf frames and elevates chili heat." },
    { with: "ginger",        strength: 7,  effect: "Warm herbal",         use: "Together in South Indian and Sri Lankan curry bases. Ginger's heat and curry leaf's sulphur are complementary." },
    { with: "lentils",       strength: 9,  effect: "Herbal dal",          use: "Curry leaf tadka poured over dal is one of the most satisfying flavour combinations in Indian cooking." },
  ],
  grains_of_paradise: [
    { with: "black_pepper",  strength: 9,  effect: "Complex pepper",      use: "Grains of paradise were the medieval substitute for black pepper — using both creates complex layered heat." },
    { with: "ginger",        strength: 8,  effect: "Warm pungent",        use: "Both in the same flavour family (pungent compounds). Together in West African and North African spice blends." },
    { with: "cardamom",      strength: 7,  effect: "Floral pepper",       use: "Together in some ras el hanout blends and Ethiopian berbere. Floral cardamom lifts the pepper heat." },
    { with: "cinnamon",      strength: 7,  effect: "Warm-pepper",         use: "Together in ras el hanout and some West African spice blends for layered warm-pepper complexity." },
    { with: "coriander",     strength: 7,  effect: "Floral-pepper",       use: "Together in some North and West African preparations. Coriander's citrus-floral quality complements the pepper." },
    { with: "lamb",          strength: 9,  effect: "Warm meat",           use: "West African suya spice and Moroccan lamb tagine preparations often feature grains of paradise." },
    { with: "cumin",         strength: 7,  effect: "Earthy pepper",       use: "Together in West African spice blends and some North African preparations for earthy-warm heat." },
    { with: "cloves",        strength: 6,  effect: "Deep pepper",         use: "Together in some historical European spice blends and modern ras el hanout versions." },
    { with: "orange",        strength: 7,  effect: "Citrus pepper",       use: "Grains of paradise and orange is used in some craft beer recipes and spiced citrus preparations." },
  ],
  poppy_seed: [
    { with: "lemon",         strength: 10, effect: "Classic bright-nutty", use: "Lemon-poppy seed is one of the world's most beloved flavour pairings — in muffins, cakes, and dressings." },
    { with: "vanilla",       strength: 8,  effect: "Sweet-nutty",         use: "Together in Central European pastry fillings (kolache, mohnstrrudel) — vanilla amplifies poppy's mellow sweetness." },
    { with: "honey",         strength: 8,  effect: "Floral-nutty",        use: "Honey and poppy seed together in Middle Eastern pastries and some Slavic sweet bread traditions." },
    { with: "almond",        strength: 7,  effect: "Marzipan-nutty",      use: "Together in some Central European pastry tradition — both mellow nuts that amplify each other's nuttiness." },
    { with: "sesame",        strength: 7,  effect: "Seed medley",         use: "Together scattered over Middle Eastern and Central European breads and rolls. A classic seed topping combination." },
    { with: "cinnamon",      strength: 6,  effect: "Warm-nutty",          use: "Together in some German and Austrian baked goods — cinnamon's warmth gives depth to the mild poppy flavour." },
    { with: "cream_cheese",  strength: 8,  effect: "Creamy-nutty",        use: "Poppy seed bagels with cream cheese is a New York institution — the classic savoury poppy application." },
    { with: "orange",        strength: 7,  effect: "Citrus-nutty",        use: "Orange and poppy seed in cakes and loaves — the citrus amplifies and brightens the toasted seed's nuttiness." },
    { with: "cardamom",      strength: 6,  effect: "Exotic-nutty",        use: "Together in some Indian and Central European festive baked goods — cardamom's floral quality elevates poppy." },
  ],

  bay: [
    { with: "thyme",         strength: 10, effect: "Classic bouquet garni", use: "The inseparable pair of French cuisine. Together they form the foundation of bouquet garni, court-bouillon, and braising liquid." },
    { with: "parsley",       strength: 9,  effect: "Mediterranean base",   use: "Bay, thyme, and parsley form the classic bouquet garni of French and Mediterranean cooking — essential in stocks and braises." },
    { with: "cloves",        strength: 8,  effect: "Deep warm aromatics",  use: "Bay + clove in béchamel and pickling brine is a classic European technique — the clove pierced into an onion with bay." },
    { with: "black_pepper",  strength: 8,  effect: "Aromatic peppercorn",  use: "Peppercorns and bay leaf always go together in stocks, brines, and bouquet garni. The foundational stock flavouring." },
    { with: "allspice",      strength: 7,  effect: "Spiced brine",         use: "Bay and allspice together in pickling brine — particularly for herring, corned beef, and spiced vinegar preparations." },
    { with: "rosemary",      strength: 7,  effect: "Woodland herbs",       use: "Together in roast lamb and Mediterranean braised meats — both woody, resinous, and deeply savoury." },
    { with: "garlic",        strength: 8,  effect: "Mediterranean base",   use: "Bay and garlic together in virtually every Mediterranean slow-cooked dish — the two foundational aromatics." },
    { with: "tomato",        strength: 7,  effect: "Italian base",         use: "Bay leaf in tomato sauce is a classic Italian technique — added at the start, removed before serving." },
    { with: "lamb",          strength: 9,  effect: "Braised perfection",   use: "Bay leaf is indispensable in braised lamb — added with the bones for stock or early in the braise for deep flavour infusion." },
  ],
  galangal: [
    { with: "lemongrass",    strength: 10, effect: "Southeast Asian base", use: "The inseparable pair of Thai and Southeast Asian cooking. Together they define the aromatic foundation of tom kha and curry pastes." },
    { with: "kaffir_lime",   strength: 9,  effect: "Thai trinity",         use: "Galangal, lemongrass, and kaffir lime leaf form the holy trinity of Thai aromatics used in virtually every Thai curry." },
    { with: "ginger",        strength: 7,  effect: "Rhizome depth",        use: "Used together in some Southeast Asian pastes and Indonesian bumbu. Different rhizomes with complementary flavour profiles." },
    { with: "turmeric",      strength: 8,  effect: "Golden aromatic",      use: "Together in Indonesian and Malay spice pastes (bumbu), rendang base, and Malaysian curries." },
    { with: "chili",         strength: 8,  effect: "Aromatic heat",        use: "Galangal and chili together in the aromatic base of virtually every Thai and Malaysian curry paste." },
    { with: "coconut",       strength: 9,  effect: "Tropical richness",    use: "Tom kha gai is built on this pairing — galangal's piney sharpness cuts through and contrasts coconut milk's richness beautifully." },
    { with: "fish_sauce",    strength: 8,  effect: "Umami aromatic",       use: "Together in Thai cooking the salt and umami of fish sauce amplifies galangal's aromatic complexity." },
    { with: "coriander",     strength: 7,  effect: "Floral aromatic",      use: "Together in Thai green and red curry pastes — coriander root is used alongside galangal in authentic preparations." },
    { with: "shrimp_paste",  strength: 7,  effect: "Deep Southeast Asian", use: "The shrimpy fermented depth of belacan or terasi amplifies galangal's aromatic punch in Malay and Indonesian cooking." },
  ],
  lemon_myrtle: [
    { with: "macadamia",     strength: 9,  effect: "Australian native",    use: "The quintessential Australian native pairing — lemon myrtle and macadamia together in shortbread, tarts, and ice cream." },
    { with: "coconut",       strength: 8,  effect: "Tropical citrus",      use: "Lemon myrtle and coconut together in tropical desserts and creams — the floral citral and coconut milk are complementary." },
    { with: "barramundi",    strength: 10, effect: "Australian signature", use: "Lemon myrtle on barramundi is a signature Australian dish. The citral perfectly enhances the sweetness of the fish." },
    { with: "honey",         strength: 8,  effect: "Floral sweet",         use: "Lemon myrtle honey is one of Australia's finest artisanal products — the citral and honey create profound floral complexity." },
    { with: "ginger",        strength: 7,  effect: "Citrus heat",          use: "Together in ginger-lemon myrtle tea and dessert preparations — ginger's warmth grounds the ethereal citral." },
    { with: "cream",         strength: 8,  effect: "Floral dairy",         use: "Lemon myrtle cream for panna cotta and ice cream is a modern Australian classic — the citral infuses dairy beautifully." },
    { with: "vanilla",       strength: 7,  effect: "Floral sweet",         use: "Lemon myrtle and vanilla together in shortbread and pastry — both floral, the combination creates layered aromatic sweetness." },
    { with: "lemon",         strength: 6,  effect: "Intensified citrus",   use: "Using both for doubled citrus in baking — lemon myrtle provides the aroma, fresh lemon provides acidity." },
    { with: "mint",          strength: 6,  effect: "Fresh herbal citrus",  use: "Together in herbal tea and cocktails — lemon myrtle's citral and mint's menthol create a refreshing aromatic combination." },
  ],
  sichuan_pepper: [
    { with: "chili",         strength: 10, effect: "Ma La numbing-hot",    use: "Ma la — the defining flavour of Sichuan cuisine. The numbness amplifies and transforms the perception of chili heat." },
    { with: "ginger",        strength: 8,  effect: "Warming pungent",      use: "Together in Sichuan spice blends and marinades. Both pungent — the combination creates complex layered heat and warmth." },
    { with: "star_anise",    strength: 8,  effect: "Five spice soul",      use: "Both are components of Chinese five-spice powder — together they create anise-numbing warmth defining Chinese braising spice." },
    { with: "cassia",        strength: 9,  effect: "Chinese five-spice",   use: "Together in five-spice powder — Sichuan pepper and cassia are the warm-numbing backbone alongside star anise." },
    { with: "black_pepper",  strength: 7,  effect: "Double pepper",        use: "Double pepper combinations used in Sichuan cooking for layered heat — piperine heat plus numbing sanshool." },
    { with: "soy",           strength: 8,  effect: "Umami numbing",        use: "Together in mapo tofu, dan dan noodles, and Sichuan-style cold dishes where soy and numbing pepper define the flavour." },
    { with: "sesame",        strength: 7,  effect: "Nutty numbing",        use: "Sichuan chili oil often contains both — the sesame nuttiness grounds the numbing heat complexity." },
    { with: "garlic",        strength: 8,  effect: "Pungent numbing",      use: "Together in Sichuan mapo tofu and garlic-ma la sauces — garlic's pungency works synergistically with numbing." },
    { with: "cucumber",      strength: 8,  effect: "Cool numbing contrast", use: "Classic Sichuan pairing — smacked cucumber salad with Sichuan pepper and chili oil. Cool crunch against numbing heat." },
  ],
  ajwain: [
    { with: "cumin",         strength: 9,  effect: "North Indian base",    use: "Together in tadka, paratha dough, and North Indian vegetable dishes. Both carminative seeds that work synergistically." },
    { with: "coriander",     strength: 8,  effect: "Herbal earthy",        use: "Together in Indian spice blends and some curry powder variations — coriander's floral quality balances ajwain's intensity." },
    { with: "garlic",        strength: 7,  effect: "Pungent digestive",    use: "Together in some North Indian preparations — garlic's pungency and ajwain's thymol create intense digestive power." },
    { with: "ginger",        strength: 7,  effect: "Warming digestive",    use: "Together in some Indian herbal preparations and breads — both warming digestive stimulants." },
    { with: "black_pepper",  strength: 6,  effect: "Pungent digestive",    use: "Together in some South Asian spice blends and digestive preparations — all three are gut-stimulating spices." },
    { with: "fenugreek",     strength: 7,  effect: "Bitter-digestive",     use: "Together in some Indian spice blends and paratha dough — both bitter digestive seeds that complement each other." },
    { with: "lentils",       strength: 9,  effect: "Digestive dal",        use: "Ajwain in dal tadka specifically reduces flatulence from lentils — the thymol content neutralises gut-gas producing compounds." },
    { with: "potato",        strength: 8,  effect: "Spiced starch",        use: "Ajwain paratha with potato filling — the classic North Indian combination. The spice cuts through the dense starchy filling." },
    { with: "chili",         strength: 7,  effect: "Hot digestive",        use: "Together in savoury snacks, pakoras, and street food spice blends across North India and Pakistan." },
  ],
  celery_seed: [
    { with: "mustard",       strength: 9,  effect: "American condiment",   use: "Together in American mustard blends, hot dog preparations, and BBQ sauces — the classic American savoury seed combination." },
    { with: "black_pepper",  strength: 8,  effect: "Savoury depth",        use: "Together in Old Bay, BBQ rubs, and seasoned salt blends. Both bitter-savoury with complementary aromatic profiles." },
    { with: "paprika",       strength: 8,  effect: "American BBQ",         use: "Together in Old Bay and American seafood seasoning — the combination defines Maryland crab boil seasoning." },
    { with: "tomato",        strength: 9,  effect: "Bloody Mary essential", use: "Celery salt (celery seed + salt) on the rim of a Bloody Mary is iconic — the celery flavour amplifies tomato perfectly." },
    { with: "vinegar",       strength: 8,  effect: "Pickling base",        use: "Celery seed in pickling brine for cucumbers, coleslaw, and relish — the seed adds concentrated celery depth to acid brines." },
    { with: "dill",          strength: 7,  effect: "Green herbal seeds",   use: "Two herbal seeds in the same flavour family — used together in some pickle brines and Scandinavian preparations." },
    { with: "lemon",         strength: 7,  effect: "Bright savoury",       use: "Celery seed and lemon together in potato salad, coleslaw, and light summer preparations — bright, clean, savoury." },
    { with: "egg",           strength: 8,  effect: "Devilled eggs",        use: "Celery seed in egg salad and devilled eggs is a classic American combination — the seed's savoury depth complements egg." },
    { with: "crab",          strength: 10, effect: "Old Bay signature",    use: "The defining pairing of Old Bay seasoning — celery seed and crab is one of the great American seafood traditions." },
  ],
  mastic: [
    { with: "mahleb",        strength: 10, effect: "Greek festive bread",  use: "The definitive Greek Easter bread (tsoureki) pairing — together they create the unmistakable festive character of the bread." },
    { with: "rose",          strength: 8,  effect: "Levantine floral",     use: "Mastic and rose water together in Middle Eastern sweets — Turkish delight, mhalabiyya, and various Levantine pastries." },
    { with: "vanilla",       strength: 7,  effect: "Piney sweet",          use: "Together in Greek and Turkish ice cream — vanilla's warmth and mastic's pine-resin quality create interesting aromatic contrast." },
    { with: "orange",        strength: 8,  effect: "Citrus resinous",      use: "Orange and mastic together in Greek pastries and liqueurs — the citrus brightness lifts the resinous pine quality." },
    { with: "honey",         strength: 8,  effect: "Sweet resinous",       use: "Mastic and honey together in Greek sweets and liqueurs — honey's sweetness beautifully frames the resinous character." },
    { with: "almond",        strength: 7,  effect: "Nutty piney",          use: "Together in some Middle Eastern pastry preparations — both have aromatic complexity that works in sweet contexts." },
    { with: "cinnamon",      strength: 6,  effect: "Warm piney",           use: "Together in some Middle Eastern rice pudding and sweets — cinnamon's warmth grounds mastic's ethereal piney quality." },
    { with: "lamb",          strength: 6,  effect: "Resinous meat",        use: "In some Levantine and Greek lamb dishes — mastic's resinous quality adds an unusual aromatic complexity to slow-cooked lamb." },
    { with: "cream",         strength: 8,  effect: "Piney dairy",          use: "Mastic-infused cream in Greek dondurma ice cream — the unique stretchy texture and piney flavour defines the tradition." },
  ],
  juniper: [
    { with: "venison",       strength: 10, effect: "Game classic",         use: "Juniper and venison is one of the great classic European pairings. The berry's piney bitterness perfectly cuts the gamey richness." },
    { with: "thyme",         strength: 8,  effect: "Woodland herbs",       use: "Together in game marinades and braises — both piney, aromatic, and deeply suited to strong-flavoured meats." },
    { with: "black_pepper",  strength: 8,  effect: "Pungent resinous",     use: "Together in game rubs and Northern European spice blends — pepper's heat and juniper's pine create complex depth." },
    { with: "bay",           strength: 8,  effect: "Aromatic herbs",       use: "Juniper, bay, and thyme together in Northern European game cooking — the three aromatics of the hunting tradition." },
    { with: "caraway",       strength: 7,  effect: "Northern European",    use: "Together in German and Scandinavian preparations for game, sauerkraut, and some schnapps. Both piney-earthy." },
    { with: "gin",           strength: 10, effect: "The Spirit of Juniper", use: "Juniper IS gin — the defining botanical. Its piney-citrus character is the template for every other botanical in gin production." },
    { with: "orange",        strength: 7,  effect: "Citrus pine",          use: "Together in gin cocktails and some game preparations — orange peel and juniper share citrus terpene compounds." },
    { with: "duck",          strength: 9,  effect: "Rich game bird",       use: "Juniper in duck preparations — the berry's bitterness cuts through duck's fat beautifully. Classic European game bird pairing." },
    { with: "cabbage",       strength: 7,  effect: "Northern ferment",     use: "Juniper in sauerkraut and braised cabbage adds a gin-like piney note to the fermented vegetable." },
  ],
  grains_of_selim: [
    { with: "grains_of_paradise", strength: 8, effect: "West African pepper duo", use: "Two of West Africa's indigenous peppers — used together in some regional preparations for layered pepper complexity." },
    { with: "ginger",        strength: 7,  effect: "African warmth",       use: "Together in West African soups and stews — ginger's fresh heat and grains of Selim's musky resin are complementary." },
    { with: "fish",          strength: 8,  effect: "West African seafood", use: "Used in West African fish soups and peppersoup — the musky resinous quality of Selim works particularly well with fish." },
    { with: "chicken",       strength: 7,  effect: "Peppersoup",           use: "Nigerian peppersoup (goat, chicken, or fish) uses grains of Selim as a key spice alongside other West African aromatics." },
    { with: "coffee",        strength: 8,  effect: "Ethiopian coffee",     use: "Added to Ethiopian coffee ceremony — pods roasted alongside coffee beans or added to the pot during brewing." },
    { with: "cloves",        strength: 6,  effect: "Resinous depth",       use: "Together in some West African preparations — both intensely aromatic compounds with resinous, woody character." },
    { with: "black_pepper",  strength: 6,  effect: "African pepper blend", use: "Grains of Selim often blended with black pepper in African spice preparations to create complex peppery depth." },
    { with: "onion",         strength: 7,  effect: "Aromatic base",        use: "Together forming the aromatic base of West African soups — onion's sweetness grounds Selim's musky complexity." },
    { with: "plantain",      strength: 6,  effect: "West African staple",  use: "Selim used in preparations alongside plantain in West African cuisine — the spice elevates the starchy base." },
  ],
  chamomile: [
    { with: "lemon",         strength: 9,  effect: "Floral citrus calm",   use: "The most beloved chamomile combination — a cup of chamomile with lemon and honey is a universal remedy for anxiety and sleeplessness." },
    { with: "honey",         strength: 10, effect: "Liquid gold calm",     use: "Chamomile and honey together is the world's most universal sleep and soothing remedy. The honey enhances the anxiolytic compounds." },
    { with: "lavender",      strength: 8,  effect: "Double calm",          use: "Together in sleep tea blends — both contain linalool and anxiolytic compounds for enhanced calming effect." },
    { with: "mint",          strength: 7,  effect: "Digestive calm",       use: "Together in digestive tea blends — chamomile soothes gut spasms, mint relieves gas. A comprehensive digestive combination." },
    { with: "ginger",        strength: 7,  effect: "Warming calm",         use: "Together in cold and flu tea blends — ginger's antimicrobial heat and chamomile's anti-inflammatory calm work synergistically." },
    { with: "vanilla",       strength: 7,  effect: "Floral sweet",         use: "Together in chamomile ice cream, shortbread, and desserts — both gentle, floral, and sweet." },
    { with: "apple",         strength: 8,  effect: "Fruity floral",        use: "Apple and chamomile tea is a classic combination — apple amplifies chamomile's natural slight fruitiness." },
    { with: "passionflower", strength: 9,  effect: "Sedative flowers",     use: "Together in sleep and anxiety tea blends — both GABA-active plants with synergistic sedative effect." },
    { with: "valerian",      strength: 8,  effect: "Sleep trio",           use: "Chamomile + valerian together are more effective for sleep than either alone — classic sleep formula combination." },
  ],
  mullein: [
    { with: "thyme",         strength: 9,  effect: "Respiratory power",    use: "Together the most effective herbal combination for bronchitis and chest infections — thymol + mullein saponins and mucilage." },
    { with: "ginger",        strength: 8,  effect: "Warming expectorant",  use: "Together in respiratory tea blends — ginger's warmth promotes circulation to the lungs while mullein loosens mucus." },
    { with: "licorice_root", strength: 8,  effect: "Soothing expectorant", use: "Together in respiratory formulas — licorice soothes the throat while mullein breaks up chest mucus." },
    { with: "elderberry",    strength: 7,  effect: "Immune respiratory",   use: "Together in cold and flu formulas — elderberry's antiviral action combined with mullein's expectorant clears infections faster." },
    { with: "honey",         strength: 8,  effect: "Soothing expectorant", use: "Mullein tea with honey is the classic combination — honey adds antibacterial activity and enhances the soothing effect." },
    { with: "peppermint",    strength: 7,  effect: "Cooling chest",        use: "Together in respiratory tea — peppermint's menthol opens airways while mullein loosens and expectorates mucus." },
    { with: "marshmallow",   strength: 8,  effect: "Double mucilage",      use: "Both mucilaginous herbs — together they coat and soothe inflamed respiratory and digestive mucous membranes deeply." },
    { with: "eucalyptus",    strength: 7,  effect: "Decongestant",         use: "Together in steam inhalation blends for congestion — eucalyptus opens airways while mullein soothes inflamed tissue." },
    { with: "oregano",       strength: 7,  effect: "Antibacterial lung",   use: "Together for bacterial respiratory infections — oregano's carvacrol kills bacteria while mullein soothes and expectorates." },
  ],
  valerian: [
    { with: "passionflower", strength: 10, effect: "Sleep duo",            use: "The most effective herbal sleep combination — together they target multiple sleep pathways for comprehensive support." },
    { with: "chamomile",     strength: 9,  effect: "Gentle sleep",         use: "Together in the classic gentle sleep formula — chamomile's apigenin and valerian's valerenic acid work synergistically on GABA receptors." },
    { with: "hops",          strength: 9,  effect: "Sedative trio",        use: "Valerian + hops is a classic European sleep formula with clinical evidence — more effective together than either alone." },
    { with: "lemon_balm",    strength: 8,  effect: "Calm sleep",           use: "Together for anxiety-related insomnia — lemon balm reduces the mental chatter while valerian deepens sleep quality." },
    { with: "lavender",      strength: 7,  effect: "Aromatic sedative",    use: "Together in sleep support formulas — lavender's linalool and valerian's valerenic acid target different GABA mechanisms." },
    { with: "ashwagandha",   strength: 7,  effect: "Adaptogenic calm",     use: "Together for stress-induced insomnia — ashwagandha reduces cortisol (daytime stress) while valerian promotes night sleep." },
    { with: "magnesium",     strength: 8,  effect: "Mineral sedative",     use: "Together the most evidence-based sleep combination — magnesium glycinate at night with valerian targets muscle tension + neurological calm." },
    { with: "mint",          strength: 6,  effect: "Masking bitter",       use: "Peppermint added to valerian tea masks the very unpleasant taste — essential for palatability of the tea form." },
    { with: "skullcap",      strength: 7,  effect: "Nervous system calm",  use: "Together for anxiety and stress-related conditions — skullcap's baicalin and valerian's valerenic acid target the nervous system." },
  ],
  red_clover: [
    { with: "sage",          strength: 9,  effect: "Menopausal herbs",     use: "Together the most comprehensive herbal formula for menopause — sage reduces hot flashes, red clover provides phytoestrogens." },
    { with: "black_cohosh",  strength: 8,  effect: "Women's hormone",      use: "Together in women's menopause formulas — both phytoestrogenic herbs that target different estrogen receptor pathways." },
    { with: "nettle",        strength: 7,  effect: "Blood building",       use: "Together in women's health tea blends — nettle's iron and minerals combined with red clover's hormone-balancing activity." },
    { with: "chamomile",     strength: 7,  effect: "Calming floral",       use: "Together in women's herbal tea — chamomile's anxiety-reducing effect complements red clover's hormonal balancing." },
    { with: "lavender",      strength: 6,  effect: "Calming hormone",      use: "Together in women's formulas for menopausal anxiety and sleep — both calming herbs with relevant hormone activity." },
    { with: "dandelion",     strength: 7,  effect: "Blood and liver",      use: "Together in blood-purifying and skin-clearing formulas — dandelion supports liver processing of hormones." },
    { with: "raspberry_leaf", strength: 7, effect: "Women's tonic",        use: "Together in women's reproductive health teas — traditional combination for cycle regulation and uterine toning." },
    { with: "lemon",         strength: 6,  effect: "Bright floral",        use: "Red clover tea with lemon — the citrus brightens the mild floral taste for a more pleasant daily tea." },
    { with: "oatstraw",      strength: 7,  effect: "Nervous system nourish", use: "Together in women's formulas for hormonal nervous exhaustion — oatstraw nourishes the nervous system alongside red clover's hormonal support." },
  ],
  hops: [
    { with: "valerian",      strength: 10, effect: "Sleep duo",            use: "The classic European sleep formula with clinical evidence — valerian root and hops together are more effective than either alone." },
    { with: "passionflower", strength: 9,  effect: "Anxiety sleep",        use: "Together for anxiety-driven insomnia — passionflower and hops both modulate GABA for anxiolytic and sedative effect." },
    { with: "chamomile",     strength: 8,  effect: "Gentle sedative",      use: "Together for general restlessness and mild insomnia — all three GABA-active plants combined for comprehensive calm." },
    { with: "lemon_balm",    strength: 8,  effect: "Nervous calm",         use: "Together for nervous tension and stress-induced restlessness — both reduce cortisol and modulate the parasympathetic response." },
    { with: "malt",          strength: 10, effect: "Beer's foundation",    use: "Hops + malt is the fundamental relationship of beer brewing — the bitter balance to malt's sweetness that defines the drink." },
    { with: "ginger",        strength: 6,  effect: "Spiced bitter",        use: "Together in ginger beer and some artisanal ales — ginger's heat and hops bitterness create an interesting warming complexity." },
    { with: "lavender",      strength: 7,  effect: "Floral sedative",      use: "Together in sleep pillows and tea blends — both aromatic, both sedative, both used for anxiety and insomnia." },
    { with: "skullcap",      strength: 7,  effect: "Double calm",          use: "Together for significant anxiety and nervous system conditions — skullcap and hops are two of the strongest nervine herbs." },
    { with: "coriander",     strength: 7,  effect: "Belgian ale",          use: "Hops and coriander together in Belgian witbier and saison styles — the spice tradition of Belgian brewing." },
  ],
  damiana: [
    { with: "maca",          strength: 9,  effect: "Vitality tonic",       use: "Together the most popular herbal combination for sexual health and vitality — damiana's libido compounds + maca's adaptogenic energy." },
    { with: "ginseng",       strength: 8,  effect: "Energy vitality",      use: "Together in men's health tonic formulas — both adaptogens with documented effects on testosterone and physical performance." },
    { with: "nettle_root",   strength: 7,  effect: "Hormone balance",      use: "Nettle root and damiana together — nettle root's effects on SHBG (sex hormone binding globulin) + damiana's aromatase inhibition." },
    { with: "cinnamon",      strength: 6,  effect: "Warming tonic",        use: "Together in warming tonics and liqueurs — cinnamon's warmth and damiana's mild stimulant alkaloids create energising complexity." },
    { with: "ashwagandha",   strength: 8,  effect: "Adaptogenic vitality", use: "Together in comprehensive vitality and sexual health formulas — ashwagandha reduces stress while damiana supports libido." },
    { with: "lime",          strength: 8,  effect: "Mexican Margarita",    use: "Damiana liqueur, lime, and triple sec — the supposed original Margarita. The herbal complexity lifts the citrus cocktail." },
    { with: "chocolate",     strength: 7,  effect: "Aphrodisiac classic",  use: "Damiana and chocolate together in traditional aphrodisiac preparations — the classic combination of two mood-lifting plants." },
    { with: "rose",          strength: 6,  effect: "Romantic herbal",      use: "Together in romantic herbal tea blends — rose's phenethylamine (same as chocolate) + damiana's mood-elevating alkaloids." },
    { with: "passionflower", strength: 7,  effect: "Balancing calm",       use: "Damiana (mild stimulant) + passionflower (sedative) for a balanced aphrodisiac that calms anxiety without reducing energy." },
  ],
  black_walnut: [
    { with: "wormwood",      strength: 10, effect: "Parasite cleanse",     use: "The definitive parasite cleanse duo — black walnut (juglone) kills adult parasites while wormwood addresses larvae and cysts." },
    { with: "cloves",        strength: 9,  effect: "Parasite trio",        use: "The classic Dr. Clark parasite cleanse trio — black walnut + wormwood + cloves target all three life stages of parasites." },
    { with: "garlic",        strength: 8,  effect: "Antiparasitic",        use: "Together in antiparasitic protocols — garlic's allicin and walnut's juglone work on different but complementary pathways." },
    { with: "oregano_oil",   strength: 8,  effect: "Antifungal power",     use: "Together in gut candida and fungal protocols — carvacrol + juglone attack Candida from multiple angles." },
    { with: "pau_darco",     strength: 7,  effect: "Antifungal bark",      use: "Together in comprehensive antifungal protocols — two bark medicines with complementary antifungal mechanisms." },
    { with: "caprylic_acid", strength: 8,  effect: "Candida protocol",     use: "Together in gut candida elimination — caprylic acid (coconut) targets Candida cell membranes while juglone disrupts metabolism." },
    { with: "probiotics",    strength: 8,  effect: "Cleanse and restore",  use: "Black walnut used to clear pathogens, then probiotics to repopulate healthy bacteria — the two-phase gut restoration protocol." },
    { with: "pumpkin_seed",  strength: 7,  effect: "Antiparasitic seeds",  use: "Together in antiparasitic protocols — pumpkin seed's cucurbitin paralyses worms while walnut's juglone kills them." },
    { with: "cascara_sagrada", strength: 7, effect: "Cleanse and clear",  use: "Together in bowel cleansing protocols — cascara moves waste while walnut kills any pathogens being expelled." },
  ],
  bladderwrack: [
    { with: "irish_moss",    strength: 10, effect: "Sea mineral duo",      use: "Together the most comprehensive sea vegetable mineral combination — bladderwrack provides iodine and fucoidan, sea moss provides 92 minerals." },
    { with: "dandelion",     strength: 7,  effect: "Thyroid-liver",        use: "Together for thyroid and metabolic health — bladderwrack supports thyroid hormone production, dandelion supports liver hormone metabolism." },
    { with: "burdock",       strength: 7,  effect: "Blood purifying",      use: "Together in blood purifying and lymphatic clearing formulas — both have deep cleansing action on blood and lymph." },
    { with: "nettle",        strength: 8,  effect: "Mineral powerhouse",   use: "Together in mineral supplement formulas — nettle's iron and minerals + bladderwrack's iodine creates comprehensive mineral support." },
    { with: "ashwagandha",   strength: 6,  effect: "Thyroid adaptogen",    use: "Together for thyroid and adrenal health — ashwagandha supports adrenal function while bladderwrack supports thyroid." },
    { with: "ginger",        strength: 6,  effect: "Warming mineral",      use: "Together in smoothies and tonics — ginger's warming properties improve circulation and absorption of bladderwrack's minerals." },
    { with: "kelp",          strength: 8,  effect: "Sea vegetable blend",  use: "Together with kelp and dulse in sea vegetable mineral blends — each provides slightly different iodine and mineral ratios." },
    { with: "lemon",         strength: 6,  effect: "Mineral absorption",   use: "Vitamin C from lemon improves mineral absorption from bladderwrack — always add lemon to mineral-rich sea vegetable preparations." },
    { with: "turmeric",      strength: 6,  effect: "Anti-inflammatory sea", use: "Together in anti-inflammatory protocols — fucoidan and curcumin both reduce inflammatory markers through complementary pathways." },
  ],
  yellow_dock: [
    { with: "nettle",        strength: 10, effect: "Iron formula",         use: "The classic iron-building combination — yellow dock provides bioavailable iron, nettle provides supporting minerals and vitamin C." },
    { with: "dandelion",     strength: 9,  effect: "Blood and liver",      use: "Together in blood-purifying and liver-supporting formulas — dandelion clears the liver, yellow dock builds and purifies the blood." },
    { with: "burdock",       strength: 8,  effect: "Blood purifying trio", use: "Yellow dock + dandelion + burdock root — the classic three-herb blood and lymph purifying formula of Western herbal medicine." },
    { with: "blackstrap_molasses", strength: 9, effect: "Iron supplement", use: "The traditional iron formula — yellow dock decoction with blackstrap molasses. Both are rich in bioavailable iron and synergistic." },
    { with: "red_clover",    strength: 7,  effect: "Blood building women", use: "Together in women's blood building formulas — red clover's phytoestrogens + yellow dock's iron for comprehensive women's health." },
    { with: "ginger",        strength: 6,  effect: "Warming liver",        use: "Ginger added to yellow dock formulas improves absorption and adds warming digestive support to the bitter root." },
    { with: "licorice_root", strength: 7,  effect: "Liver-bitter balance", use: "Together in liver formulas — licorice soothes and protects the liver while yellow dock stimulates bile flow and purification." },
    { with: "sarsaparilla",  strength: 7,  effect: "Deep blood cleanse",   use: "Together in deep blood purifying protocols — sarsaparilla binds gut endotoxins while yellow dock supports liver clearance." },
    { with: "lemon",         strength: 6,  effect: "Iron absorption",      use: "Vitamin C from lemon dramatically improves iron absorption from yellow dock — always add citrus to iron-rich herb preparations." },
  ],
  blessed_thistle: [
    { with: "fenugreek",     strength: 10, effect: "Lactation duo",        use: "The classic breastfeeding combination — blessed thistle and fenugreek together have clinical evidence for increasing breast milk production." },
    { with: "dandelion",     strength: 8,  effect: "Liver digestive",      use: "Together in liver and digestive support formulas — dandelion root and blessed thistle both stimulate bile and liver function." },
    { with: "milk_thistle",  strength: 8,  effect: "Liver herbs",          use: "Together in liver support formulas — milk thistle protects and repairs liver cells while blessed thistle stimulates bile flow." },
    { with: "artichoke",     strength: 7,  effect: "Digestive bitters",    use: "Together in digestive bitters formulas — artichoke and blessed thistle are two of the most potent bitter herbs for digestion." },
    { with: "ginger",        strength: 6,  effect: "Warming bitter",       use: "Ginger in blessed thistle formulas improves palatability and adds warming digestive support to the bitter action." },
    { with: "yellow_dock",   strength: 7,  effect: "Blood liver",          use: "Together in blood purifying and liver formulas — yellow dock builds and purifies blood while blessed thistle stimulates bile." },
    { with: "nettle",        strength: 7,  effect: "Nursing support",      use: "Together in nursing support tea blends alongside fenugreek — all three herbs are galactagogues and mineral-rich." },
    { with: "licorice_root", strength: 6,  effect: "Digestive balance",    use: "Licorice added to bitter thistle formulas balances the taste and adds protective mucilaginous action on the gut." },
    { with: "fennel_seed",   strength: 7,  effect: "Lactation blend",      use: "Together in breastfeeding support tea with fenugreek — fennel also promotes milk production and reduces infant colic." },
  ],
  nopal_cactus: [
    { with: "lime",          strength: 10, effect: "Mexican essential",    use: "Lime and nopal is the most essential Mexican flavour combination — in nopales salad, nopal tacos, and nopal juice." },
    { with: "tomato",        strength: 9,  effect: "Mexican salad",        use: "Together in ensalada de nopales — the classic Mexican nopal salad with tomato, onion, lime, and cilantro." },
    { with: "cilantro",      strength: 8,  effect: "Fresh Mexican",        use: "Together in nopal preparations across Mexico — cilantro's bright freshness complements the slightly tart, vegetal nopal." },
    { with: "chili",         strength: 8,  effect: "Spiced cactus",        use: "Nopal with chili in various Mexican preparations — the clean vegetal cactus pairs naturally with chili heat." },
    { with: "egg",           strength: 9,  effect: "Mexican breakfast",    use: "Nopales con huevos — nopal scrambled with eggs is one of Mexico's most beloved everyday breakfast dishes." },
    { with: "avocado",       strength: 7,  effect: "Green Mexican",        use: "Nopal and avocado together in salads and tacos — two quintessentially Mexican ingredients with complementary textures." },
    { with: "turmeric",      strength: 6,  effect: "Anti-inflammatory",    use: "Together in anti-inflammatory supplement preparations — both shown to reduce inflammatory markers in clinical research." },
    { with: "ginger",        strength: 6,  effect: "Blood sugar control",  use: "Together in blood sugar management preparations — both nopal and ginger have evidence for glucose regulation." },
    { with: "cinnamon",      strength: 7,  effect: "Diabetic support",     use: "Together in blood sugar management — cinnamon's cinnamaldehyde + nopal's pectin create comprehensive glucose control." },
  ],
  soursop_leaf: [
    { with: "lemon",         strength: 8,  effect: "Bright immunity",      use: "Together in soursop lemon tea — a refreshing, immune-boosting drink consumed across the Caribbean for health maintenance." },
    { with: "ginger",        strength: 8,  effect: "Warming immunity",     use: "Soursop leaf with ginger in tea for fever, infections, and immune support — ginger's warmth complements soursop's antiviral action." },
    { with: "honey",         strength: 7,  effect: "Soothing immune",      use: "Soursop leaf tea with honey — the combination is a traditional Caribbean fever and cold remedy." },
    { with: "turmeric",      strength: 7,  effect: "Anti-inflammatory",    use: "Together in anti-inflammatory and immune protocols — curcumin and soursop acetogenins work through complementary pathways." },
    { with: "coconut",       strength: 8,  effect: "Caribbean tropical",   use: "Soursop pulp with coconut milk is the classic Caribbean soursop drink — creamy, sweet, and deeply nourishing." },
    { with: "lime",          strength: 7,  effect: "Tropical citrus",      use: "Soursop with lime in drinks and desserts — the acid brightens the creamy, rich soursop flavour." },
    { with: "mint",          strength: 6,  effect: "Refreshing tropical",  use: "Soursop mint tea — cooling, refreshing, and immune-supporting. Good iced for a Caribbean-style functional drink." },
    { with: "elderberry",    strength: 7,  effect: "Immune allies",        use: "Together in immune-boosting formulas — elderberry's anthocyanins and soursop's acetogenins provide broad antiviral coverage." },
    { with: "moringa",       strength: 7,  effect: "Caribbean superfoods", use: "Together in Caribbean herbal preparations — both nutrient-dense tropical plants with comprehensive health benefits." },
  ],
  cascara_sagrada: [
    { with: "fennel_seed",   strength: 8,  effect: "Gentle laxative",      use: "Fennel reduces cramping from cascara's stimulant action — together a gentler laxative formula than cascara alone." },
    { with: "licorice_root", strength: 7,  effect: "Soothing laxative",    use: "Licorice soothes the gut lining while cascara stimulates motility — together a more comfortable bowel support formula." },
    { with: "dandelion",     strength: 7,  effect: "Liver bowel",          use: "Dandelion root supports liver and bile flow while cascara moves the bowels — comprehensive digestive clearing." },
    { with: "ginger",        strength: 7,  effect: "Warming laxative",     use: "Ginger's warming carminative action reduces cramping and improves the comfort of cascara's bowel stimulation." },
    { with: "black_walnut",  strength: 7,  effect: "Cleanse protocol",     use: "Together in bowel cleansing and parasite cleanse protocols — walnut kills pathogens while cascara removes them via bowel movement." },
    { with: "psyllium",      strength: 8,  effect: "Bulk and stimulate",   use: "Psyllium adds bulk (soluble fibre) while cascara adds peristaltic stimulation — comprehensive constipation management." },
    { with: "probiotic",     strength: 7,  effect: "Cleanse and restore",  use: "Use cascara for a short cleanse, then follow with probiotics to restore healthy gut bacteria — two-phase bowel restoration." },
    { with: "senna",         strength: 6,  effect: "Laxative blend",       use: "Together in some commercial laxative formulas — cascara and senna are both anthraquinone laxatives with slightly different onset times." },
    { with: "peppermint",    strength: 6,  effect: "Comfort laxative",     use: "Peppermint's antispasmodic action reduces intestinal cramping from cascara's stimulant effect." },
  ],
};


// ─── Remedies Database ───────────────────────────────────────────────────────
const remediesDB = [
  {
    id: "cold_flu",
    illness: "Cold & Flu",
    icon: "🤧",
    description: "Viral respiratory infection — fever, congestion, sore throat, fatigue",
    herbs: [
      { id: "elderberry",    role: "First-line antiviral", how: "1 tbsp elderberry syrup 4x daily at first symptoms. Clinical evidence shows it reduces flu duration by 4 days on average." },
      { id: "ginger",        role: "Fever & congestion",  how: "Strong ginger tea with honey and lemon every 2 hours. The gingerols are diaphoretic (promote fever sweating) and antimicrobial." },
      { id: "garlic",        role: "Antiviral immune boost", how: "2-3 raw crushed cloves daily. Wait 60 seconds after crushing before consuming. Allicin is the key antiviral compound." },
      { id: "thyme",         role: "Chest & throat",      how: "Strong thyme tea (2 tsp in a cup, steep 15 min covered). Thymol is a proven expectorant and kills respiratory pathogens." },
      { id: "mullein",       role: "Chest congestion",    how: "Mullein leaf tea 3x daily. Strain carefully through fine cloth. Loosens and expectorates mucus from bronchial passages." },
      { id: "soursop_leaf",  role: "Fever support",       how: "3-5 soursop leaves boiled in water, drunk 2-3x daily. Traditional Caribbean remedy for fever and viral illness." },
      { id: "lemon_myrtle",  role: "Antibacterial",       how: "Lemon myrtle tea 2-3x daily. Highest citral content of any plant — highly antimicrobial for both bacteria and viruses." },
    ]
  },
  {
    id: "insomnia",
    illness: "Insomnia & Poor Sleep",
    icon: "😴",
    description: "Difficulty falling or staying asleep, non-restorative sleep, anxiety at night",
    herbs: [
      { id: "valerian",      role: "Primary sleep herb",  how: "300-600mg extract 45 min before bed. Takes 2-4 weeks for full effect. Do not combine with alcohol or prescription sedatives." },
      { id: "chamomile",     role: "Gentle calming",      how: "Strong chamomile tea (2 tsp, steep 10 min covered) 30 min before bed. Safe for nightly use, even during pregnancy." },
      { id: "hops",          role: "Sedative",            how: "200-400mg hops extract or 2ml tincture combined with valerian. Clinical evidence stronger when both are used together." },
      { id: "lavender",      role: "Aromatherapy calm",   how: "Place lavender pillow or diffuse essential oil. Linalool reduces anxiety and cortisol levels. Also drink as tea." },
      { id: "blue_vervain",  role: "Nervous system calm", how: "Blue vervain tincture 2ml before bed for anxiety-driven insomnia. Particularly helpful when racing thoughts prevent sleep." },
    ]
  },
  {
    id: "digestion",
    illness: "Digestive Issues (Gas, Bloating, IBS)",
    icon: "🌿",
    description: "Bloating, gas, cramping, irritable bowel, indigestion, slow gut motility",
    herbs: [
      { id: "chamomile",     role: "Anti-spasmodic",      how: "1-2 cups chamomile tea after meals. Relieves gut spasms, bloating, and IBS symptoms. Safe for daily use." },
      { id: "mint",          role: "IBS & gas",           how: "Peppermint tea after meals. For severe IBS, enteric-coated peppermint oil capsules — shown to significantly reduce IBS pain." },
      { id: "ginger",        role: "Motility & nausea",   how: "Fresh ginger tea or chew candied ginger. Promotes gastric emptying and relieves nausea. Safe in pregnancy at culinary doses." },
      { id: "ajwain",        role: "Instant gas relief",  how: "Chew 1/2 tsp ajwain seeds with pinch of salt, wash down with warm water. Fastest herbal relief for gas and bloating." },
      { id: "fennel_seed",   role: "Carminative",         how: "Chew a pinch of fennel seeds after meals (as done in Indian restaurants). Or drink fennel tea to relieve gas and cramping." },
      { id: "asafoetida",    role: "Anti-flatulent",      how: "Add a pinch to lentils and beans during cooking — neutralises flatulence-causing compounds. Also add to oil for tadka." },
      { id: "dandelion",     role: "Liver & bile",        how: "Dandelion root tea before meals stimulates bile and digestive enzymes — effective for sluggish digestion and poor fat absorption." },
    ]
  },
  {
    id: "anxiety",
    illness: "Anxiety & Stress",
    icon: "🧘",
    description: "Generalised anxiety, nervous tension, stress, panic, worry, restlessness",
    herbs: [
      { id: "chamomile",     role: "GABA modulation",     how: "3 cups chamomile tea daily. Apigenin binds GABA receptors similarly to anxiety medication but without dependency risk." },
      { id: "valerian",      role: "Nervous system calm", how: "120-200mg standardised extract 3x daily for GAD. Needs 2-4 weeks for full effect. Most evidence for sleep-related anxiety." },
      { id: "lavender",      role: "Acute anxiety",       how: "Oral lavender oil (80mg capsules) has phase III clinical trial data for generalised anxiety. Also effective as aromatherapy." },
      { id: "hops",          role: "Cortisol reduction",  how: "Hops extract reduces cortisol levels. Use tincture 2-3ml 2x daily for anxious restlessness, particularly in evenings." },
      { id: "blue_vervain",  role: "Emotional anxiety",   how: "Particularly good for performance anxiety and emotional overwhelm. Tincture 2ml up to 3x daily for nervous tension." },
      { id: "damiana",       role: "Mood lifting",        how: "Damiana tea 2-3x daily for anxiety with depression or low mood. The mild stimulant alkaloids balance the anxiolytic effect." },
    ]
  },
  {
    id: "inflammation",
    illness: "Chronic Inflammation & Joint Pain",
    icon: "🔥",
    description: "Arthritis, rheumatism, joint pain, muscle inflammation, general inflammatory conditions",
    herbs: [
      { id: "turmeric",      role: "Primary anti-inflammatory", how: "1 tsp turmeric with black pepper and fat daily. Curcumin + piperine is as effective as some NSAIDs for osteoarthritis in trials." },
      { id: "ginger",        role: "COX inhibitor",       how: "1-2 tsp fresh grated ginger or 1g capsule daily. Inhibits COX-2 and 5-LOX inflammatory enzymes — dual-pathway anti-inflammatory." },
      { id: "nettle",        role: "Systemic reduction",  how: "Nettle leaf tea 3x daily or tincture. Contains compounds that reduce TNF-alpha and IL-6 inflammatory markers significantly." },
      { id: "celery_seed",   role: "Gout & uric acid",    how: "Celery seed extract daily for gout and joint conditions. Specifically reduces uric acid levels — clinical evidence for gout prevention." },
      { id: "burdock",       role: "Blood & lymph",       how: "Burdock root tea or tincture daily. Improves lymphatic circulation and reduces inflammatory compounds in blood." },
      { id: "galangal",      role: "COX-2 inhibition",    how: "Fresh galangal tea or use extensively in cooking. 1-acetoxychavicol acetate is more potent than aspirin for COX-2 inhibition." },
    ]
  },
  {
    id: "blood_sugar",
    illness: "Blood Sugar & Diabetes Support",
    icon: "🩸",
    description: "Type 2 diabetes, prediabetes, blood sugar spikes, insulin resistance",
    herbs: [
      { id: "cinnamon",      role: "Insulin sensitivity", how: "1/2-1 tsp cinnamon (Ceylon, not cassia) daily. Improves insulin receptor function. Add to oatmeal, tea, or take as capsule." },
      { id: "nopal_cactus",  role: "Glucose control",     how: "200-300g cooked nopal daily or nopal juice with meals. Multiple clinical trials show significant blood glucose reduction." },
      { id: "turmeric",      role: "Insulin resistance",  how: "Curcumin improves insulin sensitivity and reduces HbA1c in type 2 diabetics in multiple clinical trials." },
      { id: "fenugreek",     role: "Glucose absorption",  how: "1-2 tbsp ground fenugreek seed daily (in food or water). Soluble fibre slows glucose absorption — shown to reduce fasting glucose." },
      { id: "bay",           role: "Blood glucose",       how: "1-3g ground bay leaf daily — clinical trial showed 21-26% reduction in blood glucose. Add to cooking or take as capsule." },
      { id: "dandelion",     role: "Pancreatic support",  how: "Dandelion root tea before meals. Stimulates insulin secretion from pancreatic beta cells in animal studies." },
      { id: "celery_seed",   role: "Glucose support",     how: "Celery seed supplements support blood sugar management and reduce associated cardiovascular risk factors." },
    ]
  },
  {
    id: "immune_boost",
    illness: "Immune System Support",
    icon: "🛡️",
    description: "Frequent illness, slow recovery, weak immunity, post-illness rebuilding, prevention",
    herbs: [
      { id: "elderberry",    role: "Antiviral shield",    how: "1 tbsp elderberry syrup daily as prevention. Clinical evidence for reducing cold/flu frequency and duration significantly." },
      { id: "garlic",        role: "Broad spectrum",      how: "1-2 raw crushed cloves daily with food. Contains allicin, ajoene, and quercetin — comprehensive natural antimicrobial immunity." },
      { id: "nettle",        role: "Mineral immune",      how: "Nettle tea 2x daily. Rich in vitamin C, iron, zinc, and magnesium — all critical for immune cell function." },
      { id: "bladderwrack",  role: "Fucoidan immunity",  how: "250-500mg daily for the unique fucoidan compound — shown to modulate immune response and increase NK cell activity." },
      { id: "soursop_leaf",  role: "Caribbean tonic",    how: "Soursop leaf tea 2-3 cups daily as a tonic. Traditional Caribbean immune maintenance — strong antioxidant and antiviral profile." },
      { id: "irish_moss",    role: "Mineral foundation",  how: "2 tbsp sea moss gel daily provides 92 essential minerals for comprehensive cellular and immune function support." },
    ]
  },
  {
    id: "thyroid",
    illness: "Thyroid Support",
    icon: "🦋",
    description: "Hypothyroidism, low energy, slow metabolism, thyroid hormone deficiency",
    herbs: [
      { id: "bladderwrack",  role: "Primary iodine",      how: "250-500mg standardised bladderwrack daily. Test iodine levels first. Provides the most bioavailable plant iodine for T3/T4 synthesis." },
      { id: "irish_moss",    role: "Mineral support",     how: "2 tbsp sea moss gel daily provides iodine, selenium, zinc — all essential thyroid minerals. Dr. Sebi's primary thyroid herb." },
      { id: "black_walnut",  role: "Iodine supplement",   how: "Black walnut hull tincture provides natural iodine. Used in herbal hypothyroid protocols alongside sea vegetables." },
      { id: "nettle",        role: "Mineral foundation",  how: "Nettle tea daily provides iron and trace minerals that support thyroid enzyme activity and overall metabolic function." },
      { id: "lemon_myrtle",  role: "Metabolic support",   how: "Anti-inflammatory action reduces thyroid inflammation. Used in holistic thyroid protocols for Hashimoto's thyroiditis support." },
    ]
  },
  {
    id: "liver_detox",
    illness: "Liver & Detox Support",
    icon: "🌱",
    description: "Liver sluggishness, poor detoxification, toxic burden, post-alcohol recovery",
    herbs: [
      { id: "dandelion",     role: "Primary liver herb",  how: "Dandelion root tea 3x daily or tincture 3ml 3x daily. Stimulates bile production and liver enzyme activity — gentle daily detox." },
      { id: "yellow_dock",   role: "Blood purifier",      how: "Yellow dock root tincture or decoction 3x daily. Stimulates bile and liver function, purifies blood and lymph." },
      { id: "burdock",       role: "Lymph & liver",       how: "Burdock root tea daily — supports both liver detoxification and lymphatic drainage. Traditional detox herb worldwide." },
      { id: "blessed_thistle", role: "Bile stimulation", how: "Blessed thistle tincture before meals. Potently stimulates bile secretion — essential for fat metabolism and liver function." },
      { id: "turmeric",      role: "Liver protection",    how: "Curcumin is one of the best-studied liver protective compounds — reduces liver inflammation and supports detox enzyme activity." },
      { id: "cascara_sagrada", role: "Bowel clearing",   how: "Short-term cascara sagrada to clear the bowel during a detox protocol. Ensures toxins mobilised by the liver are excreted." },
    ]
  },
  {
    id: "respiratory",
    illness: "Respiratory & Lung Health",
    icon: "💨",
    description: "Chronic cough, asthma, bronchitis, COPD support, congestion, clearing mucus",
    herbs: [
      { id: "mullein",       role: "Number one lung herb", how: "Strong mullein leaf tea 3-4x daily (strain through cloth). The premier herbal expectorant and bronchial soother." },
      { id: "thyme",         role: "Antimicrobial",       how: "Strong thyme tea or tincture 3x daily. Thymol is clinically proven to be as effective as ivy leaf syrup for bronchitis." },
      { id: "ginger",        role: "Circulation & warmth", how: "Fresh ginger tea opens chest circulation and helps loosen congestion. Anti-inflammatory action reduces bronchial swelling." },
      { id: "licorice_root", role: "Soothing expectorant", how: "Licorice root tea soothes the respiratory mucous membranes while loosening and clearing mucus. Add to mullein tea." },
      { id: "oregano",       role: "Antibacterial lung",  how: "Strong oregano tea or diluted oregano oil in steam inhalation for bacterial respiratory infections and COPD support." },
      { id: "ajwain",        role: "Asthma & congestion", how: "Inhale vapour from crushed ajwain seeds wrapped in hot cloth. Traditional Indian remedy for asthma attacks and nasal congestion." },
    ]
  },
  {
    id: "skin",
    illness: "Skin Conditions",
    icon: "✨",
    description: "Eczema, psoriasis, acne, slow-healing wounds, inflammatory skin conditions",
    herbs: [
      { id: "chamomile",     role: "Anti-inflammatory",   how: "Strong chamomile tea used as a compress or wash for eczema, rashes, and slow-healing wounds. Alpha-bisabolol promotes healing." },
      { id: "nettle",        role: "Internal cleansing",  how: "Nettle tea 3x daily to reduce internal inflammation and mineral deficiency that manifest as skin conditions." },
      { id: "burdock",       role: "Blood purifying",     how: "Burdock root tea or tincture daily for acne, eczema, and psoriasis — clears blood toxins that drive skin inflammation." },
      { id: "yellow_dock",   role: "Blood & liver",       how: "Yellow dock supports liver detoxification of hormones and toxins — addresses the root cause of many skin conditions." },
      { id: "dandelion",     role: "Liver skin link",     how: "Dandelion root supports liver function — many skin conditions have a liver component where clearance of hormones is impaired." },
      { id: "lemon_myrtle",  role: "Topical antibacterial", how: "2% diluted lemon myrtle oil applied topically for fungal infections, acne, and bacterial skin conditions. Do not use undiluted." },
    ]
  },
  {
    id: "iron_anemia",
    illness: "Iron Deficiency & Anemia",
    icon: "🩺",
    description: "Iron deficiency, anemia, fatigue, pale skin, brittle nails, heavy periods",
    herbs: [
      { id: "nettle",        role: "Plant iron",          how: "3 cups nettle leaf tea daily. One of the richest plant sources of bioavailable iron. More effective with added lemon (vitamin C)." },
      { id: "yellow_dock",   role: "Bioavailable iron",   how: "Yellow dock decoction with blackstrap molasses 2x daily. Both are rich in iron — the traditional anemia formula." },
      { id: "dandelion",     role: "Liver & absorption",  how: "Dandelion root supports liver function which is essential for iron storage and metabolism. Drink tea 3x daily." },
      { id: "irish_moss",    role: "Mineral spectrum",    how: "2 tbsp sea moss gel daily provides comprehensive minerals including iron, zinc, and B vitamins needed for red blood cell production." },
      { id: "bladderwrack",  role: "Iodine & metabolism", how: "Iodine from bladderwrack supports thyroid function — hypothyroidism commonly causes anemia through multiple mechanisms." },
      { id: "red_clover",    role: "Women's iron",        how: "For women with heavy menstrual bleeding causing iron loss — red clover's phytoestrogens can help regulate cycle and reduce blood loss." },
    ]
  },
  {
    id: "women_health",
    illness: "Women's Health & Hormones",
    icon: "🌸",
    description: "Menstrual irregularity, PMS, menopause symptoms, hormone balance, cramps",
    herbs: [
      { id: "red_clover",    role: "Phytoestrogen",       how: "Red clover isoflavone extract 40-160mg daily for menopausal symptoms. Clinical evidence for reducing hot flashes by 44-73%." },
      { id: "sage",          role: "Hot flash herb",      how: "Sage tea 2-3x daily significantly reduces hot flash frequency and severity. Also used for excessive sweating in menopause." },
      { id: "chamomile",     role: "Menstrual cramps",    how: "Strong chamomile tea during first days of period. Reduces prostaglandin production — the biochemical cause of menstrual cramps." },
      { id: "nettle",        role: "Iron & minerals",     how: "Nettle tea daily for women with heavy periods — replenishes iron and minerals lost in menstrual blood." },
      { id: "valerian",      role: "Menstrual pain",      how: "Valerian root shown comparable to ibuprofen for menstrual pain in clinical trials. Take during painful days of cycle." },
      { id: "dandelion",     role: "Hormone metabolism",  how: "Liver support for healthy estrogen metabolism — sluggish liver causes estrogen dominance driving PMS and hormonal imbalance." },
      { id: "damiana",       role: "Mood & libido",       how: "Damiana tea or tincture for low libido and mood issues related to hormonal changes. Mild aphrodisiac and mood elevator." },
    ]
  },
  {
    id: "gut_cleanse",
    illness: "Gut Health & Parasites",
    icon: "🦠",
    description: "Candida overgrowth, intestinal parasites, gut dysbiosis, leaky gut, poor microbiome",
    herbs: [
      { id: "black_walnut",  role: "Antiparasitic",       how: "Black walnut hull tincture (2-3ml 3x daily before meals) for 2-3 weeks. Kills adult parasites. Always follow with probiotics." },
      { id: "garlic",        role: "Broad antimicrobial",  how: "2-3 raw crushed cloves daily for 2 weeks minimum. Allicin kills bacteria, Candida, parasites, and viruses in the gut." },
      { id: "cascara_sagrada", role: "Bowel clearing",    how: "Short-term cascara (7-10 days) to mechanically clear the bowel — removes pathogens and waste loosened by antiparasitic herbs." },
      { id: "turmeric",      role: "Gut inflammation",    how: "Curcumin heals gut lining inflammation — take daily to repair leaky gut alongside antimicrobial herbs." },
      { id: "dandelion",     role: "Prebiotic",           how: "Dandelion root inulin feeds beneficial bacteria. After any cleanse, dandelion tea helps restore healthy microbiome." },
      { id: "nopal_cactus",  role: "Gut lining",         how: "Nopal's mucilage soothes and coats the gut lining. Use daily during and after gut cleanse protocols for healing." },
    ]
  },
];

const allItems = [...herbsData, ...spicesData];
const herbsAll = allItems.filter(i => i.type === "herb");
const spicesAll = allItems.filter(i => i.type === "spice");
const typeIconMap = { benefits: "✦", preparation: "◈", storage: "◻", food_guide: "◆", pairings: "◉", medicinal: "✚" };
const typeLabelMap = { benefits: "Benefits", preparation: "Prep", storage: "Storage", food_guide: "Food Guide", pairings: "Pairings", medicinal: "Remedies" };

// ─── BubbleMap Component ────────────────────────────────────────────────────
function BubbleMap({ itemId, accent, color }) {
  const [active, setActive] = useState(null);   // clicked bubble id
  const [zoomed, setZoomed] = useState(false);  // zoom animation state
  const pairs = pairingsDB[itemId] || [];

  const W = 340, H = 340, CX = W / 2, CY = H / 2;
  const maxS = Math.max(...pairs.map(p => p.strength), 1);

  // Lay bubbles in a spiral/ring so none overlap
  const placed = pairs.map((p, i) => {
    const angle = (i / pairs.length) * 2 * Math.PI - Math.PI / 2;
    const r = (p.strength / maxS) * 24 + 12; // bubble radius 12–36
    const dist = 95 + (i % 3) * 30;          // distance from center varies by ring
    const x = CX + Math.cos(angle) * dist;
    const y = CY + Math.sin(angle) * dist;
    return { ...p, r, x, y };
  });

  const handleClick = (p) => {
    if (active?.with === p.with) {
      setZoomed(false);
      setTimeout(() => setActive(null), 280);
    } else {
      setZoomed(false);
      setActive(null);
      setTimeout(() => { setActive(p); setZoomed(true); }, 50);
    }
  };

  const activeFull = active ? allItems.find(i => i.id === active.with) : null;

  return (
    <div style={{ width: "100%", maxWidth: 520, margin: "0 auto" }}>
      {/* Label */}
      <div style={{ textAlign: "center", marginBottom: 8, fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 2.5, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300 }}>
        Bubble size = pairing strength · tap to explore
      </div>

      {/* SVG bubble map */}
      <div style={{ position: "relative" }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id={`bg-${itemId}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity="0.08" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background glow */}
          <circle cx={CX} cy={CY} r={130} fill={`url(#bg-${itemId})`} />

          {/* Connector lines */}
          {placed.map((p) => (
            <line key={p.with}
              x1={CX} y1={CY} x2={p.x} y2={p.y}
              stroke={active?.with === p.with ? accent : "#E4DDD1"}
              strokeWidth={active?.with === p.with ? 2 : 1}
              strokeDasharray={active?.with === p.with ? "none" : "3 4"}
              style={{ transition: "all 0.3s ease" }}
            />
          ))}

          {/* Center node — the herb/spice itself */}
          <circle cx={CX} cy={CY} r={34} fill={color} opacity={0.9} />
          <circle cx={CX} cy={CY} r={34} fill="none" stroke={accent} strokeWidth={2} opacity={0.6} />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="middle"
            fill="white" fontSize={9} fontFamily="'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif"
            fontWeight="300" letterSpacing="1"
            style={{ textTransform: "uppercase", pointerEvents: "none" }}>
            {itemId.replace("_", " ").split(" ").map((w, i) => (
              <tspan key={i} x={CX} dy={i === 0 ? (itemId.includes("_") ? -6 : 0) : 13}>{w.toUpperCase()}</tspan>
            ))}
          </text>

          {/* Pairing bubbles */}
          {placed.map((p) => {
            const isActive = active?.with === p.with;
            const pItem = allItems.find(i => i.id === p.with);
            const bubbleColor = pItem ? pItem.color : "#7A7060";
            const bubbleAccent = pItem ? pItem.accent : "#C8BFA8";
            return (
              <g key={p.with} onClick={() => handleClick(p)}
                style={{ cursor: "pointer" }}>
                {/* Hover ring */}
                <circle cx={p.x} cy={p.y} r={p.r + 6}
                  fill="none" stroke={isActive ? bubbleAccent : "transparent"}
                  strokeWidth={2}
                  style={{ transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)" }}
                />
                {/* Main bubble */}
                <circle cx={p.x} cy={p.y} r={isActive ? p.r * 1.18 : p.r}
                  fill={bubbleColor}
                  opacity={isActive ? 1 : active ? 0.45 : 0.82}
                  style={{ transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)", filter: isActive ? `drop-shadow(0 4px 12px ${bubbleColor}88)` : "none" }}
                />
                {/* Strength fill arc overlay */}
                <circle cx={p.x} cy={p.y} r={isActive ? p.r * 1.18 : p.r}
                  fill="none" stroke={bubbleAccent} strokeWidth={2.5}
                  strokeDasharray={`${(p.strength / 10) * 2 * Math.PI * p.r} ${2 * Math.PI * p.r}`}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${p.x} ${p.y})`}
                  opacity={isActive ? 1 : 0.7}
                  style={{ transition: "all 0.35s ease" }}
                />
                {/* Label */}
                {p.r > 18 && (
                  <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
                    fill="white" fontSize={p.r > 26 ? 8 : 7}
                    fontFamily="'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif" fontWeight="300"
                    style={{ pointerEvents: "none", userSelect: "none", letterSpacing: "0.5px" }}>
                    {p.with.replace("_"," ").split(" ").map((w,i) => (
                      <tspan key={i} x={p.x} dy={i===0 ? (p.with.includes("_") ? -5 : 0) : 10}>{w}</tspan>
                    ))}
                  </text>
                )}
                {/* Strength dot for small bubbles */}
                {p.r <= 18 && (
                  <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
                    fill="white" fontSize={7} fontFamily="'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif"
                    style={{ pointerEvents: "none", userSelect: "none" }}>
                    {p.with.replace("_","·").slice(0,4)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 4 }}>
          {[["Weak", 0.4],["Strong", 0.75],["Essential", 1]].map(([label, op]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, opacity: op }} />
              <span style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Zoom-in detail panel */}
      <div style={{
        marginTop: 20,
        overflow: "hidden",
        maxHeight: zoomed && active ? 240 : 0,
        transition: "max-height 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease",
        opacity: zoomed && active ? 1 : 0,
      }}>
        {active && (
          <div style={{
            background: activeFull ? activeFull.color : "#1C1A16",
            borderRadius: 16,
            padding: "20px 22px",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Subtle gradient overlay for depth */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.2) 100%)", borderRadius: 16, pointerEvents: "none" }} />
            {/* Faint botanical art bg */}
            <div style={{ position: "absolute", right: -20, bottom: -20, opacity: 0.12, pointerEvents: "none" }}>
              {activeFull && <BotanicalArt id={activeFull.id} size={120} />}
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: activeFull?.accent || accent, flexShrink: 0 }} />
                <span style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.7)", fontWeight: 300 }}>
                  Pairing strength {active.strength}/10
                </span>
                <button onClick={() => { setZoomed(false); setTimeout(() => setActive(null), 280); }}
                  style={{ marginLeft: "auto", background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 24, height: 24, color: "white", cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
              </div>
              <div style={{ fontSize: 20, fontWeight: 300, fontStyle: "italic", color: "#fff", marginBottom: 6, lineHeight: 1.1 }}>
                × {active.with.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
              </div>
              <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: activeFull?.accent || "rgba(255,255,255,0.75)", marginBottom: 12, fontWeight: 400 }}>
                {active.effect}
              </div>
              <div style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.92)" }}>
                {active.use}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pairs count */}
      <div style={{ textAlign: "center", marginTop: 16, fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#B0A898", fontWeight: 300 }}>
        {pairs.length} known pairings · {pairs.filter(p=>p.strength>=8).length} essential
      </div>
    </div>
  );
}

// Inline SVG botanical illustrations — zero external dependencies
function BotanicalArt({ id, size = 200 }) {
  const s = size;
  const arts = {
    basil: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="80" rx="30" ry="45" transform="rotate(-15 100 80)"/><ellipse cx="130" cy="60" rx="22" ry="36" transform="rotate(20 130 60)"/><ellipse cx="70" cy="65" rx="22" ry="36" transform="rotate(-20 70 65)"/><ellipse cx="115" cy="110" rx="18" ry="30" transform="rotate(30 115 110)"/><ellipse cx="85" cy="115" rx="18" ry="30" transform="rotate(-30 85 115)"/><line x1="100" y1="160" x2="100" y2="200" stroke="white" strokeWidth="3"/></svg>,
    rosemary: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="180" x2="100" y2="20" stroke="white" strokeWidth="3"/>{[20,35,50,65,80,95,110,125,140,155].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?130:70} y2={y-8} stroke="white" strokeWidth="2"/><ellipse cx={i%2===0?137:63} cy={y-9} rx="10" ry="4" transform={`rotate(${i%2===0?-30:30} ${i%2===0?137:63} ${y-9})`}/></g>)}</svg>,
    mint: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="190" x2="100" y2="40" stroke="white" strokeWidth="3"/>{[50,75,100,125,150].map((y,i)=><ellipse key={y} cx={i%2===0?120:80} cy={y} rx="28" ry="18" transform={`rotate(${i%2===0?-20:20} ${i%2===0?120:80} ${y})`}/>)}<ellipse cx="100" cy="40" rx="25" ry="18"/></svg>,
    thyme: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="190" x2="100" y2="30" stroke="white" strokeWidth="2"/>{[40,60,80,100,120,140,160].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?125:75} y2={y-5} stroke="white" strokeWidth="1.5"/><ellipse cx={i%2===0?130:70} cy={y-7} rx="8" ry="5"/></g>)}</svg>,
    lavender: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[70,100,130].map(x=><g key={x}><line x1={x} y1="180" x2={x} y2="80" stroke="white" strokeWidth="2"/>{[80,90,100,110,120,130,140].map(y=><ellipse key={y} cx={x+(y%20-10)} cy={y} rx="7" ry="10"/>)}</g>)}</svg>,
    cilantro: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="100" stroke="white" strokeWidth="2"/><line x1="100" y1="140" x2="70" y2="110" stroke="white" strokeWidth="2"/><line x1="100" y1="130" x2="130" y2="100" stroke="white" strokeWidth="2"/>{[[100,90],[75,65],[125,65],[60,45],[100,40],[140,45],[55,20],[100,15],[145,20]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="14"/>)}</svg>,
    oregano: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[30,50,70,90,110,130,150,170].map((y,i)=><ellipse key={y} cx={i%2===0?122:78} cy={y} rx="20" ry="14" transform={`rotate(${i%2===0?-25:25} ${i%2===0?122:78} ${y})`}/>)}</svg>,
    sage: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="100" rx="38" ry="52"/><ellipse cx="148" cy="80" rx="28" ry="40" transform="rotate(20 148 80)"/><ellipse cx="52" cy="80" rx="28" ry="40" transform="rotate(-20 52 80)"/><line x1="100" y1="152" x2="100" y2="185" stroke="white" strokeWidth="3"/><line x1="148" y1="118" x2="130" y2="160" stroke="white" strokeWidth="2.5"/><line x1="52" y1="118" x2="70" y2="160" stroke="white" strokeWidth="2.5"/></svg>,
    dill: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2"/>{[40,70,100,130].map((y,i)=>[[-40,-35,-20,-10,10,20,35,40],[- 35,-30,-15,-8,8,15,30,35],[-30,-25,-12,-6,6,12,25,30],[-25,-20,-10,-5,5,10,20,25]][i].map((dx,j)=><line key={j} x1={100+dx*0.6} y1={y} x2={100+dx} y2={y-18} stroke="white" strokeWidth="1.5"/>))}</svg>,
    parsley: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="110" stroke="white" strokeWidth="2.5"/><line x1="100" y1="140" x2="65" y2="90" stroke="white" strokeWidth="2"/><line x1="100" y1="130" x2="135" y2="90" stroke="white" strokeWidth="2"/>{[[65,80],[100,65],[135,80],[50,50],[90,38],[110,38],[150,50],[60,20],[100,10],[140,20]].map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r="12"/></g>)}</svg>,
    chives: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[65,80,95,110,125].map((x,i)=><g key={x}><line x1={x} y1="185" x2={x+(i-2)*3} y2="30" stroke="white" strokeWidth="3"/><circle cx={x+(i-2)*3} cy="22" r="9"/></g>)}</svg>,
    tarragon: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q95 150 90 120 Q80 90 70 60 Q65 40 70 20" fill="none" stroke="white" strokeWidth="2"/><path d="M100 185 Q105 150 110 120 Q120 90 130 60 Q135 40 130 20" fill="none" stroke="white" strokeWidth="2"/>{[20,40,60,80,100,120,140,160].map((y,i)=><ellipse key={y} cx={i%2===0?115:85} cy={y+10} rx="16" ry="10" transform={`rotate(${i%2===0?-30:30} ${i%2===0?115:85} ${y+10})`}/>)}</svg>,
    lemongrass: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[80,95,110,125].map((x,i)=><g key={x}><path d={`M${x} 190 Q${x+(i-1.5)*8} 140 ${x+(i-1.5)*15} 100 Q${x+(i-1.5)*20} 60 ${x+(i-1.5)*25} 20`} fill="none" stroke="white" strokeWidth={4-i*0.5}/></g>)}</svg>,
    turmeric: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 160 Q120 130 140 110 Q155 95 150 75 Q145 55 130 50 Q110 45 100 60" fill="white"/><path d="M100 160 Q80 130 60 110 Q45 95 50 75 Q55 55 70 50 Q90 45 100 60" fill="white"/><ellipse cx="100" cy="165" rx="35" ry="12"/><path d="M70 175 Q50 185 40 195" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round"/><path d="M100 175 Q100 185 95 195" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round"/><path d="M130 175 Q150 185 160 195" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round"/></svg>,
    cumin: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="180" x2="100" y2="20" stroke="white" strokeWidth="2"/>{[20,40,60,80,100,120,140,160].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?130:70} y2={y-10} stroke="white" strokeWidth="1.5"/>{[0,1,2].map(j=><ellipse key={j} cx={i%2===0?128+(j*8):72-(j*8)} cy={y-12-(j*5)} rx="5" ry="3"/>)}</g>)}</svg>,
    cinnamon: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[0,1,2].map(i=><g key={i}><path d={`M${55+i*15} ${170-i*10} Q${40+i*15} ${130-i*10} ${50+i*15} ${90-i*10} Q${60+i*15} ${50-i*5} ${75+i*10} ${30-i*5}`} fill="none" stroke="white" strokeWidth="8" strokeLinecap="round"/></g>)}</svg>,
    paprika: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 170 Q70 140 65 110 Q60 80 70 60 Q80 40 100 35 Q120 40 130 60 Q140 80 135 110 Q130 140 100 170Z"/><path d="M100 35 Q105 20 100 10 Q95 20 100 35Z"/><path d="M85 45 Q75 30 68 22"/><path d="M115 45 Q125 30 132 22"/></svg>,
    cardamom: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="100" rx="32" ry="50"/><line x1="100" y1="150" x2="100" y2="180" stroke="white" strokeWidth="3"/><line x1="68" y1="100" x2="132" y2="100" stroke="white" strokeWidth="1.5"/><line x1="72" y1="80" x2="128" y2="80" stroke="white" strokeWidth="1.5"/><line x1="72" y1="120" x2="128" y2="120" stroke="white" strokeWidth="1.5"/><line x1="80" y1="62" x2="120" y2="62" stroke="white" strokeWidth="1.5"/><line x1="80" y1="138" x2="120" y2="138" stroke="white" strokeWidth="1.5"/></svg>,
    saffron: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[80,100,120].map((x,i)=><g key={x}><line x1={x} y1="185" x2={x+(i-1)*5} y2="100" stroke="white" strokeWidth="2"/><path d={`M${x+(i-1)*5} 100 Q${x+(i-1)*5-15} 70 ${x+(i-1)*5-10} 40 Q${x+(i-1)*5} 20 ${x+(i-1)*5} 15`} fill="none" stroke="white" strokeWidth="2.5"/><path d={`M${x+(i-1)*5} 100 Q${x+(i-1)*5+15} 70 ${x+(i-1)*5+10} 40`} fill="none" stroke="white" strokeWidth="2"/></g>)}</svg>,
    coriander: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><circle key={i} cx={100+60*Math.cos(i*30*Math.PI/180)} cy={100+60*Math.sin(i*30*Math.PI/180)} r="10"/>)}{[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><circle key={i} cx={100+35*Math.cos(i*30*Math.PI/180)} cy={100+35*Math.sin(i*30*Math.PI/180)} r="7"/>)}<circle cx="100" cy="100" r="8"/></svg>,
    cloves: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[60,90,120,150].map((y,i)=><g key={y}><line x1={80+i*10} y1={y+30} x2={80+i*10} y2={y} stroke="white" strokeWidth="3"/><circle cx={80+i*10} cy={y-8} r="10"/><circle cx={80+i*10} cy={y-20} r="6"/></g>)}</svg>,
    ginger: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 160 Q80 140 65 120 Q50 100 55 80 Q60 60 80 55 Q100 50 110 65 Q125 50 140 58 Q155 66 150 85 Q145 105 130 120 Q115 140 100 160Z"/><path d="M100 160 Q95 175 90 185"/><path d="M65 120 Q48 128 40 140"/><path d="M150 85 Q165 80 175 85"/></svg>,
    black_pepper: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="30" stroke="white" strokeWidth="2"/>{[40,65,90,115,140,165].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?125:75} y2={y-12} stroke="white" strokeWidth="1.5"/><circle cx={i%2===0?128:72} cy={y-15} r="8"/></g>)}</svg>,
    star_anise: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[0,45,90,135,180,225,270,315].map((angle,i)=><g key={i} transform={`rotate(${angle} 100 100)`}><path d="M100 100 L92 65 Q100 45 108 65 Z"/><ellipse cx="100" cy="58" rx="8" ry="5"/></g>)}<circle cx="100" cy="100" r="10"/></svg>,
    mustard: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="40" stroke="white" strokeWidth="2"/>{[50,75,100,125,150].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?120:80} y2={y-15} stroke="white" strokeWidth="1.5"/>{[0,1,2,3].map(j=><circle key={j} cx={(i%2===0?122:78)+(j%2===0?j*4:-j*4)} cy={y-18-(j*6)} r="4"/>)}</g>)}</svg>,
    fennel_seed: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2"/>{[30,55,80,105,130,155].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?130:70} y2={y-8} stroke="white" strokeWidth="1.5"/>{[-8,-4,0,4,8].map(dx=><line key={dx} x1={i%2===0?130:70} y1={y-8} x2={(i%2===0?130:70)+dx} y2={y-22} stroke="white" strokeWidth="1.2"/>)}</g>)}</svg>,
    fenugreek: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="60" stroke="white" strokeWidth="2"/>{[80,110,140].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?70:130} y2={y-20} stroke="white" strokeWidth="2"/><ellipse cx={i%2===0?62:138} cy={y-28} rx="22" ry="14" transform={`rotate(${i%2===0?-20:20} ${i%2===0?62:138} ${y-28})`}/></g>)}<ellipse cx="100" cy="52" rx="22" ry="14"/></svg>,
    elderberry: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="80" stroke="white" strokeWidth="3"/><line x1="100" y1="120" x2="60" y2="90" stroke="white" strokeWidth="2"/><line x1="100" y1="110" x2="140" y2="80" stroke="white" strokeWidth="2"/><line x1="100" y1="130" x2="70" y2="105" stroke="white" strokeWidth="1.5"/><line x1="100" y1="125" x2="130" y2="100" stroke="white" strokeWidth="1.5"/>{[[100,70],[80,55],[120,55],[65,40],[100,35],[135,40],[55,25],[100,20],[145,25]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={i<3?9:7}/>)}</svg>,
    burdock: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="4"/><ellipse cx="100" cy="50" rx="45" ry="28"/><ellipse cx="60" cy="80" rx="38" ry="24" transform="rotate(-20 60 80)"/><ellipse cx="140" cy="80" rx="38" ry="24" transform="rotate(20 140 80)"/><ellipse cx="65" cy="120" rx="32" ry="20" transform="rotate(-15 65 120)"/><ellipse cx="135" cy="120" rx="32" ry="20" transform="rotate(15 135 120)"/></svg>,
    blue_vervain: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2"/>{[70,90,110,75,95,115].map((x,i)=><g key={x+i}><line x1="100" y1={160-i*15} x2={x} y2={145-i*15} stroke="white" strokeWidth="1.5"/>{[0,1,2,3,4].map(j=><circle key={j} cx={x+(j-2)*5} cy={140-i*15-j*8} r="4"/>)}</g>)}</svg>,
    dandelion: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="80" stroke="white" strokeWidth="3"/>{[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=><g key={i} transform={`rotate(${a} 100 80)`}><line x1="100" y1="80" x2="100" y2="35" stroke="white" strokeWidth="1.5"/><circle cx="100" cy="30" r="5"/></g>)}<circle cx="100" cy="80" r="14"/><ellipse cx="80" cy="160" rx="20" ry="10" transform="rotate(-30 80 160)"/><ellipse cx="120" cy="160" rx="20" ry="10" transform="rotate(30 120 160)"/></svg>,
    nettle: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[40,65,90,115,140,165].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?130:70} y2={y-15} stroke="white" strokeWidth="2"/><path d={`M${i%2===0?130:70} ${y-15} L${i%2===0?155:45} ${y-30} L${i%2===0?140:60} ${y-18} L${i%2===0?160:40} ${y-25}`} fill="none" stroke="white" strokeWidth="1.5"/></g>)}</svg>,
    irish_moss: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q80 160 70 140 Q55 115 60 90 Q65 70 80 60 Q95 50 100 65" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/><path d="M100 185 Q120 160 130 140 Q145 115 140 90 Q135 70 120 60 Q105 50 100 65" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/><path d="M100 150 Q75 135 65 115 Q55 95 65 80" fill="none" stroke="white" strokeWidth="3"/><path d="M100 150 Q125 135 135 115 Q145 95 135 80" fill="none" stroke="white" strokeWidth="3"/><path d="M90 120 Q70 110 68 95" fill="none" stroke="white" strokeWidth="2.5"/><path d="M110 120 Q130 110 132 95" fill="none" stroke="white" strokeWidth="2.5"/></svg>,
    allspice: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="90" stroke="white" strokeWidth="2.5"/>{[[100,80],[75,60],[125,60],[55,40],[100,35],[145,40],[65,18],[100,14],[135,18]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={i<3?12:9}/>)}</svg>,
    nutmeg: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="100" rx="45" ry="58"/><ellipse cx="100" cy="100" rx="45" ry="58" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/><path d="M100 42 Q115 60 120 100 Q115 140 100 158" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2"/><path d="M100 42 Q85 60 80 100 Q85 140 100 158" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2"/><ellipse cx="100" cy="38" rx="12" ry="8"/></svg>,
    vanilla: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[75,90,105,120].map((x,i)=><g key={x}><path d={`M${x} 185 Q${x+(i-1.5)*10} 140 ${x+(i-1.5)*18} 100 Q${x+(i-1.5)*24} 60 ${x+(i-1.5)*20} 20`} fill="none" stroke="white" strokeWidth={i===1||i===2?5:3} strokeLinecap="round"/></g>)}</svg>,
    sumac: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="50" stroke="white" strokeWidth="3"/>{[[-30,-20],[30,-20],[-50,5],[50,5],[-40,30],[40,30],[-25,55],[25,55]].map(([dx,dy],i)=><g key={i}><line x1="100" y1={100+dy*0.5} x2={100+dx} y2={100+dy} stroke="white" strokeWidth="2"/><ellipse cx={100+dx} cy={100+dy} rx="18" ry="11" transform={`rotate(${dx>0?15:-15} ${100+dx} ${100+dy})`}/></g>)}</svg>,
    annatto: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="105" rx="50" ry="60"/><path d="M70 60 Q100 30 130 60" fill="none" stroke="white" strokeWidth="3"/><line x1="100" y1="30" x2="100" y2="45" stroke="white" strokeWidth="3"/>{[0,1,2,3,4,5,6,7,8,9].map(i=><line key={i} x1={100+40*Math.cos(i*36*Math.PI/180)} y1={105+55*Math.sin(i*36*Math.PI/180)} x2={100+50*Math.cos(i*36*Math.PI/180)} y2={105+65*Math.sin(i*36*Math.PI/180)} stroke="white" strokeWidth="2"/>)}</svg>,
    chili: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 170 Q75 145 70 115 Q65 85 75 65 Q85 45 100 40 Q115 45 125 65 Q135 85 130 115 Q125 145 100 170Z"/><path d="M100 40 Q110 25 105 12 Q98 25 100 40Z"/><path d="M88 48 Q78 33 73 22"/><path d="M112 48 Q122 33 127 22"/></svg>,
    cassia: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M60 170 Q55 140 58 110 Q62 80 70 60 Q78 40 90 35" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/><path d="M140 170 Q145 140 142 110 Q138 80 130 60 Q122 40 110 35" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/><path d="M90 35 Q100 28 110 35" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round"/>{[0,1,2,3,4].map(i=><line key={i} x1={65+i*5} y1={170-i*28} x2={75+i*5} y2={168-i*28} stroke="white" strokeWidth="1.5"/>)}</svg>,
    anise: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="100" stroke="white" strokeWidth="3"/>{[0,45,90,135,180,225,270,315].map((a,i)=><g key={i} transform={`rotate(${a} 100 100)`}><line x1="100" y1="100" x2="100" y2="45" stroke="white" strokeWidth="2"/><ellipse cx="100" cy="38" rx="10" ry="16"/></g>)}<circle cx="100" cy="100" r="10"/></svg>,
    licorice_root: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q95 160 90 135 Q80 105 85 80 Q90 55 100 40" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round"/><path d="M100 185 Q108 158 115 130 Q125 100 115 75 Q108 52 100 40" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/>{[0,1,2,3].map(i=><path key={i} d={`M${85+i*3} ${155-i*30} Q${70-i*4} ${148-i*30} ${60-i*3} ${135-i*30}`} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>)}</svg>,
    mahleb: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[[100,40],[72,58],[128,58],[58,90],[100,90],[142,90],[66,130],[100,130],[134,130]].map(([cx,cy],i)=><ellipse key={i} cx={cx} cy={cy} rx={i<1?14:11} ry={i<1?16:13}/>)}<line x1="100" y1="185" x2="100" y2="150" stroke="white" strokeWidth="2"/><line x1="100" y1="155" x2="75" y2="140" stroke="white" strokeWidth="1.5"/><line x1="100" y1="155" x2="125" y2="140" stroke="white" strokeWidth="1.5"/></svg>,
    mace: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="115" rx="30" ry="38"/>{[0,40,80,120,160,200,240,280,320].map((a,i)=><path key={i} d={`M${100+28*Math.cos(a*Math.PI/180)} ${115+35*Math.sin(a*Math.PI/180)} Q${100+52*Math.cos(a*Math.PI/180)} ${115+58*Math.sin(a*Math.PI/180)} ${100+45*Math.cos((a+20)*Math.PI/180)} ${115+52*Math.sin((a+20)*Math.PI/180)}`} fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/>)}</svg>,
    caraway: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[40,65,90,115,140,165].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?128:72} y2={y-10} stroke="white" strokeWidth="1.8"/><ellipse cx={i%2===0?135:65} cy={y-14} rx="14" ry="7" transform={`rotate(${i%2===0?-20:20} ${i%2===0?135:65} ${y-14})`}/></g>)}</svg>,
    nigella: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[0,36,72,108,144,180,216,252,288,324].map((a,i)=><g key={i} transform={`rotate(${a} 100 100)`}><line x1="100" y1="100" x2="100" y2="50" stroke="white" strokeWidth="1.5"/><path d="M94 50 Q100 35 106 50 Z"/></g>)}<circle cx="100" cy="100" r="16"/>{[[70,40],[130,40],[60,160],[140,160]].map(([cx,cy],i)=><ellipse key={i} cx={cx} cy={cy} rx="8" ry="5" transform={`rotate(${i<2?-30:30} ${cx} ${cy})`}/>)}</svg>,
    black_cardamom: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="110" rx="38" ry="55"/>{[0,1,2,3,4,5,6].map(i=><path key={i} d={`M62 ${78+i*12} Q100 ${72+i*12} 138 ${78+i*12}`} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5"/>)}<ellipse cx="100" cy="55" rx="10" ry="14"/><line x1="100" y1="55" x2="100" y2="185" stroke="white" strokeWidth="2"/></svg>,
    dried_lime: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><circle cx="100" cy="100" r="60"/>{[0,45,90,135,180,225,270,315].map((a,i)=><line key={i} x1="100" y1="100" x2={100+55*Math.cos(a*Math.PI/180)} y2={100+55*Math.sin(a*Math.PI/180)} stroke="rgba(0,0,0,0.25)" strokeWidth="1.5"/>)}<circle cx="100" cy="100" r="12"/><ellipse cx="100" cy="40" rx="8" ry="5"/><ellipse cx="100" cy="160" rx="8" ry="5"/>{[0,1,2,3,4,5,6,7].map(i=><circle key={i} cx={100+65*Math.cos(i*45*Math.PI/180)} cy={100+65*Math.sin(i*45*Math.PI/180)} r="4"/>)}</svg>,
    amchoor: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 170 Q60 145 45 110 Q35 80 50 55 Q65 30 100 25 Q135 30 150 55 Q165 80 155 110 Q140 145 100 170Z"/><path d="M100 25 Q108 10 115 5 Q105 18 100 25Z"/>{[0,1,2,3,4].map(i=><path key={i} d={`M${55+i*20} ${80+i*10} Q${65+i*15} ${70+i*10} ${75+i*18} ${80+i*10}`} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5"/>)}</svg>,
    tamarind: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M40 120 Q45 95 60 78 Q80 58 100 55 Q125 53 145 65 Q165 80 168 105 Q170 130 155 148 Q138 165 110 168 Q80 170 62 155 Q42 140 40 120Z"/>{[0,1,2,3].map(i=><circle key={i} cx={70+i*22} cy={112} r="10"/>)}<path d="M40 120 Q30 125 22 118" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/><path d="M168 105 Q178 100 182 92" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>,
    sesame: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[35,58,82,106,130,155].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?125:75} y2={y-8} stroke="white" strokeWidth="1.8"/><ellipse cx={i%2===0?132:68} cy={y-12} rx="16" ry="8" transform={`rotate(${i%2===0?-15:15} ${i%2===0?132:68} ${y-12})`}/></g>)}</svg>,
    garlic: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><ellipse cx="100" cy="115" rx="48" ry="55"/>{[[-20,0],[20,0],[0,-18],[-38,15],[38,15]].map(([dx,dy],i)=><path key={i} d={`M${100+dx} ${115+dy} Q${100+dx*1.4} ${90+dy} ${100+dx} ${72+dy} Q${100+dx*0.5} ${88+dy} ${100+dx} ${115+dy}`} fill="rgba(0,0,0,0.2)"/>)}<ellipse cx="100" cy="60" rx="12" ry="8"/><line x1="100" y1="60" x2="100" y2="45" stroke="white" strokeWidth="4"/><path d="M95 48 Q100 32 105 48" fill="none" stroke="white" strokeWidth="3"/></svg>,
    asafoetida: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q85 160 82 135 Q80 110 88 90 Q96 70 100 50" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round"/><path d="M100 185 Q115 160 118 135 Q120 110 112 90 Q104 70 100 50" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/><path d="M82 135 Q60 125 55 110" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/><path d="M118 135 Q140 125 145 110" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/><path d="M80 110 Q58 100 55 85" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/><path d="M120 110 Q142 100 145 85" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>{[0,1,2,3,4,5].map(i=><circle key={i} cx={100+30*Math.cos(i*60*Math.PI/180)} cy={50+20*Math.sin(i*60*Math.PI/180)} r="5"/>)}</svg>,
    curry_leaf: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="30" stroke="white" strokeWidth="3"/>{[50,70,90,110,130,150,165].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?72:128} y2={y-8} stroke="white" strokeWidth="1.5"/><path d={`M${i%2===0?72:128} ${y-8} Q${i%2===0?58:142} ${y-18} ${i%2===0?68:132} ${y-26} Q${i%2===0?82:118} ${y-18} ${i%2===0?72:128} ${y-8}`}/></g>)}</svg>,
    grains_of_paradise: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="80" stroke="white" strokeWidth="2.5"/>{[80,95,110,125,140,155,168].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?122:78} y2={y-8} stroke="white" strokeWidth="1.5"/><ellipse cx={i%2===0?128:72} cy={y-12} rx="10" ry="6" transform={`rotate(${i%2===0?-18:18} ${i%2===0?128:72} ${y-12})`}/></g>)}{[0,40,80,120,160,200,240,280,320].map((a,i)=><path key={i} d={`M100 80 L${100+30*Math.cos(a*Math.PI/180)} ${80+30*Math.sin(a*Math.PI/180)}`} stroke="white" strokeWidth="1.5"/>)}<circle cx="100" cy="80" r="12"/></svg>,
    poppy_seed: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="85" stroke="white" strokeWidth="2"/><path d="M60 85 Q80 55 100 50 Q120 55 140 85 Q150 100 140 118 Q120 135 100 135 Q80 135 60 118 Q50 100 60 85Z"/>{[0,60,120,180,240,300].map((a,i)=><line key={i} x1="100" y1="95" x2={100+28*Math.cos(a*Math.PI/180)} y2={95+28*Math.sin(a*Math.PI/180)} stroke="rgba(0,0,0,0.3)" strokeWidth="1.5"/>)}<circle cx="100" cy="95" r="10" fill="rgba(0,0,0,0.2)"/><line x1="95" y1="50" x2="90" y2="35" stroke="white" strokeWidth="2"/><path d="M88 33 Q90 25 95 30 Q92 32 88 33Z"/></svg>,
    bay: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="30" stroke="white" strokeWidth="2.5"/>{[35,58,80,100,120,140,158].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?72:128} y2={y-8} stroke="white" strokeWidth="1.5"/><path d={`M${i%2===0?72:128} ${y-8} Q${i%2===0?55:145} ${y-20} ${i%2===0?68:132} ${y-32} Q${i%2===0?85:115} ${y-20} ${i%2===0?72:128} ${y-8}`}/></g>)}</svg>,
    galangal: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q88 160 82 130 Q75 100 80 75 Q85 50 100 40" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round"/><path d="M100 185 Q112 158 118 128 Q125 98 120 73 Q115 48 100 40" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/>{[0,1,2,3].map(i=><path key={i} d={`M${82-i*2} ${155-i*32} Q${60-i*5} ${145-i*32} ${55-i*3} ${130-i*32}`} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>)}{[0,1,2,3].map(i=><path key={i} d={`M${118+i*2} ${155-i*32} Q${140+i*5} ${145-i*32} ${145+i*3} ${130-i*32}`} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>)}</svg>,
    lemon_myrtle: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[30,52,74,96,118,140,162].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?70:130} y2={y-8} stroke="white" strokeWidth="1.5"/><path d={`M${i%2===0?70:130} ${y-8} Q${i%2===0?48:152} ${y-22} ${i%2===0?60:140} ${y-36} Q${i%2===0?78:122} ${y-22} ${i%2===0?70:130} ${y-8}`}/>{[0,1,2,3,4].map(j=><line key={j} x1={i%2===0?59+j*4:141-j*4} y1={y-22} x2={i%2===0?55+j*4:145-j*4} y2={y-30} stroke="white" strokeWidth="0.8"/>)}</g>)}</svg>,
    sichuan_pepper: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="80" stroke="white" strokeWidth="2.5"/>{[80,95,112,128,145,162].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?122:78} y2={y-8} stroke="white" strokeWidth="1.5"/><circle cx={i%2===0?128:72} cy={y-12} r="8"/></g>)}{[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=><path key={i} d={`M${100+45*Math.cos(a*Math.PI/180)} ${80+45*Math.sin(a*Math.PI/180)} Q${100+55*Math.cos(a*Math.PI/180)} ${80+55*Math.sin(a*Math.PI/180)} ${100+50*Math.cos((a+15)*Math.PI/180)} ${80+50*Math.sin((a+15)*Math.PI/180)}`} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>)}<circle cx="100" cy="80" r="12"/></svg>,
    ajwain: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="25" stroke="white" strokeWidth="2.5"/>{[35,55,75,95,115,135,155].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?125:75} y2={y-8} stroke="white" strokeWidth="1.5"/><ellipse cx={i%2===0?130:70} cy={y-12} rx="12" ry="6" transform={`rotate(${i%2===0?-15:15} ${i%2===0?130:70} ${y-12})`}/></g>)}</svg>,
    celery_seed: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2"/>{[25,45,65,85,105,125,145,165].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?125:75} y2={y-5} stroke="white" strokeWidth="1.2"/>{[-8,-4,0,4,8].map(dx=><circle key={dx} cx={(i%2===0?125:75)+dx} cy={y-12} r="3"/>)}</g>)}</svg>,
    mastic: <svg width={s} height={s} viewBox="0 0 200 200" fill="white">{[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*30*Math.PI/180,r=i%2===0?25:40; return <ellipse key={i} cx={100+r*Math.cos(a)} cy={100+r*Math.sin(a)} rx="10" ry="15" transform={`rotate(${i*30} ${100+r*Math.cos(a)} ${100+r*Math.sin(a)})`}/>})}<circle cx="100" cy="100" r="15"/><line x1="100" y1="55" x2="100" y2="45" stroke="white" strokeWidth="3"/><path d="M95 45 Q100 30 105 45Z"/></svg>,
    juniper: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="50" stroke="white" strokeWidth="3"/>{[50,75,100,125,150].map((y,i)=>{const w=55-i*5; return <path key={y} d={`M${100-w} ${y+15} L100 ${y-20} L${100+w} ${y+15}Z`}/>})}{[[75,130],[125,130],[60,100],[140,100]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="7"/>)}</svg>,
    grains_of_selim: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q90 160 88 135 Q85 110 90 90 Q95 70 100 60" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/><path d="M100 185 Q110 158 112 133 Q115 108 110 88 Q105 68 100 60" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>{[0,1,2,3].map(i=><g key={i}><path d={`M${88-i*2} ${158-i*30} Q${65} ${148-i*30} ${60} ${135-i*30}`} fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"/><circle cx="58" cy={133-i*30} r="5"/></g>)}{[0,1,2,3].map(i=><g key={i}><path d={`M${112+i*2} ${158-i*30} Q${135} ${148-i*30} ${140} ${135-i*30}`} fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"/><circle cx="142" cy={133-i*30} r="5"/></g>)}</svg>,
    chamomile: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="105" stroke="white" strokeWidth="3"/><line x1="100" y1="145" x2="75" y2="125" stroke="white" strokeWidth="2"/><line x1="100" y1="135" x2="128" y2="115" stroke="white" strokeWidth="2"/><circle cx="100" cy="95" r="16"/>{[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=><ellipse key={i} cx={100+32*Math.cos(a*Math.PI/180)} cy={95+32*Math.sin(a*Math.PI/180)} rx="8" ry="16" transform={`rotate(${a} ${100+32*Math.cos(a*Math.PI/180)} ${95+32*Math.sin(a*Math.PI/180)})`}/>)}</svg>,
    mullein: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="4"/>{[25,45,65,85,105,125,145,165].map((y,i)=>{const w=45-i*3; return <ellipse key={y} cx="100" cy={y} rx={w} ry="10" transform={`rotate(${i%2===0?5:-5} 100 ${y})`}/>})}</svg>,
    valerian: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="80" stroke="white" strokeWidth="2.5"/><path d="M100 80 Q80 50 60 40 Q80 45 95 65 Q100 50 100 35 Q100 50 105 65 Q120 45 140 40 Q120 50 100 80Z"/>{[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=><circle key={i} cx={100+35*Math.cos(a*Math.PI/180)} cy={80+35*Math.sin(a*Math.PI/180)} r={i%3===0?5:3}/>)}</svg>,
    red_clover: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="105" stroke="white" strokeWidth="3"/><line x1="100" y1="155" x2="72" y2="138" stroke="white" strokeWidth="2"/><line x1="100" y1="148" x2="130" y2="130" stroke="white" strokeWidth="2"/><ellipse cx="100" cy="95" rx="28" ry="32"/>{[0,45,90,135,180,225,270,315].map((a,i)=><path key={i} d={`M${100+25*Math.cos(a*Math.PI/180)} ${95+25*Math.sin(a*Math.PI/180)} Q${100+45*Math.cos((a+22)*Math.PI/180)} ${95+45*Math.sin((a+22)*Math.PI/180)} ${100+30*Math.cos((a+45)*Math.PI/180)} ${95+30*Math.sin((a+45)*Math.PI/180)}`} fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>)}</svg>,
    hops: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="80" stroke="white" strokeWidth="2.5"/>{[80,110,140].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?70:130} y2={y-15} stroke="white" strokeWidth="2"/><path d={`M${i%2===0?70:130} ${y-15} L${i%2===0?52:148} ${y-30} L${i%2===0?58:142} ${y-40} L${i%2===0?66:134} ${y-35} L${i%2===0?60:140} ${y-48} L${i%2===0?68:132} ${y-43} L${i%2===0?70:130} ${y-55}`} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></g>)}</svg>,
    damiana: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[30,50,70,90,110,130,150,170].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?130:70} y2={y-5} stroke="white" strokeWidth="1.5"/><path d={`M${i%2===0?130:70} ${y-5} Q${i%2===0?148:52} ${y-18} ${i%2===0?135:65} ${y-28} Q${i%2===0?120:80} ${y-18} ${i%2===0?130:70} ${y-5}`}/>{i%3===0 && <circle cx={i%2===0?148:52} cy={y-35} r="5"/>}</g>)}</svg>,
    black_walnut: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><circle cx="100" cy="95" r="55"/><path d="M100 40 Q115 55 118 95 Q115 135 100 150" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2.5"/><path d="M100 40 Q85 55 82 95 Q85 135 100 150" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2.5"/><path d="M45 95 Q60 82 100 80 Q140 82 155 95" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2"/><line x1="100" y1="150" x2="100" y2="185" stroke="white" strokeWidth="3"/>{[0,1,2,3,4].map(i=><ellipse key={i} cx={i%2===0?75:125} cy={110+i*15} rx="10" ry="6" transform={`rotate(${i%2===0?30:-30} ${i%2===0?75:125} ${110+i*15})`}/>)}</svg>,
    bladderwrack: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M100 185 Q78 162 70 138 Q60 110 65 85 Q70 62 85 50" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round"/><path d="M100 185 Q122 160 130 136 Q140 108 135 83 Q130 60 115 50" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>{[0,1,2,3].map(i=><g key={i}><circle cx={70+i*4} cy={158-i*32} r="9" fill="none" stroke="white" strokeWidth="3"/><circle cx={130-i*4} cy={155-i*32} r="7" fill="none" stroke="white" strokeWidth="3"/></g>)}<path d="M85 50 Q100 42 115 50" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/></svg>,
    yellow_dock: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="3"/>{[30,52,74,96,118,140].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?68:132} y2={y-5} stroke="white" strokeWidth="1.8"/><path d={`M${i%2===0?68:132} ${y-5} Q${i%2===0?45:155} ${y-18} ${i%2===0?55:145} ${y-30} Q${i%2===0?72:128} ${y-18} ${i%2===0?68:132} ${y-5}`}/></g>)}{[155,165,172,178,182,185].map((y,i)=><circle key={y} cx={95+i*2} cy={y} r="3"/>)}</svg>,
    blessed_thistle: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="25" stroke="white" strokeWidth="2.5"/>{[25,50,75,100,125,150].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?125:75} y2={y-12} stroke="white" strokeWidth="1.5"/><path d={`M${i%2===0?125:75} ${y-12} L${i%2===0?135:65} ${y-20} L${i%2===0?128:72} ${y-15} L${i%2===0?140:60} ${y-28} L${i%2===0?130:70} ${y-22} L${i%2===0?138:62} ${y-35}`} fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>)}</svg>,
    nopal_cactus: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M85 185 L85 120 Q85 95 100 95 Q115 95 115 120 L115 185Z"/><path d="M85 145 Q65 145 50 130 Q50 110 65 108 Q75 106 85 115"/><path d="M115 145 Q135 145 150 130 Q150 110 135 108 Q125 106 115 115"/><path d="M85 125 Q70 125 58 112 Q58 96 70 95 Q80 94 87 105"/>{[[78,145],[88,130],[92,155],[110,140],[102,125],[108,152]].map(([cx,cy],i)=><path key={i} d={`M${cx} ${cy} L${cx-4} ${cy-8}`} stroke="white" strokeWidth="1.5"/>)}</svg>,
    soursop_leaf: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><line x1="100" y1="185" x2="100" y2="20" stroke="white" strokeWidth="2.5"/>{[30,52,74,96,118,140,162].map((y,i)=><g key={y}><line x1="100" y1={y} x2={i%2===0?70:130} y2={y-6} stroke="white" strokeWidth="1.5"/><path d={`M${i%2===0?70:130} ${y-6} Q${i%2===0?48:152} ${y-22} ${i%2===0?62:138} ${y-38} Q${i%2===0?80:120} ${y-22} ${i%2===0?70:130} ${y-6}`}/>{[1,2,3,4,5].map(j=><line key={j} x1={i%2===0?68-j*4:132+j*4} y1={y-8-j*5} x2={i%2===0?55-j*3:145+j*3} y2={y-14-j*5} stroke="white" strokeWidth="0.8"/>)}</g>)}</svg>,
    cascara_sagrada: <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><path d="M75 185 Q65 160 65 130 Q65 105 70 85 Q78 65 90 55 Q100 48 100 55" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round"/><path d="M125 185 Q135 160 135 130 Q135 105 130 85 Q122 65 110 55 Q100 48 100 55" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round"/>{[0,1,2,3,4].map(i=><line key={i} x1={65+i*4} y1={165-i*25} x2={75+i*4} y2={168-i*25} stroke="white" strokeWidth="2"/>)}{[0,1,2,3,4].map(i=><line key={i} x1={135-i*4} y1={165-i*25} x2={125-i*4} y2={168-i*25} stroke="white" strokeWidth="2"/>)}</svg>,
  };
  return arts[id] || <svg width={s} height={s} viewBox="0 0 200 200" fill="white"><circle cx="100" cy="100" r="60"/></svg>;
}

// Photograph layer with graceful degradation — if the remote image is missing or
// fails to load we fall back to the inline BotanicalArt SVG, never a broken image.
function BotanicalImage({ id, size = 200, fallbackOpacity = 0.15, style }) {
  const [failed, setFailed] = useState(false);
  const src = botanicalImages[id];
  if (!src || failed) {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: fallbackOpacity }}>
        <BotanicalArt id={id} size={size} />
      </div>
    );
  }
  return (
    <img src={src} alt="" loading="lazy" onError={() => setFailed(true)}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", ...style }} />
  );
}

export default function HerbSpiceApp() {
  const [view, setView] = useState("home");
  const [remedySearch, setRemedySearch] = useState("");
  const [activeRemedy, setActiveRemedy] = useState(null);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");
  const [activeCard, setActiveCard] = useState(0);
  const [cardAnim, setCardAnim] = useState("enter");
  const touchStartX = React.useRef(null);
  const touchStartY = React.useRef(null);
  const [search, setSearch] = useState("");

  const filtered = allItems.filter(item => {
    const matchType = filter === "all" || item.type === filter;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.tagline.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const openDetail = (item) => { setSelected(item); setActiveCard(0); setCardAnim("enter"); setView("detail"); window.scrollTo(0, 0); };
  const goHome = () => { setView("home"); setSelected(null); };
  const switchCard = (dir) => {
    const count = selected.cards.length;
    setCardAnim("exit-" + (dir > 0 ? "left" : "right"));
    setTimeout(() => { setActiveCard(prev => (prev + dir + count) % count); setCardAnim("enter-" + (dir > 0 ? "right" : "left")); }, 200);
  };
  const card = selected ? selected.cards[activeCard] : null;

  const handleSwipe = (deltaX, deltaY) => {
    if (!selected) return;
    // Ignore if more vertical than horizontal
    if (Math.abs(deltaY) > Math.abs(deltaX)) return;
    if (Math.abs(deltaX) < 40) return; // minimum swipe distance
    const totalCards = selected.cards.length + 1; // +1 for pairings
    if (deltaX < 0) {
      // swipe left → go to next card
      const next = (activeCard + 1) % totalCards;
      if (next !== activeCard) {
        setCardAnim("exit-left");
        setTimeout(() => { setActiveCard(next); setCardAnim("enter-right"); }, 200);
      }
    } else {
      // swipe right → go to previous card
      const prev = (activeCard - 1 + totalCards) % totalCards;
      if (prev !== activeCard) {
        setCardAnim("exit-right");
        setTimeout(() => { setActiveCard(prev); setCardAnim("enter-left"); }, 200);
      }
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F7F3EC", fontFamily: "'Cormorant Garamond', Georgia, 'Times New Roman', serif", color: "#1C1A16", overflowX: "hidden" }}>
      <style>{`
        /* Fonts load from Google Fonts if online, gracefully degrade offline */
        * { box-sizing: border-box; margin: 0; padding: 0; } html, body { overscroll-behavior-y: contain; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #F7F3EC; } ::-webkit-scrollbar-thumb { background: #C8BFA8; border-radius: 2px; }
        .nav-pill { padding: 6px 12px; border-radius: 100px; cursor: pointer; font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 300; transition: all 0.3s ease; border: 1px solid transparent; white-space: nowrap; } @media (min-width: 600px) { .nav-pill { padding: 7px 22px; font-size: 11px; letter-spacing: 2px; } }
        .nav-pill.active { background: #1C1A16; color: #F7F3EC; }
        .nav-pill:not(.active) { color: #9A8F7E; border-color: #D8D0C0; }
        .nav-pill:not(.active):hover { color: #1C1A16; border-color: #9A8F7E; background: #EDE8DF; }
        .card-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; padding: 0 12px 60px; max-width: 1400px; margin: 0 auto; } @media (min-width: 480px) { .card-grid { grid-template-columns: repeat(3, 1fr); gap: 12px; } } @media (min-width: 700px) { .card-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px; padding: 0 20px 60px; } }
        .herb-card { position: relative; border-radius: 16px; overflow: hidden; cursor: pointer; transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease; aspect-ratio: 3/4; background: #DDD8CE; }
        .herb-card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 30px 60px rgba(0,0,0,0.18); }
        
        
        .card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(15,12,8,0.92) 0%, rgba(15,12,8,0.3) 55%, rgba(15,12,8,0.25) 100%); }
        .card-badge { position: absolute; top: 8px; right: 8px; font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: 7px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 300; padding: 3px 7px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.5); color: rgba(255,255,255,0.95); backdrop-filter: blur(10px); background: rgba(0,0,0,0.25); } @media (min-width: 600px) { .card-badge { top: 16px; right: 16px; font-size: 9px; padding: 5px 12px; letter-spacing: 2.5px; } }
        .card-body { position: absolute; bottom: 0; left: 0; right: 0; padding: 12px; } @media (min-width: 700px) { .card-body { padding: 22px; } }
        .card-name { font-size: clamp(13px, 4vw, 24px); font-weight: 300; line-height: 1.1; letter-spacing: -0.3px; margin-bottom: 3px; color: #fff; }
        .card-tagline { font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: clamp(7px, 2vw, 9px); letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 300; } @media (max-width: 380px) { .card-tagline { display: none; } }
        .card-accent-line { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; opacity: 0; transition: opacity 0.3s ease; } @media (max-width: 599px) { .card-pills { display: none !important; } }
        .herb-card:hover .card-accent-line { opacity: 1; }
        .detail-hero { position: relative; height: 55vh; min-height: 360px; overflow: hidden; }
        .detail-hero-bg { width: 100%; height: 100%; }
        .detail-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(247,243,236,0) 0%, rgba(247,243,236,0.45) 45%, rgba(247,243,236,0.9) 72%, #F7F3EC 92%); }
        .detail-hero-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 40px 40px 36px; max-width: 800px; }
        .info-card { background: #fff; border: 1px solid #E4DDD1; border-radius: 20px; padding: 36px; max-width: 720px; margin: 0 auto; transition: all 0.2s ease; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
        .swipe-dot { width: 28px; height: 3px; border-radius: 2px; transition: all 0.3s ease; cursor: pointer; }
        .info-item { display: flex; gap: 16px; padding: 18px 0; border-bottom: 1px solid #EDE8DF; align-items: flex-start; }
        .info-item:last-child { border-bottom: none; }
        .info-label { font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; font-weight: 400; min-width: 130px; color: #7A7060; padding-top: 3px; flex-shrink: 0; }
        .info-desc { font-size: 16px; font-weight: 300; line-height: 1.65; color: #2E2A22; }
        .nav-btn { width: 48px; height: 48px; border-radius: 50%; border: 1px solid #D8D0C0; background: #fff; color: #7A7060; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px; transition: all 0.3s ease; }
        .nav-btn:hover { border-color: #9A8F7E; color: #1C1A16; background: #EDE8DF; }
        .back-btn { display: flex; align-items: center; gap: 10px; background: none; border: none; color: #7A7060; cursor: pointer; font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase; font-weight: 300; transition: color 0.2s; padding: 0; }
        .back-btn:hover { color: #1C1A16; }
        .tab-btn { padding: 7px 12px; background: transparent; border: 1px solid #D8D0C0; border-radius: 100px; color: #7A7060; cursor: pointer; font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 300; transition: all 0.25s ease; white-space: nowrap; } @media (min-width: 600px) { .tab-btn { padding: 10px 20px; font-size: 10px; letter-spacing: 2px; } }
        .tab-btn.active { background: #1C1A16; color: #F7F3EC; border-color: #1C1A16; }
        .tab-btn:not(.active):hover { border-color: #9A8F7E; color: #1C1A16; background: #EDE8DF; }
        .search-input { background: #fff; border: 1px solid #D8D0C0; border-radius: 100px; padding: 12px 24px; color: #1C1A16; font-family: 'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif; font-size: 12px; letter-spacing: 1px; width: 100%; max-width: 400px; outline: none; transition: border-color 0.2s, box-shadow 0.2s; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
        .search-input::placeholder { color: #B0A898; }
        .search-input:focus { border-color: #9A8F7E; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideFromRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideFromLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideOutLeft { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(-40px); } }
        @keyframes slideOutRight { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(40px); } }
        .anim-enter { animation: slideFromRight 0.3s ease forwards; }
        .anim-enter-right { animation: slideFromRight 0.3s ease forwards; }
        .anim-enter-left { animation: slideFromLeft 0.3s ease forwards; }
        .anim-exit-left { animation: slideOutLeft 0.2s ease forwards; }
        .anim-exit-right { animation: slideOutRight 0.2s ease forwards; }
        .anim-fadein { animation: fadeIn 0.4s ease forwards; }
        .hero-section { position: relative; padding: 80px 20px 0; text-align: center; overflow: hidden; }
        .hero-bg-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: clamp(80px, 18vw, 200px); font-weight: 300; color: rgba(0,0,0,0.04); letter-spacing: -5px; white-space: nowrap; pointer-events: none; font-style: italic; }
        .section-divider { width: 40px; height: 1px; background: #C8BFA8; margin: 0 auto 20px; }
        .card-type-icon { font-size: 20px; width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; border: 1px solid #E4DDD1; background: #F7F3EC; color: #7A7060; flex-shrink: 0; margin-right: 14px; }
        .grain-overlay { position: fixed; inset: 0; pointer-events: none; z-index: 9999; opacity: 0.03; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); }
      `}</style>

      <div className="grain-overlay" />

      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(247,243,236,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid #E4DDD1" }}>
        {/* Row 1 — Logo + back buttons */}
        <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={goHome}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: "linear-gradient(135deg, #2D5016, #7BC47F)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c0 0-8-4-8-11a8 8 0 0 1 16 0c0 7-8 11-8 11z"/><path d="M12 11 Q14 8 17 7"/></svg>
            </div>
            <span style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontWeight: 300, color: "#1C1A16" }}>Herbal Codex</span>
          </div>
          {view === "detail" && selected && <button className="back-btn" onClick={goHome} style={{ fontSize: 11, padding: "5px 12px" }}>← Back</button>}
          {view === "remedies" && activeRemedy && <button className="back-btn" onClick={() => setActiveRemedy(null)} style={{ fontSize: 11, padding: "5px 12px" }}>← Remedies</button>}
        </div>
        {/* Row 2 — Filter pills (home only) */}
        {(view === "home" || view === "remedies") && (
          <div style={{ padding: "0 12px 10px", display: "flex", gap: 6, alignItems: "center", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
            {view === "home" && ["all", "herb", "spice"].map(f => (
              <button key={f} className={`nav-pill ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
                {f === "all" ? "All" : f === "herb" ? "Herbs" : "Spices"}
              </button>
            ))}
            <button className={`nav-pill ${view === "remedies" ? "active" : ""}`}
              onClick={() => { setView(view === "remedies" ? "home" : "remedies"); setActiveRemedy(null); }}
              style={{ background: view === "remedies" ? "#7C2D12" : undefined, borderColor: view === "remedies" ? "#7C2D12" : "#C8BFA8", color: view === "remedies" ? "#fff" : undefined }}>
              ✚ Remedies
            </button>
          </div>
        )}
      </header>

      {/* HOME */}
      {view === "home" && (
        <>
          <div className="hero-section">
            <div className="hero-bg-text">Botanica</div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <p style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#9A8F7E", marginBottom: 20, fontWeight: 300 }}>The Complete Reference</p>
              <h1 style={{ fontSize: "clamp(42px, 8vw, 90px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-1px", marginBottom: 20, fontStyle: "italic", color: "#1C1A16" }}>
                Herbs & Spices<br />
                <em style={{ color: "#7A7060", fontStyle: "normal", fontSize: "0.6em", fontWeight: 300, letterSpacing: 0 }}>Encyclopaedia</em>
              </h1>
              <div className="section-divider" />
              <p style={{ fontSize: 16, fontWeight: 300, color: "#7A7060", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.7 }}>A curated guide to the world's finest botanicals —<br /><em>benefits, preparation, and culinary arts.</em></p>
              <input className="search-input" placeholder="Search herbs & spices..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 24, padding: "28px 20px 32px", borderBottom: "1px solid #E4DDD1" }}>
            {[{ n: herbsAll.length, l: "Herbs" }, { n: spicesAll.length, l: "Spices" }, { n: allItems.reduce((a, b) => a + b.cards.reduce((c, d) => c + d.content.length, 0), 0), l: "Facts" }].map(({ n, l }) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 300, lineHeight: 1, color: "#1C1A16" }}>{n}</div>
                <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#9A8F7E", marginTop: 6, fontWeight: 300 }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 20px 24px", display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300 }}>
              {filter === "all" ? "All Botanicals" : filter === "herb" ? "Herbs" : "Spices"} — {filtered.length} entries
            </span>
            <div style={{ flex: 1, height: 1, background: "#E4DDD1" }} />
          </div>

          <div className="card-grid">
            {filtered.map(item => (
              <div key={item.id} className="herb-card" onClick={() => openDetail(item)}>
                <div style={{ position: "absolute", inset: 0, background: item.gradient || item.color }}>
                  <BotanicalImage id={item.id} />
                </div>
                <div className="card-overlay" />
                <div className="card-badge">{item.type}</div>
                <div className="card-body">
                  <div className="card-name">{item.name}</div>
                  <div className="card-tagline">{item.tagline}</div>
                  <div style={{ marginTop: 6, display: "flex", gap: 4, flexWrap: "wrap" }} className="card-pills">
                    {item.cards.map(c => (
                      <span key={c.type} style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.55)", padding: "4px 10px", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 100, fontWeight: 300 }}>{typeLabelMap[c.type]}</span>
                    ))}
                  </div>
                </div>
                <div className="card-accent-line" style={{ background: item.accent }} />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
              <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 300, color: "#9A8F7E" }}>No results found</div>
            </div>
          )}
        </>
      )}


      {/* REMEDIES */}
      {view === "remedies" && !activeRemedy && (
        <div className="anim-fadein" style={{ maxWidth: 820, margin: "0 auto", padding: "40px 20px 80px" }}>
          <div style={{ marginBottom: 40, textAlign: "center" }}>
            <p style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#9A8F7E", marginBottom: 12, fontWeight: 300 }}>Natural Healing Guide</p>
            <h1 style={{ fontSize: "clamp(32px, 6vw, 56px)", fontWeight: 300, fontStyle: "italic", color: "#1C1A16", marginBottom: 12, lineHeight: 1.1 }}>Remedies & Ailments</h1>
            <div className="section-divider" style={{ margin: "16px auto" }} />
            <p style={{ fontSize: 15, fontWeight: 300, color: "#7A7060", maxWidth: 480, margin: "0 auto 28px", lineHeight: 1.7 }}>Select a condition to discover which herbs are traditionally used and how to apply them.</p>
            <input className="search-input" placeholder="Search conditions..." value={remedySearch}
              onChange={e => setRemedySearch(e.target.value)} style={{ maxWidth: 400 }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {remediesDB.filter(r => !remedySearch || r.illness.toLowerCase().includes(remedySearch.toLowerCase()) || r.description.toLowerCase().includes(remedySearch.toLowerCase())).map(remedy => (
              <div key={remedy.id} onClick={() => setActiveRemedy(remedy)}
                style={{ background: "#fff", border: "1px solid #E4DDD1", borderRadius: 16, padding: "22px 24px", cursor: "pointer", transition: "all 0.2s ease" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#C8BFA8"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.07)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#E4DDD1"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{remedy.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 300, fontStyle: "italic", color: "#1C1A16", marginBottom: 8 }}>{remedy.illness}</div>
                <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 11, color: "#9A8F7E", lineHeight: 1.5, fontWeight: 300 }}>{remedy.description}</div>
                <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {remedy.herbs.slice(0,4).map(h => {
                    const item = allItems.find(i => i.id === h.id);
                    return item ? (
                      <span key={h.id} style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 10px", borderRadius: 100, background: item.color + "18", color: item.color, border: `1px solid ${item.color}30`, fontWeight: 400 }}>
                        {item.name}
                      </span>
                    ) : null;
                  })}
                  {remedy.herbs.length > 4 && <span style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, color: "#B0A898", alignSelf: "center" }}>+{remedy.herbs.length - 4} more</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REMEDY DETAIL */}
      {view === "remedies" && activeRemedy && (
        <div className="anim-fadein" style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{activeRemedy.icon}</div>
            <p style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#9A8F7E", marginBottom: 8, fontWeight: 300 }}>Natural Remedies</p>
            <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 300, fontStyle: "italic", color: "#1C1A16", marginBottom: 12, lineHeight: 1.1 }}>{activeRemedy.illness}</h1>
            <div className="section-divider" style={{ margin: "12px auto 16px" }} />
            <p style={{ fontSize: 14, fontWeight: 300, color: "#7A7060", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>{activeRemedy.description}</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {activeRemedy.herbs.map((h, i) => {
              const item = allItems.find(it => it.id === h.id);
              if (!item) return null;
              return (
                <div key={h.id} style={{ background: "#fff", border: "1px solid #E4DDD1", borderRadius: 16, overflow: "hidden", display: "flex" }}>
                  <div style={{ width: 8, background: item.color, flexShrink: 0 }} />
                  <div style={{ padding: "20px 22px", flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                      <div>
                        <div style={{ fontSize: 18, fontWeight: 300, fontStyle: "italic", color: "#1C1A16", marginBottom: 4 }}>{item.name}</div>
                        <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: item.color, fontWeight: 400 }}>{h.role}</div>
                      </div>
                      <button onClick={() => { setView("detail"); setSelected(item); setActiveCard(0); }}
                        style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", padding: "6px 14px", border: `1px solid ${item.color}50`, borderRadius: 100, background: "transparent", color: item.color, cursor: "pointer", flexShrink: 0, marginLeft: 12, fontWeight: 300 }}>
                        View →
                      </button>
                    </div>
                    <div style={{ height: 1, background: "#EDE8DF", marginBottom: 12 }} />
                    <p style={{ fontSize: 14, fontWeight: 300, color: "#4a4540", lineHeight: 1.75 }}>{h.how}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 32, padding: "16px 20px", background: "#FFF8F0", border: "1px solid #E4DDD1", borderRadius: 12 }}>
            <p style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#9A8F7E", marginBottom: 6, fontWeight: 300 }}>Important Note</p>
            <p style={{ fontSize: 13, fontWeight: 300, color: "#7A7060", lineHeight: 1.65 }}>This guide is for educational purposes. Herbs can interact with medications. Always consult a qualified healthcare provider before using herbal remedies for serious conditions, during pregnancy, or alongside prescription medications.</p>
          </div>
        </div>
      )}

      {/* DETAIL */}
      {view === "detail" && selected && (
        <div className="anim-fadein">
          <div className="detail-hero">
            <div style={{ position: "absolute", inset: 0, background: selected.gradient || selected.color }}>
              <BotanicalImage key={selected.id} id={selected.id} size={300} fallbackOpacity={0.12} />
            </div>
            <div className="detail-hero-overlay" />
            <div className="detail-hero-content">
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: selected.accent, fontWeight: 300, marginBottom: 16, padding: "5px 14px", border: `1px solid ${selected.accent}60`, borderRadius: 100, background: `${selected.accent}18` }}>{selected.type}</div>
              <h1 style={{ fontSize: "clamp(40px, 8vw, 72px)", fontWeight: 300, lineHeight: 1, letterSpacing: "-1px", marginBottom: 12, fontStyle: "italic", color: "#1C1A16" }}>{selected.name}</h1>
              <p style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", color: "#7A7060", fontWeight: 300 }}>{selected.tagline}</p>
            </div>
          </div>

          {/* ── Tab bar (info cards + pairings) ── */}
          <div style={{ maxWidth: 760, margin: "0 auto", padding: "32px 20px 20px" }}>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
              {selected.cards.map((c, i) => (
                <button key={c.type} className={`tab-btn ${i === activeCard ? "active" : ""}`}
                  onClick={() => { if (i !== activeCard) { setCardAnim("exit-" + (i > activeCard ? "left" : "right")); setTimeout(() => { setActiveCard(i); setCardAnim("enter-" + (i > activeCard ? "right" : "left")); }, 200); } }}
                  style={i === activeCard ? { borderColor: selected.accent, background: selected.accent, color: "#1C1A16" } : {}}>
                  {typeIconMap[c.type]} {typeLabelMap[c.type]}
                </button>
              ))}
              <button
                className={`tab-btn ${activeCard === selected.cards.length ? "active" : ""}`}
                onClick={() => {
                  const pairIdx = selected.cards.length;
                  if (activeCard !== pairIdx) {
                    setCardAnim("exit-left");
                    setTimeout(() => { setActiveCard(pairIdx); setCardAnim("enter-right"); }, 200);
                  }
                }}
                style={activeCard === selected.cards.length
                  ? { borderColor: selected.accent, background: selected.accent, color: "#1C1A16" }
                  : {}}>
                ◉ Pairings
              </button>
            </div>
          </div>

          {/* ── Card body ── */}
          <div
            style={{ padding: "0 20px 80px", maxWidth: 760, margin: "0 auto" }}
            onTouchStart={e => {
              touchStartX.current = e.touches[0].clientX;
              touchStartY.current = e.touches[0].clientY;
            }}
            onTouchEnd={e => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              const dy = e.changedTouches[0].clientY - touchStartY.current;
              touchStartX.current = null;
              touchStartY.current = null;
              handleSwipe(dx, dy);
            }}
          >

            {/* PAIRINGS bubble map */}
            {activeCard === selected.cards.length ? (
              <div className={`info-card anim-${cardAnim}`} style={{ borderColor: `${selected.accent}30` }}>
                <div style={{ display: "flex", alignItems: "center", marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid #EDE8DF" }}>
                  <div className="card-type-icon" style={{ borderColor: `${selected.accent}40`, color: selected.accent, background: `${selected.accent}14`, fontSize: 16 }}>◉</div>
                  <div>
                    <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300, marginBottom: 6 }}>{selected.name}</div>
                    <div style={{ fontSize: 22, fontWeight: 300, fontStyle: "italic", color: "#1C1A16" }}>Flavour Pairings</div>
                  </div>
                </div>
                <BubbleMap itemId={selected.id} accent={selected.accent} color={selected.color} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 28, paddingTop: 20, borderTop: "1px solid #EDE8DF" }}>
                  <button className="nav-btn" onClick={() => {
                    const prev = selected.cards.length - 1;
                    setCardAnim("exit-right");
                    setTimeout(() => { setActiveCard(prev); setCardAnim("enter-left"); }, 200);
                  }}>←</button>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {[...selected.cards, { type: "pairings" }].map((_, i) => (
                      <div key={i} className="swipe-dot" style={{ background: i === activeCard ? selected.accent : "#D8D0C0", width: i === activeCard ? 40 : 20, cursor: "pointer" }}
                        onClick={() => { if (i !== activeCard) { const dir = i > activeCard ? 1 : -1; setCardAnim("exit-"+(dir>0?"left":"right")); setTimeout(()=>{setActiveCard(i);setCardAnim("enter-"+(dir>0?"right":"left"));},200); } }} />
                    ))}
                  </div>
                  <div style={{ width: 48 }} />
                </div>
              </div>

            ) : (
              /* REGULAR info card */
              <div className={`info-card anim-${cardAnim}`} style={{ borderColor: `${selected.accent}30` }}>
                <div style={{ display: "flex", alignItems: "center", marginBottom: 28, paddingBottom: 24, borderBottom: "1px solid #EDE8DF" }}>
                  <div className="card-type-icon" style={{ borderColor: `${selected.accent}40`, color: selected.accent, background: `${selected.accent}14` }}>{typeIconMap[card.type]}</div>
                  <div>
                    <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300, marginBottom: 6 }}>{selected.name}</div>
                    <div style={{ fontSize: 22, fontWeight: 300, fontStyle: "italic", color: "#1C1A16" }}>{card.title}</div>
                  </div>
                  <div style={{ marginLeft: "auto", fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 1, color: "#B0A898", fontWeight: 300 }}>{card.content.length} entries</div>
                </div>
                {card.content.map((item, i) => (
                  <div key={i} className="info-item">
                    <div className="info-label">{item.label}</div>
                    <div className="info-desc">{item.desc}</div>
                  </div>
                ))}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 32, paddingTop: 24, borderTop: "1px solid #EDE8DF" }}>
                  <button className="nav-btn" onClick={() => switchCard(-1)}>←</button>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {[...selected.cards, { type: "pairings" }].map((_, i) => (
                      <div key={i} className="swipe-dot" style={{ background: i === activeCard ? selected.accent : "#D8D0C0", width: i === activeCard ? 40 : 20, cursor: "pointer" }}
                        onClick={() => { if (i !== activeCard) { const dir = i > activeCard ? 1 : -1; setCardAnim("exit-"+(dir>0?"left":"right")); setTimeout(()=>{setActiveCard(i);setCardAnim("enter-"+(dir>0?"right":"left"));},200); } }} />
                    ))}
                  </div>
                  <button className="nav-btn" onClick={() => {
                    if (activeCard < selected.cards.length - 1) { switchCard(1); }
                    else { setCardAnim("exit-left"); setTimeout(() => { setActiveCard(selected.cards.length); setCardAnim("enter-right"); }, 200); }
                  }}>→</button>
                </div>
              </div>
            )}

            {/* ── Source this botanical (paid link) ── */}
            <div style={{ maxWidth: 720, margin: "32px auto 0", background: "#fff", border: "1px solid #E4DDD1", borderRadius: 16, padding: "28px 30px" }}>
              <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300, marginBottom: 10 }}>Source this botanical</div>
              <div style={{ fontSize: 20, fontWeight: 300, fontStyle: "italic", color: "#1C1A16", marginBottom: 18 }}>Shop {selected.name} at Starwest Botanicals</div>
              <a href={affiliateLink(selected)} target="_blank" rel="sponsored noopener noreferrer"
                style={{ display: "inline-block", fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", padding: "10px 20px", border: `1px solid ${selected.color}50`, borderRadius: 100, background: "transparent", color: selected.color, textDecoration: "none", fontWeight: 300 }}>
                Shop {selected.name} →
              </a>
              <p style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 12, color: "#7A7060", lineHeight: 1.6, marginTop: 14, fontWeight: 400 }}>
                Paid link — we earn a commission if you buy through this link, at no extra cost to you.
              </p>
              <div style={{ marginTop: 18, padding: "14px 18px", background: "#FFF8F0", border: "1px solid #E4DDD1", borderRadius: 12 }}>
                <p style={{ fontSize: 13, fontWeight: 300, color: "#7A7060", lineHeight: 1.65 }}>Not medical advice. Herbs can interact with medications — consult a healthcare provider before use.</p>
              </div>
            </div>

            {/* More in collection */}
            <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid #E4DDD1" }}>
              <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#B0A898", fontWeight: 300, textAlign: "center", marginBottom: 20 }}>More in this collection</div>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                {allItems.filter(i => i.id !== selected.id && i.type === selected.type).slice(0, 4).map(item => (
                  <div key={item.id} onClick={() => openDetail(item)}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", border: "1px solid #E4DDD1", borderRadius: 12, cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#C8BFA8"; e.currentTarget.style.background = "#F0EBE2"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#E4DDD1"; e.currentTarget.style.background = "#fff"; }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: item.gradient || item.color, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 300, fontStyle: "italic", color: "#1C1A16" }}>{item.name}</div>
                      <div style={{ fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase", color: "#9A8F7E", fontWeight: 300, marginTop: 2 }}>{item.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <footer style={{ borderTop: "1px solid #E4DDD1", padding: "24px", textAlign: "center", fontFamily: "'Josefin Sans', 'Futura', 'Century Gothic', Arial, sans-serif", fontSize: 9, letterSpacing: 2.5, textTransform: "uppercase", color: "#B0A898", fontWeight: 300, background: "#F0EBE2" }}>
        Herbal Codex — A Complete Botanical Reference
      </footer>
    </div>
  );
}
