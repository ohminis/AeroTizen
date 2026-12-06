import { House, Moon, Settings, Sun } from "lucide-preact";
import type { ComponentChildren } from "preact";

import { getHomeLayout } from "../../../shared/homeLayout";
import { useStore, useStoreSelector } from "../../../shared/hooks/useStore";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { Icon } from "../../../shared/icons/Icon/Icon";
import { HeaderStatus } from "../../../status/HeaderStatus/HeaderStatus";
import { NetworkStatus } from "../../../status/NetworkStatus/NetworkStatus";
import { INPUT_KEY_PREFIX, LAYOUT_TOGGLE_KEY } from "../../homeControls";
import type { HomeEnvironment } from "../../types";
import { HeaderFocusIndicator } from "../HeaderFocusIndicator/HeaderFocusIndicator";
import { HomeControl } from "../HomeControl/HomeControl";

import styles from "./HomeHeader.module.css";

// The capsule is the focus indicator's host, so it wraps the indicator and the controls together.
const wrapShortcuts = (grouped: boolean, children: ComponentChildren) =>
  grouped ? (
    <div class={styles.shortcutGroup} data-header-shortcut-group>
      {children}
    </div>
  ) : (
    children
  );

export const HomeHeader = ({ env }: { env: HomeEnvironment }) => {
  const { t } = useTranslation();
  const page = useStoreSelector(env.state, (state) => state.page);
  const active = useStoreSelector(env.state, (state) => state.active);
  const { unread } = useStore(env.updates);
  const settings = useStore(env.settings);
  const inputFocused = useStoreSelector(env.state, (state) => state.selected.startsWith(INPUT_KEY_PREFIX));
  const idle = useStoreSelector(env.state, (state) => state.idle);
  const settingsTitle = t(unread ? "settings.about.homeNotice" : "common.settings");
  const layout = getHomeLayout(settings.homeLayout);
  const stage = page === "home" && layout.clockStage;
  // Clock-first layouts stage a large clock over Home; it returns to the header once the inputs rail scrolls into view.
  const clockStaged = stage && !inputFocused ? layout.clockStage : null;
  // Beside a corner clock, the shortcuts share one glass capsule that matches the tabs.
  const grouped = stage === "corner";
  // They also fade the header controls out while the remote is idle; the staged clock stays.
  const chromeHidden = stage && idle;
  return (
    <header
      class={styles.header}
      data-home-header
      data-expanded={settings.clockLayout === "custom" ? "true" : "false"}
      data-clock-position={settings.clockPosition}
      data-chrome={chromeHidden ? "hidden" : "shown"}
      data-clock-stage={stage ? layout.clockStage : "none"}
      aria-hidden={!active}
    >
      <div class={styles.shortcuts} data-header-shortcuts>
        {wrapShortcuts(
          grouped,
          <>
            <HeaderFocusIndicator
              key={settings.clockPosition + ":" + String(grouped)}
              env={env}
              theme={settings.theme}
            />
            <HomeControl
              env={env}
              id="gear"
              controlKey="gear"
              className={styles.shortcut}
              preserveSelection
              title={settingsTitle}
            >
              <Icon icon={Settings} />
              {unread && <span class={styles.notice} data-home-update-notice aria-hidden="true" />}
            </HomeControl>
            {layout.shortcuts === "all" && (
              <HomeControl
                env={env}
                id="samsung-home-shortcut"
                controlKey="samsung-home-shortcut"
                className={styles.shortcut + " " + styles.nativeShortcut}
                title={t("common.samsungHome")}
              >
                <Icon icon={House} />
              </HomeControl>
            )}
            {layout.toggleTo && (
              <HomeControl
                env={env}
                id={LAYOUT_TOGGLE_KEY}
                controlKey={LAYOUT_TOGGLE_KEY}
                className={styles.shortcut}
                preserveSelection
                title={t("home.toggleClockLayout")}
              >
                <Icon icon={layout.toggleTo === "rest" ? Moon : Sun} />
              </HomeControl>
            )}
            {layout.shortcuts === "all" && <NetworkStatus status={env.status} />}
          </>,
        )}
      </div>
      <nav class={styles.tabs} data-header-tabs aria-label={t("home.views")}>
        <HeaderFocusIndicator env={env} group="tabs" theme={settings.theme} />
        <HomeControl
          env={env}
          id="home-tab"
          controlKey="home-tab"
          className={styles.tab}
          title={t("home.home")}
          pressed={page === "home"}
        >
          {t("home.home")}
        </HomeControl>
        <HomeControl
          env={env}
          id="apps-tab"
          controlKey="apps-tab"
          className={styles.tab}
          title={t("home.allApps")}
          pressed={page === "apps"}
        >
          {t("home.allApps")}
        </HomeControl>
      </nav>
      <HeaderStatus settings={env.settings} status={env.status} clock={env.runtime.clock} staged={clockStaged} />
    </header>
  );
};
