import { CinemaFeature } from "../../components/CinemaFeature/CinemaFeature";
import { createRailSections } from "../railSections";
import type { HomeLayoutView } from "../types";

import styles from "./CinemaLayout.module.css";

export const cinemaLayout: HomeLayoutView = {
  ProgrammeFeature: CinemaFeature,
  Sections: createRailSections(styles.rail),
  rootClass: styles.home,
  showProgrammeDetails: false,
};
