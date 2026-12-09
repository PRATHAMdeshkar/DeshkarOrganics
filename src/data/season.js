// Mrug Bahar cycle, June to May, taken from the Deshkar's Organics production SOP.
// Photos are reference images from Wikimedia Commons. To use your own, put it in
// public/images/season/ and set e.g. photo: "/images/season/june.jpg", credit: null.
const commons = (file) => ({
  photo: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1280`,
  credit: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`,
});

// inches = size used to draw the fruit; colour follows the SOP's colouring stage.
export const SEASON = [
  { month: "June", stage: "Flowering", title: "The orchard blossoms",
    points: ["Mrug Bahar flowering begins with the monsoon.", "Rainfall decides how well the trees flower and set fruit."],
    water: "Rain-fed", size: "Blossom", inches: 0, colour: "#fff", ...commons("Citrus sinensis CloseupFlowerSolanadelPino.jpg") },
  { month: "July", stage: "Fruiting", title: "Tiny fruit appear",
    points: ["First fruit form where the flowers were.", "The crop drinks mainly rainwater."],
    water: "Rain-fed", size: "0.5 to 1 inch", inches: 0.6, colour: "#3f7d2a", ...commons("Unripe orange on tree.gk.jpg") },
  { month: "August", stage: "Fruit growth", title: "Small green oranges",
    points: ["The young fruit keep growing through the monsoon."],
    water: "Rain-fed", size: "0.5 to 1 inch", inches: 1, colour: "#44802a", ...commons("Green Orange.jpg") },
  { month: "September", stage: "Initial sizing", title: "The fruit starts to size",
    points: ["Early development and sizing continue.", "Rain is still the main source of water."],
    water: "Rain-fed", size: "1 to 1.5 inches", inches: 1.25, colour: "#4d862a", ...commons("Citrus-sinensis-fruit.JPG") },
  { month: "October", stage: "Sizing and core", title: "Irrigation takes over",
    points: ["Water now comes from wells and borewells.", "Trees are ring-watered every 10 days, with drip lines about 3 hours a day.", "The inner core begins to form."],
    water: "Wells and drip", size: "1 to 1.5 inches", inches: 1.5, colour: "#578b28", ...commons("Drip irrigation.jpg") },
  { month: "November", stage: "Main sizing", title: "Feeding the soil",
    points: ["40 to 60 kg of cow dung manure for every tree.", "Stem paste against pests, and neem cake for tree health."],
    water: "Wells and drip", size: "Growing", inches: 2.1, colour: "#6a9226", ...commons("Orange tree branch.jpg") },
  { month: "December", stage: "Main sizing", title: "Filling out inside",
    points: ["The fruit grows larger and develops internally.", "Preventive care continues."],
    water: "Wells and drip", size: "Towards 2.5 to 3 inches", inches: 2.6, colour: "#85991f", ...commons("Citrus sinensis.jpg") },
  { month: "January", stage: "Colour begins", title: "Green turns to gold",
    points: ["Colour starts to develop.", "Late in the month: 15 L of sour buttermilk in 200 L of water is sprayed for shine and smoothness."],
    water: "Wells and drip", size: "2.5 to 3 inches", inches: 3, colour: "#d4a017", ...commons("Orange on the tree.jpg") },
  { month: "February", stage: "Harvest begins", title: "Ripe by mid-month",
    points: ["Fruit reaches about 3.5 inches.", "Inner development is ready around 15 February, and picking starts."],
    water: "Wells and drip", size: "About 3.5 inches", inches: 3.5, colour: "#ee8a0e", ...commons("Oranges in the tree.JPG") },
  { month: "March", stage: "Harvesting", title: "Into the crates",
    points: ["Main picking continues to 31 March.", "Fruit is packed in 20 kg crates."],
    water: "Harvest", size: "About 3.5 inches", inches: 3.5, colour: "#ea6f0a", ...commons("NAGPUR ORANGE.jpg") },
  { month: "April", stage: "Recovery", title: "The trees rest",
    points: ["After harvest, a chemical spray is applied to help the trees recover.", "From mid-April the trees get extra water."],
    water: "Extra water from 15 April", size: "No fruit", inches: 0, colour: "#4d862a", rest: true, ...commons("2017-10-15 Orchard of Orange trees, Patã de Baixo, Boliqueime.JPG") },
  { month: "May", stage: "Preparation", title: "Ready for the next bloom",
    points: ["Extra watering continues to 15 May.", "Cow dung manure goes in before the June flowering."],
    water: "Extra water to 15 May", size: "No fruit", inches: 0, colour: "#4d862a", rest: true, ...commons("14 November 2016, Orange tree orchard in Mosqueira.JPG") },
];
