import { createRailSections } from "../railSections";
import type { HomeLayoutView } from "../types";

import styles from "./StandbyLayout.module.css";

const Sections = createRailSections(styles.rail);

// Ominis: the header stages the clock; Home keeps the app dock at the bottom edge.
export const standbyLayout: HomeLayoutView = {
  Sections,
  rootClass: styles.home,
  showProgrammeDetails: false,
};

// Ominis Noir: the same screen over a black backdrop, showing only the clock and weather while idle.
export const restLayout: HomeLayoutView = {
  Sections,
  darkBackdrop: true,
  rootClass: styles.home + " " + styles.rest,
  showProgrammeDetails: false,
};
