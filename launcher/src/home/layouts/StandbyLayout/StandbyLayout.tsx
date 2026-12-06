import { createRailSections } from "../railSections";
import type { HomeLayoutView } from "../types";

import styles from "./StandbyLayout.module.css";

// The header stages the clock; Home keeps the app dock at the bottom edge.
export const standbyLayout: HomeLayoutView = {
  Sections: createRailSections(styles.rail),
  rootClass: styles.home,
  showProgrammeDetails: false,
};
