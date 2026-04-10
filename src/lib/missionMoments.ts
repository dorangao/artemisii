export type MissionMomentId =
  | "launch"
  | "checkoutOrbit"
  | "translunarInjection"
  | "lunarSoi"
  | "farSideFlyby"
  | "freeReturnLock"
  | "entrySetup"
  | "splashdown";

export type MissionMoment = {
  id: MissionMomentId;
  t: number;
};

export const MISSION_MOMENTS: MissionMoment[] = [
  { id: "launch", t: 0 },
  { id: "checkoutOrbit", t: 0.12 },
  { id: "translunarInjection", t: 0.2 },
  { id: "lunarSoi", t: 0.5 },
  { id: "farSideFlyby", t: 0.6 },
  { id: "freeReturnLock", t: 0.68 },
  { id: "entrySetup", t: 0.95 },
  { id: "splashdown", t: 1 },
];

export function getCurrentMoment(progress: number, threshold = 0.05) {
  const t = Math.max(0, Math.min(1, progress));
  let closest: MissionMoment | null = null;
  let distance = Number.POSITIVE_INFINITY;

  for (const moment of MISSION_MOMENTS) {
    const delta = Math.abs(moment.t - t);

    if (delta <= threshold && delta < distance) {
      closest = moment;
      distance = delta;
    }
  }

  return closest;
}

export function getUpcomingMoment(progress: number) {
  return MISSION_MOMENTS.find((moment) => moment.t > progress) ?? MISSION_MOMENTS[MISSION_MOMENTS.length - 1];
}
