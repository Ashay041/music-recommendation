import type { SignalsPacket } from "./types";
import { buildListeningContext, loadListeningHistory } from "./listening";

export async function collectSignals(idleMs: number): Promise<SignalsPacket> {
  const now = new Date();
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const pad = (n: number) => String(n).padStart(2, "0");
  const local_time_24h = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const day_of_week = now.toLocaleDateString("en-US", { weekday: "long" });

  let battery_percent: number | null = null;
  let charging: boolean | null = null;
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const batt = await (navigator as any).getBattery?.();
    if (batt) {
      battery_percent = Math.round(batt.level * 100);
      charging = batt.charging as boolean;
    }
  } catch {
    // Battery API not available — fine
  }

  const ua = navigator.userAgent.toLowerCase();
  const ua_mobile =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (navigator as any).userAgentData?.mobile ??
    /android|iphone|ipad|ipod|mobile/.test(ua);

  const rows = loadListeningHistory();
  const listening = buildListeningContext(rows);

  return {
    collected_at_iso: now.toISOString(),
    timezone: tz,
    local_time_24h,
    day_of_week,
    locale: navigator.language,
    device: {
      battery_percent,
      charging,
      online: navigator.onLine,
      ua_mobile,
    },
    behavior: {
      visibility: document.visibilityState,
      idle_ms_estimate: idleMs,
    },
    listening: listening ?? undefined,
    limitations: ["no_geolocation", "no_weather", "no_oauth"],
  };
}
