import type { ComponentType } from "preact";

import type { HomeLayoutSectionsProps } from "./types";

// Renders each visible section in its own scroll-anchored rail, styled by the layout.
export const createRailSections = (railClass: string): ComponentType<HomeLayoutSectionsProps> =>
  function RailSections({ definition, sections }) {
    return (
      <>
        {[...definition.main, ...definition.belowFold]
          .filter((section) => sections[section].visible)
          .map((section) => (
            <div key={section} class={railClass} data-home-scroll-anchor>
              {sections[section].content}
            </div>
          ))}
      </>
    );
  };
