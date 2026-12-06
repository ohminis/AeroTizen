import { createRailSections } from "../railSections";
import type { HomeLayoutView } from "../types";

import styles from "./AuraLayout.module.css";

// Ominis Aura: the clock sits in the top corner and a row of round app icons rests at the bottom edge.
export const auraLayout: HomeLayoutView = {
  Sections: createRailSections(styles.rail),
  rootClass: styles.home,
  showProgrammeDetails: false,
};
