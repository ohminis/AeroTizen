import type { ComponentType, VNode } from "preact";

import type { ContinueItem } from "../../contracts/launcher";
import type { HomeLayoutDefinition, HomeSection } from "../../shared/homeLayout";
import type { HomeEnvironment } from "../types";

export interface HomeLayoutSectionsProps {
  readonly definition: HomeLayoutDefinition;
  readonly sections: Readonly<Record<HomeSection, { readonly content: VNode; readonly visible: boolean }>>;
}

interface ProgrammeFeatureProps {
  readonly env: HomeEnvironment;
  readonly items: readonly ContinueItem[];
  onBackdropVisibilityChange(visible: boolean): void;
}

export interface HomeLayoutView {
  // The layout covers the wallpaper with its own dark backdrop, so text stays light even over a light wallpaper.
  readonly darkBackdrop?: boolean;
  readonly ProgrammeFeature?: ComponentType<ProgrammeFeatureProps>;
  readonly rootClass?: string;
  readonly Sections: ComponentType<HomeLayoutSectionsProps>;
  readonly showProgrammeDetails: boolean;
}
