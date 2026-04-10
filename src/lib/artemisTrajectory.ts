export type VehicleMode = "stack" | "orion" | "capsule";

export type MoonPosition = {
  x: number;
  y: number;
  angleRad: number;
  angleDeg: number;
};

export type TrajectoryPoint = {
  t: number;
  x: number;
  y: number;
  phase: string;
};

export type MissionState = {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speedKmS: number;
  headingRad: number;
  phase: string;
  vehicleMode: VehicleMode;
  moonX: number;
  moonY: number;
  moonAngleDeg: number;
  distanceFromEarthKm: number;
  distanceFromMoonKm: number;
  altitudeEarthKm: number;
  altitudeMoonKm: number;
  earthGravityMs2: number;
  moonGravityMs2: number;
  earthPullShare: number;
  moonPullShare: number;
  inLunarSoi: boolean;
  commBlackout: boolean;
  freeReturnLocked: boolean;
};

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 760;
export const SIMULATION_DURATION_MS = 18_000;
export const MISSION_DURATION_DAYS = 10;

export const EARTH = {
  x: 0,
  y: 0,
  radiusKm: 6_371,
};

export const MOON = {
  orbitRadiusKm: 384_400,
  radiusKm: 1_737.4,
  soiKm: 66_100,
  orbitalPeriodDays: 27.321661,
  initialAngleRad: (-40 * Math.PI) / 180,
};

const MU_EARTH = 398_600.4418;
const MU_MOON = 4_902.800066;

const WORLD = {
  minX: -140_000,
  maxX: 430_000,
  minY: -260_000,
  maxY: 360_000,
};

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function catmullRom(p0: number, p1: number, p2: number, p3: number, amount: number) {
  const a = 0.5 * (2 * p1);
  const b = 0.5 * (-p0 + p2);
  const c = 0.5 * (2 * p0 - 5 * p1 + 4 * p2 - p3);
  const d = 0.5 * (-p0 + 3 * p1 - 3 * p2 + p3);

  return a + b * amount + c * amount * amount + d * amount * amount * amount;
}

export function getMoonPositionAt(progress: number): MoonPosition {
  const missionDays = clamp(progress, 0, 1) * MISSION_DURATION_DAYS;
  const angleRad =
    MOON.initialAngleRad + (missionDays / MOON.orbitalPeriodDays) * Math.PI * 2;
  const x = Math.cos(angleRad) * MOON.orbitRadiusKm;
  const y = Math.sin(angleRad) * MOON.orbitRadiusKm;

  return {
    x,
    y,
    angleRad,
    angleDeg: ((angleRad * 180) / Math.PI + 360) % 360,
  };
}

function pointFromEarth(
  t: number,
  radiusKm: number,
  angleRad: number,
  phase: string,
): TrajectoryPoint {
  return {
    t,
    x: Math.cos(angleRad) * radiusKm,
    y: Math.sin(angleRad) * radiusKm,
    phase,
  };
}

function pointTowardMoon(
  t: number,
  fractionOfMoonRange: number,
  normalOffsetKm: number,
  phase: string,
): TrajectoryPoint {
  const moon = getMoonPositionAt(t);
  const distance = Math.hypot(moon.x, moon.y);
  const unitX = moon.x / distance;
  const unitY = moon.y / distance;
  const normalX = -unitY;
  const normalY = unitX;

  return {
    t,
    x: unitX * distance * fractionOfMoonRange + normalX * normalOffsetKm,
    y: unitY * distance * fractionOfMoonRange + normalY * normalOffsetKm,
    phase,
  };
}

function pointNearMoon(
  t: number,
  radialFromMoonKm: number,
  tangentialOffsetKm: number,
  phase: string,
): TrajectoryPoint {
  const moon = getMoonPositionAt(t);
  const distance = Math.hypot(moon.x, moon.y);
  const unitX = moon.x / distance;
  const unitY = moon.y / distance;
  const tangentX = -unitY;
  const tangentY = unitX;

  return {
    t,
    x: moon.x + unitX * radialFromMoonKm + tangentX * tangentialOffsetKm,
    y: moon.y + unitY * radialFromMoonKm + tangentY * tangentialOffsetKm,
    phase,
  };
}

function buildTrajectoryFrames() {
  const moonAtFlyby = getMoonPositionAt(0.6);
  const departureAngle = Math.atan2(moonAtFlyby.y, moonAtFlyby.x) - 0.58;

  return [
    pointFromEarth(0, EARTH.radiusKm + 500, departureAngle - 0.04, "Liftoff"),
    pointFromEarth(0.03, 28_000, departureAngle - 0.02, "Ascent"),
    pointFromEarth(0.08, 72_000, departureAngle + 0.04, "High Earth orbit"),
    pointFromEarth(0.12, 110_000, departureAngle + 0.1, "Systems checkout"),
    pointTowardMoon(0.18, 0.38, -52_000, "Translunar injection"),
    pointTowardMoon(0.3, 0.58, -64_000, "Outbound coast"),
    pointTowardMoon(0.42, 0.77, -38_000, "Outbound coast"),
    pointNearMoon(0.5, -74_000, -24_000, "Lunar sphere of influence"),
    pointNearMoon(0.56, -18_000, -26_000, "Far-side approach"),
    pointNearMoon(0.6, MOON.radiusKm + 8_600, 0, "Closest approach"),
    pointNearMoon(0.64, 32_000, 64_000, "Free-return bend"),
    pointTowardMoon(0.7, 0.82, 108_000, "Free-return coast"),
    pointTowardMoon(0.8, 0.56, 128_000, "Trans-Earth return"),
    pointFromEarth(0.9, 182_000, 0.98, "Earth return"),
    pointFromEarth(0.96, 86_000, 0.72, "Entry setup"),
    pointFromEarth(1, EARTH.radiusKm + 700, 0.34, "Splashdown"),
  ];
}

const RAW_TRAJECTORY = buildTrajectoryFrames();

function getSegmentIndex(progress: number) {
  const t = clamp(progress, 0, 1);

  for (let index = 0; index < RAW_TRAJECTORY.length - 1; index += 1) {
    if (t <= RAW_TRAJECTORY[index + 1].t) {
      return index;
    }
  }

  return RAW_TRAJECTORY.length - 2;
}

function getVehicleMode(progress: number): VehicleMode {
  if (progress < 0.11) {
    return "stack";
  }

  if (progress > 0.965) {
    return "capsule";
  }

  return "orion";
}

function getTrajectoryPointAt(progress: number): TrajectoryPoint {
  const t = clamp(progress, 0, 1);
  const index = getSegmentIndex(t);
  const prev = RAW_TRAJECTORY[Math.max(0, index - 1)];
  const start = RAW_TRAJECTORY[index];
  const end = RAW_TRAJECTORY[index + 1];
  const next = RAW_TRAJECTORY[Math.min(RAW_TRAJECTORY.length - 1, index + 2)];
  const localProgress = clamp((t - start.t) / (end.t - start.t), 0, 1);

  return {
    t,
    x: catmullRom(prev.x, start.x, end.x, next.x, localProgress),
    y: catmullRom(prev.y, start.y, end.y, next.y, localProgress),
    phase: start.phase,
  };
}

function getGravityStrength(mu: number, distanceKm: number) {
  return (mu / Math.max(distanceKm, 1) ** 2) * 1_000;
}

function lineOfSightBlockedByMoon(x: number, y: number, moon: MoonPosition) {
  const ax = EARTH.x;
  const ay = EARTH.y;
  const bx = x;
  const by = y;
  const dx = bx - ax;
  const dy = by - ay;
  const segmentLengthSquared = dx * dx + dy * dy;

  if (segmentLengthSquared === 0) {
    return false;
  }

  const projection = clamp(
    ((moon.x - ax) * dx + (moon.y - ay) * dy) / segmentLengthSquared,
    0,
    1,
  );
  const closestX = ax + projection * dx;
  const closestY = ay + projection * dy;
  const closestDistance = Math.hypot(closestX - moon.x, closestY - moon.y);
  const craftIsFarSide = Math.hypot(x, y) > Math.hypot(moon.x, moon.y);

  return closestDistance <= MOON.radiusKm && craftIsFarSide;
}

export function getMissionStateAt(progress: number): MissionState {
  const current = getTrajectoryPointAt(progress);
  const previous = getTrajectoryPointAt(clamp(progress - 0.01, 0, 1));
  const next = getTrajectoryPointAt(clamp(progress + 0.01, 0, 1));
  const moon = getMoonPositionAt(progress);
  const timeWindowSeconds = Math.max(0.02 * MISSION_DURATION_DAYS * 24 * 60 * 60, 1);
  const vx = (next.x - previous.x) / timeWindowSeconds;
  const vy = (next.y - previous.y) / timeWindowSeconds;
  const headingRad = Math.atan2(next.y - previous.y, next.x - previous.x);
  const distanceFromEarthKm = Math.hypot(current.x - EARTH.x, current.y - EARTH.y);
  const distanceFromMoonKm = Math.hypot(current.x - moon.x, current.y - moon.y);
  const altitudeEarthKm = Math.max(0, distanceFromEarthKm - EARTH.radiusKm);
  const altitudeMoonKm = Math.max(0, distanceFromMoonKm - MOON.radiusKm);
  const earthGravityMs2 = getGravityStrength(MU_EARTH, distanceFromEarthKm);
  const moonGravityMs2 = getGravityStrength(MU_MOON, distanceFromMoonKm);
  const gravityTotal = earthGravityMs2 + moonGravityMs2;
  const earthPullShare = gravityTotal === 0 ? 0 : earthGravityMs2 / gravityTotal;
  const moonPullShare = gravityTotal === 0 ? 0 : moonGravityMs2 / gravityTotal;
  const inLunarSoi = distanceFromMoonKm <= MOON.soiKm;
  const commBlackout = lineOfSightBlockedByMoon(current.x, current.y, moon);
  const freeReturnLocked = progress >= 0.64 && earthPullShare >= 0.52;

  return {
    t: current.t,
    x: current.x,
    y: current.y,
    vx,
    vy,
    speedKmS: Math.hypot(vx, vy),
    headingRad,
    phase: current.phase,
    vehicleMode: getVehicleMode(progress),
    moonX: moon.x,
    moonY: moon.y,
    moonAngleDeg: moon.angleDeg,
    distanceFromEarthKm,
    distanceFromMoonKm,
    altitudeEarthKm,
    altitudeMoonKm,
    earthGravityMs2,
    moonGravityMs2,
    earthPullShare,
    moonPullShare,
    inLunarSoi,
    commBlackout,
    freeReturnLocked,
  };
}

export function getTrajectorySamples(steps = 300) {
  return Array.from({ length: steps + 1 }, (_, index) => getMissionStateAt(index / steps));
}

export function toCanvasPoint(x: number, y: number, width = CANVAS_WIDTH, height = CANVAS_HEIGHT) {
  const paddingX = 72;
  const paddingY = 64;
  const scaleX = (width - paddingX * 2) / (WORLD.maxX - WORLD.minX);
  const scaleY = (height - paddingY * 2) / (WORLD.maxY - WORLD.minY);

  return {
    x: paddingX + (x - WORLD.minX) * scaleX,
    y: height - paddingY - (y - WORLD.minY) * scaleY,
  };
}

export function radiusToPx(radiusKm: number, width = CANVAS_WIDTH, height = CANVAS_HEIGHT) {
  const paddingX = 72;
  const paddingY = 64;
  const scaleX = (width - paddingX * 2) / (WORLD.maxX - WORLD.minX);
  const scaleY = (height - paddingY * 2) / (WORLD.maxY - WORLD.minY);

  return radiusKm * Math.min(scaleX, scaleY);
}

export function formatMissionDay(progress: number) {
  return `Day ${(clamp(progress, 0, 1) * MISSION_DURATION_DAYS).toFixed(1)}`;
}

export function formatDistanceKm(km: number) {
  if (km >= 100_000) {
    return `${(km / 1_000).toFixed(0)}k km`;
  }

  return `${Math.round(km).toLocaleString()} km`;
}

export function formatDistanceMiles(km: number) {
  return `${Math.round(km * 0.621371).toLocaleString()} mi`;
}
