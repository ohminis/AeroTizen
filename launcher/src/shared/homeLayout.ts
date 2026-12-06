import type { MessageKey } from "./i18n/catalogues";

export type HomeSection = "apps" | "continueWatching" | "inputs";
export type HomeAppArrangement = "grid" | "scroll";
// The two clock-first layouts, which the header toggle switches between.
type ClockStageLayoutId = "standby" | "rest";

export interface HomeLayoutDefinition {
  readonly appArrangement: HomeAppArrangement | "preference";
  readonly backdropLookup: boolean;
  readonly belowFold: readonly HomeSection[];
  // The large clock is staged over Home and the header controls fade out while the remote is idle.
  readonly clockStage: boolean;
  readonly dockInputsWhenSpaceAllows: boolean;
  readonly labelKey: MessageKey;
  readonly main: readonly HomeSection[];
  // While idle, only the clock and weather remain over a plain backdrop; the first key just wakes Home.
  readonly restWhenIdle: boolean;
  readonly scroll: "offset" | "native";
  // "essential" keeps only Settings and the layout toggle in the header; "all" adds the Samsung Home shortcut and network status.
  readonly shortcuts: "all" | "essential";
  readonly toggleTo: ClockStageLayoutId | null;
}

const homeLayouts = {
  standard: {
    appArrangement: "preference",
    backdropLookup: false,
    belowFold: [],
    clockStage: false,
    dockInputsWhenSpaceAllows: true,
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
    clockStage: false,
    dockInputsWhenSpaceAllows: false,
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
    clockStage: true,
    dockInputsWhenSpaceAllows: false,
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
    clockStage: true,
    dockInputsWhenSpaceAllows: false,
    labelKey: "appearance.restLayout",
    main: ["apps"],
    restWhenIdle: true,
    scroll: "native",
    shortcuts: "essential",
    toggleTo: "standby",
  },
} as const satisfies Readonly<Record<string, HomeLayoutDefinition>>;

export type HomeLayoutId = keyof typeof homeLayouts;

export const DEFAULT_HOME_LAYOUT: HomeLayoutId = "standard";
export const HOME_LAYOUT_IDS: readonly HomeLayoutId[] = Object.keys(homeLayouts) as HomeLayoutId[];
export const HOME_LAYOUT_OPTIONS = HOME_LAYOUT_IDS.map((value) => ({ value, labelKey: homeLayouts[value].labelKey }));

export const getHomeLayout = (id: HomeLayoutId): HomeLayoutDefinition => homeLayouts[id];

export const usesHomeAppRail = (settings: { homeAppLayout: HomeAppArrangement; homeLayout: HomeLayoutId }) => {
  const { appArrangement } = getHomeLayout(settings.homeLayout);
  return appArrangement === "scroll" || (appArrangement === "preference" && settings.homeAppLayout === "scroll");
};
