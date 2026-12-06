import type { ClockService } from "../../contracts/launcher";
import type { SettingsStore } from "../../contracts/preferences";
import type { ClockLayout, StatusStores } from "../../contracts/status";
import { useStore } from "../../shared/hooks/useStore";
import { isDateVisible } from "../../shared/time/clockVisibility";
import { Clock } from "../Clock/Clock";
import { useClock } from "../hooks/useClock";
import { useWeather } from "../hooks/useWeather";
import { WeatherStatus } from "../WeatherStatus/WeatherStatus";

import styles from "./HeaderStatus.module.css";

export const HeaderStatus = ({
  settings: store,
  status,
  clock,
  staged = false,
}: {
  settings: SettingsStore;
  status: StatusStores;
  clock: ClockService;
  // Staged status leaves the header row and centres a large clock over the screen.
  staged?: boolean;
}) => {
  const settings = useStore(store);
  const weather = useWeather(status.weather);
  const value = useClock(status.time, clock, settings, settings.timeZone === "weather" ? weather.timeZone : "");
  const configuredLayout: ClockLayout = settings.clockLayout === "custom" ? settings.aeroClockStyle : "compact";
  const layout: ClockLayout = staged ? "standby" : configuredLayout;
  return (
    <div
      class={staged ? styles.status + " " + styles.staged : styles.status}
      data-header-status
      data-expanded={layout !== "compact" ? "true" : "false"}
      data-staged={staged ? "true" : "false"}
    >
      <Clock layout={layout} settings={settings} clock={clock} value={value}>
        <WeatherStatus
          layout={layout}
          only={!settings.showTime && !isDateVisible(settings)}
          weather={weather}
          showWeather={settings.showWeather}
          showLocation={settings.weatherShowLocation}
        />
      </Clock>
    </div>
  );
};
