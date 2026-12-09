import { FaJar } from "react-icons/fa6";
import {
  GiOrange, GiWheat, GiPeas, GiBanana, GiShinyApple, GiTomato, GiPotato, GiGrapes,
  GiCorn, GiGrain, GiCutLemon, GiHoneyJar, GiChiliPepper, GiPeanut, GiFruitBowl, GiSugarCane,
} from "react-icons/gi";

// First match wins. Add a line here when you add a new kind of product.
const ICONS = [
  [/orange|santra|mosambi/i, GiOrange, "#e8730c"],
  [/wheat|gehu|atta|flour/i, GiWheat, "#b8860b"],
  [/chana|chick ?pea|gram|pea|dal/i, GiPeas, "#5b8c2a"],
  [/lemon|lime|nimbu/i, GiCutLemon, "#b5a000"],
  [/banana/i, GiBanana, "#c79a00"],
  [/apple/i, GiShinyApple, "#b33a2b"],
  [/tomato/i, GiTomato, "#c23b22"],
  [/potato/i, GiPotato, "#8a6537"],
  [/grape/i, GiGrapes, "#6b3f7c"],
  [/corn|maize/i, GiCorn, "#c8960c"],
  [/rice|millet|jowar|bajra|grain/i, GiGrain, "#9a7b3c"],
  [/honey/i, GiHoneyJar, "#c27c0e"],
  [/chil/i, GiChiliPepper, "#b3261e"],
  [/peanut|groundnut/i, GiPeanut, "#9c6b3f"],
  [/jaggery|sugar|gur/i, GiSugarCane, "#6f7d2c"],
  [/jam|pickle|juice|squash/i, FaJar, "#a0522d"],
];

export default function ProductIcon({ name = "", size = 56 }) {
  const [, Icon, color] = ICONS.find(([re]) => re.test(name)) || [null, GiFruitBowl, "#2f6b45"];
  return <Icon size={size} color={color} aria-hidden="true" />;
}
