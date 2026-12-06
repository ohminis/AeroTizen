import type { MessageKey } from "./i18n/catalogues";

export type HomeSection = "apps" | "continueWatching" | "inputs";
export type HomeAppArrangement = "grid" | "scroll";
// The clock-first layouts that lead into Ominis Noir, which the header toggle returns to.
export type RestReturnLayoutId = "standby" | "aura";
// Where a clock-first layout stages its large clock: centred over Home, or in the top corner.
export type ClockStage = "centre" | "corner";

export interface HomeLayoutDefinition {
  readonly appArrangement: HomeAppArrangement | "preference";
  readonly backdropLookup: boolean;
  readonly belowFold: readonly HomeSection[];
  // The large clock is staged over Home and the header controls fade out while the remote is idle.
  readonly clockStage: ClockStage | null;
  readonly dockInputsWhenSpaceAllows: boolean;
  // A fixed number of Home app columns; extra apps wrap to rows below the fold. null follows the card size setting.
  readonly homeColumns: number | null;
  readonly labelKey: MessageKey;
  readonly main: readonly HomeSection[];
  // While idle, only the clock and weather remain over a plain backdrop; the first key just wakes Home.
  readonly restWhenIdle: boolean;
  readonly scroll: "offset" | "native";
  // "essential" keeps only Settings and the layout toggle in the header; "all" adds the Samsung Home shortcut and network status.
  readonly shortcuts: "all" | "essential";
  // "previous" returns to the clock-first layout that switched to this one (see restReturnLayout).
  readonly toggleTo: "rest" | "previous" | null;
}

const homeLayouts = {
  standard: {
    appArrangement: "preference",
    backdropLookup: false,
    belowFold: [],
    clockStage: null,
    dockInputsWhenSpaceAllows: true,
    homeColumns: null,
    labelKey: "appearance.standardLayout",
    main: ["apps", "continueWatching", "inputs"],
    restWhenIdle: false,
    scroll: "offset",
    shortcuts: "all",
    toggleTo: null,
  },
  cinema: {
    appArrangement: "scroll",
    backdropLookup: true,
    belowFold: ["apps", "inputs"],
    clockStage: null,
    dockInputsWhenSpaceAllows: false,
    homeColumns: null,
    labelKey: "appearance.cinemaLayout",
    main: ["continueWatching"],
    restWhenIdle: false,
    scroll: "native",
    shortcuts: "all",
    toggleTo: null,
  },
  standby: {
    appArrangement: "scroll",
    backdropLookup: false,
    belowFold: ["inputs"],
    clockStage: "centre",
    dockInputsWhenSpaceAllows: false,
    homeColumns: null,
    labelKey: "appearance.standbyLayout",
    main: ["apps"],
    restWhenIdle: false,
    scroll: "native",
    shortcuts: "essential",
    toggleTo: "rest",
  },
  rest: {
    appArrangement: "scroll",
    backdropLookup: false,
    belowFold: ["inputs"],
    clockStage: "centre",
    dockInputsWhenSpaceAllows: false,
    homeColumns: null,
    labelKey: "appearance.restLayout",
    main: ["apps"],
    restWhenIdle: true,
    scroll: "native",
    shortcuts: "essential",
    toggleTo: "previous",
  },
  aura: {
    appArrangement: "grid",
    backdropLookup: false,
    belowFold: ["inputs"],
    clockStage: "corner",
    dockInputsWhenSpaceAllows: false,
    homeColumns: 6,
    labelKey: "appearance.auraLayout",
    main: ["apps"],
    restWhenIdle: false,
    scroll: "native",
    shortcuts: "essential",
    toggleTo: "rest",
  },
} as const satisfies Readonly<Record<string, HomeLayoutDefinition>>;

export type HomeLayoutId = keyof typeof homeLayouts;

export const DEFAULT_HOME_LAYOUT: HomeLayoutId = "standard";
export const HOME_LAYOUT_IDS: readonly HomeLayoutId[] = Object.keys(homeLayouts) as HomeLayoutId[];
export const HOME_LAYOUT_OPTIONS = HOME_LAYOUT_IDS.map((value) => ({ value, labelKey: homeLayouts[value].labelKey }));

export const RESTING_LAYOUT_IDS: readonly RestReturnLayoutId[] = ["standby", "aura"];

export const getHomeLayout = (id: HomeLayoutId): HomeLayoutDefinition => homeLayouts[id];

// Home's app column count: the layout's fixed count, or the one the card size setting gives.
export const getHomeColumns = (settings: { homeCardColumns: number; homeLayout: HomeLayoutId }) =>
  getHomeLayout(settings.homeLayout).homeColumns ?? settings.homeCardColumns;

export const usesHomeAppRail = (settings: { homeAppLayout: HomeAppArrangement; homeLayout: HomeLayoutId }) => {
  const { appArrangement } = getHomeLayout(settings.homeLayout);
  return appArrangement === "scroll" || (appArrangement === "preference" && settings.homeAppLayout === "scroll");
};
